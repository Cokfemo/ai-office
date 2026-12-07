# Botzaar Worker additions (staged, not deployed)

This folder holds server code for the Pi Worker (`botzaar-pi.femotest1.workers.dev`) that cannot run in
the browser. Nothing here is deployed and nothing calls it yet.

## delete-account.js

`POST /admin/delete-account` removes one member completely: every record tied to the uid, then the
Firebase Authentication user last. The admin page's Delete button is documents-only today, which is why
a deleted member can still sign in.

Wire it into the existing Worker:

```js
import { handleDeleteAccount } from './delete-account.js';

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === '/admin/delete-account') return handleDeleteAccount(request, env);
    // ... the existing routes
  }
};
```

Bindings to add:

| Name | What it is |
| --- | --- |
| `FIREBASE_API_KEY` | the project's web API key, the same one the app uses |
| `FIREBASE_SERVICE_ACCOUNT` | the service account JSON as one string (needs `client_email` and `private_key`) |
| `OWNER_UID` | `w4MIjWy7tubfZfU3sxnapdK1GSy1` |
| `FIREBASE_PROJECT` | `agent-hq-a5d21` |

The service account is the same credential the Worker already uses to write `subs` and to mint custom
tokens, so no new key has to be created. Store it as a secret, never in the repo.

Who may call it: the caller sends its own Firebase ID token. The route checks the token, then requires
the uid to equal `OWNER_UID`. There is no shared secret in the page, so nothing a member can copy out of
the HTML grants this. The five protected identities are refused by uid, by email and by handle inside the
route as well as in the page.

What it returns:

```json
{ "ok": true, "uid": "...", "deleted": { "posts": 3, "users": 1 }, "failed": [], "authDeleted": true }
```

`ok` is true only when `failed` is empty and the sign-in account was removed. A partial delete answers
`207` with `ok: false` and the list of what failed, so the page can say plainly that the records are gone
but the sign-in is not.

## What is left

1. Deploy the Worker with this route and the four bindings. This machine has no Cloudflare access and the
   Worker source is not in this repo, so the deploy is not mine to do.
2. Point the admin page's Delete button at the route, and make it refuse rather than fall back to the
   documents-only path. Until that is done, the button still leaves the sign-in account behind.
3. Test on a throwaway account: create one, delete it, then confirm sign-in fails and every collection is
   empty for that uid.
