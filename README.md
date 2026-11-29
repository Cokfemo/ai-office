# FEMO HQ — AI Agent Office

Isometric pixel-art AI office web app. Original art & code. Phone-first, English LTR.
Free hosting: GitHub Pages. No build step, no dependencies — plain HTML/JS/Canvas.

## Files
- `index.html` — layout, dashboard panels, bottom sheet
- `app.js` — isometric engine, agent behavior, status reader
- `status.json` — LIVE DATA. The office polls it every 45s (cache-busted).
- `spr-*.png` — AI-generated pixel sprites (magenta background is keyed out at runtime)

## status.json format
```json
{
  "updated": "ISO-8601 datetime shown as LIVE time",
  "counters": { "running": 5, "done": 11, "waiting": 1 },
  "agents": {
    "<agentId>": {
      "status": "working | waiting | done | rest | sleep | idle",
      "task": "what they are doing (shown on map tap + In Progress)",
      "progress": 0.0
    }
  },
  "waitingList": [ { "agent": "<agentId>", "text": "what needs Femo" } ],
  "doneList": [ "finished item" ],
  "brief": [ "morning brief bullet" ],
  "activity": [ { "time": "17:20", "text": "log line" } ]
}
```

Agent IDs: femo zeyad dalia mona karim adel samy fady laila rana hoda nour omar tarek malak selim badr yara salma

Status behavior on the map:
- `working` — typing at desk, shown in IN PROGRESS with progress bar
- `waiting` — standing with pulsing "!" bubble, shown in WAITING FOR YOU
- `done` — standing with "✓" bubble
- `rest` — wanders between Game Room / Pantry / Human Studio
- `sleep` — lying in the Nap Room
- `idle`/missing — standing at desk

To update: edit `status.json` in the repo (GitHub web editor) and commit to `main`.
The site reflects changes within ~45 seconds. Keep it valid JSON.
