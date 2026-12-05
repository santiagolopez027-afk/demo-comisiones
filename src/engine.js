/* ===== Datos de ejemplo y motor de cálculo =====
   Personas y empresa de ejemplo. Las reglas de cada esquema están en ESQUEMAS y se cambian ahí. */

const PERIODO = { mes: "Noviembre 2026", diasTrab: 22, diasHab: 25, corte: "jueves 26/11 a las 12:55" };

const ESQUEMAS = {
  sucursal: {
    nombre: "Sucursal",
    mide: "Kilos por categoría de panadería",
    basico: 0.17, variable: 0.80, topeCategoria: 2, topeTotal: 1.2, usaCobertura: false,
    comisiones: [
      { id: "g1", label: "Comisión 1 % sobre venta", tasa: 0.01 },
      { id: "g2", label: "Comisión 2 % sobre venta", tasa: 0.02 },
      { id: "fiambres", label: "Comisión 1 % sobre fiambres", tasa: 0.01 }
    ]
  },
  preventa: {
    nombre: "Preventa de fiambres",
    mide: "Kilos por categoría de fiambres y cobertura de clientes",
    basico: 0.20, variable: 0.80, topeCategoria: 2, topeTotal: 1.2, usaCobertura: true,
    comisiones: [
      { id: "g1", label: "Comisión 1 % sobre venta", tasa: 0.01 },
      { id: "g2", label: "Comisión 2 % sobre venta", tasa: 0.02 }
    ]
  },
  corredor: {
    nombre: "Corredor de zona",
    mide: "Kilos por categoría de panadería y cobertura de clientes",
    basico: 0.20, variable: 0.80, topeCategoria: 2, topeTotal: 1.2, usaCobertura: true,
    comisiones: [
      { id: "g1", label: "Comisión 1 % sobre venta", tasa: 0.01 },
      { id: "g2", label: "Comisión 2 % sobre venta", tasa: 0.02 }
    ]
  }
};

/* categoría: [nombre, objetivo kg, vendido kg, peso %, clientes objetivo, clientes que compraron] */
const PANADERIA_SUC = [
  ["Aditivos", 250, 111, 10], ["Azúcares y sales", 1635, 323.25, 2], ["Cereales y almidón", 130, 65, 3],
  ["Chocolates y cacao", 198, 95.3, 3], ["Cremas", 400, 255, 3], ["Descartables", 200, 67, 2],
  ["Dulces y mermeladas", 150, 34.23, 3], ["Emulsionantes y conservantes", 36, 36, 1],
  ["Esencias y colorantes", 55, 28.77, 2], ["Especias y semillas", 50, 35.4, 1], ["Frutas", 130, 53.4, 1],
  ["Grasas", 200, 103, 8], ["Harinas de trigo", 5000, 453, 8], ["Jalea", 80, 10, 3], ["Levadura", 450, 79.1, 12],
  ["Maquinarias", 1, 0, 0], ["Margarinas especiales", 720, 40.27, 8], ["Margarinas hojaldre", 700, 0, 5],
  ["Margarinas masas", 50, 0, 5], ["Otros", 30, 0, 1], ["Polvo para hornear", 19, 11.4, 1],
  ["Premezclas", 220, 79, 5], ["Repostería", 35, 5.35, 4], ["Ropa y utensilios", 49, 62, 5],
  ["Salsas", 115, 60, 2], ["Salvado", 380, 28, 2]
];

const FIAMBRES_PREV = [
  ["Cremas", 200, 167.28, 4, 25, 17], ["Crudos", 15, 0, 4, 15, 0], ["Fiambres", 20, 0, 0, 17, 0],
  ["Encurtidos", 200, 0, 4, 6, 0], ["Jamones", 155, 55.07, 4, 12, 5], ["Levaduras", 130, 85.55, 4, 26, 25],
  ["Manteca y margarinas", 400, 107, 4, 37, 23], ["Mortadelas", 300, 87.7, 7, 26, 8], ["Otros", 3100, 82, 4, 17, 4],
  ["Paletas", 150, 30.2, 8, 26, 2], ["Quesos blandos", 1900, 1048.68, 20, 48, 37], ["Quesos duros", 190, 90.45, 5, 10, 11],
  ["Quesos semiduros", 2700, 682.22, 10, 48, 22], ["Salames", 99, 32.06, 10, 32, 9], ["Salchichas", 300, 237.6, 5, 16, 21],
  ["Untables", 700, 467, 7, 34, 16]
];

