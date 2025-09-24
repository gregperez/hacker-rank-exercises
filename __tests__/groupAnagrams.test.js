import { groupAnagrams } from "../src/groupAnagrams.js";
function sortGroups(groups){
  return groups.map(g => g.sort()).sort((a,b) => a[0].localeCompare(b[0]));
}
test("groupAnagrams", () => {
  const out = groupAnagrams(["eat","tea","tan","ate","nat","bat"]);
  expect(sortGroups(out)).toEqual(sortGroups([["eat","tea","ate"],["tan","nat"],["bat"]]));
  expect(groupAnagrams([])).toEqual([]);
  expect(groupAnagrams([""])).toEqual([[""]]);
  expect(groupAnagrams(["a"])).toEqual([["a"]]);
});
