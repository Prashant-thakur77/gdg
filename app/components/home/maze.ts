/**
 * Builds a perfect maze (recursive backtracker) and its solution as SVG path data.
 * Seeded, so server and client always agree and the maze never changes between builds.
 */
export function buildMaze(cols: number, rows: number, seed = 7, cell = 20) {
  let s = seed >>> 0;
  // mulberry32
  const rand = () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  const at = (x: number, y: number) => y * cols + x;
  const rightWall = new Array<boolean>(cols * rows).fill(true);
  const bottomWall = new Array<boolean>(cols * rows).fill(true);
  const seen = new Array<boolean>(cols * rows).fill(false);

  const stack: [number, number][] = [[0, 0]];
  seen[0] = true;
  while (stack.length) {
    const [x, y] = stack[stack.length - 1];
    const options = (
      [
        [x + 1, y],
        [x - 1, y],
        [x, y + 1],
        [x, y - 1],
      ] as [number, number][]
    ).filter(([nx, ny]) => nx >= 0 && ny >= 0 && nx < cols && ny < rows && !seen[at(nx, ny)]);
    if (!options.length) {
      stack.pop();
      continue;
    }
    const [nx, ny] = options[Math.floor(rand() * options.length)];
    if (nx > x) rightWall[at(x, y)] = false;
    else if (nx < x) rightWall[at(nx, ny)] = false;
    else if (ny > y) bottomWall[at(x, y)] = false;
    else bottomWall[at(nx, ny)] = false;
    seen[at(nx, ny)] = true;
    stack.push([nx, ny]);
  }

  const W = cols * cell;
  const H = rows * cell;

  // Walls: top + left border (entrance gap at top-left on the left edge), then each cell's right/bottom
  let walls = `M0 0H${W}M0 ${cell}V${H}`;
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const isExit = x === cols - 1 && y === rows - 1;
      if (rightWall[at(x, y)] && !isExit) walls += `M${(x + 1) * cell} ${y * cell}v${cell}`;
      if (bottomWall[at(x, y)]) walls += `M${x * cell} ${(y + 1) * cell}h${cell}`;
    }
  }

  // Solution: BFS from top-left to bottom-right through open passages
  const prev = new Array<number>(cols * rows).fill(-1);
  const queue = [0];
  prev[0] = 0;
  while (queue.length) {
    const i = queue.shift()!;
    const x = i % cols;
    const y = Math.floor(i / cols);
    const next: number[] = [];
    if (x < cols - 1 && !rightWall[i]) next.push(at(x + 1, y));
    if (x > 0 && !rightWall[at(x - 1, y)]) next.push(at(x - 1, y));
    if (y < rows - 1 && !bottomWall[i]) next.push(at(x, y + 1));
    if (y > 0 && !bottomWall[at(x, y - 1)]) next.push(at(x, y - 1));
    for (const n of next) {
      if (prev[n] !== -1) continue;
      prev[n] = i;
      queue.push(n);
    }
  }
  const pathCells: number[] = [];
  for (let i = at(cols - 1, rows - 1); ; i = prev[i]) {
    pathCells.unshift(i);
    if (i === 0) break;
  }
  const half = cell / 2;
  let solution = `M0 ${half}`;
  for (const i of pathCells) solution += `L${(i % cols) * cell + half} ${Math.floor(i / cols) * cell + half}`;
  solution += `L${W} ${H - half}`;

  return { walls, solution, width: W, height: H };
}