const PANADERIA_CORR = [
  ["Aditivos", 1300, 609.4, 10, 20, 8], ["Azúcares y sales", 5500, 3682.8, 2, 30, 14], ["Cereales y almidón", 500, 277.2, 3, 0, 0],
  ["Chocolates y cacao", 480, 411.4, 3, 20, 9], ["Cremas", 212, 99, 3, 13, 7], ["Descartables", 100, 4.4, 2, 0, 0],
  ["Dulces y mermeladas", 800, 418, 3, 30, 8], ["Emulsionantes y conservantes", 100, 90.2, 1, 0, 0],
  ["Esencias y colorantes", 300, 110, 2, 22, 9], ["Especias y semillas", 94, 59.4, 1, 12, 8], ["Frutas", 835, 170.1, 1, 0, 0],
  ["Grasas y aceites", 5500, 7524, 8, 19, 14], ["Harinas de trigo", 5000, 393.8, 8, 19, 3], ["Jalea", 580, 495, 3, 26, 9],
  ["Levadura", 3200, 1963.5, 12, 46, 25], ["Maquinarias", 1, 0, 0, 0, 0], ["Margarinas especiales", 4300, 3718, 8, 40, 15],
  ["Margarinas hojaldre", 1800, 660, 5, 24, 9], ["Margarinas masas", 1100, 132, 5, 8, 2], ["Otros", 50, 22, 1, 0, 0],
  ["Polvo para hornear", 70, 22, 1, 13, 4], ["Premezclas", 1500, 1137.4, 5, 13, 12], ["Repostería", 73, 6.6, 4, 0, 0],
  ["Ropa y utensilios", 80, 79.2, 5, 0, 0], ["Salsas", 250, 132, 2, 7, 5], ["Salvado", 600, 266.2, 2, 21, 7]
];

function aCategorias(filas) {
  return filas.map(f => ({ nombre: f[0], obj: f[1], vol: f[2], peso: f[3] / 100, cliObj: f[4] || 0, cliAct: f[5] || 0 }));
}

/* Variación determinística para tener más de una persona por esquema en el ejemplo */
function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function variar(filas, seed, piso, rango) {
  const r = rng(seed);
  return filas.map(f => {
    const k = piso + r() * rango, g = f.slice();
    g[2] = Math.round(f[1] * Math.min(1.6, (f[2] / f[1] || 0.05 * r()) * k) * 10) / 10;
    if (f[4]) g[5] = Math.max(0, Math.min(f[4] + 4, Math.round(f[5] * (0.8 + r() * 0.7))));
    return g;
  });
}

