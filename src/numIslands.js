export function numIslands(grid) {
  if (!grid || grid.length === 0) return 0;
  const R = grid.length;
  const C = grid[0].length;
  const g = grid.map(row => typeof row === 'string' ? row.split('') : row.slice());
  let count = 0;

  const dfs = (r,c) => {
    if (r<0 || c<0 || r>=R || c>=C || g[r][c] !== '1') return;
    g[r][c] = '0';
    dfs(r+1,c); dfs(r-1,c); dfs(r,c+1); dfs(r,c-1);
  };

  for (let r=0;r<R;r++) {
    for (let c=0;c<C;c++) {
      if (g[r][c] === '1') { count++; dfs(r,c); }
    }
  }
  return count;
}
