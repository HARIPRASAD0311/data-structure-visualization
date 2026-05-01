/* ===========================
   app.js — DFS Visualizer Logic
   =========================== */

let currentProblem = 0;
let currentStep    = 0;

const C_CODE = `<span class="kw">void</span> <span class="fn">dfs</span>(<span class="kw">int</span> node) {

  <span class="cmt">// Mark node as visited</span>
  visited[node] = <span class="num">1</span>;
  printf(<span class="num">"Visited: %d\\n"</span>, node);

  <span class="cmt">// Scan entire row of this node</span>
  <span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">0</span>; i &lt; n; i++) {

    <span class="cmt">// If edge exists AND not visited</span>
    <span class="kw">if</span> (graph[node][i] == <span class="num">1</span> &&
        visited[i] == <span class="num">0</span>) {

      <span class="fn">dfs</span>(i); <span class="cmt">// Go deep!</span>
    }
    <span class="cmt">// Backtrack happens automatically</span>
    <span class="cmt">// when this loop ends</span>
  }
}`;

/* ---- INIT ---- */
function init() {
  buildTabs();
  loadProblem(0);
}

/* ---- TABS ---- */
function buildTabs() {
  const container = document.getElementById("problem-tabs");
  container.innerHTML = "";
  PROBLEMS.forEach((p, i) => {
    const btn = document.createElement("button");
    btn.className = "tab-btn" + (i === 0 ? " active" : "");
    btn.textContent = "P" + p.id;
    btn.title = p.title;
    btn.onclick = () => loadProblem(i);
    container.appendChild(btn);
  });
}

/* ---- LOAD PROBLEM ---- */
function loadProblem(idx) {
  currentProblem = idx;
  currentStep    = 0;

  document.querySelectorAll(".tab-btn").forEach((b, i) => {
    b.classList.toggle("active", i === idx);
  });

  const p = PROBLEMS[idx];
  document.getElementById("prob-title").textContent = p.title;
  document.getElementById("prob-desc").textContent  = p.desc;
  document.getElementById("code-block").innerHTML   = C_CODE;

  buildMatrix(p);
  buildGraph(p);
  render();
}

/* ---- BUILD MATRIX ---- */
function buildMatrix(p) {
  const n    = p.nodes.length;
  const grid = document.getElementById("matrix-grid");
  grid.style.gridTemplateColumns = `repeat(${n + 1}, 38px)`;
  grid.innerHTML = "";

  const corner = mkCell("", "header-cell"); grid.appendChild(corner);
  p.nodes.forEach(l => grid.appendChild(mkCell(l, "header-cell")));

  for (let i = 0; i < n; i++) {
    grid.appendChild(mkCell(p.nodes[i], "header-cell"));
    for (let j = 0; j < n; j++) {
      const c = mkCell(p.mat[i][j], "");
      c.id = "mc-" + i + "-" + j;
      grid.appendChild(c);
    }
  }
}

function mkCell(text, cls) {
  const d = document.createElement("div");
  d.className = "m-cell" + (cls ? " " + cls : "");
  d.textContent = text;
  return d;
}

/* ---- BUILD GRAPH SVG ---- */
function buildGraph(p) {
  const svg = document.getElementById("graph-svg");
  svg.innerHTML = "";

  const defs = document.createElementNS("http://www.w3.org/2000/svg","defs");
  defs.innerHTML = `<marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M2 1L8 5L2 9" fill="none" stroke="#30363d" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></marker>`;
  svg.appendChild(defs);

  p.edges.forEach(([a, b]) => {
    const line = document.createElementNS("http://www.w3.org/2000/svg","line");
    line.setAttribute("x1", p.positions[a].cx);
    line.setAttribute("y1", p.positions[a].cy);
    line.setAttribute("x2", p.positions[b].cx);
    line.setAttribute("y2", p.positions[b].cy);
    line.setAttribute("stroke", "#30363d");
    line.setAttribute("stroke-width", "2");
    line.id = "ge-" + a + "-" + b;
    svg.appendChild(line);
  });

  p.nodes.forEach((label, i) => {
    const g = document.createElementNS("http://www.w3.org/2000/svg","g");
    g.id = "gn-" + i;

    const circle = document.createElementNS("http://www.w3.org/2000/svg","circle");
    circle.setAttribute("cx", p.positions[i].cx);
    circle.setAttribute("cy", p.positions[i].cy);
    circle.setAttribute("r", "22");
    circle.setAttribute("fill", "#1c2128");
    circle.setAttribute("stroke", "#30363d");
    circle.setAttribute("stroke-width", "2");

    const text = document.createElementNS("http://www.w3.org/2000/svg","text");
    text.setAttribute("x", p.positions[i].cx);
    text.setAttribute("y", p.positions[i].cy);
    text.setAttribute("text-anchor", "middle");
    text.setAttribute("dominant-baseline", "central");
    text.setAttribute("font-size", "13");
    text.setAttribute("font-weight", "600");
    text.setAttribute("fill", "#8b949e");
    text.setAttribute("font-family", "JetBrains Mono, monospace");
    text.textContent = label;

    g.appendChild(circle);
    g.appendChild(text);
    svg.appendChild(g);
  });
}

