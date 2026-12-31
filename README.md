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
| Air hockey | `air-hockey/` | 1 or 2 |
| Four in a row | `four-in-a-row/` | 1 or 2 |
| Brick breaker | `brick-breaker/` | 1 |
| Memory pairs | `memory-pairs/` | 1 to 4 |
| Octopus Vs Giraffe | `octopus-vs-giraffe/` | 1 |
| Gravity Golf | `gravity-golf/` | 1 |

Octopus Vs Giraffe uses 3D graphics. On a touchscreen, it starts with fast graphics. To change this, tap **Graphics: fast** on the first screen.

## Add a game

1. Make a folder for the game. Use lowercase letters and hyphens in the name.
2. Put the game in the folder as one file with the name `index.html`.
3. Put a picture with the name `cover.svg` in the folder. Use a ratio of 4:3.
4. Add one entry for the game in `games.js`.
5. Add the game to the table in this file.

The shelf gets new games and new versions when the tablet is online. To get them immediately, tap **Get updates** on the shelf.

## Rules

- Use only vanilla JavaScript, HTML and CSS.
- This repository is public. Do not put names, passwords or personal data in it.
