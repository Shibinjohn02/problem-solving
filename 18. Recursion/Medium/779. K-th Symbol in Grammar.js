
// Example 1:
// Input: n = 1, k = 1
// Output: 0
// Explanation: row 1: 0

// Example 2:
// Input: n = 2, k = 1
// Output: 0
// Explanation: 
// row 1: 0
// row 2: 01

// Example 3:
// Input: n = 2, k = 2
// Output: 1
// Explanation: 
// row 1: 0
// row 2: 01

/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
var kthGrammar = function (n, k) {
    if (n === 1) return 0;

    let mid = Math.pow(2, n - 2);

    if (k <= mid) {
        return kthGrammar(n - 1, k);
    }

    return 1 - kthGrammar(n - 1, k - mid);
};
