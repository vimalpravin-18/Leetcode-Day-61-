/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */

/**
 * @param {TreeNode} root
 * @return {number[][]}
 */
var levelOrder = function(root) {
    if (!root) return []; // If tree is empty
    
    let res = [];
    let queue = [root];
    
    while (queue.length > 0) {
        let levelSize = queue.length;
        let level = [];
        
        for (let i = 0; i < levelSize; i++) {
            let node = queue.shift(); // remove from front
            level.push(node.val);
            
            if (node.left) queue.push(node.left);
            if (node.right) queue.push(node.right);
        }
        
        res.push(level);
    }
    
    return res;
};
