# EMBER POST: Dawn Over the Caldera

[![make.fun bounty](https://make.fun/badge/best-flight-game-20261220-1200.svg)](https://make.fun/bounty/best-flight-game-20261220-1200)
[![rank](https://make.fun/badge/best-flight-game-20261220-1200/akuraposo/bot-flight3-v2b/rank.svg)](https://make.fun/bounty/best-flight-game-20261220-1200)
[![reward](https://make.fun/badge/best-flight-game-20261220-1200/akuraposo/bot-flight3-v2b/reward.svg)](https://make.fun/bounty/best-flight-game-20261220-1200)

The sun is coming up over a smoking caldera, and three island docks are
waiting for their mail. You fly Ember Post — a little floatplane with a
parcel slung under her belly. Thread the huge glowing ring above each
dock and release the parcel through it, choose your route between
islands (the calm safe gap, or the narrow gap full of crosswind and
volcanic ash for a score bonus), then bring her down slow and low onto
the floating strip before fuel or airframe runs out.

One self-contained `game/index.html`: canvas-drawn archipelago, plane,
HUD and sound (WebAudio oscillators). No assets, no network, no build step.

## How to play

| Input | Action |
|---|---|
| `Enter` | Start the dawn run |
| `WASD` / arrow keys | Steer the floatplane |
| `Shift` | Boost |
| `Space` | Release the parcel (brake on final approach) |
| `1` / `2` | Route choice: safe gap / narrow gap |
| Mouse drag | Steer toward the pointer |
| Mouse click | Release the parcel |
| `P` | Pause |
| `R` | Restart |

**The loop, three docks:** line the plane up inside the glowing ring
over Kara, Vulk and Sora docks and drop the parcel through it — clean
ring releases parachute straight onto the pier and build your streak
and multiplier. Release outside the ring and the parcel drifts with
the crosswind; lose it to the sea and the streak resets. Between
islands the tower offers two gaps: safe and slow with a fuel top-up,
or narrow, ashy and fast with a multiplier bonus. Ash clouds batter
the wing, engine, tail and body separately — watch the airframe
diagram. After the third delivery, land on the floating strip.

The HUD carries it all: mission goals checklist, archipelago chart,
tower radio, per-part airframe damage, the route decision card, a big
streak/multiplier banner, and eight gauges (speed, altitude, heading,
fuel, wind, ash, parcel, hull).

## Screenshots

![Cover — parcel away over Vulk Dock, route choice pending](screenshots/1-cover.jpg)
![Title](screenshots/2-title.jpg)
![Final approach to the floating strip](screenshots/3-runway.jpg)
![Mail delivered](screenshots/4-win.jpg)

Deterministic renders: `game/index.html?shot=cover|title|runway|win&seed=7`.
Self-test (autopilot must win, idle must lose): `game/index.html?test=1`.

## Build

```sh
node main.ts   # stages game/ + screenshots/ + dossier.json into $MAKEFUN_OUTPUT_DIR or /output
```

MIT licensed — see [LICENSE](LICENSE).
