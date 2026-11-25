/**
 * TREE
 *
 * Tree = Leaf | Node(int, Tree, Tree)
 *
 * @typedef {0} Leaf_Tag
 * @typedef {1} Node_Tag
 * @typedef {{tag: Leaf_Tag}} Leaf
 * @typedef {{tag: Node_Tag, v: number, l: Bin_Tree, r: Bin_Tree}} Node
 * @typedef {Leaf | Node} Bin_Tree
 */

/** @type {{L: Leaf_Tag, N: Node_Tag}} */
const Tree_Tag = Object.freeze({ L: 0, N: 1 });

/** @returns {Leaf} */
function makeLeaf() {
    return { tag: Tree_Tag.L };
}

/**
 * @param {Bin_Tree} l
 * @param {number} v
 * @param {Bin_Tree} r
 * @returns {Node}
 */
function makeNode(l, v, r) {
    return { tag: Tree_Tag.N, l, v, r };
}


/**
 * PATTERN STATE
 *
 * A pattern state describes which Trees are accepted.
 * Its Node case refers to two other pattern states.
 *
 * @typedef {Object} Pattern_State
 * @property {boolean} leaf
 * @property {{value: number|null, left: Pattern_State, right: Pattern_State}|null} node
 */

/**
 * MATCH RESULT
 *
 * @typedef {Object} Match_Result
 * @property {string} path
 * @property {Bin_Tree} matchedSubtree
 */


/** 
 * MATCH
 *
 * Does a tree satisfy a pattern state?
 *
 * @param {Pattern_State} state
 * @param {Bin_Tree} tree
 * @returns {boolean}
 */
function matchState(state, tree) {

    if (tree.tag === Tree_Tag.L)
        return state.leaf;

    if (tree.tag !== Tree_Tag.N)
        throw new TypeError("Invalid tree tag");

    const p = state.node;

    return p !== null &&
        (p.value === null || p.value === tree.v) &&
        matchState(p.left, tree.l) &&
        matchState(p.right, tree.r);
}
    

/**
 * SEARCH
 *
 * Find every subtree that matches a pattern.
 *
 * @param {Bin_Tree} root
 * @param {Pattern_State} state
 * @returns {Match_Result[]}
 */
function findAllMatches(root, state) {

    const results = [];

    /** @param {Bin_Tree} tree @param {string} path */
    function visit(tree, path) {

        if (matchState(state, tree))
            results.push({ path, matchedSubtree: tree });

        if (tree.tag === Tree_Tag.N) {
            visit(tree.l, path + "L");
            visit(tree.r, path + "R");
        }
    }

    visit(root, "");

    return results;
}


/**
 * INPUT TREE
 */

const tree = makeNode(
    makeNode(
        makeNode(makeLeaf(), 1, makeLeaf()),
        2,
        makeNode(makeLeaf(), 3, makeLeaf())
    ),
    4,
    makeNode(
        makeNode(makeLeaf(), 5, makeLeaf()),
        6,
        makeNode(makeLeaf(), 7, makeLeaf())
    )
);


/**
 * PATTERNS
 */

// Accepts every valid Tree.
const ANY_TREE = { leaf: true, node: null };  // pt

ANY_TREE.node = {
    value: null,
    left: ANY_TREE,
    right: ANY_TREE
};

// Accepts any internal Node.
const ANY_NODE = {
    leaf: false,
    node: { value: null, left: ANY_TREE, right: ANY_TREE }
};

// Accepts Nodes whose value is exactly 2.
const NODE_WITH_VALUE_2 = {
    leaf: false,
    node: { value: 2, left: ANY_TREE, right: ANY_TREE }
};


/**
 * EXECUTION
 */

const display = matches => matches.map(({ path, matchedSubtree }) => ({
    path: path || "root",
    value: matchedSubtree.v
}));

console.log("All Node Matches:", display(findAllMatches(tree, ANY_NODE)));

console.log("Nodes containing value 2:",
    display(findAllMatches(tree, NODE_WITH_VALUE_2))
);