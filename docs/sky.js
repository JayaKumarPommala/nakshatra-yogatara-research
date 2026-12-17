// Orthographic projection of J499 directions. The sphere encodes angles only.
const $ = (id) => document.getElementById(id),
  rad = Math.PI / 180,
  cos = Math.cos,
  sin = Math.sin;
const canvas = $("sky"),
  ctx = canvas.getContext("2d"),
  box = $("viewer"),
  labels = $("labels");
const vector = (a, d) => [cos(a * rad) * cos(d * rad), sin(a * rad) * cos(d * rad), sin(d * rad)];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const two = (n) => String(n).padStart(2, "0");
const names = { H: "Strong support", L: "Leading candidate", P: "Plausible", D: "Disputed" };
let active = 3,
  lon,
  lat,
  zoom = 1,
  w,
  h,
  X,
  Y,
  R,
  points = [],
  play = false,
  last = 0,
  drag,
  frame;

const field = skyField.map(([a, b, m]) => [vector(a / 100, b / 100), m / 10]);
const dirs = stations.map((d) => vector(d.ra, d.dec)),
  old = stations.map((d) => vector(...d.ss));
const tags = stations.map((d, i) => {
  const t = document.createElement("button");
  t.className = "tag";
  t.textContent = d.name;
  t.hidden = true;
  t.onclick = () => (i === active ? showGroup(i) : select(i));
  labels.append(t);
  return t;
});
function elIcon(id, path) {
  $(id).innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + path + '"/></svg>';
}
elIcon("home", "M20 12a8 8 0 1 1-8-8 9 9 0 0 1 7 3M19 2v6h-6");
function rotate(on) {
  play = on;
  last = 0;
  elIcon("play", on ? "M8 5v14M16 5v14" : "M6 4l13 8-13 8z");
  $("play").setAttribute("aria-label", on ? "Pause rotation" : "Rotate sky");
  $("play").title = $("play").getAttribute("aria-label");
  if (on) schedule();
}
function select(i) {
  active = (i + 28) % 28;
  const d = stations[active];
  $("current").textContent = d.name;
  $("current").classList.toggle("long", d.name.length > 9);
  $("counter").textContent = two(d.id) + " / 28";
  $("star").textContent = d.star.split(" · ").reverse().join("  ·  ") + "  ·  HIP " + d.hip;
  rotate(false);
  lon = d.ra + 9;
  lat = clamp(d.dec - 6, -86, 86);
  zoom = 1;
  schedule();
}
$("prev").onclick = () => select(active - 1);
$("next").onclick = () => select(active + 1);
$("play").onclick = () => rotate(!play);
$("home").onclick = () => select(active);
$("detail").onclick = () => showGroup(active);
function scale(m) {
  zoom = clamp(zoom * m, 0.72, 2.8);
  schedule();
}
$("plus").onclick = () => scale(1.2);
$("minus").onclick = () => scale(1 / 1.2);
$("compare").onchange = schedule;
function schedule() {
  if (!frame) frame = requestAnimationFrame(paint);
}
function resize() {
  w = box.clientWidth;
  h = box.clientHeight;
  const dpr = Math.min(devicePixelRatio, 2);
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  schedule();
}
new ResizeObserver(resize).observe(box);
function line(a, b, color, width = 1) {
  ctx.beginPath();
  ctx.moveTo(...a);
  ctx.lineTo(...b);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke();
}
function circle(x, y, r, c, stroke = false, width = 1) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  if (stroke) {
    ctx.lineWidth = width;
    ctx.strokeStyle = c;
    ctx.stroke();
  } else {
    ctx.fillStyle = c;
    ctx.fill();
  }
}
function glow(x, y, r, color) {
  const p = ctx.createRadialGradient(x, y, 0, x, y, r);
  p.addColorStop(0, color);
  p.addColorStop(1, "transparent");
  circle(x, y, r, p);
}
// A faint, illustrative dust texture around the conventional Galactic equator.
// It is excluded from the data layers and from every visibility calculation.
let seed = 4921;
function rand() {
  seed = (1664525 * seed + 1013904223) >>> 0;
  return seed / 4294967296;
}
const pole = vector(173.983, 35.458),
  dust = [],
  outer = [];
