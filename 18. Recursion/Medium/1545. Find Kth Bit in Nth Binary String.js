
// Example 1:
// Input: n = 3, k = 1
// Output: "0"
// Explanation: S3 is "0111001".
// The 1st bit is "0".

// Example 2:
// Input: n = 4, k = 11
// Output: "1"
// Explanation: S4 is "011100110110001".
// The 11th bit is "1".

/**
 * @param {number} n
 * @param {number} k
 * @return {character}
 */

var findKthBit = function (n, k) {
    if (n === 1) return '0';

    let len = Math.pow(2, n) - 1;
    let mid = Math.ceil(len / 2);
    let ch;

    if (k === mid) {
        return '1';
    }
    else if (k < mid) {
        return findKthBit(n - 1, k);
    }
    else {
        ch = findKthBit(n - 1, len - k + 1);
    }

    return ch === '0' ? '1' : '0';
};