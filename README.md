# Game shelf

Game shelf is a web page that shows our games. It is made for a Samsung Galaxy Tab A 10.1 (2019) with Android 11. The games also operate on other devices with a current browser.

Address: https://internetelder.github.io/games/

## Install the shelf on the tablet

1. Connect the tablet to the internet.
2. Open the address in Chrome.
3. Tap **Install on this device**.
4. If you do not see this button, open the Chrome menu and tap **Add to Home screen**.
5. Open the shelf from the new icon.

The shelf saves the games on the tablet. After that, you can play the games without an internet connection.

## Games

| Game | Folder | Players |
|---|---|---|
| Octopus Vs Giraffe | `octopus-vs-giraffe-2d/` | 1 |
| Air hockey | `air-hockey/` | 1 or 2 |
| Brick breaker | `brick-breaker/` | 1 |
| Gravity Golf | `gravity-golf/` | 1 |
| Hungry snake | `hungry-snake/` | 1 or 2 |
| Star patrol | `star-patrol/` | 1 |
| Santa Invaders | `santa-invaders/` | 1 |
| Garden guard | `garden-guard/` | 1 |
| Bubble burst | `bubble-burst/` | 1 |
| Hill hopper | `hill-hopper/` | 1 |
| Tank duel | `tank-duel/` | 1 or 2 |
| Table tennis | `table-tennis/` | 1 or 2 |
| Reaction duel | `reaction-duel/` | 1 or 2 |
| Octopus Vs Giraffe 3D | `octopus-vs-giraffe/` | 1 |
| Falling bricks | `falling-bricks/` | 1 |
| Block fit | `block-fit/` | 1 |
| Sliding tiles | `sliding-tiles/` | 1 |
| Double up | `double-up/` | 1 |
| Crab finder | `crab-finder/` | 1 |
| Shell swap | `shell-swap/` | 1 |
| Sudoku | `sudoku/` | 1 |
| Pipe turner | `pipe-turner/` | 1 |
| Lights off | `lights-off/` | 1 |
| Picture logic | `picture-logic/` | 1 |
| Box pusher | `box-pusher/` | 1 |
| Colour flood | `colour-flood/` | 1 or 2 |
| Sand sort | `sand-sort/` | 1 |
| Code breaker | `code-breaker/` | 1 or 2 |
| Peg jump | `peg-jump/` | 1 |
| Word guess | `word-guess/` | 1 or 2 |
| Word search | `word-search/` | 1 or 2 |
| Word grid | `word-grid/` | 1 to 4 |
| Letter jumble | `letter-jumble/` | 1 or 2 |
| Pin the Planet | `pin-the-planet/` | 1 |
| Team quiz | `team-quiz/` | 1 to 4 teams |
| Quick maths | `quick-maths/` | 1 or 2 |
| Four in a row | `four-in-a-row/` | 1 or 2 |
| Dots and boxes | `dots-and-boxes/` | 1 or 2 |
| Draughts | `draughts/` | 1 or 2 |
| Flip discs | `flip-discs/` | 1 or 2 |
| Big noughts | `big-noughts/` | 1 or 2 |
| Seed bowls | `seed-bowls/` | 1 or 2 |
| Five dice | `five-dice/` | 1 to 4 |
| Slides and ropes | `slides-and-ropes/` | 1 to 4 |
| Sea battle | `sea-battle/` | 1 or 2 |
| Five in a row | `five-in-a-row/` | 1 or 2 |
| Memory pairs | `memory-pairs/` | 1 to 4 |
| Solitaire | `solitaire/` | 1 |
| Card peaks | `card-peaks/` | 1 |
| Drawing pad | `drawing-pad/` | 1 or more |
| Pixel art | `pixel-art/` | 1 |
| Beat maker | `beat-maker/` | 1 or 2 |

Octopus Vs Giraffe 3D uses 3D graphics. On a touchscreen, it starts with fast graphics. To change this, tap **Graphics: fast** on the first screen.

Pin the Planet gets its pictures and its street map from the internet. You cannot play it without an internet connection. The pictures come from Panoramax and Wikimedia Commons. The map data comes from OpenStreetMap through OpenFreeMap.

## Add a game

1. Make a folder for the game. Use lowercase letters and hyphens in the name.
2. Put the game in the folder as one file with the name `index.html`.
3. Put a picture with the name `cover.svg` in the folder. Use a ratio of 4:3.
4. Add one entry for the game in `games.js`. Use one of the groups that are in the file.
5. Add the game to the table in this file.

The shelf gets new games and new versions when the tablet is online. To get them immediately, tap **Get updates** on the shelf.

## Rules

- Use only vanilla JavaScript, HTML and CSS.
- This repository is public. Do not put names, passwords or personal data in it.
