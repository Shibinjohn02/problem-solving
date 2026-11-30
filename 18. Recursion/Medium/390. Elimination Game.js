
// Example 1:
// Input: n = 9
// Output: 6
// Explanation:
// arr = [1, 2, 3, 4, 5, 6, 7, 8, 9]
// arr = [2, 4, 6, 8]
// arr = [2, 6]
// arr = [6]

// Example 2:
// Input: n = 1
// Output: 1

/**
 * @param {number} n
 * @return {number}
 */


var lastRemaining = function (n) {
    function solve(n) {
        if (n === 1) {
            return 1;
        }

        return 2 * (Math.floor(n / 2) + 1 - solve(Math.floor(n / 2)));
    }

    return solve(n);
};
