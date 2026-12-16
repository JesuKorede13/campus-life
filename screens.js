// The landing page (course picker) and the back button.
let wantGeneral = false;

function title() {
  const b = store.get(),
    k = saved(),
    cc = career.get();
  el(`<div class="label">New semester</div><h1>Campus Life</h1>
<p>A new semester begins. You have ${naira(START_MONEY + lastResult().bonus)}, plenty of hope and 13 weeks until exams.</p>
<p>Every week costs ${naira(UPKEEP)} to feed and move around. Run out of energy and your semester is over.</p>
${lastResult().bonus ? `<p class="up"><b>Last semester reward: +${naira(lastResult().bonus)} added to your starting money.</b></p>` : ""}
<div class="card"><p class="label">Pop quiz questions</p><label class="pick label" for="fac">Faculty</label><select id="fac"><option value="">Pick your faculty</option>${FACULTIES.map(
    (x, i) => [x[0], i],
  )
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([n, i]) => `<option value="${i}">${n}</option>`)
    .join("")}<option value="g">General</option></select>
<label class="pick label" for="dept" hidden>Department</label><select id="dept" hidden></select><label class="pick label" for="level" hidden>Level</label><select id="level" hidden>${[100, 200, 300, 400, 500].map((l) => `<option value="${l}">${l} level</option>`).join("")}</select><label class="pick label" for="sem" hidden>Semester</label><select id="sem" hidden><option value="1">First semester</option><option value="2">Second semester</option></select><label class="pick label" for="course" hidden>Course</label><select id="course" hidden></select><p id="outline" hidden></p></div>
<div class="card"><p class="label">Career mode</p><p>Play every semester from your chosen level to graduation.</p>${cc ? (cc.over ? `<button class="go" id="ccont">See your career result</button>` : `<button class="go" id="ccont">Continue career: ${termName(cc.level, cc.sem)}</button>`) : ""}<button id="career">${cc ? "Start a new career" : "Start career mode"}</button></div>
${b ? `<p class="label">Your best GPA: ${b.toFixed(2)}</p>` : ""}${k ? `<button class="go" id="cont">Continue from week ${k.S.week}</button><button id="start">Start a new semester</button>` : `<button class="go" id="start">Resume lectures</button>`}`);
  const $ = (id) => document.getElementById(id),
    F = $("fac"),
    D = $("dept"),
    L = $("level"),
    M = $("sem"),
    C = $("course"),
    O = $("outline");
  const note = (t) => {
    O.hidden = false;
    O.textContent = t;
  };
  const outline = () => {
    chosen = COURSES.find((c) => c.code === C.value && deptOf(c) === dept) || null;
    O.hidden = !chosen;
    if (!chosen) return;
    const c = chosen,
      head = `<span class="label">${c.book ? "Topics from the handbook" : "Draft outline"} · ${c.count + (GEN[c.code] ? 100 : 0)}+ questions</span>`;
    O.innerHTML = head;
    loadBank(c).then((ok) => {
      if (ok && chosen === c) O.innerHTML = head + `<br>${esc(BANKS[c.bank].topics)}`;
    });
  };
  const fill = (keep) => {
    const fac = FACULTIES[F.value === "" ? -1 : +F.value];
    D.hidden = !fac;
    dept = fac ? D.value : null;
    theme(dept);
    const info = fac && fac[1].find((x) => x[0] === dept),
      ready = !!(info && info[2]);
    L.hidden = M.hidden = !ready;
    level = ready ? +L.value : 0;
    sem = ready ? +M.value : 1;
    const list = ready
      ? COURSES.filter((c) => deptOf(c) === dept && c.levels.includes(level) && c.sem === sem)
      : [];
    C.hidden = !list.length;
    C.innerHTML = list
      .map((c) => `<option value="${c.code}">${c.code}: ${esc(c.title)}</option>`)
      .join("");
    if (keep && list.includes(keep)) C.value = keep.code;
    outline();
    ["dept", "level", "sem", "course"].forEach(
      (i) => (app.querySelector(`label[for=${i}]`).hidden = $(i).hidden),
    );
    syncBack();
    wantGeneral = F.value === "g";
    const blocked = !wantGeneral && !ready;
    $("start").disabled = blocked;
    $("career").disabled = blocked || wantGeneral;
    if (F.value === "")
      note(
        "Pick your faculty and department to begin. Not sure? Choose General at the bottom of the list.",
      );
    else if (wantGeneral)
      note(
        "General: a few easy questions for everyone. Career mode needs a faculty and department.",
      );
    else if (!ready) note("Coming soon. Pick another department, or choose General to play now.");
    else if (!list.length) note("No quiz courses this semester. You will get general questions.");
  };
  const depts = () => {
    const fac = FACULTIES[F.value === "" ? -1 : +F.value];
    D.innerHTML = fac
      ? fac[1]
          .map((x) => `<option value="${x[0]}">${x[1]}${x[2] ? "" : " (coming soon)"}</option>`)
          .join("")
      : "";
  };
  const at = FACULTIES.findIndex((x) => x[1].some((y) => y[0] === dept));
  F.value = at < 0 ? (wantGeneral ? "g" : "") : String(at);
  depts();
  if (at >= 0) D.value = dept;
  if (level) L.value = level;
  M.value = sem;
  fill(chosen);
  F.onchange = () => {
    depts();
    fill();
  };
  D.onchange = L.onchange = M.onchange = () => fill();
  C.onchange = outline;
  $("start").onclick = start;
  $("career").onclick = () => {
    const fac = FACULTIES[F.value === "" ? -1 : +F.value],
      info = fac && fac[1].find((x) => x[0] === D.value);
    if (!info || !info[2])
      return note("Pick your faculty and a ready department first, then tap career mode.");
    careerBegin(D.value, +L.value);
  };
  if (cc) $("ccont").onclick = () => (cc.over ? graduate() : careerIntro());
  if (k) $("cont").onclick = () => resume(k);
}
// back button: the on-screen key and the phone's own back both step back inside the game
const atRoot = () => {
  const f = document.getElementById("fac");
  return !!f && f.value === "";
};
const syncBack = () => {
  document.getElementById("back").hidden = atRoot();
};
function goBack() {
  if (document.getElementById("fac")) {
    wantGeneral = false;
    dept = null;
    chosen = null;
    level = 0;
    sem = 1;
  }
  title();
}
const remember = () => {
  if (!atRoot() && !history.state) history.pushState({ in: 1 }, "");
};
document.addEventListener("click", remember);
document.addEventListener("change", remember);
addEventListener("popstate", () => {
  if (atRoot()) return history.back();
  goBack();
  remember();
});
document.getElementById("back").onclick = goBack;