const PERSONAS = [
  { id: "suc-centro", nombre: "Sucursal Centro", tipo: "Sucursales", esquema: "sucursal", recibo: 1251930,
    cats: aCategorias(PANADERIA_SUC), ventas: { g1: 4070804.70, g2: 3980035.98, fiambres: 10388788.73 }, objetivoVentas: 32369640.60,
    incentivos: [{ label: "Incentivo por superar el objetivo en pesos", monto: 30000, regla: "ventas" }], para: "al encargado de la sucursal" },
  { id: "suc-norte", nombre: "Sucursal Norte", tipo: "Sucursales", esquema: "sucursal", recibo: 1251930,
    cats: aCategorias(variar(PANADERIA_SUC, 11, 1.25, 1.1)), ventas: { g1: 9812440.15, g2: 6120377.40, fiambres: 13740211.92 }, objetivoVentas: 28900000,
    incentivos: [{ label: "Incentivo por superar el objetivo en pesos", monto: 30000, regla: "ventas" }], para: "a la encargada de la sucursal" },
  { id: "prev-ruiz", nombre: "Tomás Ruiz", tipo: "Preventa de fiambres", esquema: "preventa", recibo: 1251930, cartera: 80, cobertura: false,
    cats: aCategorias(FIAMBRES_PREV), ventas: { g1: 16476929.03, g2: 2816572.42 }, objetivoVentas: 27462682.50,
    cobranza: { pct: 0.05, saldoCtaCte: 0.60, tope: 0.50 },
    incentivos: [{ label: "Incentivo de cobranza", monto: 30000, regla: "cobranza" }], para: "a Tomás Ruiz" },
  { id: "prev-mendez", nombre: "Carla Méndez", tipo: "Preventa de fiambres", esquema: "preventa", recibo: 1251930, cartera: 64, cobertura: false,
    cats: aCategorias(variar(FIAMBRES_PREV, 7, 0.9, 0.9)), ventas: { g1: 21304118.60, g2: 3391240.05 }, objetivoVentas: 24800000,
    cobranza: { pct: 0.05, saldoCtaCte: 0.41, tope: 0.50 },
    incentivos: [{ label: "Incentivo de cobranza", monto: 30000, regla: "cobranza" }], para: "a Carla Méndez" },
  { id: "corr-salas", nombre: "Diego Salas", tipo: "Corredores de zona", zona: "Zona Norte", esquema: "corredor", recibo: 1226349, cartera: 76, cobertura: true,
    cats: aCategorias(PANADERIA_CORR), ventas: { g1: 69925101.40, g2: 15041477.00 }, objetivoVentas: 96711036.40,
    incentivos: [{ label: "Incentivo por superar el objetivo en pesos", monto: 30000, regla: "ventas" }], para: "a Diego Salas" },
  { id: "corr-luna", nombre: "Rocío Luna", tipo: "Corredores de zona", zona: "Zona Valle", esquema: "corredor", recibo: 1226349, cartera: 58, cobertura: true,
    cats: aCategorias(variar(PANADERIA_CORR, 23, 0.75, 0.8)), ventas: { g1: 58211930.75, g2: 16904388.20 }, objetivoVentas: 71500000,
    incentivos: [{ label: "Incentivo por superar el objetivo en pesos", monto: 30000, regla: "ventas" }], para: "a Rocío Luna" }
];

