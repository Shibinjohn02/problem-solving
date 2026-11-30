
// Example 1:
// Input: expression = "2-1-1"
// Output: [0,2]
// Explanation:
// ((2-1)-1) = 0 
// (2-(1-1)) = 2

// Example 2:
// Input: expression = "2*3-4*5"
// Output: [-34,-14,-10,-10,10]
// Explanation:
// (2*(3-(4*5))) = -34 
// ((2*3)-(4*5)) = -14 
// ((2*(3-4))*5) = -10 
// (2*((3-4)*5)) = -10 
// (((2*3)-4)*5) = 10

/**
 * @param {string} expression
 * @return {number[]}
 */

var diffWaysToCompute = function (expression) {

    function solve(expression) {
        if (!/[+\-*/]/.test(expression)) {
            return [Number(expression)];
        }

        let result = [];

        for (let i = 0; i < expression.length; i++) {

            if (/[+\-*/]/.test(expression[i])) {

                let leftPart = expression.slice(0, i);
                let rightPart = expression.slice(i + 1);
                let operator = expression[i];

                let left = solve(leftPart);
                let right = solve(rightPart);

                for (let l of left) {
                    for (let r of right) {

                        if (operator === '+') result.push(l + r);
                        if (operator === '-') result.push(l - r);
                        if (operator === '*') result.push(l * r);
                    }
                }
            }
        }

        return result;
    }

    return solve(expression);
};
