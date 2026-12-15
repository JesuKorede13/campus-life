// Exams: GPA, class, titles, the result slip and the share message.

// The reward earned from the last finished semester, kept on this phone.
function lastResult() {
  try {
    return JSON.parse(localStorage.getItem("cl-last")) || { bonus: 0 };
  } catch (e) {
    return { bonus: 0 };
  }
}
// Works out the next reward, saves it, and returns it. A deferred semester counts as GPA 0.
function saveReward(gpa) {
  const before = lastResult().gpa;
  const base = (REWARDS.find(([min]) => gpa >= min) || [0, 0])[1];
  const comeback = before !== undefined && gpa - before >= COMEBACK_RISE - 0.001;
  const reward = { gpa, comeback, bonus: base + (comeback ? COMEBACK_BONUS : 0) };
  try {
    localStorage.setItem("cl-last", JSON.stringify(reward));
  } catch (e) {}
  return reward;
}

const TITLES = [
  [
    ["First class, drinking garri", "Sapa cannot stop my brain", "Brilliant and broke"],
    ["First class material", "Lecturer's favourite", "Efiko of the faculty"],
    ["Rich and brilliant", "The full package", "Odogwu scholar"],
  ],
  [
    ["Scholar on garri", "Sense plenty, money finish", "Manage-and-pass champion"],
    ["Sharp student", "Almost first class", "Solid guy, solid grades"],
    ["Big brain, fat pocket", "Soft life scholar", "Bursar's best friend"],
  ],
  [
    ["Surviving on vibes", "Sapa with small sense", "Trekking to graduation"],
    ["The survivor", "Average but peaceful", "God when?"],
    ["Money first, books later", "Campus hustler", "Alert over lecture"],
  ],
  [
    ["Broke olodo", "Sapa and carry-go", "No money, no notes"],
    ["Managing both sides", "Just here to pass", "Night-before specialist"],
    ["Rich olodo", "Soft life, hard exams", "Spending, not reading"],
  ],
  [
    ["Broke carryover king", "Village people's project", "Sapa's final boss"],
    ["Carryover regular", "See you next session", "Attendance only"],
    ["Olodo with money", "Fees paid, sense pending", "Chairman of carryover"],
  ],
];
const OUT = ["The one who did too much", "Body said no", "Gone to rest till next session"];
function title_for(out, g) {
  if (out) return any(OUT);
  const bal = S.money < 2000 ? 0 : S.money < 10000 ? 1 : 2;
  const row = g >= 4.5 ? 0 : g >= 3.5 ? 1 : g >= 2.4 ? 2 : g >= 1.5 ? 3 : 4;
  return any(TITLES[row][bal]);
}
function end() {
  const spent = S.energy <= 0,
    sick = spent && S.week >= SICK_WEEK,
    out = spent && !sick;
  let score =
    S.grade +
    (sick ? -20 : S.energy < 25 ? -8 : S.energy > 60 ? 4 : 0) +
    (S.social >= SQUAD_HIGH ? 3 : S.social <= SQUAD_LOW ? -3 : 0);
  const gpa = out ? 0 : Math.round(Math.max(0, Math.min(5, (score - 4) / 18.4)) * 100) / 100;
  const cls = out
    ? "Semester deferred"
    : sick && gpa < 1.5
      ? "Failed: exhaustion"
      : gpa >= 4.5
        ? "First class"
        : gpa >= 3.5
          ? "Second class upper"
          : gpa >= 2.4
            ? "Second class lower"
            : gpa >= 1.5
              ? "Third class"
              : "Probation";
  const co = out ? "None (deferred)" : gpa < 0.8 ? "3" : gpa < 1.2 ? "2" : gpa < 1.5 ? "1" : "0";
  const who = sick ? (gpa < 1.5 ? "Body said no" : "Passed on painkillers") : title_for(out, gpa);
  const status = out
    ? `Deferred: energy ran out in week ${S.week}, so no exams were written.`
    : sick
      ? `Energy ran out in week ${S.week}. You wrote your exams sick${gpa < 1.5 ? " and failed" : ""}.`
      : "";
  const shown = out ? "N/A" : gpa.toFixed(2),
    term = `${level || 100}L ${level && sem === 2 ? "second" : "first"} semester`;
  forget();
  const reward = saveReward(gpa);
  const cr = S.career ? careerRecord(gpa, out) : null;
  if (!out && gpa > store.get()) store.set(gpa);
  const link = GAME_LINK,
    quiz = `${chosen ? chosen.code + " " : ""}quiz: ${S.tags.quiz || 0}/${QUIZ_WEEKS.length}`;
  const text = out
    ? `CAMPUS LIFE: I deferred ${term} in week ${S.week} because my energy ran out. ${quiz}. Can you survive it? ${link}`
    : `CAMPUS LIFE: ${sick ? `I fell sick from low energy in week ${S.week} and ${gpa < 1.5 ? "failed" : "still wrote"} ${term}` : `I finished ${term}`} as "${who}". GPA ${shown}, carryovers: ${co}, ${quiz}, ${naira(S.money)} left${S.tags.heartbreak ? ", 1 heartbreak" : ""}. Can you beat it? ${link}`;
  const missed = S.missed.length
    ? `<div class="card"><span class="label">Questions you missed</span>${S.missed.map(([q, ans]) => `<div class="miss"><p>${q}</p><p class="up">${ans}</p></div>`).join("")}</div>`
    : "";
  el(`<div class="label">Statement of result</div><div class="card slip"><div class="gpa">${shown}</div><div class="label">GPA out of 5.00</div><div class="stamp">${cls}</div><h2>${who}</h2>${status ? `<p class="down">${status}</p>` : ""}
<dl><dt>Pop quizzes</dt><dd>${S.tags.quiz || 0}/${QUIZ_WEEKS.length}</dd><dt>Carryovers</dt><dd>${co}</dd><dt>Money left</dt><dd>${naira(S.money)}</dd><dt>Social life</dt><dd>${S.social}/100</dd><dt>Side hustles</dt><dd>${S.tags.hustle || 0}</dd><dt>Heartbreaks</dt><dd>${S.tags.heartbreak || 0}</dd><dt>Weeks survived</dt><dd>${S.week}/${WEEKS}</dd></dl></div>
<p><b>${reward.bonus ? `Next semester reward: +${naira(reward.bonus)}${reward.comeback ? " (includes comeback bonus)" : ""}` : "No reward this time. Raise your GPA to earn one."}</b></p>
<button class="go" id="copy">Copy my result</button><textarea id="txt" rows="4" readonly>${text}</textarea>${
    cr
      ? `<p class="${cr.over ? "down" : "up"}">${cr.note}</p><button class="go" id="again">${cr.over ? "See your career result" : "Continue: " + cr.next}</button><button id="change">Back to menu</button>`
      : `<button id="again">Play again</button><button id="change">Change course</button>`
  }${missed}`);
  document.getElementById("change").onclick = title;
  const t = document.getElementById("txt"),
    b = document.getElementById("copy");
  b.onclick = () => {
    const fail = () => {
      t.select();
      b.textContent = "Text selected. Copy it from below";
    };
    try {
      navigator.clipboard
        .writeText(text)
        .then(() => (b.textContent = "Copied. Paste it in the group"), fail);
    } catch (e) {
      fail();
    }
  };
  document.getElementById("again").onclick = cr ? (cr.over ? graduate : careerIntro) : start;
}
