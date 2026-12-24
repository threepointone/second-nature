[![Scully the corgi leaping off a ledge at sunset in a pixel-art level, under the title Second Nature](public/card.png)](https://secondnature.sunilpai.dev)

# Second Nature

139 patterns that make games feel good: coyote time, hit stop, fair combat, camera, sound and more. Each one is a looping pixel-art scene that plays without the trick and then with it. Starring Scully.

**https://secondnature.sunilpai.dev**

## Give it to your coding agent

Copy `skills/second-nature/` into your agent's skills folder, or save its `SKILL.md` as `GAME_FEEL.md` in your game's repo. It holds every pattern with starting values and a method for reviewing a game.

The same patterns are at `/patterns.json` on the site.

## Work on it

```sh
npm install
npm run build    # writes ./dist and refreshes skills/second-nature/SKILL.md
npm run check    # builds, then a dry-run deploy (no sign-in needed)
npm run deploy   # builds and deploys to Cloudflare
```

There is no framework. Everything is plain JavaScript on a canvas.

| File | What it holds |
| --- | --- |
| `src/data.js` | The patterns: name, feel, how to build it, starting values |
| `src/scenes1.js` to `scenes3.js` | One scene per pattern, each a function of time |
| `src/art.js` | Palette, sprites, backgrounds and effects |
| `src/engine.js` | Draws the "Without" and "With" strips |
| `src/game.js` | The playable level |
| `src/app.js`, `src/index.html` | The page |
| `src/shared.js` | The agent guide text |

To add a pattern, add it to `src/data.js` and add a scene with the matching id to one of the scene files.

## Licence

MIT
