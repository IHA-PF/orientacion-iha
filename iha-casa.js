// La casa holográfica de la portada (31/12/2026): Medellín de noche y una casa de vidrio que se puede tocar.
// Dibujo propio en canvas, sin bibliotecas. Cada punto de la casa lleva a un problema de la guía; los botones son HTML de verdad,
// así que funcionan con teclado y lector de pantalla. Con «reducir movimiento» la escena queda quieta.
(() => {
  "use strict";
  const LUZ = "255,194,122", HOLO = "121,228,255", VIO = "150,132,255";
  const sinMovimiento = matchMedia("(prefers-reduced-motion:reduce)");
  // Azar repetible: la ciudad es siempre la misma.
  const azar = ((s) => () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646)(7331);

  /* ---- La casa: cajas con caras, y dibujos sobre cada cara ---- */
  const caras = [];
  /** Caja: origen (x,y,z), tamaño (w,h,d). `deco` dibuja sobre una cara en coordenadas 0..1. */
  function caja(grupo, x, y, z, w, h, d, deco = {}, tono = {}) {
    const P = (a, b, c) => [x + a * w, y + b * h, z + c * d];
    const C = { f: [P(0, 0, 0), P(1, 0, 0), P(1, 1, 0), P(0, 1, 0), [0, 0, -1]], b: [P(1, 0, 1), P(0, 0, 1), P(0, 1, 1), P(1, 1, 1), [0, 0, 1]],
      l: [P(0, 0, 1), P(0, 0, 0), P(0, 1, 0), P(0, 1, 1), [-1, 0, 0]], r: [P(1, 0, 0), P(1, 0, 1), P(1, 1, 1), P(1, 1, 0), [1, 0, 0]],
      t: [P(0, 1, 0), P(1, 1, 0), P(1, 1, 1), P(0, 1, 1), [0, 1, 0]] };
    for (const k in C) {
      const [a, b, c, e, n] = C[k];
      caras.push({ grupo, v: [a, b, c, e], n, deco: (deco[k] || []).map((q) => ({ ...q, v: q.p.map(([u, t]) => [0, 1, 2].map((i) => a[i] + (b[i] - a[i]) * u + (e[i] - a[i]) * t)) })), ...tono });
    }
  }
  const cuadro = (u, t, w, h, o = {}) => ({ p: [[u, t], [u + w, t], [u + w, t + h], [u, t + h]], ...o });
  const raya = (...p) => ({ p, abierta: true });
  /** Ventanas en cuadrícula; `encendidas` son las que tienen luz de hogar. */
  const ventanas = (n, m, encendidas = [], mu = 0.07, mt = 0.16) => {
    const o = [], w = (1 - mu * (n + 1)) / n, h = (1 - mt * (m + 1)) / m;
    for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) o.push(cuadro(mu + i * (w + mu), mt + j * (h + mt), w, h, encendidas.includes(j * n + i) ? { luz: 0.85 } : { vidrio: 1 }));
    return o;
  };
  // Torre: el edificio y su reglamento.
  caja("edificio", 3.1, 0, 2.2, 3.4, 10.6, 3.2, { f: ventanas(4, 9, [5, 14, 19, 26, 33], 0.08, 0.035), l: ventanas(3, 9, [4, 12, 22], 0.09, 0.035), r: ventanas(3, 9, [7, 16], 0.09, 0.035) });
  caja("edificio", 4, 10.6, 3, 1.3, 0.7, 1.3);
  // Casa: tres niveles desplazados, como las de ladera.
  caja("casa", -4.2, 0, -1.6, 7.2, 2.5, 4.4, { f: [cuadro(0.06, 0.12, 0.3, 0.76, { vidrio: 1 }), raya([0.16, 0.12], [0.16, 0.88]), raya([0.26, 0.12], [0.26, 0.88]), cuadro(0.44, 0, 0.13, 0.84, { puerta: 1, grupo: "reserva", luz: 0.9 }), cuadro(0.6, 0.42, 0.06, 0.2, { grupo: "registro", vidrio: 1 }), cuadro(0.72, 0.12, 0.22, 0.62, { vidrio: 1 }), raya([0.83, 0.12], [0.83, 0.74])], l: ventanas(2, 1, [], 0.1, 0.2), r: ventanas(2, 1, [1], 0.1, 0.2) });
  caja("casa", -3.1, 2.5, -2.5, 6.6, 2.4, 4.8, { f: [cuadro(0.05, 0.14, 0.4, 0.72, { luz: 0.7, grupo: "anuncio" }), raya([0.185, 0.14], [0.185, 0.86]), raya([0.315, 0.14], [0.315, 0.86]), cuadro(0.52, 0.14, 0.42, 0.72, { vidrio: 1 }), raya([0.66, 0.14], [0.66, 0.86]), raya([0.8, 0.14], [0.8, 0.86])], l: ventanas(2, 1, [0], 0.1, 0.16), r: ventanas(2, 1, [], 0.1, 0.16) });
  caja("casa", -3.8, 4.9, -1.4, 4.2, 2.2, 3.6, { f: [cuadro(0.08, 0.14, 0.38, 0.72, { vidrio: 1 }), cuadro(0.54, 0, 0.38, 0.86, { vidrio: 1 }), raya([0.73, 0], [0.73, 0.86])], l: ventanas(2, 1, [1], 0.12, 0.16), r: ventanas(1, 1, [], 0.16, 0.16) });
  caja("casa", -4.2, 7.1, -1.8, 5, 0.22, 4.4);
  // Baranda de la terraza y escalera de entrada.
  const sueltas = [];
  const linea = (grupo, a, b, al = 1) => sueltas.push({ grupo, a, b, al });
  for (let i = 0; i <= 6; i++) linea("huesped", [0.6 + i * 0.48, 4.9, -2.45], [0.6 + i * 0.48, 5.75, -2.45], 0.7);
  linea("huesped", [0.6, 5.75, -2.45], [3.48, 5.75, -2.45]); linea("huesped", [3.48, 5.75, -2.45], [3.48, 5.75, 2.2]); linea("huesped", [3.48, 4.9, -2.45], [3.48, 5.75, -2.45]);
  for (let i = 0; i < 4; i++) { const y = -0.02 - i * 0.16, z = -1.7 - i * 0.42; linea("casa", [-1.35, y, z], [0.25, y, z], 0.6); linea("casa", [-1.35, y, z], [-1.35, y - 0.16, z], 0.5); linea("casa", [0.25, y, z], [0.25, y - 0.16, z], 0.5); }
  // Un huésped en la terraza.
  const px = 2.1, pz = -1.2, py = 4.9;
  [[[0, 0], [0.16, 0.62]], [[0.32, 0], [0.16, 0.62]], [[0.16, 0.62], [0.16, 1.15]], [[0.16, 1.05], [-0.08, 0.72]], [[0.16, 1.05], [0.42, 0.76]]].forEach(([a, b]) => linea("huesped", [px + a[0], py + a[1], pz], [px + b[0], py + b[1], pz]));
  for (let i = 0; i < 8; i++) { const a = (i / 8) * 6.283, b = ((i + 1) / 8) * 6.283; linea("huesped", [px + 0.16 + Math.cos(a) * 0.14, py + 1.32 + Math.sin(a) * 0.15, pz], [px + 0.16 + Math.cos(b) * 0.14, py + 1.32 + Math.sin(b) * 0.15, pz]); }
  // Recibo de impuestos sobre el techo.
  caja("impuestos", -2.9, 8.1, -0.6, 1.7, 2.3, 0.08, { f: [raya([0.16, 0.82], [0.84, 0.82]), raya([0.16, 0.68], [0.6, 0.68]), raya([0.16, 0.54], [0.84, 0.54]), raya([0.16, 0.4], [0.5, 0.4]), cuadro(0.16, 0.12, 0.68, 0.17, { luz: 0.55 })] }, { suave: 1 });

  /* ---- El valle: laderas con luces, lotes del POT y metrocable ---- */
  const altura = (x, z) => {
    const r = Math.abs(x) / 30, base = Math.pow(Math.max(0, r - 0.34), 1.3) * 13;
    return -0.66 + base * (0.82 + 0.18 * Math.sin(z * 0.17 + x * 0.06)) + Math.max(0, z - 20) * 0.13 * (1 + 0.55 * Math.sin(x * 0.16 + 1)) + 0.5 * Math.sin(x * 0.4) * Math.sin(z * 0.3) * Math.min(1, r * 2);
  };
  const curvas = [];
  for (let z = -10; z <= 54; z += 3.2) { const f = []; for (let x = -48; x <= 48; x += 2) f.push([x, altura(x, z), z]); curvas.push({ f, al: 0.32 * (1 - (z + 10) / 92) }); }
  for (let x = -48; x <= 48; x += 6) { const f = []; for (let z = -10; z <= 54; z += 3.2) f.push([x, altura(x, z), z]); curvas.push({ f, al: 0.12 }); }
  const luces = [];
  for (let i = 0; i < 2300; i++) {
    const lado = azar() < 0.5 ? -1 : 1, x = lado * (10 + Math.pow(azar(), 0.9) * 40), z = -6 + Math.pow(azar(), 0.8) * 60, k = azar();
    luces.push([x, altura(x, z) + 0.12, z, k < 0.5 ? 0 : k < 0.82 ? 1 : 2, 0.35 + azar() * 0.65, azar() * 6.28]);
  }
  const lotes = [[[-9, -5], [-4.8, -5], [-4.8, 4], [-9, 4]], [[-4.6, -5], [7.2, -5], [7.2, 6.2], [-4.6, 6.2]], [[7.4, -5], [12, -5], [12, 3], [7.4, 3]], [[7.4, 3.2], [12, 3.2], [12, 9], [7.4, 9]], [[-9, 4.2], [-4.8, 4.2], [-4.8, 10], [-9, 10]]];
  const cable = [[-34, 11, 26], [30, 9, 34]];

  const PUNTOS = { reserva: [-0.55, 1.2, -1.75], deposito: [2.1, 1.1, -1.75], anuncio: [-1.5, 3.7, -2.65], huesped: [2.25, 6.5, -1.2], edificio: [4.9, 9.2, 2.1], impuestos: [-2.05, 9.6, -0.7], zona: [-6.9, -0.5, -2.6] };
  // Caja fuerte del depósito, visible detrás del vidrio.
  caja("deposito", 1.55, 0.5, -1.72, 1.1, 1.1, 0.5, { f: [cuadro(0.14, 0.14, 0.72, 0.72), cuadro(0.4, 0.4, 0.2, 0.2, { luz: 0.9 })] }, { suave: 1 });

  /** fija: la casa se levanta una vez y queda quieta (páginas interiores). */
  function montar(lienzo, { puntos = {}, alTocar = () => {}, centro = () => [0.68, 0.6, 1], fija = false } = {}) {
    const quieto = { get matches() { return fija || sinMovimiento.matches; } };
    const g = lienzo.getContext("2d");
    if (!g) return null;
    let W = 0, H = 0, D = 1, yaw = -0.5, mira = 0, miraY = 0, yM = 0, pM = 0, activo = "", sobre = "", nace = sinMovimiento.matches ? 99 : 0, antes = 0, vivo = false, pedido = 0;
    const medir = () => { const r = lienzo.getBoundingClientRect(); D = Math.min(1.75, devicePixelRatio || 1); W = r.width; H = r.height; lienzo.width = Math.round(W * D); lienzo.height = Math.round(H * D); };
    let sy, cy, sp, cp, CX, CY, F;
    const camara = (t) => {
      yM += (mira - yM) * 0.05; pM += (miraY - pM) * 0.05;
      const a = yaw + yM * 0.16 + (quieto.matches ? 0 : Math.sin(t / 5200) * 0.045), p = 0.27 + pM * 0.045, [u, v, z] = centro(W, H);
      sy = Math.sin(a); cy = Math.cos(a); sp = Math.sin(p); cp = Math.cos(p); CX = W * u; CY = H * v; F = z;
    };
    const ver = ([x, y, z]) => { const X = x * cy - z * sy, Z = x * sy + z * cy, Y = (y - 3.6) * cp + Z * sp, Q = Z * cp - (y - 3.6) * sp + 27, k = (F * 27) / Math.max(4, Q); return [CX + X * k, CY - Y * k, Q, k]; };
    const color = (grupo) => (grupo && grupo === activo ? LUZ : grupo && grupo === sobre ? LUZ : null);
    const trazar = (q, cerrar) => { g.beginPath(); q.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); if (cerrar) g.closePath(); };
    function pintar(t) {
      camara(t);
      g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, W, H); g.lineJoin = g.lineCap = "round";
      const sube = Math.min(1, nace / 1.5), tope = -1 + sube * 15, asoma = (y) => Math.max(0, Math.min(1, (tope - y) / 1.1));
      // Laderas
      g.globalCompositeOperation = "lighter";
      for (const c of curvas) { trazar(c.f.map(ver)); g.strokeStyle = `rgba(${VIO},${c.al * sube})`; g.lineWidth = 1; g.stroke(); }
      for (const [x, y, z, k, b, f] of luces) { const p = ver([x, y, z]); if (p[0] < -4 || p[0] > W + 4) continue; const a = b * sube * (quieto.matches ? 0.9 : 0.78 + 0.22 * Math.sin(t / 900 + f)) * Math.min(1, 46 / p[2]), s = Math.max(1, Math.min(2.8, p[3] / 11)); g.fillStyle = `rgba(${k === 0 ? LUZ : k === 1 ? HOLO : VIO},${a})`; g.fillRect(p[0], p[1], s, s); }
      // Metrocable
      { const a = ver(cable[0]), b = ver(cable[1]); g.strokeStyle = `rgba(${HOLO},${0.3 * sube})`; g.beginPath(); g.moveTo(a[0], a[1]); g.quadraticCurveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 26, b[0], b[1]); g.stroke(); for (let i = 0; i < 5; i++) { const u = (i / 5 + (quieto.matches ? 0 : t / 90000)) % 1, x = (1 - u) ** 2 * a[0] + 2 * u * (1 - u) * ((a[0] + b[0]) / 2) + u * u * b[0], y = (1 - u) ** 2 * a[1] + 2 * u * (1 - u) * ((a[1] + b[1]) / 2 + 26) + u * u * b[1]; g.strokeStyle = `rgba(${HOLO},${0.75 * sube})`; g.strokeRect(x - 3.5, y + 5, 7, 6); g.fillStyle = `rgba(${LUZ},${0.55 * sube})`; g.fillRect(x - 2, y + 7, 4, 2.4); } }
      // Lotes del POT
      lotes.forEach((l, i) => { const q = l.map(([x, z]) => ver([x, -0.64, z])), c = color("zona"); trazar(q, true); g.fillStyle = `rgba(${c || (i % 2 ? VIO : HOLO)},${(c ? 0.2 : 0.055) * sube})`; g.fill(); g.strokeStyle = `rgba(${c || HOLO},${(c ? 0.95 : 0.34) * sube})`; g.lineWidth = c ? 1.6 : 1; g.stroke(); });
      // Volúmenes, de atrás hacia adelante
      const orden = caras.map((c) => { const q = c.v.map(ver), m = (q[0][0] - q[1][0]) * (q[2][1] - q[1][1]) - (q[0][1] - q[1][1]) * (q[2][0] - q[1][0]); return { c, q, m, z: (q[0][2] + q[1][2] + q[2][2] + q[3][2]) / 4 }; }).filter((o) => o.m > 0).sort((a, b) => b.z - a.z);
      for (const { c, q } of orden) {
        const y = (c.v[0][1] + c.v[2][1]) / 2, a = asoma(y); if (!a) continue;
        const e = color(c.grupo), al = (c.suave ? 0.9 : 1) * a;
        g.globalCompositeOperation = "source-over"; trazar(q, true); g.fillStyle = e ? `rgba(54,36,34,${0.86 * a})` : c.n[1] ? `rgba(24,42,104,${0.78 * a})` : c.n[2] ? `rgba(9,19,58,${0.84 * a})` : `rgba(6,13,42,${0.86 * a})`; g.fill();
        g.globalCompositeOperation = "lighter";
        g.strokeStyle = `rgba(${e || HOLO},${0.16 * al})`; g.lineWidth = 5; g.stroke(); g.strokeStyle = `rgba(${e || HOLO},${(e ? 1 : 0.82) * al})`; g.lineWidth = e ? 1.7 : 1.15; g.stroke();
        for (const d of c.deco) {
          const w = d.v.map(ver), ce = color(d.grupo) || e; trazar(w, !d.abierta);
          if (d.luz) { g.fillStyle = `rgba(${LUZ},${(ce ? 0.95 : d.luz * 0.5) * a})`; g.fill(); if (ce) { g.strokeStyle = `rgba(${LUZ},.3)`; g.lineWidth = 9; g.stroke(); } } else if (d.vidrio) { g.fillStyle = `rgba(${ce || HOLO},${(ce ? 0.3 : 0.07) * a})`; g.fill(); }
          g.strokeStyle = `rgba(${ce || HOLO},${(ce ? 0.95 : 0.4) * a})`; g.lineWidth = ce ? 1.4 : 0.8; g.stroke();
        }
      }
      for (const l of sueltas) { const a = asoma(l.a[1]), e = color(l.grupo); if (!a) continue; const p = ver(l.a), q = ver(l.b); g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]); g.strokeStyle = `rgba(${e || HOLO},${(e ? 1 : 0.7) * l.al * a})`; g.lineWidth = e ? 1.7 : 1; g.stroke(); }
      // Plano que levanta la casa al abrir la página
      if (nace < 1.5) { const q = [[-5.4, -3.4], [7.4, -3.4], [7.4, 6.4], [-5.4, 6.4]].map(([x, z]) => ver([x, tope, z])); trazar(q, true); g.strokeStyle = `rgba(${HOLO},${0.9 * (1 - sube * 0.6)})`; g.lineWidth = 1.4; g.stroke(); g.fillStyle = `rgba(${HOLO},.07)`; g.fill(); }
      for (const k in puntos) { const p = ver(PUNTOS[k]), b = puntos[k]; b.style.transform = `translate(${p[0].toFixed(1)}px,${p[1].toFixed(1)}px)`; b.style.opacity = asoma(PUNTOS[k][1] + 1); }
    }
    const paso = (t) => { pedido = 0; if (!vivo) return; if (t - antes >= 30) { nace += Math.min(0.06, (t - antes) / 1000) * (antes ? 1 : 0); antes = t; pintar(t); } if (!quieto.matches || nace < 1.6) pedido = requestAnimationFrame(paso); };
    const andar = (si) => { vivo = si; if (si && !pedido) { antes = 0; pedido = requestAnimationFrame(paso); } };
    const una = () => { if (!pedido) requestAnimationFrame((t) => pintar(t)); };
    medir(); new ResizeObserver(() => { medir(); una(); }).observe(lienzo);
    let visible = false; new IntersectionObserver(([e]) => { visible = e.isIntersecting; andar(visible && !document.hidden); }).observe(lienzo);
    document.addEventListener("visibilitychange", () => andar(visible && !document.hidden));
    if (!quieto.matches && matchMedia("(pointer:fine)").matches) addEventListener("pointermove", (e) => { mira = (e.clientX / innerWidth - 0.5) * 2; miraY = (e.clientY / innerHeight - 0.5) * 2; }, { passive: true });
    for (const k in puntos) { const b = puntos[k]; b.addEventListener("click", () => alTocar(k)); for (const [ev, v] of [["pointerenter", k], ["pointerleave", ""], ["focus", k], ["blur", ""]]) b.addEventListener(ev, () => { sobre = v; if (quieto.matches) una(); }); }
    return { elegir(k) { activo = k || ""; if (quieto.matches) una(); } };
  }
  // Encuadre para una banda de encabezado: a la derecha en pantallas anchas, abajo en el teléfono.
  const enBanda = (w, h) => (w > 900 ? [0.77, 0.55, Math.min(h / 17.5, w / 46)] : w > 700 ? [0.78, 0.56, h / 22] : [0.5, 1 - (w * 0.24) / h, w / 28]);
  window.IHA_CASA = { montar, enBanda, puntos: Object.keys(PUNTOS) };
  dispatchEvent(new Event("iha-casa"));
})();
