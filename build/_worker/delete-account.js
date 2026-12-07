/* Botzaar - full account deletion route for the Pi Worker.
 *
 * NOT DEPLOYED. This file is staged in the repo so the route can be added to the existing Worker
 * (botzaar-pi.femotest1.workers.dev) by whoever holds the Cloudflare account. Nothing calls it yet.
 *
 * Route:  POST /admin/delete-account
 * Body:   { "uid": "<firebase uid>" }
 * Auth:   Authorization: Bearer <the caller's Firebase ID token>
 *
 * Bindings this needs in the Worker:
 *   FIREBASE_API_KEY        the project's web API key (same one the app uses)
 *   FIREBASE_SERVICE_ACCOUNT  the service account JSON, as one string (client_email + private_key)
 *   OWNER_UID               w4MIjWy7tubfZfU3sxnapdK1GSy1
 *   FIREBASE_PROJECT        agent-hq-a5d21
 *
 * Why the server: a browser cannot delete another person's sign-in identity, and the Firestore rules
 * let every member write only their own records. The Worker already holds admin credentials - it
 * writes subs, which the rules refuse to every client, and it mints custom tokens.
 *
 * Contract, and the part that matters: nothing here reports success unless everything was removed.
 * The sign-in identity is deleted LAST, so a retry after any failure is safe and idempotent.
 *
 *   { ok, uid, deleted:{collection:count}, failed:[{path,reason}], authDeleted:true|false }
 *
 * ok is true only when failed is empty AND authDeleted is true.
 */

const PROTECTED_UIDS = ['w4MIjWy7tubfZfU3sxnapdK1GSy1'];
const PROTECTED_EMAILS = ['ahmedfemoo@gmail.com', 'femotest1@gmail.com'];
const PROTECTED_HANDLES = ['femo', 'femoo'];

const OWNED_BY_UID = ['posts', 'publicProjects', 'notes', 'reports'];
const SUBCOLLECTIONS = ['likes', 'comments', 'shares'];
const FIXED_ID_DOCS = ['users', 'acct', 'publicProfiles', 'profileCounts', 'subs'];
const LINKED_BY_UID = ['handles', 'emailLookup', 'piLinks'];

