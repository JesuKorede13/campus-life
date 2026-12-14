// Small helpers used everywhere.

const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
function shuffle(x) {
  const d = [...x];
  for (let i = d.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [d[i], d[j]] = [d[j], d[i]];
  }
  return d;
}
const any = (a) => a[(Math.random() * a.length) | 0];
const clamp = (v) => Math.max(0, Math.min(100, v));
const naira = (n) => (n < 0 ? "−" : "") + "₦" + Math.abs(n).toLocaleString("en-NG");
