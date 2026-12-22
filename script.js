// ✏️ EDIT YOUR DETAILS HERE
const START = "2026-09-06T00:00:00";   // the day you got together
const MESSAGE = "Every month with you shows me that time can be measured in smiles. You are still my favourite part of every day.";
const LETTER = "My love, thank you for choosing me, on the easy days and the hard ones. I would choose you again every time.";
const ENDING = "Today, tomorrow, and all the months still waiting for us.";
// for a real photo, put the file in this folder and write its name, e.g. "us.jpg"
const PHOTOS = [["930e0d949d284dd5a52b632864f50964.webp", "the first time"], ["81cbd58f6e2845ec926309bee2e5c943.jpg", "that afternoon"], ["9dd55f00ff654bb3acf74c4975a8b535.jpg", "our trip"]];
const STORY = [["Our first date", "Mall, Hitting, and two hours that felt like two minutes."],
               ["When I said I love you", "No script. Just you and me."],
               ["Today", "And I am still so happy it's you."]];

const $ = s => document.querySelector(s);
$("#message").textContent = MESSAGE;
$("#letter").textContent = LETTER;
$("#ending").textContent = ENDING;
PHOTOS.forEach(([src, cap]) => {
  const f = document.createElement("figure");
  f.innerHTML = `<div></div><figcaption>${cap}</figcaption>`;
  if (src) f.firstChild.style.backgroundImage = `url("${src}")`;
  $("#photos").append(f);
});
$("#story").innerHTML = STORY.map(([t, d]) => `<article><b>${t}</b><br>${d}</article>`).join("");
$("#envelope").onclick = () => $("#letter").hidden = !$("#letter").hidden;

function tick() {
  let s = Math.max(0, (Date.now() - new Date(START)) / 1000 | 0);
  const parts = [["days", s / 86400 | 0], ["hours", s / 3600 % 24 | 0], ["mins", s / 60 % 60 | 0], ["secs", s % 60]];
  $("#count").innerHTML = parts.map(([n, v]) => `<div><b>${v}</b>${n}</div>`).join("");
}
tick(); setInterval(tick, 1000);

// hold the fingerprint to unlock
const finger = $("#finger");
let timer, p = 0;
function stop() { clearInterval(timer); if (p < 100) { p = 0; finger.style.setProperty("--p", 0); } }
finger.onpointerdown = () => {
  stop();
  timer = setInterval(() => {
    finger.style.setProperty("--p", p += 2);
    if (p >= 100) {
      clearInterval(timer);
      $("#hint").textContent = "Fingerprint recognised ♥";
      $("#flash").classList.add("on");
      setTimeout(() => { $("#lock").hidden = true; $("main").hidden = false; scrollTo(0, 0); }, 900);
    }
  }, 40);
};
finger.onpointerup = finger.onpointerleave = finger.onpointercancel = stop;
finger.oncontextmenu = e => e.preventDefault();

// falling petals
const c = $("#petals"), x = c.getContext("2d");
const petals = Array.from({length: 45}, () => ({x: Math.random(), y: Math.random(), r: 4 + Math.random() * 6, v: .0006 + Math.random() * .0012}));
(function fall() {
  c.width = innerWidth; c.height = innerHeight;
  x.fillStyle = "#e0294a99";
  petals.forEach((o, i) => {
    x.fillStyle = ["#e0294a99", "#ff8fa399", "#f4bd5599"][i % 3];
    o.y = (o.y + o.v) % 1;
    x.beginPath();
    x.ellipse(o.x * c.width + Math.sin(o.y * 20) * 20, o.y * c.height, o.r, o.r / 2, o.y * 15, 0, 7);
    x.fill();
  });
  requestAnimationFrame(fall);
})();

// fade each part in as you scroll to it
const seen = new IntersectionObserver(list => list.forEach(e => e.isIntersecting && e.target.classList.add("show")), {threshold: .15});
document.querySelectorAll("main section").forEach(s => seen.observe(s));
