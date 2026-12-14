
// Example 1:
// Input: n = 1
// Output: 5
// Explanation: The good numbers of length 1 are "0", "2", "4", "6", "8".

// Example 2:
// Input: n = 4
// Output: 400

// Example 3:
// Input: n = 50
// Output: 564908303

/**
 * @param {number} n
 * @return {number}
 */
var countGoodNumbers = function(n) {
    const MOD = 1000000007n;

    function power(base, exp) {
        if (exp === 0n) return 1n;

        let half = power(base, exp / 2n);
        let result = (half * half) % MOD;

        if (exp % 2n !== 0n) {
            result = (result * base) % MOD;
        }

        return result;
    }

    let evenPositions = (BigInt(n) + 1n) / 2n;
    let oddPositions = BigInt(n) / 2n;

    let evenWays = power(5n, evenPositions);
    let oddWays = power(4n, oddPositions);

    return Number((evenWays * oddWays) % MOD);
};