/* ---- RENDER STEP ---- */
function render() {
  const p = PROBLEMS[currentProblem];
  const s = p.steps[currentStep];
  const n = p.nodes.length;

  // Message
  document.getElementById("msg-box").textContent = s.msg;
  document.getElementById("step-counter").textContent =
    "Step " + currentStep + " of " + (p.steps.length - 1);

  // Matrix paint
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      const cell = document.getElementById("mc-" + i + "-" + j);
      if (!cell) continue;
      cell.className = "m-cell";

      if (s.check && s.check[0] === i && s.check[1] === j) {
        cell.className = "m-cell checking";
      } else if (s.row === i) {
        if (p.mat[i][j] === 1) {
          cell.className = "m-cell val-one";
        } else {
          cell.className = "m-cell val-zero";
        }
      }
    }
  }

  // Graph nodes
  p.nodes.forEach((_, i) => {
    const g      = document.getElementById("gn-" + i);
    if (!g) return;
    const circle = g.querySelector("circle");
    const text   = g.querySelector("text");

    if (s.cur === i) {
      circle.setAttribute("fill",   "#2a1f00");
      circle.setAttribute("stroke", "#EF9F27");
      text.setAttribute("fill",     "#EF9F27");
    } else if (s.vis.includes(i)) {
      circle.setAttribute("fill",   "#0d2818");
      circle.setAttribute("stroke", "#1D9E75");
      text.setAttribute("fill",     "#1D9E75");
    } else {
      circle.setAttribute("fill",   "#1c2128");
      circle.setAttribute("stroke", "#30363d");
      text.setAttribute("fill",     "#8b949e");
    }
  });

  // Graph edges — highlight visited edges
  p.edges.forEach(([a, b]) => {
    const el = document.getElementById("ge-" + a + "-" + b);
    if (!el) return;
    const bothVisited = s.vis.includes(a) && s.vis.includes(b);
    el.setAttribute("stroke",       bothVisited ? "#1D9E75" : "#30363d");
    el.setAttribute("stroke-width", bothVisited ? "3"       : "2");
  });

  // Visited badges
  const visRow = document.getElementById("vis-row");
  if (s.vis.length === 0) {
    visRow.innerHTML = "<span class='none-text'>none yet</span>";
  } else {
    visRow.innerHTML = s.vis.map((v, i) =>
      (i > 0 ? "<span class='badge-arrow'>→</span>" : "") +
      "<span class='badge badge-visited'>" + v + "</span>"
    ).join("");
  }

  // Stack badges
  const stackRow = document.getElementById("stack-row");
  if (s.stack.length === 0) {
    stackRow.innerHTML = "<span class='none-text'>empty</span>";
  } else {
    const rev = [...s.stack].reverse();
    stackRow.innerHTML = rev.map((v, i) =>
      "<span class='badge " + (i === 0 ? "badge-current" : "badge-visited") + "'>" +
      v + (i === 0 ? " ←top" : "") + "</span>" +
      (i < rev.length - 1 ? "<span class='badge-arrow'>|</span>" : "")
    ).join("");
  }

  // Buttons
  document.getElementById("pbtn").disabled = currentStep === 0;
  document.getElementById("nbtn").disabled = currentStep === p.steps.length - 1;
}

/* ---- NAVIGATION ---- */
function go(dir) {
  const p = PROBLEMS[currentProblem];
  currentStep = Math.max(0, Math.min(p.steps.length - 1, currentStep + dir));
  render();
}

function resetAll() {
  currentStep = 0;
  render();
}

/* ---- START ---- */
window.addEventListener("DOMContentLoaded", init);
