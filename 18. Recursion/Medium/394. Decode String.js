
// Example 1:
// Input: s = "3[a]2[bc]"
// Output: "aaabcbc"

// Example 2:
// Input: s = "3[a2[c]]"
// Output: "accaccacc"

// Example 3:
// Input: s = "2[abc]3[cd]ef"
// Output: "abcabccdcdcdef"

/**
 * @param {string} s
 * @return {string}
 */

var decodeString = function (s) {
    let i = 0;

    function solve() {
        let result = '';

        while (i < s.length && s[i] !== ']') {
            let ch = s[i];

            if (ch >= '0' && ch <= '9') {
                let count = 0;

                while (i < s.length && s[i] >= '0' && s[i] <= '9') {
                    count = count * 10 + Number(s[i]);
                    i++;
                }

                i++; // skip '['

                let nested = solve();

                i++; // skip ']'

                result += nested.repeat(count);
            } else {
                result += ch;
                i++;
            }
        }

        return result;
    }

    return solve();
};

