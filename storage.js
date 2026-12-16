// Game state and what is kept on the phone (best GPA, semester in progress).

let level = 0,
  sem = 1,
  chosen = null,
  dept = null;
const deptOf = (c) => c.dept;
let S,
  app = document.getElementById("app");
const store = {
  get() {
    try {
      return +localStorage.getItem("cl-best-v2") || 0;
    } catch (e) {
      return 0;
    }
  },
  set(v) {
    try {
      localStorage.setItem("cl-best-v2", v);
    } catch (e) {}
  },
};
function el(html) {
  theme(dept);
  app.innerHTML = html;
  scrollTo(0, 0);
  syncBack();
}
function meters() {
  const m = (n, v) =>
    `<div class="m m-${n.toLowerCase()}"><div class="row"><span class="label">${n}</span><b>${v}</b></div><div class="bar"><i class="${v < 25 ? "low" : ""}" style="width:${v}%"></i></div></div>`;
  return `<div class="meters"><div class="m m-money"><div class="label">Money</div><b>${naira(S.money)}</b></div>${m("Grades", S.grade)}${m("Energy", S.energy)}${m("Social", S.social)}</div>`;
}
// keep the semester in progress on this phone, so a reload doesn't lose it
function save() {
  try {
    localStorage.setItem(
      "cl-save",
      JSON.stringify({
        S,
        w: QUIZ_WEEKS,
        code: chosen && chosen.code,
        dep: chosen && deptOf(chosen),
        level,
        sem,
      }),
    );
  } catch (e) {}
}
function saved() {
  try {
    const d = JSON.parse(localStorage.getItem("cl-save"));
    return d && d.S && d.S.deck && d.S.deck[d.S.week - 1] ? d : null;
  } catch (e) {
    return null;
  }
}
function forget() {
  try {
    localStorage.removeItem("cl-save");
  } catch (e) {}
}
function resume(d) {
  S = d.S;
  QUIZ_WEEKS = d.w;
  level = d.level;
  sem = d.sem;
  chosen = COURSES.find((c) => c.code === d.code && (!d.dep || deptOf(c) === d.dep)) || null;
  dept = chosen ? deptOf(chosen) : null;
  if (!S.done) return week();
  if (S.week === WEEKS || S.energy <= 0) return end();
  S.week++;
  week();
}
