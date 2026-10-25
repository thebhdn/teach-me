// Shared practice widgets: multiple choice, ordering and free recall.
// Usage: put markup in the page, then call Practice.init() at the end of <body>.
//
// Multiple choice:
//   <div class="quiz-q" data-answer="2" data-explain="Why it is right.">
//     <p>Question?</p>
//     <ol><li>A</li><li>B</li><li>C</li><li>D</li></ol>
//   </div>
//
// Ordering (items written in the correct order, shown shuffled):
//   <div class="order" data-explain="..."><p>Put in order.</p><ol><li>first</li>...</ol></div>
//
// Free recall (answer hidden until user writes something):
//   <div class="recall"><p>Prompt</p><div class="model">Model answer</div></div>

(function () {
  const css = `
  .quiz-q, .order, .recall { font-family: var(--sans); font-size: 0.88rem; margin: 1.4rem 0; padding: 1rem; border: 1px solid var(--rule); }
  .quiz-q > p, .order > p, .recall > p { margin: 0 0 0.6rem; font-weight: 600; }
  .quiz-q ol { list-style: none; padding: 0; margin: 0; }
  .quiz-q li, .order .pool button, .order .picked li { display: block; width: 100%; text-align: left; font: inherit; color: var(--fg);
    background: transparent; border: 1px solid var(--rule); padding: 0.45rem 0.7rem; margin: 0.35rem 0; cursor: pointer; }
  .quiz-q li:hover, .order .pool button:hover { border-color: var(--accent); }
  .quiz-q li.ok, .order.ok .picked li { background: var(--ok-soft); border-color: var(--ok); }
  .quiz-q li.bad, .order.bad .picked li.wrong { background: var(--bad-soft); border-color: var(--bad); }
  .quiz-q.done li { cursor: default; }
  .feedback { margin-top: 0.6rem; font-size: 0.82rem; }
  .feedback.ok { color: var(--ok); } .feedback.bad { color: var(--bad); }
  .order .picked { padding: 0; margin: 0.4rem 0; list-style: decimal inside; min-height: 1rem; }
  .order .picked li { cursor: default; }
  .order .controls button, .recall button { font: inherit; font-size: 0.8rem; padding: 0.35rem 0.8rem; margin-right: 0.4rem;
    border: 1px solid var(--accent); background: transparent; color: var(--accent); cursor: pointer; }
  .recall textarea { width: 100%; min-height: 5rem; font: inherit; color: var(--fg); background: var(--bg); border: 1px solid var(--rule); padding: 0.5rem; }
  .recall .model { display: none; margin-top: 0.8rem; padding: 0.7rem; border-left: 3px solid var(--ok); background: var(--ok-soft); }
  .recall.shown .model { display: block; }
  .score { font-family: var(--sans); font-size: 0.85rem; padding: 0.6rem 1rem; border: 1px solid var(--rule); display: inline-block; }
  `;

  function addStyle() {
    const s = document.createElement("style");
    s.textContent = css;
    document.head.appendChild(s);
  }

  function shuffle(a) {
    const r = a.slice();
    for (let i = r.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [r[i], r[j]] = [r[j], r[i]];
    }
    return r;
  }

  function feedback(el, ok, text) {
    let f = el.querySelector(".feedback");
    if (!f) { f = document.createElement("div"); el.appendChild(f); }
    f.className = "feedback " + (ok ? "ok" : "bad");
    f.textContent = (ok ? "Correct. " : "Not quite. ") + (text || "");
  }

  const results = new Map();

  function updateScore() {
    const box = document.querySelector(".score");
    if (!box) return;
    const total = document.querySelectorAll(".quiz-q, .order").length;
    const right = [...results.values()].filter(Boolean).length;
    box.textContent = `Score: ${right} / ${total} (first try counts)`;
  }

  function initQuiz(q) {
    const answer = Number(q.dataset.answer);
    const items = [...q.querySelectorAll("li")];
    items.forEach((li, i) => {
      li.tabIndex = 0;
      const pick = () => {
        if (q.classList.contains("done")) return;
        const ok = i === answer;
        if (!results.has(q)) results.set(q, ok);
        li.classList.add(ok ? "ok" : "bad");
        if (ok) { q.classList.add("done"); }
        feedback(q, ok, ok ? q.dataset.explain : "Try again.");
        updateScore();
      };
      li.addEventListener("click", pick);
      li.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } });
    });
  }

  function initOrder(o) {
    const correct = [...o.querySelectorAll("ol > li")].map((li) => li.innerHTML);
    o.querySelector("ol").remove();
    const picked = document.createElement("ol"); picked.className = "picked";
    const pool = document.createElement("div"); pool.className = "pool";
    const controls = document.createElement("div"); controls.className = "controls";
    const check = document.createElement("button"); check.textContent = "Check";
    const reset = document.createElement("button"); reset.textContent = "Reset";
    controls.append(check, reset);
    o.append(picked, pool, controls);

    function build() {
      picked.innerHTML = ""; pool.innerHTML = "";
      o.classList.remove("ok", "bad");
      const f = o.querySelector(".feedback"); if (f) f.remove();
      shuffle(correct).forEach((html) => {
        const b = document.createElement("button");
        b.innerHTML = html;
        b.addEventListener("click", () => {
          const li = document.createElement("li"); li.innerHTML = html;
          picked.appendChild(li); b.remove();
        });
        pool.appendChild(b);
      });
    }
    check.addEventListener("click", () => {
      const got = [...picked.children];
      if (got.length !== correct.length) { feedback(o, false, "Place every step first."); return; }
      let ok = true;
      got.forEach((li, i) => { const w = li.innerHTML !== correct[i]; li.classList.toggle("wrong", w); if (w) ok = false; });
      if (!results.has(o)) results.set(o, ok);
      o.classList.toggle("ok", ok); o.classList.toggle("bad", !ok);
      feedback(o, ok, ok ? o.dataset.explain : "Red steps are in the wrong place. Press Reset and try again.");
      updateScore();
    });
    reset.addEventListener("click", build);
    build();
  }

  function initRecall(r) {
    const ta = document.createElement("textarea");
    ta.placeholder = "Write your answer from memory first.";
    const btn = document.createElement("button");
    btn.textContent = "Compare with model answer";
    btn.addEventListener("click", () => {
      if (ta.value.trim().length < 20) { btn.textContent = "Write a bit more first"; return; }
      r.classList.add("shown");
    });
    r.insertBefore(ta, r.querySelector(".model"));
    r.insertBefore(btn, r.querySelector(".model"));
  }

  window.Practice = {
    init() {
      addStyle();
      document.querySelectorAll(".quiz-q").forEach(initQuiz);
      document.querySelectorAll(".order").forEach(initOrder);
      document.querySelectorAll(".recall").forEach(initRecall);
      updateScore();
    },
  };
})();
