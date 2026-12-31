// The list of games. The shelf page and the service worker both read it.
// To add a game: make a folder with an index.html and a cover.svg, then add one entry here.
// The shelf makes one button for each group.
self.GAMES = [
  { folder: 'octopus-vs-giraffe-2d', name: 'Octopus Vs Giraffe', detail: '1 player', group: 'Arcade' },
  { folder: 'air-hockey', name: 'Air hockey', detail: '1 or 2 players', group: 'Arcade' },
  { folder: 'brick-breaker', name: 'Brick breaker', detail: '1 player', group: 'Arcade' },
  { folder: 'gravity-golf', name: 'Gravity Golf', detail: '1 player, course editor', group: 'Arcade' },
  { folder: 'octopus-vs-giraffe', name: 'Octopus Vs Giraffe 3D', detail: '1 player, newer devices', group: 'Arcade' },
  { folder: 'falling-bricks', name: 'Falling bricks', detail: '1 player', group: 'Puzzles' },
  { folder: 'block-fit', name: 'Block fit', detail: '1 player', group: 'Puzzles' },
  { folder: 'sliding-tiles', name: 'Sliding tiles', detail: '1 player', group: 'Puzzles' },
  { folder: 'double-up', name: 'Double up', detail: '1 player', group: 'Puzzles' },
  { folder: 'crab-finder', name: 'Crab finder', detail: '1 player', group: 'Puzzles' },
  { folder: 'shell-swap', name: 'Shell swap', detail: '1 player', group: 'Puzzles' },
  { folder: 'sudoku', name: 'Sudoku', detail: '1 player', group: 'Puzzles' },
  { folder: 'pipe-turner', name: 'Pipe turner', detail: '1 player', group: 'Puzzles' },
  { folder: 'lights-off', name: 'Lights off', detail: '1 player', group: 'Puzzles' },
  { folder: 'word-guess', name: 'Word guess', detail: '1 player', group: 'Words' },
  { folder: 'four-in-a-row', name: 'Four in a row', detail: '1 or 2 players', group: 'Board games' },
  { folder: 'dots-and-boxes', name: 'Dots and boxes', detail: '1 or 2 players', group: 'Board games' },
  { folder: 'draughts', name: 'Draughts', detail: '1 or 2 players', group: 'Board games' },
  { folder: 'flip-discs', name: 'Flip discs', detail: '1 or 2 players', group: 'Board games' },
  { folder: 'big-noughts', name: 'Big noughts', detail: '1 or 2 players', group: 'Board games' },
  { folder: 'seed-bowls', name: 'Seed bowls', detail: '1 or 2 players', group: 'Board games' },
  { folder: 'memory-pairs', name: 'Memory pairs', detail: '1 to 4 players', group: 'Cards' }
];
