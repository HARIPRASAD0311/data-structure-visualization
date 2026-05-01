/* ===========================
   problems.js — 5 DFS Problems
   =========================== */

const PROBLEMS = [
  {
    id: 1,
    title: "Problem 1 — Simple Linear Chain",
    desc: "A simple 4-node graph where nodes are connected in a chain: 0→1→2→3. DFS visits each node one by one without any backtracking. Good for beginners.",
    nodes: ["0","1","2","3"],
    mat: [
      [0,1,0,0],
      [1,0,1,0],
      [0,1,0,1],
      [0,0,1,0]
    ],
    positions: [
      {cx:50,  cy:130},
      {cx:140, cy:130},
      {cx:230, cy:130},
      {cx:310, cy:130}
    ],
    edges: [[0,1],[1,2],[2,3]],
    startNode: 0,
    steps: [
      { cur:-1, check:null, row:-1, vis:[], stack:[], msg:"Start DFS from node 0. The matrix has 4 nodes: 0, 1, 2, 3." },
      { cur:0, check:null, row:0, vis:[0], stack:[0], msg:"Visit node 0. Mark as visited. Now scan row 0 to find neighbours." },
      { cur:0, check:[0,0], row:0, vis:[0], stack:[0], msg:"Row 0, Col 0 → value is 0. No self-loop. Skip." },
      { cur:0, check:[0,1], row:0, vis:[0], stack:[0], msg:"Row 0, Col 1 → value is 1! Node 1 is a neighbour. Not visited → go deep!" },
      { cur:1, check:null, row:1, vis:[0,1], stack:[0,1], msg:"Visit node 1. Mark as visited. Scan row 1." },
      { cur:1, check:[1,0], row:1, vis:[0,1], stack:[0,1], msg:"Row 1, Col 0 → value is 1, but node 0 already visited. Skip." },
      { cur:1, check:[1,1], row:1, vis:[0,1], stack:[0,1], msg:"Row 1, Col 1 → value is 0. Skip." },
      { cur:1, check:[1,2], row:1, vis:[0,1], stack:[0,1], msg:"Row 1, Col 2 → value is 1! Node 2 is a neighbour. Not visited → go deep!" },
      { cur:2, check:null, row:2, vis:[0,1,2], stack:[0,1,2], msg:"Visit node 2. Mark as visited. Scan row 2." },
      { cur:2, check:[2,1], row:2, vis:[0,1,2], stack:[0,1,2], msg:"Row 2, Col 1 → value is 1, already visited. Skip." },
      { cur:2, check:[2,3], row:2, vis:[0,1,2], stack:[0,1,2], msg:"Row 2, Col 3 → value is 1! Node 3 is a neighbour. Not visited → go deep!" },
      { cur:3, check:null, row:3, vis:[0,1,2,3], stack:[0,1,2,3], msg:"Visit node 3. Scan row 3. All neighbours already visited or 0." },
      { cur:-1, check:null, row:-1, vis:[0,1,2,3], stack:[], msg:"DFS complete! Visited: 0 → 1 → 2 → 3. It followed the chain all the way deep." }
    ]
  },

  {
    id: 2,
    title: "Problem 2 — Tree-shaped Graph (5 nodes)",
    desc: "A tree with node 0 as root. It has two branches: 0→1→3 and 0→2→4. DFS explores the left branch completely before moving to the right branch.",
    nodes: ["0","1","2","3","4"],
    mat: [
      [0,1,1,0,0],
      [1,0,0,1,0],
      [1,0,0,0,1],
      [0,1,0,0,0],
      [0,0,1,0,0]
    ],
    positions: [
      {cx:160, cy:30},
      {cx:80,  cy:110},
      {cx:240, cy:110},
      {cx:50,  cy:200},
      {cx:240, cy:200}
    ],
    edges: [[0,1],[0,2],[1,3],[2,4]],
    startNode: 0,
    steps: [
      { cur:-1, check:null, row:-1, vis:[], stack:[], msg:"Start DFS from node 0. This graph looks like a tree with 2 branches." },
      { cur:0, check:null, row:0, vis:[0], stack:[0], msg:"Visit node 0 (root). Scan row 0 for neighbours." },
      { cur:0, check:[0,1], row:0, vis:[0], stack:[0], msg:"Row 0, Col 1 → value is 1! Node 1 found. Go deep into left branch!" },
      { cur:1, check:null, row:1, vis:[0,1], stack:[0,1], msg:"Visit node 1. Scan row 1." },
      { cur:1, check:[1,0], row:1, vis:[0,1], stack:[0,1], msg:"Row 1, Col 0 → value is 1, but node 0 already visited. Skip." },
      { cur:1, check:[1,3], row:1, vis:[0,1], stack:[0,1], msg:"Row 1, Col 3 → value is 1! Node 3 not visited. Go deeper!" },
      { cur:3, check:null, row:3, vis:[0,1,3], stack:[0,1,3], msg:"Visit node 3. Scan row 3. Only neighbour is node 1 which is visited. Dead end!" },
      { cur:1, check:null, row:1, vis:[0,1,3], stack:[0,1], msg:"Backtrack to node 1. No more unvisited neighbours. Backtrack to node 0." },
      { cur:0, check:[0,2], row:0, vis:[0,1,3], stack:[0], msg:"Back at node 0. Row 0, Col 2 → value is 1! Node 2 not visited. Go right branch!" },
      { cur:2, check:null, row:2, vis:[0,1,3,2], stack:[0,2], msg:"Visit node 2. Scan row 2." },
      { cur:2, check:[2,0], row:2, vis:[0,1,3,2], stack:[0,2], msg:"Row 2, Col 0 → visited. Skip. Col 4 → value is 1! Node 4 not visited. Go deep!" },
      { cur:4, check:null, row:4, vis:[0,1,3,2,4], stack:[0,2,4], msg:"Visit node 4. Scan row 4. Only neighbour is node 2 which is visited. Dead end!" },
      { cur:-1, check:null, row:-1, vis:[0,1,3,2,4], stack:[], msg:"DFS complete! Visited: 0 → 1 → 3 → 2 → 4. Left branch first, then right." }
    ]
  },

  {
    id: 3,
    title: "Problem 3 — Graph with a Cycle (5 nodes)",
    desc: "This graph has a cycle: 0→1→2→3→0. DFS must use the visited[] array to detect the cycle and not loop forever. Watch how it skips already-visited nodes.",
    nodes: ["0","1","2","3","4"],
    mat: [
      [0,1,0,1,0],
      [1,0,1,0,0],
      [0,1,0,1,1],
      [1,0,1,0,0],
      [0,0,1,0,0]
    ],
    positions: [
      {cx:80,  cy:80},
      {cx:240, cy:80},
      {cx:240, cy:185},
      {cx:80,  cy:185},
      {cx:300, cy:240}
    ],
    edges: [[0,1],[1,2],[2,3],[3,0],[2,4]],
    startNode: 0,
    steps: [
      { cur:-1, check:null, row:-1, vis:[], stack:[], msg:"Start DFS from node 0. This graph has a cycle: 0-1-2-3-0. The visited[] array prevents infinite loops!" },
      { cur:0, check:null, row:0, vis:[0], stack:[0], msg:"Visit node 0. Scan row 0." },
      { cur:0, check:[0,1], row:0, vis:[0], stack:[0], msg:"Row 0, Col 1 → value is 1! Node 1 not visited → go deep!" },
      { cur:1, check:null, row:1, vis:[0,1], stack:[0,1], msg:"Visit node 1. Scan row 1." },
      { cur:1, check:[1,0], row:1, vis:[0,1], stack:[0,1], msg:"Row 1, Col 0 → value is 1, but node 0 already VISITED! Skip. (Cycle detected!)" },
      { cur:1, check:[1,2], row:1, vis:[0,1], stack:[0,1], msg:"Row 1, Col 2 → value is 1! Node 2 not visited → go deep!" },
      { cur:2, check:null, row:2, vis:[0,1,2], stack:[0,1,2], msg:"Visit node 2. Scan row 2." },
      { cur:2, check:[2,1], row:2, vis:[0,1,2], stack:[0,1,2], msg:"Row 2, Col 1 → value is 1, already visited. Skip." },
      { cur:2, check:[2,3], row:2, vis:[0,1,2], stack:[0,1,2], msg:"Row 2, Col 3 → value is 1! Node 3 not visited → go deep!" },
      { cur:3, check:null, row:3, vis:[0,1,2,3], stack:[0,1,2,3], msg:"Visit node 3. Scan row 3." },
      { cur:3, check:[3,0], row:3, vis:[0,1,2,3], stack:[0,1,2,3], msg:"Row 3, Col 0 → value is 1, but node 0 already visited! (Cycle: 3→0 detected!) Skip." },
      { cur:3, check:[3,2], row:3, vis:[0,1,2,3], stack:[0,1,2,3], msg:"Row 3, Col 2 → value is 1, already visited. No unvisited neighbours. Backtrack!" },
      { cur:2, check:[2,4], row:2, vis:[0,1,2,3], stack:[0,1,2], msg:"Back at node 2. Col 4 → value is 1! Node 4 not visited → go deep!" },
      { cur:4, check:null, row:4, vis:[0,1,2,3,4], stack:[0,1,2,4], msg:"Visit node 4. Scan row 4. Node 2 is the only neighbour — already visited. Done!" },
      { cur:-1, check:null, row:-1, vis:[0,1,2,3,4], stack:[], msg:"DFS complete! Visited: 0→1→2→3→4. The visited[] array successfully handled the cycle." }
    ]
  },

  {
    id: 4,
    title: "Problem 4 — Disconnected Graph (6 nodes)",
    desc: "The graph has two separate components: {0,1,2} and {3,4,5}. DFS from node 0 can only reach nodes 0, 1, 2. Nodes 3, 4, 5 are unreachable from node 0.",
    nodes: ["0","1","2","3","4","5"],
    mat: [
      [0,1,1,0,0,0],
      [1,0,1,0,0,0],
      [1,1,0,0,0,0],
      [0,0,0,0,1,1],
      [0,0,0,1,0,1],
      [0,0,0,1,1,0]
    ],
    positions: [
      {cx:60,  cy:80},
      {cx:160, cy:40},
      {cx:160, cy:140},
      {cx:220, cy:80},
      {cx:280, cy:40},
      {cx:280, cy:140}
    ],
    edges: [[0,1],[0,2],[1,2],[3,4],[3,5],[4,5]],
    startNode: 0,
    steps: [
      { cur:-1, check:null, row:-1, vis:[], stack:[], msg:"Start DFS from node 0. This graph has 2 separate components. DFS can only reach the component of node 0." },
      { cur:0, check:null, row:0, vis:[0], stack:[0], msg:"Visit node 0. Scan row 0." },
      { cur:0, check:[0,1], row:0, vis:[0], stack:[0], msg:"Row 0, Col 1 → value is 1! Node 1 not visited → go deep!" },
      { cur:1, check:null, row:1, vis:[0,1], stack:[0,1], msg:"Visit node 1. Scan row 1." },
      { cur:1, check:[1,0], row:1, vis:[0,1], stack:[0,1], msg:"Row 1, Col 0 → visited. Skip." },
      { cur:1, check:[1,2], row:1, vis:[0,1], stack:[0,1], msg:"Row 1, Col 2 → value is 1! Node 2 not visited → go deep!" },
      { cur:2, check:null, row:2, vis:[0,1,2], stack:[0,1,2], msg:"Visit node 2. Scan row 2." },
      { cur:2, check:[2,0], row:2, vis:[0,1,2], stack:[0,1,2], msg:"Row 2, Col 0 → visited. Col 1 → visited. No unvisited neighbours. Backtrack!" },
      { cur:1, check:null, row:1, vis:[0,1,2], stack:[0,1], msg:"Back at node 1. Remaining cols all 0 or visited. Backtrack to node 0." },
      { cur:0, check:[0,2], row:0, vis:[0,1,2], stack:[0], msg:"Back at node 0. Col 2 → value is 1, but node 2 already visited. No more neighbours." },
      { cur:-1, check:null, row:-1, vis:[0,1,2], stack:[], msg:"DFS from node 0 is complete! Visited: 0→1→2. Nodes 3, 4, 5 are UNREACHABLE from node 0 (disconnected component)." }
    ]
  },

  {
    id: 5,
    title: "Problem 5 — Complex Graph (6 nodes)",
    desc: "A dense graph with multiple paths and back-edges. DFS must choose carefully. Multiple routes exist but DFS always goes as deep as possible before backtracking.",
    nodes: ["0","1","2","3","4","5"],
    mat: [
      [0,1,1,0,0,0],
      [1,0,0,1,1,0],
      [1,0,0,0,0,1],
      [0,1,0,0,1,0],
      [0,1,0,1,0,1],
      [0,0,1,0,1,0]
    ],
    positions: [
      {cx:160, cy:30},
      {cx:60,  cy:110},
      {cx:265, cy:110},
      {cx:60,  cy:200},
      {cx:160, cy:200},
      {cx:265, cy:200}
    ],
    edges: [[0,1],[0,2],[1,3],[1,4],[2,5],[3,4],[4,5]],
    startNode: 0,
    steps: [
      { cur:-1, check:null, row:-1, vis:[], stack:[], msg:"Start DFS from node 0. This is a complex graph with 6 nodes and many edges. Watch carefully!" },
      { cur:0, check:null, row:0, vis:[0], stack:[0], msg:"Visit node 0. Scan row 0 for neighbours." },
      { cur:0, check:[0,1], row:0, vis:[0], stack:[0], msg:"Row 0, Col 1 → value is 1! Node 1 not visited → go deep!" },
      { cur:1, check:null, row:1, vis:[0,1], stack:[0,1], msg:"Visit node 1. Scan row 1." },
      { cur:1, check:[1,0], row:1, vis:[0,1], stack:[0,1], msg:"Row 1, Col 0 → visited. Skip." },
      { cur:1, check:[1,3], row:1, vis:[0,1], stack:[0,1], msg:"Row 1, Col 3 → value is 1! Node 3 not visited → go deep!" },
      { cur:3, check:null, row:3, vis:[0,1,3], stack:[0,1,3], msg:"Visit node 3. Scan row 3." },
      { cur:3, check:[3,1], row:3, vis:[0,1,3], stack:[0,1,3], msg:"Row 3, Col 1 → visited. Skip." },
      { cur:3, check:[3,4], row:3, vis:[0,1,3], stack:[0,1,3], msg:"Row 3, Col 4 → value is 1! Node 4 not visited → go deep!" },
      { cur:4, check:null, row:4, vis:[0,1,3,4], stack:[0,1,3,4], msg:"Visit node 4. Scan row 4." },
      { cur:4, check:[4,1], row:4, vis:[0,1,3,4], stack:[0,1,3,4], msg:"Row 4, Col 1 → visited. Skip. Col 3 → visited. Skip." },
      { cur:4, check:[4,5], row:4, vis:[0,1,3,4], stack:[0,1,3,4], msg:"Row 4, Col 5 → value is 1! Node 5 not visited → go deep!" },
      { cur:5, check:null, row:5, vis:[0,1,3,4,5], stack:[0,1,3,4,5], msg:"Visit node 5. Scan row 5." },
      { cur:5, check:[5,2], row:5, vis:[0,1,3,4,5], stack:[0,1,3,4,5], msg:"Row 5, Col 2 → value is 1! Node 2 not visited → go deep!" },
      { cur:2, check:null, row:2, vis:[0,1,3,4,5,2], stack:[0,1,3,4,5,2], msg:"Visit node 2. Scan row 2." },
      { cur:2, check:[2,0], row:2, vis:[0,1,3,4,5,2], stack:[0,1,3,4,5,2], msg:"Row 2, Col 0 → visited. Col 5 → visited. All neighbours done. Backtrack!" },
      { cur:-1, check:null, row:-1, vis:[0,1,3,4,5,2], stack:[], msg:"DFS complete! Visited: 0→1→3→4→5→2. DFS found the deepest path first, then backtracked to cover all nodes." }
    ]
  },

  {
    id: 6,
    title: "Problem 6 — Alphabet Tree (A B C D E F)",
    desc: "This is the classic tree example with nodes A, B, C, D, E, F. Node A is the root. Left branch: A→B→D and A→B→E. Right branch: A→C→F. DFS goes deep into the left branch first, backtracks, then explores right.",
    nodes: ["A","B","C","D","E","F"],
    mat: [
      [0,1,1,0,0,0],
      [1,0,0,1,1,0],
      [1,0,0,0,0,1],
      [0,1,0,0,0,0],
      [0,1,0,0,0,0],
      [0,0,1,0,0,0]
    ],
    positions: [
      {cx:160, cy:28},
      {cx:80,  cy:105},
      {cx:240, cy:105},
      {cx:40,  cy:195},
      {cx:120, cy:195},
      {cx:240, cy:195}
    ],
    edges: [[0,1],[0,2],[1,3],[1,4],[2,5]],
    startNode: 0,
    steps: [
      { cur:-1,  check:null,   row:-1, vis:[],                  stack:[],              msg:"Start DFS from node A. The graph is a tree: A is root, B and C are children, D/E are B's children, F is C's child." },
      { cur:0,   check:null,   row:0,  vis:[0],                 stack:[0],             msg:"Visit A. Mark as visited. Now scan row A to find its neighbours." },
      { cur:0,   check:[0,0],  row:0,  vis:[0],                 stack:[0],             msg:"Row A, Col A → value is 0. No self-loop. Skip." },
      { cur:0,   check:[0,1],  row:0,  vis:[0],                 stack:[0],             msg:"Row A, Col B → value is 1! B is a neighbour of A. Not visited → go deep into left branch!" },
      { cur:1,   check:null,   row:1,  vis:[0,1],               stack:[0,1],           msg:"Visit B. Mark as visited. Scan row B for its neighbours." },
      { cur:1,   check:[1,0],  row:1,  vis:[0,1],               stack:[0,1],           msg:"Row B, Col A → value is 1, but A is already visited. Skip." },
      { cur:1,   check:[1,1],  row:1,  vis:[0,1],               stack:[0,1],           msg:"Row B, Col B → value is 0. No self-loop. Skip." },
      { cur:1,   check:[1,2],  row:1,  vis:[0,1],               stack:[0,1],           msg:"Row B, Col C → value is 0. B and C are not directly connected. Skip." },
      { cur:1,   check:[1,3],  row:1,  vis:[0,1],               stack:[0,1],           msg:"Row B, Col D → value is 1! D is a neighbour of B. Not visited → go deeper!" },
      { cur:3,   check:null,   row:3,  vis:[0,1,3],             stack:[0,1,3],         msg:"Visit D. Mark as visited. Scan row D for neighbours." },
      { cur:3,   check:[3,1],  row:3,  vis:[0,1,3],             stack:[0,1,3],         msg:"Row D, Col B → value is 1, but B is already visited. Skip." },
      { cur:3,   check:[3,0],  row:3,  vis:[0,1,3],             stack:[0,1,3],         msg:"Row D, Col A → 0. Col C → 0. Col E → 0. Col F → 0. D has NO unvisited neighbours. Dead end!" },
      { cur:1,   check:null,   row:1,  vis:[0,1,3],             stack:[0,1],           msg:"Backtrack from D → return to B. Continue scanning B's row from Col E." },
      { cur:1,   check:[1,4],  row:1,  vis:[0,1,3],             stack:[0,1],           msg:"Row B, Col E → value is 1! E is a neighbour of B. Not visited → go deep!" },
      { cur:4,   check:null,   row:4,  vis:[0,1,3,4],           stack:[0,1,4],         msg:"Visit E. Mark as visited. Scan row E for neighbours." },
      { cur:4,   check:[4,1],  row:4,  vis:[0,1,3,4],           stack:[0,1,4],         msg:"Row E, Col B → value is 1, but B already visited. Skip. Col A,C,D,F → all 0. E has no unvisited neighbours. Dead end!" },
      { cur:1,   check:null,   row:1,  vis:[0,1,3,4],           stack:[0,1],           msg:"Backtrack from E → return to B. Col F → 0. B has no more unvisited neighbours. Backtrack to A!" },
      { cur:0,   check:[0,2],  row:0,  vis:[0,1,3,4],           stack:[0],             msg:"Back at A. Continue from Col C → value is 1! C is a neighbour. Not visited → explore right branch!" },
      { cur:2,   check:null,   row:2,  vis:[0,1,3,4,2],         stack:[0,2],           msg:"Visit C. Mark as visited. Scan row C for neighbours." },
      { cur:2,   check:[2,0],  row:2,  vis:[0,1,3,4,2],         stack:[0,2],           msg:"Row C, Col A → value is 1, but A already visited. Skip." },
      { cur:2,   check:[2,5],  row:2,  vis:[0,1,3,4,2],         stack:[0,2],           msg:"Row C, Col F → value is 1! F is a neighbour of C. Not visited → go deep!" },
      { cur:5,   check:null,   row:5,  vis:[0,1,3,4,2,5],       stack:[0,2,5],         msg:"Visit F. Mark as visited. Scan row F for neighbours." },
      { cur:5,   check:[5,2],  row:5,  vis:[0,1,3,4,2,5],       stack:[0,2,5],         msg:"Row F, Col C → value is 1, but C already visited. All other cols → 0. F has no unvisited neighbours. Dead end!" },
      { cur:-1,  check:null,   row:-1, vis:[0,1,3,4,2,5],       stack:[],              msg:"DFS complete! Visited: A → B → D → E → C → F. Left branch fully explored first, then backtracked to explore right branch!" }
    ]
  }
];
