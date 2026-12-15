// One semester: each week, a situation and its outcome.

let starting = false;
async function start() {
  if (starting) return;
  starting = true;
  if (chosen && !(await loadBank(chosen))) {
    chosen = null;
    dept = null;
    alert(
      "Could not load your course questions. Check your network. This game will use general questions.",
    );
  }
  starting = false;
  const inCareer = nextCareer,
    cx = careerExtras(inCareer);
  nextCareer = false;
  const count = 3 + Math.floor(Math.random() * 3);
  QUIZ_WEEKS = shuffle([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13])
    .slice(0, count)
    .sort((a, b) => a - b);
  const d = shuffle(EVENTS.concat(cx.events)).slice(0, WEEKS - QUIZ_WEEKS.length),
    qs = quizSet();
  if (cx.defence) d[d.length - 1] = cx.defence;
  QUIZ_WEEKS.forEach((w, i) => d.splice(w - 1, 0, quizEvent(qs[i])));
  S = {
    week: 1,
    money: START_MONEY + lastResult().bonus + cx.money,
    grade: clamp(45 + cx.grade, 10),
    career: inCareer,
    energy: 75,
    social: 40,
    deck: d,
    tags: {},
    missed: [],
  };
  week();
}
function week() {
  S.done = false;
  save();
  const [q, cs] = S.deck[S.week - 1];
  el(
    `<div class="label">Week ${S.week} of ${WEEKS}</div>${meters()}<div class="card"><h2>${q}</h2></div><div class="stack">${cs
      .map((c, i) => {
        const no = c[2] < 0 && -c[2] > S.money;
        return `<button data-i="${i}" ${no ? "disabled" : ""}>${c[0]}${c[2] < 0 ? ` <span class="label">${naira(c[2])}${no ? " · can't afford" : ""}</span>` : ""}</button>`;
      })
      .join("")}</div>`,
  );
  app.querySelectorAll("[data-i]").forEach((b) => (b.onclick = () => pick(cs[+b.dataset.i])));
}
function pick(c) {
  // a gamble choice has [chance, outcome, money, grades, energy, social] as its 8th item
  if (c[7] && Math.random() < c[7][0]) c = [c[0], ...c[7].slice(1)];
  const [, out, dm, raw, de, ds, tag] = c;
  const dg = raw > 0 && S.grade >= 65 ? Math.ceil(raw * (S.grade >= 80 ? 0.25 : 0.5)) : raw;
  S.money += dm;
  S.grade = clamp(S.grade + dg);
  S.energy = clamp(S.energy + de);
  S.social = clamp(S.social + ds);
  if (tag) S.tags[tag] = (S.tags[tag] || 0) + 1;
  let note = "";
  const fed = S.money >= UPKEEP;
  if (fed) S.money -= UPKEEP;
  else {
    S.money = 0;
    S.energy = clamp(S.energy - 12);
    note = "You couldn't afford to eat properly this week. Energy −12.";
  }
  if (S.energy > 0) S.energy = clamp(S.energy + 4);
  if (S.energy > 0 && S.social >= SQUAD_HIGH) {
    S.energy = clamp(S.energy + 2);
    note += " Your squad checked on you. Energy +2.";
  } else if (S.energy > 0 && S.social <= SQUAD_LOW) {
    S.energy = clamp(S.energy - 2);
    note += " You felt alone this week. Energy −2.";
  }
  const chip = (n, v, f) =>
    v
      ? `<span class="${v > 0 ? "up" : "down"}">${n} ${f ? naira(v) : (v > 0 ? "+" : "−") + Math.abs(v)}</span>`
      : "";
  const asked = S.deck[S.week - 1][0];
  if (asked.startsWith("Pop quiz") && tag !== "quiz")
    S.missed.push([asked.replace("Pop quiz · ", ""), out.replace("Wrong. ", "")]);
  S.done = true;
  save();
  const last = S.week === WEEKS || S.energy <= 0;
  el(
    `<div class="label">Week ${S.week} of ${WEEKS}</div>${meters()}<div class="card"><h2>${out}</h2><div class="chips">${chip("Money", dm, 1)}${fed ? chip("Feeding and transport", -UPKEEP, 1) : ""}${chip("Grades", dg)}${chip("Energy", de)}${chip("Social", ds)}</div>${note ? `<p class="down">${note}</p>` : ""}<p class="label">Grades build your final GPA. Feeding and transport is charged every week, whatever you answer. Weekly rest: Energy +4</p></div><button class="go" id="next">${last ? (S.energy <= 0 ? (S.week >= SICK_WEEK ? "Drag yourself to the exam hall" : "You can't go on") : "Write your exams") : "Next week"}</button>`,
  );
  document.getElementById("next").onclick = () => {
    if (last) end();
    else {
      S.week++;
      week();
    }
  };
}
