export function groupAnagrams(strs) {
  const map = new Map();
  for (const s of strs) {
    const keyArr = Array(26).fill(0);
    for (const ch of s) keyArr[ch.charCodeAt(0) - 97]++;
    const key = keyArr.join('#');
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(s);
  }
  return Array.from(map.values());
}
