import { isValid } from "../src/isValid.js";
test("isValid parentheses", () => {
  expect(isValid("()[]{}")).toBe(true);
  expect(isValid("(]")).toBe(false);
  expect(isValid("({[]})")).toBe(true);
  expect(isValid("(")).toBe(false);
});
