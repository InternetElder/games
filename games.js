// The list of games. The shelf page and the service worker both read it.
// To add a game: make a folder with an index.html and a cover.svg, then add one entry here.
self.GAMES = [
  { folder: 'air-hockey', name: 'Air hockey', detail: '1 or 2 players' },
  { folder: 'four-in-a-row', name: 'Four in a row', detail: '1 or 2 players' },
  { folder: 'brick-breaker', name: 'Brick breaker', detail: '1 player' },
  { folder: 'memory-pairs', name: 'Memory pairs', detail: '1 to 4 players' },
  { folder: 'octopus-vs-giraffe', name: 'Octopus Vs Giraffe', detail: '1 player, 3D' },
  { folder: 'gravity-golf', name: 'Gravity Golf', detail: '1 player, course editor' }
];
