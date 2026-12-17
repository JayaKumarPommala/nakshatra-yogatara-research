const repo = "https://github.com/pommala08/nakshatra-yogatara-research/blob/main/research/";
document
  .querySelectorAll("[data-chapter]")
  .forEach((a) => (a.href = repo + a.dataset.chapter + ".md"));
const norm = (s) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/sh/g, "s")
    .replace(/ri/g, "r")
    .replace(/ee/g, "i")
    .replace(/th/g, "t")
    .replace(/[^a-z0-9α-ω]/g, "");
const explanations = [
  "Sheratan is north of γ Ari. Adding Hamal to this pair changes which member is northernmost.",
  "The southern rule suggests testing 35 and 41 Ari against each other. The working list keeps 35 Ari.",
  "The Pleiades contain many more stars than the six in this example. Changing the visible subset can change the southern choice.",
  "Aldebaran marks the eastern end of this V-shaped group. The five stars suggest a cart, while another account names a single star.",
  "Meissa is the northern point of the small triangle at the head of Orion. A larger Orion figure gives a different test.",
  "Betelgeuse fits this position better than Alhena. A separate transit table favours Alhena for one interval.",
  "Pollux is both brighter and farther east than Castor. Its reconstructed gap is 0.36°, compared with 4.98° for Castor.",
  "The adopted triplet puts δ Cancri between two companions in declination. Another tradition counts one star.",
  "With all six stars included, ζ Hydrae lies farthest east. The historical position fits ε Hydrae more closely, leaving the choice open.",
  "Regulus is bright and sits at the southern end of the Sickle. Its small coordinate gap adds support.",
  "Zosma is north of Chertan in the western half of a four-star bed figure.",
  "The northern member is 93 Leonis. Denebola is brighter and has a much smaller gap of 0.72°.",
  "A five-star hand in Corvus gives a special directional rule. The precise ordering of the fingers matters.",
  "Spica is the conspicuous single star. Its identification alone does not settle the historical longitude origin.",
  "Arcturus is the proposed single bright star. A reference star can lie far from the path of the Moon.",
  "The working calculation uses ι¹ Librae as a proxy. A different two-star reading places the figure at α¹ and α² Librae.",
  "The word middle is difficult to apply to four stars. Dschubba is retained for the calculation.",
  "Antares is the bright middle member of the familiar three-star row.",
  "The extent of the Scorpion’s tail changes the easternmost selection. Shaula is the working candidate.",
  "The catalogue choice is Kaus Media. Including λ Sagittarii in this figure challenges a northernmost reading.",
  "Nunki is the proposed northern member of this four-star reconstruction.",
  "Vega stands out in Lyra. Several stars in this region work as observation references, so the network does not identify Vega uniquely.",
  "Altair lies between the other two members and is the brightest of the three.",
  "The western rule favours Rotanev. Sualocin is a closer coordinate match.",
  "The calculation uses λ Aquarii. A full hundred-member reconstruction has yet to be established.",
  "Scheat is north of Markab. Markab fits the position better at 3.38°, leaving a conflict between the two tests.",
  "Alpheratz is farther north and closer to the historical position than Algenib, but the residual remains large.",
  "ζ Piscium is the proposed reference. Using it to orient the instrument leaves a measurable declination difference.",
];
function designation(raw) {
  const greek = {
    Alp: "α",
    Bet: "β",
    Gam: "γ",
    Del: "δ",
    Eps: "ε",
    Zet: "ζ",
    Eta: "η",
    The: "θ",
    Iot: "ι",
    Kap: "κ",
    Lam: "λ",
    Mu: "μ",
    Nu: "ν",
    Xi: "ξ",
    Omi: "ο",
    Pi: "π",
    Rho: "ρ",
    Sig: "σ",
    Tau: "τ",
    Ups: "υ",
    Phi: "φ",
    Chi: "χ",
    Psi: "ψ",
    Ome: "ω",
  };
  const con = raw.slice(-3),
    prefix = raw.slice(0, -3).trim(),
    m = prefix.match(/^\d*([A-Za-z]+)([12]?)$/);
  return (m && greek[m[1]] ? greek[m[1]] + ({ 1: "¹", 2: "²" }[m[2]] || "") : prefix) + " " + con;
}
function groupChart(d) {
  const pt = d.points.map(([a, b, m, id], i) => [
    (((a - d.ra + 540) % 360) - 180) * cos(d.dec * rad),
    b - d.dec,
    m,
    id,
    i + 1,
  ]);
  const span = (n) => [Math.min(...pt.map((p) => p[n])), Math.max(...pt.map((p) => p[n]))];
  const [l, r] = span(0),
    [b, t] = span(1),
    k = Math.min(402 / Math.max(0.1, r - l), 144 / Math.max(0.1, t - b));
  let dots = "",
    path = "",
    legend = [];
  for (const [ra, dec, m, id, i] of pt) {
    const x = 260 + (ra - (l + r) / 2) * k,
      y = 120 - (dec - (b + t) / 2) * k,
      sel = id === d.hip;
    path += x + "," + y + " ";
    dots += `<circle cx="${x}" cy="${y}" r="${Math.max(3, 7 - 0.72 * m)}" fill="${sel ? "#efc880" : "#d6edff"}"/>`;
    if (sel) dots += `<circle cx="${x}" cy="${y}" r="12" fill="none" stroke="#efc880"/>`;
    dots += `<text x="${x + 12}" y="${y - 10}" fill="#fff" font-size="18">${i}</text>`;
    legend.push(i + " · " + designation(d.points[i - 1][4]) + " (HIP " + id + ")");
  }
  return `<svg viewBox="0 0 520 242" role="img" aria-label="Proposed group for ${d.name}. North up, east right."><path d="M40 120H480M260 25V215" stroke="#19334e" stroke-dasharray="4 6"/><polyline points="${path}" stroke="#65829e" fill="none"/>${dots}<g fill="#9ab3ca" font-size="16"><text x="252" y="22">N</text><text x="494" y="125">E</text><text x="12" y="125">W</text><text x="253" y="234">S</text></g></svg><small>${legend.join("  /  ")}</small>`;
}
function showGroup(i) {
  const d = stations[i];
  rotate(false);
  $("contents").innerHTML =
    `<div class="over">Station ${two(i + 1)} · ${names[d.grade]}</div><h2>${d.name}</h2><p><strong>${d.star}</strong> · HIP ${d.hip} · ${d.gap}° gap</p>${groupChart(d)}<p>${explanations[i]}</p><small>Counts and shape · ${d.shape.replaceAll(" / ", " or ")}. The chart shows ${d.points.length === 1 ? "only the proposed star" : "one proposed grouping with illustrative lines"}. Each chart uses its own scale at J499. Gold marks the working candidate.</small><details><summary>Check the coordinates</summary><p>Historical longitude D = ${d.D}° and offset V = ${d.V}° give right ascension ${d.ss[0].toFixed(2)}° and declination ${d.ss[1].toFixed(2)}°. The proposed star gives ${d.ra.toFixed(2)}° and ${d.dec.toFixed(2)}° respectively. Their angular separation is ${d.gap}°.</p><a href="${repo}05-coordinates.md">Coordinate method</a></details>`;
  $("locate").onclick = () => {
    $("group").close();
    select(i);
    $("atlas").scrollIntoView({ behavior: "instant" });
    canvas.focus({ preventScroll: true });
  };
  $("group").showModal();
  $("group").scrollTop = 0;
}
$("close").onclick = () => $("group").close();
let expanded = false;
function populate() {
  const q = norm($("search").value),
    f = $("filter").value;
  const list = stations.filter(
    (d) =>
      (!f || f === d.grade) &&
      norm(d.name + " " + d.star + " HIP " + d.hip + " " + d.members + " " + d.id).includes(q),
  );
  $("rows").replaceChildren();
  for (const d of list.slice(0, expanded || q || f ? 28 : 7)) {
    const btn = document.createElement("button");
    btn.className = "row";
    btn.innerHTML = `<span>${two(d.id)}</span><strong>${d.name}</strong><span>${d.star}</span><span>${d.gap}°</span><small class="${d.grade}">${names[d.grade]}</small>`;
    btn.onclick = () => showGroup(d.id - 1);
    $("rows").append(btn);
  }
  $("count").textContent = list.length
    ? $("rows").children.length + " of " + list.length + " shown"
    : "No matches. Try another name.";
  $("expand").hidden = !!(q || f);
  $("expand").style.display = q || f ? "none" : "flex";
  $("expand").textContent = expanded ? "Show fewer" : "Show all 28";
}
$("expand").onclick = () => {
  expanded = !expanded;
  populate();
  if (!expanded) $("catalogue").scrollIntoView();
};
$("search").oninput = $("filter").onchange = populate;
populate();
const parts = [
  "Nostrils",
  "Eyes",
  "Ears",
  "Shoulders",
  "Rib 8",
  "Rib 7",
  "Rib 6",
  "Rib 5",
  "Rib 4",
  "Rib 3",
  "Rib 2",
  "Rib 1",
  "Rear feet",
  "Hips",
];
parts.forEach((part, i) => {
  const a = stations[(21 + i) % 28],
    b = stations[20 - i];
  const button = document.createElement("button");
  button.className = "pair";
  button.dataset.right = String(a.id);
  button.innerHTML = `<span>${a.name}</span><span>${part}</span><span>${b.name}</span>`;
  button.onclick = () => {
    document
      .querySelectorAll(".pair")
      .forEach((p) => p.setAttribute("aria-pressed", String(p === button)));
    $("duo").innerHTML =
      `<div class="over">${part} · ${i >= 4 && i < 12 ? "Reversed order" : "Named pair"}</div><p>${a.name} · ${a.star}<br>${b.name} · ${b.star}</p>${(Math.acos(clamp(dot(dirs[a.id - 1], dirs[b.id - 1]), -1, 1)) / rad).toFixed(1)}° apart on the J499 sphere<br><a class="motion-link" href="shishumara.html?right=${a.id}">See this pair in 3D <span aria-hidden="true">→</span></a>`;
  };
  $("pairlist").append(button);
});
// The atlas and animation list the same pairs in opposite directions.
const rightId = new URLSearchParams(location.search).get("right");
const pairButtons = [...$("pairlist").children];
(pairButtons.find((button) => button.dataset.right === rightId) || pairButtons[0]).click();
const links = [...document.querySelectorAll("nav a")];
function locationMark() {
  const section =
    links.filter((a) => document.querySelector(a.hash).getBoundingClientRect().top < 170).pop() ||
    links[0];
  links.forEach((l) => l.classList.toggle("active", l === section));
  if (section !== links[0] && play) rotate(false);
}
addEventListener("scroll", locationMark, { passive: true });
locationMark();
