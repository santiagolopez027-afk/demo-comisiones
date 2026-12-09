/* ===== Datos de ejemplo y motor de cálculo =====
   Todo lo que hay acá es inventado: personas, zonas, categorías, artículos, reglas, porcentajes, kilos, clientes e importes.
   No corresponde a ninguna empresa ni persona real.
   Las reglas de cada esquema están en ESQUEMAS y se cambian ahí (o desde la pantalla «Objetivos y reglas»). */

const PERIODO_INI = { mes: "Noviembre 2026", diasTrab: 22, diasHab: 25, corte: "jueves 26/11 a las 8:40" };
const PERIODO = { ...PERIODO_INI };

/* Reglas de ejemplo, inventadas: porcentajes, topes y grupos no corresponden a ninguna empresa.
   Una persona puede traer sus propias reglas en p.reglas (así se controlan casos reales fuera de este repo). */
const ESQUEMAS = {
  sucursal: {
    nombre: "Sucursal", resumen: "Kilos de la línea seca",
    mide: "Kilos por categoría de la línea seca",
    basico: 0.15, variable: 0.75, factorBase: 1, topeCategoria: 1.5, topeTotal: 1.3, usaCobertura: false,
    comisiones: [
      { id: "g1", grupo: "Grupo 1 de categorías", tasa: 0.008 },
      { id: "g2", grupo: "Grupo 2 de categorías", tasa: 0.015 },
      { id: "fria", grupo: "Línea fría", sobre: "la línea fría", tasa: 0.005 }
    ]
  },
  preventa: {
    nombre: "Preventa", resumen: "Kilos de la línea fría y cobertura",
    mide: "Kilos por categoría de la línea fría y cobertura de clientes",
    basico: 0.18, variable: 0.75, factorBase: 1, topeCategoria: 1.5, topeTotal: 1.3, usaCobertura: true,
    comisiones: [
      { id: "g1", grupo: "Grupo 1 de categorías", tasa: 0.008 },
      { id: "g2", grupo: "Grupo 2 de categorías", tasa: 0.015 }
    ]
  },
  corredor: {
    nombre: "Corredor de zona", resumen: "Kilos de la línea seca y cobertura",
    mide: "Kilos por categoría de la línea seca y cobertura de clientes",
    basico: 0.18, variable: 0.75, factorBase: 1, topeCategoria: 1.5, topeTotal: 1.3, usaCobertura: true,
    comisiones: [
      { id: "g1", grupo: "Grupo 1 de categorías", tasa: 0.008 },
      { id: "g2", grupo: "Grupo 2 de categorías", tasa: 0.015 }
    ]
  }
};
const ESQUEMAS_INI = JSON.parse(JSON.stringify(ESQUEMAS));

/* Categorías generales de una distribuidora de alimentos, inventadas para el ejemplo.
   categoría: [nombre, objetivo kg, vendido kg, peso %, clientes objetivo, clientes que compraron] */
const CATS_SUC_A = [["Fideos y arroz", 900, 458.0, 15], ["Infusiones", 730, 336.9, 14], ["Aceites y aderezos", 720, 376.4, 12], ["Conservas", 400, 193.9, 10], ["Galletitas", 410, 256.8, 10], ["Legumbres", 250, 94.9, 8], ["Golosinas", 180, 114.3, 8], ["Bebidas", 1780, 441.2, 8], ["Snacks", 200, 142.6, 8], ["Limpieza", 570, 306.1, 7]];

const CATS_SUC_B = [["Fideos y arroz", 1150, 1531.6, 15], ["Infusiones", 760, 386.1, 14], ["Aceites y aderezos", 780, 649.0, 12], ["Conservas", 490, 270.8, 10], ["Galletitas", 350, 298.2, 10], ["Legumbres", 280, 241.3, 8], ["Golosinas", 190, 96.9, 8], ["Bebidas", 1880, 1559.7, 8], ["Snacks", 170, 191.7, 8], ["Limpieza", 530, 256.2, 7]];

const CATS_PREV_1 = [["Lácteos", 1550, 455.5, 20, 42, 22], ["Quesos", 810, 390.1, 18, 16, 16], ["Embutidos", 420, 283.8, 15, 34, 34], ["Yogures y postres", 520, 167.7, 12, 13, 7], ["Pastas frescas", 250, 100.2, 10, 33, 27], ["Congelados", 380, 214.0, 10, 33, 27], ["Tapas y masas", 280, 73.5, 8, 43, 35], ["Huevos", 920, 256.1, 7, 10, 8]];