for (let k = 0; k < 1900; k++) outer.push([rand(), rand(), rand()]);
for (let k = 0; k < 62000; k++) {
  const p = vector(rand() * 360, Math.asin(rand() * 2 - 1) / rad),
    e = dot(p, pole);
  const d = Math.abs(e + 0.022 * sin(27 * p[1]) + 0.014 * sin(39 * p[0]));
  if (d < 0.33 * rand() ** 2 && d > 0.012 * rand()) dust.push([p, rand(), d]);
}
function paint(now) {
  frame = null;
  if (!w) return;
  if (play) {
    lon += Math.min(48, now - (last || now)) * 0.004;
    last = now;
    schedule();
  }
  X = w * 0.49;
  Y = h * 0.5;
  R = Math.min(w * 0.427, h * 0.421) * zoom;
  const center = vector(lon, lat),
    east = vector(lon + 90, 0),
    north = vector(lon, lat + 90);
  const tilt = 0.26;
  const right = east.map((v, i) => v * cos(tilt) - north[i] * sin(tilt)),
    up = north.map((v, i) => v * cos(tilt) + east[i] * sin(tilt));
  function proj(p) {
    return [X + R * dot(p, right), Y - R * dot(p, up), dot(p, center)];
  }
  ctx.clearRect(0, 0, w, h);
  for (const [a, b, t] of outer) {
    const alpha = Math.min(1, a * 9, (1 - a) * 9, b * 12, (1 - b) * 12);
    ctx.fillStyle = "rgba(180,214,244," + alpha * t ** 4 * 0.7 + ")";
    ctx.fillRect(a * w, b * h, t * 1.45, t * 1.45);
  }
  const halo = ctx.createRadialGradient(X, Y, R * 0.88, X, Y, R * 1.24);
  halo.addColorStop(0, "#347b9f45");
  halo.addColorStop(0.35, "#54a7cf20");
  halo.addColorStop(1, "#47759f00");
  circle(X, Y, R * 1.24, halo);
  const bg = ctx.createRadialGradient(X - R * 0.26, Y - R * 0.34, R * 0.08, X, Y, R);
  bg.addColorStop(0, "#153657");
  bg.addColorStop(0.62, "#091e38");
  bg.addColorStop(0.91, "#0a263d");
  bg.addColorStop(0.985, "#173e57");
  bg.addColorStop(1, "#30637b");
  circle(X, Y, R, bg);
  ctx.save();
  ctx.clip();
  for (const [v, t, e] of dust) {
    const [x, y, z] = proj(v);
    if (z < 0.1) continue;
    const a = (0.33 - e) * t * z;
    ctx.globalAlpha = a * 0.34;
    ctx.fillStyle = t > 0.5 ? "#b5dcfc" : "#efc8b5";
    ctx.fillRect(x, y, 1 + t * 1.5, 1 + t * 1.5);
    if (t > 0.972) glow(x, y, 25 * zoom, "#badaff");
  }
  ctx.globalAlpha = 1;
  function curve(fn, from, to, color, lw = 1, step = 2) {
    ctx.beginPath();
    let prev = false;
    for (let a = from; a <= to; a += step) {
      const [x, y, z] = proj(fn(a));
      if (z >= 0) {
        if (!prev) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      prev = z >= 0;
    }
    ctx.strokeStyle = color;
    ctx.lineWidth = lw;
    ctx.stroke();
  }
  for (let j = 0; j < 360; j += 15) curve((b) => vector(j, b), -90, 90, "#8fc6da38", 0.68);
  for (let j = -75; j <= 75; j += 15) if (j) curve((a) => vector(a, j), 0, 360, "#94c8dc35", 0.7);
  ctx.setLineDash([6, 5]);
  curve((a) => vector(a, 0), 0, 360, "#8cdee0bd", 1.25);
  ctx.setLineDash([]);
  for (const [v, m] of field) {
    const [x, y, z] = proj(v);
    if (z < 0) continue;
    const size = Math.max(0.38, 1.92 - m * 0.274) * Math.sqrt(zoom);
    if (m < 2.4) glow(x, y, size * 5, "#cceaff99");
    circle(x, y, size, m < 3 ? "#e4f5ff" : m < 4.6 ? "#d6e8ffbe" : "#c4ddfca0");
  }
  function ecliptic(a) {
    return [cos(a * rad), sin(a * rad) * cos(24 * rad), sin(a * rad) * sin(24 * rad)];
  }
  curve(ecliptic, 0, 360, "#ffd18a35", 5, 1);
  curve(ecliptic, 0, 360, "#fcd089e0", 1.5, 1);
  for (let j = 0; j < 360; j += 2) {
    const v = ecliptic(j),
      p = proj(v);
    if (p[2] < 0) continue;
    const q = proj(
      v.map((a, i) => a + [0, -sin(24 * rad), cos(24 * rad)][i] * (j % 10 ? 0.011 : 0.024)),
    );
    line(p, q, "#eeca86bb", 0.9);
  }
  // The group segments indicate proposed members, not fixed historical outlines.
  stations.forEach((d, i) => {
    const members = d.points.map((q) => proj(vector(q[0], q[1])));
    members.forEach(([x, y, z], k) => {
      if (z < 0) return;
      const prev = members[k - 1];
      if (prev && prev[2] > 0)
        line(prev, [x, y], i === active ? "#ffdda3" : "#badbf282", i === active ? 1.6 : 1);
      circle(x, y, i === active ? 2.3 : 1.65, "#e7f8ff");
    });
  });
  const view = dirs.map(proj);
  if ($("compare").checked)
    old.forEach((v, i) => {
      const [x, y, z] = proj(v);
      if (z < 0) return;
      if (view[i][2] > 0) line(view[i], [x, y], "#ff907bba", 1.2);
      circle(x, y, 5, "#ff9280", true, 1.5);
    });
  points = [];
  view.forEach(([x, y, z], i) => {
    if (z < 0) return;
    points.push({ x, y, i });
    const on = active === i;
    glow(x, y, on ? 40 : 15, on ? "#ffb44ddd" : "#f8bc5799");
    if (on) {
      circle(x, y, 19, "#ffd28580", true);
      circle(x, y, 13, "#fcd585", true, 1.35);
    }
    circle(x, y, on ? 5.3 : 3.55, "#f8bf66");
    circle(x, y, on ? 3.6 : 2.2, "#fff8ce");
  });
  ctx.restore();
  circle(X, Y, R, "#acd5dfae", true, 1.2);
  circle(X, Y, R + 5, "#c3dcee33", true);
  circle(X, Y, R + 19, "#d6b57950", true, 0.8);
  for (let j = 0; j < 360; j += 2) {
    const a = j * rad,
      off = (d) => [X + (R + d) * cos(a), Y + (R + d) * sin(a)];
    line(off(8), off(j % 10 ? 11 : 17), j % 10 ? "#bddbed55" : "#ecc88ea0", 0.8);
    if (j % 90 === 0) circle(...off(19), 2, "#f5cb84");
  }
  const mobile = w < 560,
    taken = [];
  tags.forEach((t) => (t.hidden = true));
  for (const i of [
    active,
    ...stations
      .map((_, i) => i)
      .filter((i) => i !== active)
      .sort((a, b) => view[b][2] - view[a][2]),
  ]) {
    const [x, y, z] = view[i],
      on = i === active;
    if (
      z < 0 ||
      (!on && (z < 0.14 || taken.length >= (mobile ? 5 : 11))) ||
      x < 0 ||
      x > w ||
      y < 0 ||
      y > h
    )
      continue;
    const tag = tags[i];
    tag.className = "tag" + (on ? " active" : "");
    tag.hidden = false;
    const bw = tag.offsetWidth,
      bh = tag.offsetHeight;
    let ok = false;
    for (let [dx, dy] of [
      [0, -1],
      [0, 1],
      [1, -0.45],
      [-1, -0.45],
      [1, 0.55],
      [-1, 0.55],
    ]) {
      const tx = x + (bw / 2 + (on ? 22 : 9)) * dx,
        ty = y + (bh / 2 + (on ? 24 : 7)) * dy;
      const l = tx - bw / 2,
        t = ty - bh / 2,
        r = tx + bw / 2,
        b = ty + bh / 2;
      if (
        l < 0 ||
        r > w ||
        t < 10 ||
        b > h - 28 ||
        (r > w - 45 && b > h * 0.5) ||
        taken.some((q) => q[0] < r + 2 && q[2] > l - 2 && q[1] < b + 3 && q[3] > t - 3) ||
        points.some((p) => p.i !== i && p.x > l - 4 && p.x < r + 4 && p.y > t - 4 && p.y < b + 4)
      )
        continue;
      taken.push([l, t, r, b]);
      tag.style.left = tx + "px";
      tag.style.top = ty + "px";
      ok = true;
      break;
    }
    tag.hidden = !ok;
  }
}
function pan(dx, dy) {
  lon -= dx * cos(0.26) - dy * sin(0.26);
  lat = clamp(lat + dy * cos(0.26) + dx * sin(0.26), -86, 86);
  schedule();
}
canvas.onpointerdown = (e) => {
  rotate(false);
  canvas.setPointerCapture(e.pointerId);
  drag = [e.clientX, e.clientY, 0];
};
canvas.onpointermove = (e) => {
  if (!drag) return;
  const dx = e.clientX - drag[0],
    dy = e.clientY - drag[1];
  drag = [e.clientX, e.clientY, drag[2] + Math.hypot(dx, dy)];
  pan((dx * 60) / R, (dy * 60) / R);
};
canvas.onpointercancel = () => (drag = null);
canvas.onpointerup = (e) => {
  if (drag && drag[2] < 6) {
    const rect = canvas.getBoundingClientRect(),
      dist = (p) => Math.hypot(e.clientX - rect.left - p.x, e.clientY - rect.top - p.y);
    const p = points.slice().sort((a, b) => dist(a) - dist(b))[0];
    if (p && dist(p) < 17) p.i === active ? showGroup(active) : select(p.i);
  }
  drag = null;
};
canvas.onkeydown = (e) => {
  const actions = {
    ArrowLeft: () => pan(9, 0),
    ArrowRight: () => pan(-9, 0),
    ArrowUp: () => pan(0, 8),
    ArrowDown: () => pan(0, -8),
    "+": () => scale(1.2),
    "-": () => scale(1 / 1.2),
    Enter: () => showGroup(active),
    Home: () => select(active),
  };
  if (actions[e.key]) {
    e.preventDefault();
    rotate(false);
    actions[e.key]();
  }
};
select(3);
