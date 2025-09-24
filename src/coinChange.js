export function coinChange(coins, amount) {
  const INF = 1e9;
  const dp = Array(amount + 1).fill(INF);
  dp[0] = 0;
  for (const c of coins) {
    for (let x = c; x <= amount; x++) {
      dp[x] = Math.min(dp[x], dp[x - c] + 1);
    }
  }
  return dp[amount] >= INF ? -1 : dp[amount];
}
