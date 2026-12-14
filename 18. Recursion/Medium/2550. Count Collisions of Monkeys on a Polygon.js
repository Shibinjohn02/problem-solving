
// Example 1:
// Input: n = 3
// Output: 6
// Explanation:
// There are 8 total possible movements.
// Two ways such that they collide at some point are:
// Monkey 1 moves in a clockwise direction; monkey 2 moves in an anticlockwise direction; monkey 3 moves in a clockwise direction. Monkeys 1 and 2 collide.
// Monkey 1 moves in an anticlockwise direction; monkey 2 moves in an anticlockwise direction; monkey 3 moves in a clockwise direction. Monkeys 1 and 3 collide.

// Example 2:
// Input: n = 4
// Output: 14

/**
 * @param {number} n
 * @return {number}
 */
var monkeyMove = function(n) {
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

    let result = power(2n, BigInt(n));

    return Number((result - 2n + MOD) % MOD);
};
