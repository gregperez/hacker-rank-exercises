export function mergeIntervals(intervals) {
  if (!intervals || intervals.length === 0) return [];
  intervals.sort((a,b) => a[0] - b[0]);
  const res = [intervals[0].slice()];
  for (let i = 1; i < intervals.length; i++) {
    const [s,e] = intervals[i];
    const last = res[res.length - 1];
    if (s <= last[1]) {
      last[1] = Math.max(last[1], e);
    } else {
      res.push([s,e]);
    }
  }
  return res;
}
