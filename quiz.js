// Picks the pop quiz questions for a semester.

function termQs(c) {
  return (c.terms || []).flatMap(([t, d], i, a) => {
    const o = shuffle(a.filter((_, j) => j !== i)).slice(0, 2);
    return [
      ["Which of these matches “" + d + "”?", t, o[0][0], o[1][0]],
      ["Which best describes “" + t + "”?", d, o[0][1], o[1][1]],
    ];
  });
}

let QUIZ_WEEKS = [];
function quizEvent([subject, [q, right, ...wrong]]) {
  return [
    "Pop quiz · " + subject + ": " + esc(q),
    shuffle([right, ...wrong]).map((a) =>
      a === right
        ? [esc(a), "Correct! The lecturer nodded at you.", 0, 7, -3, 0, "quiz"]
        : [esc(a), "Wrong. The answer is " + esc(right) + ".", 0, -3, -3, 0],
    ),
  ];
}
// use every question in a bank once on this phone before any repeats
function fresh(key, pool, n) {
  let seen = [];
  try {
    seen = JSON.parse(localStorage.getItem("cl-seen-" + key)) || [];
  } catch (e) {}
  const uniq = pool.filter((q, i) => pool.findIndex((x) => x[0] === q[0]) === i);
  let left = shuffle(uniq.filter((q) => !seen.includes(q[0])));
  if (left.length < n) {
    seen = [];
    left = left.concat(shuffle(uniq.filter((q) => !left.includes(q))));
  }
  const out = left.slice(0, n);
  try {
    localStorage.setItem(
      "cl-seen-" + key,
      JSON.stringify(seen.concat(out.map((q) => q[0])).slice(-400)),
    );
  } catch (e) {}
  return out;
}
function quizSet() {
  if (chosen) {
    const bank = BANKS[chosen.bank];
    const pool = bank.qs.concat(termQs(bank), GEN[chosen.code] ? generated(chosen.code) : []);
    return fresh(chosen.code, pool, QUIZ_WEEKS.length).map((q) => [chosen.code, q]);
  }
  const subjects = shuffle(Object.keys(QUIZ));
  return QUIZ_WEEKS.map((w, i) => {
    const k = subjects[i % 3];
    return [k, fresh(k, QUIZ[k], i < 3 ? 1 : 2)[i < 3 ? 0 : 1]];
  });
}
