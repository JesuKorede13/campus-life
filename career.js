// Career mode: play every semester from your starting level to graduation.

const CAREER_KEY = "cl-career";
const CARRY_CAP = 10000; // most of your leftover money you can carry into the next semester
const STRIKE_PENALTY = 3; // starting grades lost for each unrecovered failed semester
const MAX_STRIKES = 3; // fail this many times without recovering and you are asked to withdraw
let nextCareer = false;

const career = {
  get() {
    try {
      return JSON.parse(localStorage.getItem(CAREER_KEY));
    } catch (e) {
      return null;
    }
  },
  set(c) {
    try {
      if (c) localStorage.setItem(CAREER_KEY, JSON.stringify(c));
      else localStorage.removeItem(CAREER_KEY);
    } catch (e) {}
  },
};

const LEVEL_EVENTS = {
  200: [
    [
      "Your department asks you to choose electives and you have no idea which.",
      [
        ["Ask a senior", "Wise advice. It cost you a bottle of Fanta.", -300, 4, -3, 3],
        ["Pick the ones with the nicest names", "Nice names, hard exams.", 0, -3, -2, 0],
        ["Pick the ones your friends picked", "Easy company, average grades.", 0, 1, 0, 5],
        [
          "Ask the course rep",
          "He pointed you to the notice board you walked past daily.",
          0,
          2,
          -1,
          1,
        ],
      ],
    ],
    [
      "A coursemate offers to sell you last year's handout.",
      [
        ["Buy it", "Half of it was outdated. The other half saved you.", -1000, 5, -3, 0],
        ["Borrow and photocopy", "Cheap and blurry, but readable.", -200, 3, -4, 2],
        ["Say no and attend class", "The lecturer changed the topic anyway.", 0, 4, -8, 0],
        ["Ignore it", "You walked into class blind.", 0, -4, 3, 0],
      ],
    ],
  ],
  300: [
    [
      "Industrial attachment placements are filling up and you haven't applied.",
      [
        ["Apply everywhere", "Forty emails. Two replies.", -1000, 3, -10, 0],
        ["Ask a family friend", "A call was made. A letter appeared.", 0, 4, -3, 2],
        ["Wait for the department", "They said it's your own responsibility.", 0, -2, 0, 0],
        ["Forget it for now", "March is a long way off, you told yourself.", 0, -4, 4, 0],
      ],
    ],
    [
      "In your group project, one person is doing all the work. It's you.",
      [
        [
          "Do it all and submit",
          "A good score. Everyone got it, including those who did nothing.",
          0,
          6,
          -14,
          -3,
        ],
        ["Call a meeting", "Three people showed up. The fourth was 'in traffic'.", 0, 3, -6, 2],
        ["Report to the lecturer", "He said sort it out yourselves.", 0, 0, -3, -4],
        ["Do your part only", "Your part was fine. The whole was not.", 0, -2, -2, -1],
      ],
    ],
  ],
  400: [
    [
      "Your project supervisor wants chapter one by Friday.",
      [
        ["Write through the night", "You submitted at 4am. He replied 'Redo it'.", 0, 3, -16, 0],
        [
          "Ask a senior for a sample",
          "You borrowed the format, not the text. Allegedly.",
          -500,
          4,
          -6,
          1,
        ],
        ["Ask for more time", "He gave you till Monday. With a look.", 0, 0, -2, 0],
        ["Hope he forgets", "He did not forget.", 0, -6, 3, 0],
      ],
    ],
    [
      "Your project topic was rejected. Again.",
      [
        ["Pick a topic you already understand", "Safe, simple and approved.", 0, 5, -5, 0],
        ["Argue your case", "He listened. He still said no.", 0, 0, -8, -2],
        [
          "Ask a friend for an idea",
          "Nice idea. Their own supervisor approved it first.",
          0,
          2,
          -3,
          4,
        ],
        ["Go home and sleep", "Sleep first, topic later.", 0, -3, 12, 0],
      ],
    ],
  ],
};
const DEFENCE = [
  "Project defence day. The panel is full of lecturers who know your name.",
  [
    ["Answer calmly, one point at a time", "The panel nodded. A rare event.", 0, 12, -10, 0],
    ["Bring a friend to hold your slides", "Moral support worked a little.", -500, 5, -4, 4],
    ["Talk fast and hope", "They asked for the same answer thrice.", 0, -2, -12, 0],
    [
      "Say 'Sir, I will make corrections'",
      "Almost every project is told this. It still works.",
      0,
      6,
      -6,
      0,
    ],
  ],
];

const span = (c) => ((c.final - c.start) / 100 + 1) * 2;
const spot = (c) => ((c.level - c.start) / 100) * 2 + c.sem;
const termName = (l, s) => `${l}L ${s === 1 ? "first" : "second"} semester`;
const finalLevel = (d) => Math.max(...COURSES.filter((c) => c.dept === d).flatMap((c) => c.levels));

// extras that the semester about to start gets in career mode
function careerExtras(on) {
  const c = on && career.get();
  if (!c) return { money: 0, grade: 0, events: [], defence: null };
  const band = c.level >= 400 ? 400 : c.level;
  return {
    money: c.carry || 0,
    grade: -(c.fails || 0) * STRIKE_PENALTY,
    events: LEVEL_EVENTS[band] || [],
    defence: c.level === c.final && c.sem === 2 ? DEFENCE : null,
  };
}

function careerBegin(d, from) {
  career.set({
    dept: d,
    start: from,
    final: Math.max(from, finalLevel(d)),
    level: from,
    sem: 1,
    done: [],
    carry: 0,
    fails: 0,
  });
  careerIntro();
}

