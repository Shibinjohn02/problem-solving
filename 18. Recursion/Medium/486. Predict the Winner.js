
// Example 1:
// Input: nums = [1,5,2]
// Output: false
// Explanation:
// Player 1 must open by taking either 1 or 2, and both choices lead to the same result.
// If Player 1 takes 1, the array becomes [5,2]. Player 2 takes 5, leaving 2 for Player 1.
// If Player 1 takes 2, the array becomes [1,5]. Player 2 takes 5, leaving 1 for Player 1.
// Either way, Player 1 finishes with 1 + 2 = 3 and Player 2 finishes with 5. Player 1 can never win, so return false.

// Example 2:
// Input: nums = [1,5,233,7]
// Output: true
// Explanation:
// Player 1 first takes 1, leaving [5,233,7]. Player 2 must then choose between 5 and 7, and no matter which number Player 2 chooses, Player 1 can take 233 on the next turn.
// Player 1 finishes with a higher score (234) than Player 2 (12), so return true.

/**
 * @param {number[]} nums
 * @return {boolean}
 */
var predictTheWinner = function (nums) {

    function solve(nums, turn) {
        if (nums.length === 1) {
            return turn === "player1" ? nums[0] : -nums[0];
        }

        if (turn === "player1") {
            let p1ChoseFirst = nums[0] + solve(nums.slice(1), "player2");
            let p1ChoseLast = nums[nums.length - 1] + solve(nums.slice(0, -1), "player2");

            return Math.max(p1ChoseFirst, p1ChoseLast);

        } else {
            let p2ChoseFirst = -nums[0] + solve(nums.slice(1), "player1");
            let p2ChoseLast = -nums[nums.length - 1] + solve(nums.slice(0, -1), "player1");

            return Math.min(p2ChoseFirst, p2ChoseLast);
        }
    }

    return solve(nums, "player1") >= 0;
};