const CATS_PREV_2 = [["Lácteos", 1290, 646.3, 20, 20, 19], ["Quesos", 600, 594.6, 18, 28, 22], ["Embutidos", 390, 339.2, 15, 46, 23], ["Yogures y postres", 450, 479.5, 12, 11, 8], ["Pastas frescas", 250, 110.4, 10, 30, 18], ["Congelados", 400, 315.2, 10, 13, 7], ["Tapas y masas", 260, 168.9, 8, 28, 26], ["Huevos", 770, 666.6, 7, 40, 23]];

const CATS_CORR_1 = [["Fideos y arroz", 3100, 5469.8, 15, 39, 29], ["Infusiones", 1950, 2998.5, 14, 33, 29], ["Aceites y aderezos", 2530, 4675.4, 12, 12, 11], ["Conservas", 1790, 1870.7, 10, 18, 11], ["Galletitas", 1380, 1125.1, 10, 33, 20], ["Legumbres", 850, 645.2, 8, 32, 24], ["Golosinas", 770, 778.9, 8, 35, 35], ["Bebidas", 4220, 4046.7, 8, 15, 13], ["Snacks", 540, 595.2, 8, 25, 21], ["Limpieza", 1450, 958.0, 7, 40, 25]];

const CATS_CORR_2 = [["Fideos y arroz", 2100, 2196.5, 15, 39, 28], ["Infusiones", 2060, 1558.3, 14, 27, 26], ["Aceites y aderezos", 1750, 737.2, 12, 21, 14], ["Conservas", 1100, 597.2, 10, 16, 12], ["Galletitas", 970, 999.6, 10, 47, 24], ["Legumbres", 920, 1074.1, 8, 20, 20], ["Golosinas", 760, 633.6, 8, 38, 34], ["Bebidas", 5210, 4933.0, 8, 34, 31], ["Snacks", 540, 283.4, 8, 45, 41], ["Limpieza", 1170, 1314.3, 7, 32, 20]];

function aCategorias(filas) {
  return filas.map(f => ({ nombre: f[0], obj: f[1], vol: f[2], peso: f[3] / 100, cliObj: f[4] || 0, cliAct: f[5] || 0 }));
}
const CATEGORIAS_SECA = CATS_SUC_A.map(f => f[0]);
const CATEGORIAS_FRIA = CATS_PREV_1.map(f => f[0]);

const INC_VENTAS = { label: "Incentivo por superar el objetivo en pesos", monto: 35000, regla: "ventas" };
const INC_COBRANZA = { label: "Incentivo de cobranza", monto: 35000, regla: "cobranza" };

const PERSONAS_INI = [
  { id: "suc-a", nombre: "Sucursal A", tipo: "Sucursales", esquema: "sucursal", recibo: 1180000,
    cats: aCategorias(CATS_SUC_A), ventas: { g1: 3862450.30, g2: 4215980.75, fria: 9640310.40 }, objetivoVentas: 30500000,
    incentivos: [INC_VENTAS], para: "al encargado de la sucursal" },
  { id: "suc-b", nombre: "Sucursal B", tipo: "Sucursales", esquema: "sucursal", recibo: 1180000,
    cats: aCategorias(CATS_SUC_B), ventas: { g1: 9204115.60, g2: 5873340.10, fria: 12980455.25 }, objetivoVentas: 29800000,
    incentivos: [INC_VENTAS], para: "a la encargada de la sucursal" },
  { id: "prev-1", nombre: "Martín Rivas", tipo: "Preventa", esquema: "preventa", recibo: 1180000, cartera: 78,
    cats: aCategorias(CATS_PREV_1), ventas: { g1: 15420300.85, g2: 2690115.40 }, objetivoVentas: 26200000,
    cobranza: { pct: 0.04, saldoCtaCte: 0.46, tope: 0.40 },
    incentivos: [INC_COBRANZA], para: "a Martín Rivas" },
  { id: "prev-2", nombre: "Lucía Paredes", tipo: "Preventa", esquema: "preventa", recibo: 1180000, cartera: 66,
    cats: aCategorias(CATS_PREV_2), ventas: { g1: 20115870.20, g2: 3204660.95 }, objetivoVentas: 24500000,
    cobranza: { pct: 0.04, saldoCtaCte: 0.31, tope: 0.40 },
    incentivos: [INC_COBRANZA], para: "a Lucía Paredes" },
  { id: "corr-1", nombre: "Andrés Zamora", tipo: "Corredores de zona", zona: "Zona 1", esquema: "corredor", recibo: 1150000, cartera: 74,
    cats: aCategorias(CATS_CORR_1), ventas: { g1: 66310480.90, g2: 14280950.35 }, objetivoVentas: 91000000,
    incentivos: [INC_VENTAS], para: "a Andrés Zamora" },
  { id: "corr-2", nombre: "Carolina Lagos", tipo: "Corredores de zona", zona: "Zona 2", esquema: "corredor", recibo: 1150000, cartera: 61,
    cats: aCategorias(CATS_CORR_2), ventas: { g1: 51870230.45, g2: 15116400.70 }, objetivoVentas: 74000000,
    incentivos: [INC_VENTAS], para: "a Carolina Lagos" }
];
/* PERSONAS es el estado vigente: se rearma con reconstruir() cada vez que cambia algo (carga, artículos, reglas, excepciones). */
const PERSONAS = [];