/* modo: "hoy" (vendido a la fecha) | "cierre" (proyectado: kilos / días trabajados × días hábiles) */
function calcular(p, modo, conCobertura) {
  const e = ESQUEMAS[p.esquema];
  const factor = PERIODO.diasHab / PERIODO.diasTrab;
  const cob = e.usaCobertura && conCobertura;
  const base = p.recibo * 1.3;
  const bolsa = base * e.variable;
  const puntosDe = (c, pct) => {
    if (!c.obj || !c.peso) return 0;
    if (pct > e.topeCategoria) return c.peso * e.topeCategoria;
    const ratio = cob && c.cliObj ? c.cliAct / c.cliObj : 1;
    return pct * c.peso * ratio;
  };
  const cats = p.cats.map(c => {
    const pctHoy = c.obj ? c.vol / c.obj : 0;
    const kgCierre = c.vol * factor;
    const pctCierre = c.obj ? kgCierre / c.obj : 0;
    const pct = modo === "cierre" ? pctCierre : pctHoy;
    const ratio = cob && c.cliObj ? c.cliAct / c.cliObj : 1;
    const puntos = puntosDe(c, pct);
    const faltanKg = Math.max(0, c.obj - kgCierre);
    const margen = c.peso * e.topeCategoria - puntosDe(c, pctCierre);
    const sumaAlObjetivo = faltanKg > 0 && c.peso ? bolsa * Math.min(margen, c.peso * ratio * (faltanKg / c.obj)) : 0;
    return { ...c, pctHoy, kgCierre, pctCierre, pct, ratio, puntos, puntosHoy: puntosDe(c, pctHoy), puntosCierre: puntosDe(c, pctCierre),
      topeado: pct > e.topeCategoria, faltanKg, sumaAlObjetivo, pesosPorKg: c.obj && c.peso ? bolsa * c.peso * ratio / c.obj : 0,
      pesosPorCliente: cob && c.cliObj ? bolsa * c.peso * Math.min(pctCierre, e.topeCategoria) / c.cliObj : 0 };
  });
  const suma = k => Math.min(e.topeTotal, cats.reduce((s, c) => s + c[k], 0));
  const cumplHoy = suma("puntosHoy"), cumplCierre = suma("puntosCierre");
  const cumpl = modo === "cierre" ? cumplCierre : cumplHoy;
  const ventasTotal = Object.values(p.ventas).reduce((s, v) => s + v, 0);

  const lineas = [];
  lineas.push({ label: "Básico", detalle: pct0(e.basico) + " de la base", monto: r2(base * e.basico) });
  lineas.push({ label: "Objetivo de venta en kilos", detalle: pct2(cumpl) + " de " + pesos0(bolsa), monto: r2(bolsa * cumpl), clave: true });
  e.comisiones.forEach(c => lineas.push({ label: c.label, detalle: "sobre " + pesos0(p.ventas[c.id] || 0), monto: r2((p.ventas[c.id] || 0) * c.tasa) }));
  if (p.cobranza) {
    const ok = p.cobranza.saldoCtaCte <= p.cobranza.tope;
    lineas.push({ label: "Objetivo de cobranza", detalle: "saldo en cuenta corriente " + pct0(p.cobranza.saldoCtaCte) + ", tope " + pct0(p.cobranza.tope),
      monto: ok ? r2(base * p.cobranza.pct) : 0, estado: ok ? "ok" : "no" });
  }
  (p.incentivos || []).forEach(i => {
    let ok = false, detalle = "";
    if (i.regla === "ventas") { ok = ventasTotal > p.objetivoVentas; detalle = "lleva " + pct0(ventasTotal / p.objetivoVentas) + " del objetivo en pesos"; }
    if (i.regla === "cobranza") { ok = p.cobranza && p.cobranza.saldoCtaCte <= p.cobranza.tope; detalle = ok ? "cobranza dentro del tope" : "cobranza fuera del tope"; }
    lineas.push({ label: i.label, detalle, monto: ok ? i.monto : 0, estado: ok ? "ok" : "no" });
  });
  const total = r2(lineas.reduce((s, l) => s + l.monto, 0));
  const empujar = cats.filter(c => c.sumaAlObjetivo > 0).sort((a, b) => b.sumaAlObjetivo - a.sumaAlObjetivo).slice(0, 3);
  return { esquema: e, cob, base, bolsa, cats, cumplHoy, cumplCierre, cumpl, ventasTotal, lineas, total, empujar };
}

function r2(n) { return Math.round(n * 100) / 100; }
const _f2 = new Intl.NumberFormat("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const _f0 = new Intl.NumberFormat("es-AR", { maximumFractionDigits: 0 });
const _f1 = new Intl.NumberFormat("es-AR", { minimumFractionDigits: 0, maximumFractionDigits: 1 });
function pesos(n) { return "$\u00a0" + _f2.format(n); }
function pesos0(n) { return "$\u00a0" + _f0.format(n); }
function kilos(n) { return _f1.format(n) + "\u00a0kg"; }
function num1(n) { return _f1.format(n); }
function pct0(x) { return _f0.format(x * 100) + "\u00a0%"; }
function pct1(x) { return new Intl.NumberFormat("es-AR", { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(x * 100) + "\u00a0%"; }
function pct2(x) { return _f2.format(x * 100) + "\u00a0%"; }

if (typeof module !== "undefined") module.exports = { PERIODO, ESQUEMAS, PERSONAS, calcular, pesos, pct2 };