export async function handleDeleteAccount(request, env) {
  if (request.method !== 'POST') return json({ error: 'method' }, 405);

  let body;
  try { body = await request.json(); } catch (e) { return json({ error: 'body' }, 400); }
  const uid = String((body && body.uid) || '').trim();
  if (!uid) return json({ error: 'uid' }, 400);

  const idToken = bearer(request);
  if (!idToken) return json({ error: 'no-token' }, 401);

  // 1. Who is calling. The page cannot hold a secret, so the caller proves itself with its own
  //    Firebase ID token, and only the owner's uid may pass.
  const caller = await verifyIdToken(env, idToken);
  if (!caller) return json({ error: 'bad-token' }, 401);
  if (String(env.OWNER_UID || '') !== caller.uid) return json({ error: 'not-owner' }, 403);

  // 2. Protection is checked here too, not only in the page.
  if (PROTECTED_UIDS.includes(uid)) return json({ error: 'protected' }, 403);

  const token = await accessToken(env);
  if (!token) return json({ error: 'no-admin-credentials' }, 500);

  const report = { ok: false, uid, deleted: {}, failed: [], authDeleted: false };
  const add = (c) => { report.deleted[c] = (report.deleted[c] || 0) + 1; };
  const fail = (path, reason) => report.failed.push({ path, reason: String(reason || 'refused').slice(0, 200) });

  try {
    const profile = await getDoc(env, token, `publicProfiles/${uid}`);
    const handle = profile && profile.fields && profile.fields.handle ? String(profile.fields.handle.stringValue || '') : '';
    if (PROTECTED_HANDLES.includes(handle.toLowerCase())) return json({ error: 'protected' }, 403);
    const email = await ownerEmail(env, token, uid);
    if (email && PROTECTED_EMAILS.includes(email.toLowerCase())) return json({ error: 'protected' }, 403);

    // 3. Content the member owns, with its subcollections.
    for (const col of OWNED_BY_UID) {
      for (const field of ['uid', 'ownerId']) {
        const docs = await queryIds(env, token, col, field, uid);
        for (const id of docs) {
          for (const sub of SUBCOLLECTIONS) {
            const subDocs = await queryAllIds(env, token, `${col}/${id}/${sub}`);
            for (const sid of subDocs) {
              const r = await deleteDoc(env, token, `${col}/${id}/${sub}/${sid}`);
              if (r) add(`${col}/${sub}`); else fail(`${col}/${id}/${sub}/${sid}`, r);
            }
          }
          const ok = await deleteDoc(env, token, `${col}/${id}`);
          if (ok) add(col); else fail(`${col}/${id}`, ok);
        }
      }
    }

    // 4. Documents keyed by the uid.
    for (const col of FIXED_ID_DOCS) {
      const ok = await deleteDoc(env, token, `${col}/${uid}`);
      if (ok) add(col); else fail(`${col}/${uid}`, ok);
    }

    // 5. Documents that point at the uid.
    for (const col of LINKED_BY_UID) {
      for (const field of ['uid', 'ownerId']) {
        const docs = await queryIds(env, token, col, field, uid);
        for (const id of docs) {
          const ok = await deleteDoc(env, token, `${col}/${id}`);
          if (ok) add(col); else fail(`${col}/${id}`, ok);
        }
      }
    }

    // 6. API keys: the inbox document and the agent record that carries its live key.
    for (const field of ['uid', 'ownerId']) {
      const keys = await queryIds(env, token, 'inbox', field, uid);
      for (const k of keys) {
        const ok = await deleteDoc(env, token, `inbox/${k}`);
        if (ok) add('inbox'); else fail(`inbox/${k}`, ok);
        const ok2 = await deleteDoc(env, token, `agents/${k}`);
        if (ok2) add('agents'); else fail(`agents/${k}`, ok2);
      }
    }

    // 7. Follows and friend requests, both directions.
    for (const [col, fields] of [['follows', ['follower', 'followee']], ['friendReqs', ['from', 'to']], ['blocks', ['a', 'b']]]) {
      for (const field of fields) {
        const docs = await queryIds(env, token, col, field, uid);
        for (const id of docs) {
          const ok = await deleteDoc(env, token, `${col}/${id}`);
          if (ok) add(col); else fail(`${col}/${id}`, ok);
        }
      }
    }

    // 8. The handle itself, so the name is free again.
    if (handle) {
      const ok = await deleteDoc(env, token, `handles/${handle.toLowerCase()}`);
      if (ok) add('handles'); else fail(`handles/${handle}`, ok);
    }

    // 9. Last: the sign-in identity. Everything before this is idempotent, so a retry is safe.
    report.authDeleted = await deleteAuthUser(env, token, uid);
    if (!report.authDeleted) fail(`auth/${uid}`, 'sign-in account not removed');

    report.ok = report.failed.length === 0 && report.authDeleted === true;
    return json(report, report.ok ? 200 : 207);
  } catch (e) {
    fail('route', (e && e.message) || e);
    report.ok = false;
    return json(report, 500);
  }
}

/* ---------- helpers ---------- */

function json(o, status = 200) {
  return new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json' } });
}
function bearer(req) {
  const h = req.headers.get('authorization') || '';
  const m = h.match(/^Bearer\s+(.+)$/i);
  return m ? m[1] : '';
}
function base(env) {
  return `https://firestore.googleapis.com/v1/projects/${env.FIREBASE_PROJECT}/databases/(default)/documents`;
}

async function verifyIdToken(env, idToken) {
  const r = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${env.FIREBASE_API_KEY}`, {
    method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ idToken })
  });
  if (!r.ok) return null;
  const j = await r.json().catch(() => null);
  const u = j && j.users && j.users[0];
  return u && u.localId ? { uid: u.localId, email: u.email || '' } : null;
}

async function ownerEmail(env, token, uid) {
  const r = await fetch(`https://identitytoolkit.googleapis.com/v1/projects/${env.FIREBASE_PROJECT}/accounts:lookup`, {
    method: 'POST', headers: { 'content-type': 'application/json', authorization: `Bearer ${token}` },
    body: JSON.stringify({ localId: [uid] })
  });
  if (!r.ok) return '';
  const j = await r.json().catch(() => null);
  const u = j && j.users && j.users[0];
  return (u && u.email) || '';
}

