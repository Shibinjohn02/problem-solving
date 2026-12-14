
// Example 1:
// Input: s = "aa", p = "a"
// Output: false
// Explanation: "a" does not match the entire string "aa".

// Example 2:
// Input: s = "aa", p = "*"
// Output: true
// Explanation: '*' matches any sequence.

// Example 3:
// Input: s = "cb", p = "?a"
// Output: false
// Explanation: '?' matches 'c', but the second letter is 'a', which does not match 'b'.

// Example 4:
// Input: s = "mississippi", p = "mis*is*p*."
// Output: false

// Example 5:
// Input: s = "axbyb", p = "a*b"
// Output: true

/*
Input: s = "ab", p = "a*"

| Call | Input (i, j) | Action                                                              | Status            |
| ---- | ------------ | ------------------------------------------------------------------- | ----------------- |
| 1    | (0, 0)       | `s[0] === p[0]` → `a === a`, calls `solve(1, 1)`                    | Pause             |
| 2    | (1, 1)       | `p[j] === '*'` → calls `solve(1, 2)`                                | Pause             |
| 3    | (1, 2)       | `j === p.length` → returns `false`                                  | Complete → Call 2 |
| 2    | (1, 1)       | `skip = false`, now take → calls `solve(2, 1)`                      | Pause             |
| 4    | (2, 1)       | `p[j] === '*'` → skip, calls `solve(2, 2)`                          | Pause             |
| 5    | (2, 2)       | `i === s.length && j === p.length` → returns `true`                 | Complete → Call 4 |
| 4    | (2, 1)       | `skip = true`, `i < s.length` → false, take skipped; returns `true` | Complete → Call 2 |
| 2    | (1, 1)       | `skip = false`, `take = true` → returns `true`                      | Complete → Call 1 |
| 1    | (0, 0)       | Child returned `true` → returns `true`                              | Complete          |

Final result: true
*/

/**
 * @param {string} s
 * @param {string} p
 * @return {boolean}
 */

var isMatch = function (s, p) {
    p = p.replace(/\*+/g, '*');

    let memo = Array.from(
        { length: s.length + 1 },
        () => Array(p.length + 1)
    );

    function solve(i, j) {
        if (memo[i][j] !== undefined) return memo[i][j];

        if (i === s.length && j === p.length) return true;
        if (j === p.length) return false;

        let result;

        if (p[j] === '*') {
            let skip = solve(i, j + 1);

            let take = false;

            if (i < s.length) {
                take = solve(i + 1, j);
            }

            result = skip || take;
        }
        else if (i < s.length && (s[i] === p[j] || p[j] === '?')) {
            result = solve(i + 1, j + 1);
        }
        else {
            result = false;
        }

        memo[i][j] = result;
        return result;
    }

    return solve(0, 0);
};