/* ----- Carga de ejemplo: el último archivo del mes, uno por sistema ----- */
const CARGA = {
  corte: "lunes 30/11 a las 19:40",
  archivos: [
    { id: "a", sistema: "Sistema A", detalle: "Línea seca: sucursales y corredores", nombre: "ventas_sistema-a_2026-11-30.xlsx",
      lineas: 18412, remitos: 6085, facturas: 11903, notas: 424, periodo: "1 al 30 de noviembre", vendedores: "4 de 4", nuevos: 1 },
    { id: "b", sistema: "Sistema B", detalle: "Línea fría: preventa", nombre: "ventas_sistema-b_2026-11-30.xlsx",
      lineas: 9236, remitos: 3010, facturas: 6071, notas: 155, periodo: "1 al 30 de noviembre", vendedores: "2 de 2", nuevos: 1 }
  ]
};
const CARGAS_PREVIAS = [
  { fecha: "jueves 26/11 a las 8:40", lineas: 24310, nuevos: 5, quien: "Administración" },
  { fecha: "lunes 23/11 a las 8:25", lineas: 21944, nuevos: 3, quien: "Administración" }
];

/* ----- Artículos nuevos: los que el sistema no conoce todavía. Hasta que se confirman, sus kilos no suman. ----- */
const ARTICULOS = [
  { id: "n1", codigo: "A-10482", nombre: "Fideos tirabuzón x 500 g", sistema: "Sistema A", visto: "martes 24/11", kgUnidad: 0.5,
    seca: "Fideos y arroz", fria: "", porque: "Por el nombre: «fideos».", ventas: [{ persona: "suc-a", kg: 60 }, { persona: "corr-1", kg: 180 }] },
  { id: "n2", codigo: "A-10497", nombre: "Yerba mate suave x 1 kg", sistema: "Sistema A", visto: "martes 24/11", kgUnidad: 1,
    seca: "Infusiones", fria: "", porque: "Por artículos parecidos que ya tienen categoría.", ventas: [{ persona: "suc-b", kg: 24 }, { persona: "corr-2", kg: 90 }] },
  { id: "n3", codigo: "A-10511", nombre: "Galletitas surtidas x 400 g", sistema: "Sistema A", visto: "miércoles 25/11", kgUnidad: 0.4,
    seca: "Galletitas", fria: "", porque: "Por el nombre: «galletitas».", duda: "También podría ir en Snacks o en Golosinas. Conviene revisarla.",
    ventas: [{ persona: "corr-2", kg: 36 }, { persona: "suc-a", kg: 12 }] },
  { id: "n4", codigo: "B-7730", nombre: "Yogur bebible de frutilla x 1 l", sistema: "Sistema B", visto: "miércoles 25/11", kgUnidad: 1,
    seca: "", fria: "Yogures y postres", porque: "Por artículos parecidos que ya tienen categoría.", ventas: [{ persona: "prev-1", kg: 48 }, { persona: "prev-2", kg: 32 }] },
  { id: "n5", codigo: "B-7741", nombre: "Queso rallado x 150 g", sistema: "Sistema B", visto: "jueves 26/11", kgUnidad: 0.15,
    seca: "", fria: "Quesos", porque: "Por el nombre: «queso».", ventas: [{ persona: "prev-2", kg: 9 }] },
  { id: "n6", codigo: "A-10533", nombre: "Arvejas en lata x 350 g", sistema: "Sistema A", visto: "viernes 27/11", kgUnidad: 0.35, enCarga: true,
    seca: "Conservas", fria: "", porque: "Por el nombre: «en lata».", ventas: [{ persona: "suc-b", kg: 21 }, { persona: "corr-1", kg: 42 }] },
  { id: "n7", codigo: "B-7752", nombre: "Ñoquis de papa x 500 g", sistema: "Sistema B", visto: "sábado 28/11", kgUnidad: 0.5, enCarga: true,
    seca: "", fria: "Pastas frescas", porque: "Por el nombre: «ñoquis».", ventas: [{ persona: "prev-1", kg: 15 }] }
];

