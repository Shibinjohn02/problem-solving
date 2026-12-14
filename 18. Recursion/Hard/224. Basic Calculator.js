
// Example 1:
// Input: s = "1 + 1"
// Output: 2

// Example 2:
// Input: s = " 2-1 + 2 "
// Output: 3

// Example 3:
// Input: s = "(1+(4+5+2)-3)+(6+8)"
// Output: 23

/*
Input: `1-(2+(3-4))`

### Forward direction — Complete trace

| Call | Input / Current state                              | Action                               | Status            |
| ---- | -------------------------------------------------- | ------------------------------------ | ----------------- |
| 1    | `i=0, char='1', result=0, num=0, sign=1`           | `num = 1`                            | Continue          |
| 1    | `i=1, char='-', result=0, num=1, sign=1`           | `result = 1`, `num = 0`, `sign = -1` | Continue          |
| 1    | `i=2, char='('`                                    | `i++`, calls `solve()` → Call 2      | Pause             |
| 2    | `i=3, char='2', result=0, num=0, sign=1`           | `num = 2`                            | Continue          |
| 2    | `i=4, char='+', result=0, num=2, sign=1`           | `result = 2`, `num = 0`, `sign = 1`  | Continue          |
| 2    | `i=5, char='('`                                    | `i++`, calls `solve()` → Call 3      | Pause             |
| 3    | `i=6, char='3', result=0, num=0, sign=1`           | `num = 3`                            | Continue          |
| 3    | `i=7, char='-', result=0, num=3, sign=1`           | `result = 3`, `num = 0`, `sign = -1` | Continue          |
| 3    | `i=8, char='4', result=3, num=0, sign=-1`          | `num = 4`                            | Continue          |
| 3    | `i=9, char=')', result=3, num=4, sign=-1`          | `result = -1`, returns `-1`          | Complete → Call 2 |
| 2    | `i=10, child returned -1, result=2, num=0, sign=1` | `num = -1`                           | Continue          |
| 2    | `i=11, char=')', result=2, num=-1, sign=1`         | `result = 1`, returns `1`            | Complete → Call 1 |
| 1    | `i=12, child returned 1, result=1, num=0, sign=-1` | `num = 1`                            | Continue          |
| 1    | `i=13, end of string, result=1, num=1, sign=-1`    | `return result + sign  num = 0`      | Complete          |

Final result: 0

### Reverse direction

| Call | Input              | Child return | Current action                       | Returns       |
| ---- | ------------------ | ------------ | ------------------------------------ | ------------- |
| 3    | `3-4`, `i=9`       | —            | `result = 3 + (-1 × 4) = -1`         | `-1` → Call 2 |
| 2    | `i=10`             | `-1`         | `num = -1`                           | Continue      |
| 2    | `i=11`, `char=')'` | —            | `result = 2 + (1 × -1) = 1`          | `1` → Call 1  |
| 1    | `i=12`             | `1`          | `num = 1`                            | Continue      |
| 1    | End of string      | —            | `result + sign × num = 1 + (-1 × 1)` | `0`           |

*/

/**
 * @param {string} s
 * @return {number}
 */

var calculate = function (s) {
    let i = 0;

    function solve() {
        let result = 0;
        let num = 0;
        let sign = 1;

        while (i < s.length) {
            let char = s[i];

            if (/\d/.test(char)) {
                num = num * 10 + Number(char);
            }
            else if (char === '+') {
                result += sign * num;
                num = 0;
                sign = 1;
            }
            else if (char === '-') {
                result += sign * num;
                num = 0;
                sign = -1;
            }
            else if (char === '(') {
                i++;
                num = solve();
            }
            else if (char === ')') {
                result += sign * num;
                return result;
            }

            i++;
        }

        return result + sign * num;
    }

    return solve();
};
