
// Example 1:
// Input: n = 7
// Output: [[0,0,0,null,null,0,0,null,null,0,0],[0,0,0,null,null,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,null,null,null,null,0,0],[0,0,0,0,0,null,null,0,0]]

// Example 2:
// Input: n = 5
// Output: [[0,0,0]]

/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {number} n
 * @return {TreeNode[]}
 */

var allPossibleFBT = function(n) {
    // Full Binary Tree always has odd number of nodes
    if (n % 2 === 0) return [];

    // Base case: only one possible tree with 1 node
    if (n === 1) {
        return [new TreeNode(0)];
    }

    const result = [];

    // Generate all valid splits
    for (let left = 1; left < n; left += 2) {
        const right = n - 1 - left;

        // Generate all possible left and right subtrees
        const leftTrees = allPossibleFBT(left);
        const rightTrees = allPossibleFBT(right);

        // Combine every left tree with every right tree
        for (const leftTree of leftTrees) {
            for (const rightTree of rightTrees) {
                const root = new TreeNode(0);

                root.left = leftTree;
                root.right = rightTree;

                result.push(root);
            }
        }
    }

    return result;
};
