
// Example 1:
// Input: s = "aa", p = "a"
// Output: false
// Explanation: "a" does not match the entire string "aa".

// Example 2:
// Input: s = "aa", p = "a*"
// Output: true
// Explanation: '*' means zero or more of the preceding element, 'a'. Therefore, by repeating 'a' once, it becomes "aa".

// Example 3:
// Input: s = "ab", p = ".*"
// Output: true
// Explanation: ".*" means "zero or more (*) of any character (.)".

// Example 4:
// Input: s = "mississippi", p = "mis*is*p*."
// Output: false

// Example 5:
// Input: s = "aaa". p = "ab*a*c*a"
// Output: true

/*
s = "aab"
p = "a*b"

             a*
          /   |   \
       Zero  One   Two
        |     |     |
       aab    ab     b
        |     |     |
        b     b      b
*/

/**
 * @param {string} s
 * @param {string} p
 * @return {boolean}
 */
var isMatch = function (s, p) {

    function solve(s, p) {
        if (s === '' && p === '') return true;
        if (p === '') return false;

        let nextP = p[1] === '*' ? p.slice(2) : p.slice(1);

        if (p[1] === '*') {
            let skip = solve(s, nextP);

            let take = false;
            if (s !== '' && (s[0] === p[0] || p[0] === '.')) {
                take = solve(s.slice(1), p);
            }

            return skip || take;
        }

        if (s !== '' && (s[0] === p[0] || p[0] === '.')) {
            return solve(s.slice(1), nextP);
        }

        return false;
    }

    return solve(s, p);
};
