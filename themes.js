// Each department gets its own colours and a line of campus mood. The colours live in style.css.

const MOODS = {
  csc: "Lab 3 · The Wi-Fi is down and the deadline is not.",
  eco: "Demand is high. Pocket money is not.",
  his: "Past questions, present stress, long essays.",
  pcr: "Peace studies. Stay calm in exam week.",
  eng: "Read it. Write it. Rewrite it. Submit at 11:59.",
  psy: "Everyone is analysing everyone.",
  mcm: "Lights, camera, deadline.",
};

// Colours the page for a department (null puts the default colours back).
function theme(d) {
  const banner = document.getElementById("banner"),
    name = d && FACULTIES.flatMap((f) => f[1]).find((x) => x[0] === d);
  document.documentElement.dataset.dept = name ? d : "";
  banner.hidden = !name;
  if (name)
    banner.innerHTML = `<span class="label">${esc(name[1])}</span><b>${esc(MOODS[d] || "")}</b>`;
}