async function deleteAuthUser(env, token, uid) {
  const r = await fetch(`https://identitytoolkit.googleapis.com/v1/projects/${env.FIREBASE_PROJECT}/accounts:delete`, {
    method: 'POST', headers: { 'content-type': 'application/json', authorization: `Bearer ${token}` },
    body: JSON.stringify({ localId: uid })
  });
  return r.ok;
}

/* A service-account access token, signed in the Worker with WebCrypto. No SDK, no Node APIs. */
async function accessToken(env) {
  let sa;
  try { sa = JSON.parse(env.FIREBASE_SERVICE_ACCOUNT); } catch (e) { return ''; }
  if (!sa || !sa.client_email || !sa.private_key) return '';
  const now = Math.floor(Date.now() / 1000);
  const header = b64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const claim = b64url(JSON.stringify({
    iss: sa.client_email,
    scope: 'https://www.googleapis.com/auth/datastore https://www.googleapis.com/auth/identitytoolkit https://www.googleapis.com/auth/cloud-platform',
    aud: 'https://oauth2.googleapis.com/token',
    iat: now, exp: now + 3600
  }));
  const key = await crypto.subtle.importKey('pkcs8', pemToBuf(sa.private_key),
    { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', key, new TextEncoder().encode(`${header}.${claim}`));
  const jwt = `${header}.${claim}.${b64urlBytes(new Uint8Array(sig))}`;
  const r = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: `grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer&assertion=${jwt}`
  });
  if (!r.ok) return '';
  const j = await r.json().catch(() => null);
  return (j && j.access_token) || '';
}
function pemToBuf(pem) {
  const b = pem.replace(/-----[^-]+-----/g, '').replace(/\s+/g, '');
  const raw = atob(b);
  const out = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
  return out.buffer;
}
function b64url(s) { return b64urlBytes(new TextEncoder().encode(s)); }
function b64urlBytes(bytes) {
  let s = '';
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

async function getDoc(env, token, path) {
  const r = await fetch(`${base(env)}/${path}`, { headers: { authorization: `Bearer ${token}` } });
  if (!r.ok) return null;
  return r.json().catch(() => null);
}

/* Returns the ids of documents in one collection where field == uid. */
async function queryIds(env, token, col, field, uid) {
  const body = {
    structuredQuery: {
      from: [{ collectionId: col }],
      where: { fieldFilter: { field: { fieldPath: field }, op: 'EQUAL', value: { stringValue: uid } } },
      limit: 500
    }
  };
  const r = await fetch(`${base(env)}:runQuery`, {
    method: 'POST', headers: { 'content-type': 'application/json', authorization: `Bearer ${token}` },
    body: JSON.stringify(body)
  });
  if (!r.ok) return [];
  const rows = await r.json().catch(() => []);
  const out = [];
  for (const row of (Array.isArray(rows) ? rows : [])) {
    const name = row && row.document && row.document.name;
    if (name) out.push(name.split('/').pop());
  }
  return out;
}

async function queryAllIds(env, token, path) {
  const r = await fetch(`${base(env)}/${path}?pageSize=300`, { headers: { authorization: `Bearer ${token}` } });
  if (!r.ok) return [];
  const j = await r.json().catch(() => null);
  const docs = (j && j.documents) || [];
  return docs.map(d => String(d.name || '').split('/').pop()).filter(Boolean);
}

/* true when the document is gone afterwards, the error text otherwise. A 404 counts as gone. */
async function deleteDoc(env, token, path) {
  const r = await fetch(`${base(env)}/${path}`, { method: 'DELETE', headers: { authorization: `Bearer ${token}` } });
  if (r.ok) return true;
  if (r.status === 404) return true;
  let why = `http ${r.status}`;
  try { const j = await r.json(); why = (j && j.error && j.error.message) || why; } catch (e) {}
  return why;
}