/* ----- Excepciones: cuando se decide pagar distinto a la regla, queda anotado quién lo aprobó y por qué ----- */
const TIPOS_EXCEPCION = { "sin-cobertura": "Liquidar sin ponderar por cobertura", "sin-tope": "Liquidar sin el tope total" };
const EXCEPCIONES_INI = [
  { id: "x1", persona: "prev-1", tipo: "sin-cobertura", motivo: "Recibió una cartera nueva a mitad de mes.", aprobo: "Gerencia comercial", fecha: "24/11" }
];

const HISTORIAL = [
  { mes: "Octubre 2026", personas: 6, total: 7912480.35, cerrado: "2/11" },
  { mes: "Septiembre 2026", personas: 6, total: 7640215.90, cerrado: "1/10" }
];

function estadoInicial() {
  return { carga: false, archivos: {}, confirmados: {}, excepciones: JSON.parse(JSON.stringify(EXCEPCIONES_INI)), pesos: {}, objetivos: {}, checks: {}, cerrado: false };
}
function articulosVisibles(est) { return ARTICULOS.filter(a => !a.enCarga || est.carga); }
function articulosPendientes(est) { return articulosVisibles(est).filter(a => !est.confirmados[a.id]); }

function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function r1(n) { return Math.round(n * 10) / 10; }
function r2(n) { return Math.round(n * 100) / 100; }

/* Rearma PERSONAS y PERIODO desde los datos iniciales más lo que diga el estado. Siempre parte de cero: no acumula. */
function reconstruir(est) {
  const base = JSON.parse(JSON.stringify(PERSONAS_INI));
  Object.assign(PERIODO, PERIODO_INI);
  if (est.carga) { PERIODO.diasTrab = PERIODO.diasHab; PERIODO.corte = CARGA.corte; }
  const k = PERIODO_INI.diasHab / PERIODO_INI.diasTrab;
  base.forEach((p, i) => {
    const r = rng(900 + i * 37);
    p.cats.forEach(c => {
      const pe = est.pesos[p.esquema] && est.pesos[p.esquema][c.nombre];
      if (pe != null) c.peso = pe;
      const ob = est.objetivos[p.id] && est.objetivos[p.id][c.nombre];
      if (ob != null) c.obj = ob;
      const a = r(), b = r();
      if (est.carga) {
        c.vol = r1(c.vol * k * (0.88 + a * 0.3));
        if (c.cliObj) c.cliAct = Math.min(c.cliObj + 2, c.cliAct + Math.round(b * 2.4));
      }
    });
    if (est.carga) {
      for (const g in p.ventas) p.ventas[g] = r2(p.ventas[g] * k * (0.94 + r() * 0.16));
      if (p.cobranza) p.cobranza.saldoCtaCte = Math.max(0.2, r2(p.cobranza.saldoCtaCte - 0.08));
    }
    p.cobertura = (p.reglas || ESQUEMAS[p.esquema]).usaCobertura && !est.excepciones.some(x => x.persona === p.id && x.tipo === "sin-cobertura");
    p.sinTope = est.excepciones.some(x => x.persona === p.id && x.tipo === "sin-tope");
  });
  articulosVisibles(est).forEach(a => {
    const conf = est.confirmados[a.id];
    if (!conf) return;
    a.ventas.forEach(v => {
      const p = base.find(x => x.id === v.persona);
      const c = p.cats.find(c => c.nombre === (p.esquema === "preventa" ? conf.fria : conf.seca));
      if (c) c.vol = r1(c.vol + v.kg);
    });
  });
  PERSONAS.length = 0;
  base.forEach(p => PERSONAS.push(p));
  return PERSONAS;
}

