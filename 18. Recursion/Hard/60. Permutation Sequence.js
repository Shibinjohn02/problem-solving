
// Example 1:
// Input: n = 3, k = 3
// Output: "213"

// Example 2:
// Input: n = 4, k = 9
// Output: "2314"

// Example 3:
// Input: n = 3, k = 1
// Output: "123"

/*
Kth Permutation – Steps (n = 4, k = 14)
1. Calculate total permutations

4! = 24

2. Calculate group size

(4-1)! = 6

3. Find the group

14 - 1 = 13

13 / 6 = 2 remainder 1

Index 2 → Number 3.

4. Update k

14 - (2 × 6) = 2

5. Repeat for remaining numbers

Numbers: [1, 2, 4]

Required position: 2

2nd permutation = 142

6. Combine

3 + 142 = 3142
Answer: 3142
*/

/**
 * @param {number} n
 * @param {number} k
 * @return {string}
 */

var getPermutation = function (n, k) {

    function fact(n) {
        if (n <= 1) return 1;
        return n * fact(n - 1);
    }

    let numbers = Array.from({ length: n }, (_, i) => i + 1);
    let result = '';

    while (numbers.length > 0) {
        let groupSize = fact(numbers.length - 1);
        let group = Math.ceil(k / groupSize);

        result += numbers[group - 1];

        k = k - (group - 1) * groupSize;

        numbers.splice(group - 1, 1);
    }

    return result;
};