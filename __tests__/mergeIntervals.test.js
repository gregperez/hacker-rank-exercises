import { mergeIntervals } from "../src/mergeIntervals.js";
test("mergeIntervals", () => {
  expect(mergeIntervals([[1,3],[2,6],[8,10],[15,18]])).toEqual([[1,6],[8,10],[15,18]]);
  expect(mergeIntervals([[1,4],[4,5]])).toEqual([[1,5]]);
  expect(mergeIntervals([[1,2],[3,4]])).toEqual([[1,2],[3,4]]);
});