/* modo: "hoy" (vendido a la fecha) | "cierre" (proyectado: kilos / días trabajados × días hábiles) */
function calcular(p, modo, conCobertura, per) {
  per = per || PERIODO;
  const e = p.reglas || ESQUEMAS[p.esquema];
  const factor = per.diasHab / per.diasTrab;
  const cob = !!(e.usaCobertura && conCobertura);
  const topeTotal = p.sinTope ? Infinity : e.topeTotal;
  const base = p.recibo * (e.factorBase || 1);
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
  const suma = k => Math.min(topeTotal, cats.reduce((s, c) => s + c[k], 0));
  const cumplHoy = suma("puntosHoy"), cumplCierre = suma("puntosCierre");
  const cumpl = modo === "cierre" ? cumplCierre : cumplHoy;
  const ventasTotal = Object.values(p.ventas).reduce((s, v) => s + v, 0);

  const lineas = [];
  lineas.push({ tipo: "basico", label: "Básico", detalle: pct0(e.basico) + " de la base", monto: r2(base * e.basico) });
  lineas.push({ tipo: "objetivo", label: "Objetivo de venta en kilos", detalle: pct2(cumpl) + " de " + pesos0(bolsa), monto: r2(bolsa * cumpl), clave: true });
  e.comisiones.forEach(c => lineas.push({ tipo: "comision", label: "Comisión " + pctN(c.tasa) + " sobre " + (c.sobre || "venta"),
    detalle: "sobre " + pesos0(p.ventas[c.id] || 0), monto: r2((p.ventas[c.id] || 0) * c.tasa) }));
  if (p.cobranza) {
    const ok = p.cobranza.saldoCtaCte <= p.cobranza.tope;
    lineas.push({ tipo: "extra", label: "Objetivo de cobranza", detalle: "saldo en cuenta corriente " + pct0(p.cobranza.saldoCtaCte) + ", tope " + pct0(p.cobranza.tope),
      monto: ok ? r2(base * p.cobranza.pct) : 0, estado: ok ? "ok" : "no" });
  }
  (p.incentivos || []).forEach(i => {
    let ok = false, detalle = "";
    if (i.regla === "ventas") { ok = ventasTotal > p.objetivoVentas; detalle = "lleva " + pct0(ventasTotal / p.objetivoVentas) + " del objetivo en pesos"; }
    if (i.regla === "cobranza") { ok = !!p.cobranza && p.cobranza.saldoCtaCte <= p.cobranza.tope; detalle = ok ? "cobranza dentro del tope" : "cobranza fuera del tope"; }
    lineas.push({ tipo: "extra", label: i.label, detalle, monto: ok ? i.monto : 0, estado: ok ? "ok" : "no" });
  });
  const total = r2(lineas.reduce((s, l) => s + l.monto, 0));
  const empujar = cats.filter(c => c.sumaAlObjetivo > 0).sort((a, b) => b.sumaAlObjetivo - a.sumaAlObjetivo).slice(0, 3);
  const por = t => r2(lineas.filter(l => l.tipo === t).reduce((s, l) => s + l.monto, 0));
  return { esquema: e, cob, base, bolsa, cats, cumplHoy, cumplCierre, cumpl, ventasTotal, lineas, total, empujar,
    partes: { basico: por("basico"), objetivo: por("objetivo"), comision: por("comision"), extra: por("extra") } };
}
/* La liquidación oficial de una persona: con cobertura salvo que tenga una excepción. */
function liquidar(p, modo) { return calcular(p, modo, p.cobertura); }

const _f2 = new Intl.NumberFormat("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const _f0 = new Intl.NumberFormat("es-AR", { maximumFractionDigits: 0 });
const _f1 = new Intl.NumberFormat("es-AR", { minimumFractionDigits: 0, maximumFractionDigits: 1 });
function pesos(n) { return "$ " + _f2.format(n); }
function pesos0(n) { return "$ " + _f0.format(n); }
function kilos(n) { return _f1.format(n) + " kg"; }
function num1(n) { return _f1.format(n); }
function pct0(x) { return _f0.format(x * 100) + " %"; }
function pct1(x) { return new Intl.NumberFormat("es-AR", { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(x * 100) + " %"; }
function pct2(x) { return _f2.format(x * 100) + " %"; }
function pctN(x) { return new Intl.NumberFormat("es-AR", { maximumFractionDigits: 2 }).format(x * 100) + " %"; }

reconstruir(estadoInicial());

if (typeof module !== "undefined") module.exports = { CATEGORIAS_SECA, CATEGORIAS_FRIA, PERIODO, PERIODO_INI, ESQUEMAS, ESQUEMAS_INI, PERSONAS, PERSONAS_INI, ARTICULOS, CARGA, estadoInicial, reconstruir, articulosPendientes, calcular, liquidar, pesos, pct2 };
