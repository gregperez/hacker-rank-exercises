import { numIslands } from "../src/numIslands.js";
test("numIslands", () => {
  const grid = [
    "11000",
    "11000",
    "00100",
    "00011"
  ];
  expect(numIslands(grid)).toBe(3);
  expect(numIslands([])).toBe(0);
  expect(numIslands(["0"])).toBe(0);
  expect(numIslands(["1"])).toBe(1);
});
