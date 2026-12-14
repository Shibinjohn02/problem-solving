// Example 1:
// Input: nums = [3,1,6,8,4], target = 24
// Output: true
// Explanation: The subsets [3, 8] and [1, 6, 4] each have a product of 24. Hence, the output is true.

// Example 2:
// Input: nums = [2,5,3,7], target = 15
// Output: false
// Explanation: There is no way to partition nums into two non-empty disjoint subsets such that both subsets have a product of 15. Hence, the output is false.

/**
 * @param {number[]} nums
 * @param {number} target
 * @return {boolean}
 */

var checkEqualPartitions = function (nums, target) {
    let idx = 0;
    const t = BigInt(target);

    // Your original total product recursion
    function solve(index) {
        if (index === nums.length) {
            return BigInt(nums[index - 1]);
        }

        let num = solve(index + 1);

        return BigInt(nums[index]) * num;
    }

    let total = solve(idx);

    if (total !== t * t) return false;

    // New: partition recursion
    function partition(index, p1, p2, count1, count2) {
        if (index === nums.length) {
            return p1 === t && p2 === t &&
                   count1 > 0 && count2 > 0;
        }

        let num = BigInt(nums[index]);

        // Choice 1: Put current number in subset 1
        if (p1 * num <= t) {
            if (partition(index + 1, p1 * num, p2, count1 + 1, count2)) {
                return true;
            }
        }

        // Choice 2: Put current number in subset 2
        if (p2 * num <= t) {
            if (partition(index + 1, p1, p2 * num, count1, count2 + 1)) {
                return true;
            }
        }

        return false;
    }

    return partition(0, 1n, 1n, 0, 0);
};