const LEVEL_NOTES = {
  100: "Welcome to campus. Everything is new and everyone looks lost.",
  200: "You know the good spots now. Second year can still humble you.",
  300: "Third year. Courses get serious and attachment is in the air.",
  400: "Fourth year. The courses are hard and the lecturers know your name.",
  500: "BMAS level. The last mile to the certificate.",
};
function careerIntro() {
  const c = career.get();
  level = c.level;
  sem = c.sem;
  dept = c.dept;
  const list = COURSES.filter((x) => x.dept === dept && x.levels.includes(level) && x.sem === sem);
  chosen = list.length ? any(list) : null;
  const note =
    c.level === c.final && c.sem === 2
      ? "Final semester. Project defence is coming. Almost there."
      : c.sem === 1
        ? LEVEL_NOTES[c.level] || ""
        : "Second semester. Same tired people, new courses.";
  const done = c.done.filter((x) => x.gpa !== null);
  const cgpa = done.length ? done.reduce((a, x) => a + x.gpa, 0) / done.length : 0;
  el(`<div class="label">Career mode · Semester ${spot(c)} of ${span(c)}</div><h1>${termName(c.level, c.sem)}</h1>
<p>${note}</p>
<div class="card"><p class="label">This semester's course</p><p><b>${chosen ? chosen.code + ": " + esc(chosen.title) : "No course list yet. You will get general questions."}</b></p>
<p class="label">Cumulative GPA: ${done.length ? cgpa.toFixed(2) : "none yet"} · Starting money: ${naira(START_MONEY + lastResult().bonus + (c.carry || 0))}${c.fails ? ` · Failed semesters: ${c.fails}/${MAX_STRIKES}` : ""}</p></div>
<button class="go" id="go">Start semester</button><button id="leave">Back to menu</button>`);
  document.getElementById("go").onclick = () => {
    nextCareer = true;
    start();
  };
  document.getElementById("leave").onclick = title;
}

// called when a career semester ends. Returns what to show next.
function careerRecord(gpa, out) {
  const c = career.get();
  c.done.push({ level: c.level, sem: c.sem, code: chosen && chosen.code, gpa: out ? null : gpa });
  c.carry = Math.min(Math.round(S.money / 2), CARRY_CAP);
  let note = "",
    over = false;
  if (out) note = "You deferred this semester, so you will take it again next session.";
  else if (gpa < 1.5) {
    c.fails++;
    note =
      c.fails >= MAX_STRIKES
        ? "That was your third failure without recovery. The school has asked you to withdraw."
        : `You failed this semester and must repeat it. Next time you start with ${STRIKE_PENALTY * c.fails} fewer grade points. Failed semesters: ${c.fails}/${MAX_STRIKES}.`;
    if (c.fails >= MAX_STRIKES) {
      over = true;
      c.withdrawn = true;
    }
  } else {
    if (gpa >= 2.4 && c.fails) {
      c.fails--;
      note = "Good recovery. One failed semester has been wiped from your record.";
    }
    if (c.sem === 2) {
      c.level += 100;
      c.sem = 1;
    } else c.sem = 2;
    if (c.level > c.final) over = true;
  }
  c.over = over;
  career.set(c);
  return { over, note, next: over ? "" : termName(c.level, c.sem) };
}

const GRAD_TITLES = [
  ["First class graduate", "Dr. of Garri Economics", "The one who dazzled"],
  ["Second class upper graduate", "Solid all through", "Respectable and employable"],
  [
    "Second class lower graduate",
    "Survived four years of drama",
    "Second class, first class vibes",
  ],
  ["Third class graduate", "Graduate by grace", "Papa's prayers worked"],
  ["Pass degree", "Made it, somehow", "The certificate is the certificate"],
];
function graduate() {
  const c = career.get();
  if (!c) return title();
  const done = c.done.filter((x) => x.gpa !== null);
  const cgpa = done.length ? done.reduce((a, x) => a + x.gpa, 0) / done.length : 0;
  const g = Math.round(cgpa * 100) / 100;
  const row = g >= 4.5 ? 0 : g >= 3.5 ? 1 : g >= 2.4 ? 2 : g >= 1.5 ? 3 : 4;
  const cls = ["First class", "Second class upper", "Second class lower", "Third class", "Pass"][
    row
  ];
  const who = c.withdrawn ? "Asked to withdraw" : any(GRAD_TITLES[row]);
  const extra = Math.max(0, c.done.length - span(c));
  const text = c.withdrawn
    ? `CAMPUS LIFE CAREER: I was asked to withdraw after ${c.done.length} semesters. Cumulative GPA ${g.toFixed(2)}. Can you graduate? ${GAME_LINK}`
    : `CAMPUS LIFE CAREER: I graduated with a ${cls} degree, "${who}". Cumulative GPA ${g.toFixed(2)} over ${c.done.length} semesters${extra ? ` (${extra} repeated)` : ""}. Can you beat it? ${GAME_LINK}`;
  const rows = c.done
    .map(
      (x) =>
        `<dt>${x.level}L ${x.sem === 1 ? "first" : "second"}${x.code ? " · " + x.code : ""}</dt><dd>${x.gpa === null ? "Deferred" : x.gpa.toFixed(2)}</dd>`,
    )
    .join("");
  el(`<div class="label">Career mode</div><div class="card slip"><div class="gpa">${g.toFixed(2)}</div><div class="label">Cumulative GPA out of 5.00</div>
<div class="stamp">${c.withdrawn ? "Withdrawn" : cls}</div><h2>${who}</h2>
<p class="label">${c.withdrawn ? "The road ended early. You can start again." : "Convocation photos are waiting."}</p><dl>${rows}</dl></div>
<button class="go" id="copy">Copy my result</button><textarea id="txt" rows="4" readonly>${text}</textarea><button id="menu">Back to menu</button>`);
  career.set(null);
  document.getElementById("menu").onclick = title;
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
}
