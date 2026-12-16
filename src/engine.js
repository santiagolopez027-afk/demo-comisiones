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
    basico: 0.15, variable: 0.75, factorBase: 1, topeCategoria: 1.5, topeTotal: 1.3, usaCobertura: false, minimo: 0.35,
    comisiones: [
      { id: "g1", grupo: "Grupo 1 de categorías", tasa: 0.008 },
      { id: "g2", grupo: "Grupo 2 de categorías", tasa: 0.015 },
      { id: "fria", grupo: "Línea fría", sobre: "la línea fría", tasa: 0.005 }
    ]
  },
  preventa: {
    nombre: "Preventa", resumen: "Kilos de la línea fría y cobertura",
    mide: "Kilos por categoría de la línea fría y cobertura de clientes",
    basico: 0.18, variable: 0.75, factorBase: 1, topeCategoria: 1.5, topeTotal: 1.3, usaCobertura: true, minimo: 0.35,
    comisiones: [
      { id: "g1", grupo: "Grupo 1 de categorías", tasa: 0.008 },
      { id: "g2", grupo: "Grupo 2 de categorías", tasa: 0.015 },
      { id: "fuera", grupo: "Venta fuera de su rubro", sobre: "la venta fuera de su rubro", tasa: 0.005, opcional: true }
    ]
  },
  corredor: {
    nombre: "Corredor de zona", resumen: "Kilos de la línea seca y cobertura",
    mide: "Kilos por categoría de la línea seca y cobertura de clientes",
    basico: 0.18, variable: 0.75, factorBase: 1, topeCategoria: 1.5, topeTotal: 1.3, usaCobertura: true, minimo: 0.35,
    comisiones: [
      { id: "g1", grupo: "Grupo 1 de categorías", tasa: 0.008 },
      { id: "g2", grupo: "Grupo 2 de categorías", tasa: 0.015 },
      { id: "fuera", grupo: "Venta fuera de su rubro", sobre: "la venta fuera de su rubro", tasa: 0.005, opcional: true }
    ]
  }
};
const ESQUEMAS_INI = JSON.parse(JSON.stringify(ESQUEMAS));

/* Ítems del recibo, iguales para todos los esquemas (valores de ejemplo, inventados). */
const RECIBO = { vacDia: 0.01, suspDia: 1 / 30, sac: false, retencion: 0.17 };
const RECIBO_INI = { ...RECIBO };

/* Categorías generales de una distribuidora de alimentos, inventadas para el ejemplo.
   categoría: [nombre, objetivo kg, vendido kg, peso %, clientes objetivo, clientes que compraron] */
const CATS_SUC_A = [["Fideos y arroz", 900, 458.0, 15], ["Infusiones", 730, 336.9, 14], ["Aceites y aderezos", 720, 376.4, 12], ["Conservas", 400, 193.9, 10], ["Galletitas", 410, 256.8, 10], ["Legumbres", 250, 94.9, 8], ["Golosinas", 180, 114.3, 8], ["Bebidas", 1780, 441.2, 8], ["Snacks", 200, 142.6, 8], ["Limpieza", 570, 306.1, 7]];

const CATS_SUC_B = [["Fideos y arroz", 1150, 1531.6, 15], ["Infusiones", 760, 386.1, 14], ["Aceites y aderezos", 780, 649.0, 12], ["Conservas", 490, 270.8, 10], ["Galletitas", 350, 298.2, 10], ["Legumbres", 280, 241.3, 8], ["Golosinas", 190, 96.9, 8], ["Bebidas", 1880, 1559.7, 8], ["Snacks", 170, 191.7, 8], ["Limpieza", 530, 256.2, 7]];

const CATS_PREV_1 = [["Lácteos", 1550, 455.5, 20, 42, 22], ["Quesos", 810, 390.1, 18, 16, 16], ["Embutidos", 420, 283.8, 15, 34, 34], ["Yogures y postres", 520, 167.7, 12, 13, 7], ["Pastas frescas", 250, 100.2, 10, 33, 27], ["Congelados", 380, 214.0, 10, 33, 27], ["Tapas y masas", 280, 73.5, 8, 43, 35], ["Huevos", 920, 256.1, 7, 10, 8]];

const CATS_PREV_2 = [["Lácteos", 1290, 646.3, 20, 20, 19], ["Quesos", 600, 594.6, 18, 28, 22], ["Embutidos", 390, 339.2, 15, 46, 23], ["Yogures y postres", 450, 479.5, 12, 11, 8], ["Pastas frescas", 250, 110.4, 10, 30, 18], ["Congelados", 400, 315.2, 10, 13, 7], ["Tapas y masas", 260, 168.9, 8, 28, 26], ["Huevos", 770, 666.6, 7, 40, 23]];

const CATS_CORR_1 = [["Fideos y arroz", 3100, 5469.8, 15, 39, 29], ["Infusiones", 1950, 2998.5, 14, 33, 29], ["Aceites y aderezos", 2530, 4675.4, 12, 12, 11], ["Conservas", 1790, 1870.7, 10, 18, 11], ["Galletitas", 1380, 1125.1, 10, 33, 20], ["Legumbres", 850, 645.2, 8, 32, 24], ["Golosinas", 770, 778.9, 8, 35, 35], ["Bebidas", 4220, 4046.7, 8, 15, 13], ["Snacks", 540, 595.2, 8, 25, 21], ["Limpieza", 1450, 958.0, 7, 40, 25]];

const CATS_CORR_1B = [["Fideos y arroz", 780, 610.0, 15, 14, 11], ["Infusiones", 520, 398.0, 14, 12, 9], ["Aceites y aderezos", 610, 402.0, 12, 10, 7], ["Conservas", 380, 250.0, 10, 8, 5], ["Galletitas", 340, 301.0, 10, 13, 10], ["Legumbres", 210, 120.0, 8, 9, 6], ["Golosinas", 190, 171.0, 8, 12, 11], ["Bebidas", 1150, 962.0, 8, 10, 8], ["Snacks", 150, 88.0, 8, 9, 5], ["Limpieza", 330, 214.0, 7, 11, 7]];

const CATS_CORR_2 = [["Fideos y arroz", 2100, 2196.5, 15, 39, 28], ["Infusiones", 2060, 1558.3, 14, 27, 26], ["Aceites y aderezos", 1750, 737.2, 12, 21, 14], ["Conservas", 1100, 597.2, 10, 16, 12], ["Galletitas", 970, 999.6, 10, 47, 24], ["Legumbres", 920, 1074.1, 8, 20, 20], ["Golosinas", 760, 633.6, 8, 38, 34], ["Bebidas", 5210, 4933.0, 8, 34, 31], ["Snacks", 540, 283.4, 8, 45, 41], ["Limpieza", 1170, 1314.3, 7, 32, 20]];

function aCategorias(filas) {
  return filas.map(f => ({ nombre: f[0], obj: f[1], vol: f[2], peso: f[3] / 100, cliObj: f[4] || 0, cliAct: f[5] || 0 }));
}
const CATEGORIAS_SECA = CATS_SUC_A.map(f => f[0]);
const CATEGORIAS_FRIA = CATS_PREV_1.map(f => f[0]);

const INC_VENTAS = { label: "Incentivo por superar el objetivo en pesos", monto: 35000, regla: "ventas" };
const INC_COBRANZA = { label: "Incentivo de cobranza", monto: 35000, regla: "cobranza" };

const PERSONAS_INI = [
  { id: "suc-a", semilla: 900, nombre: "Sucursal A", tipo: "Sucursales", esquema: "sucursal", recibo: 1180000, cartera: 24,
    extras: [["Lácteos", 520], ["Quesos", 190], ["Embutidos", 160], ["Yogures y postres", 210], ["Huevos", 260]],
    cats: aCategorias(CATS_SUC_A), ventas: { g1: 3862450.30, g2: 4215980.75, fria: 9640310.40 }, objetivoVentas: 30500000,
    incentivos: [INC_VENTAS], para: "al encargado de la sucursal" },
  { id: "suc-b", semilla: 937, nombre: "Sucursal B", tipo: "Sucursales", esquema: "sucursal", recibo: 1180000, cartera: 26,
    extras: [["Lácteos", 640], ["Quesos", 240], ["Embutidos", 210], ["Yogures y postres", 280], ["Tapas y masas", 150], ["Huevos", 330]],
    cats: aCategorias(CATS_SUC_B), ventas: { g1: 9204115.60, g2: 5873340.10, fria: 12980455.25 }, objetivoVentas: 29800000,
    incentivos: [INC_VENTAS], para: "a la encargada de la sucursal" },
  { id: "prev-1", semilla: 974, nombre: "Martín Rivas", tipo: "Preventa", esquema: "preventa", recibo: 1180000, cartera: 78,
    cats: aCategorias(CATS_PREV_1), ventas: { g1: 15420300.85, g2: 2690115.40 }, objetivoVentas: 26200000,
    cobranza: { pct: 0.04, saldoCtaCte: 0.46, tope: 0.40 },
    incentivos: [INC_COBRANZA], para: "a Martín Rivas" },
  { id: "prev-2", semilla: 1011, nombre: "Lucía Paredes", tipo: "Preventa", esquema: "preventa", recibo: 1180000, cartera: 66,
    cats: aCategorias(CATS_PREV_2), ventas: { g1: 20115870.20, g2: 3204660.95 }, objetivoVentas: 24500000,
    cobranza: { pct: 0.04, saldoCtaCte: 0.31, tope: 0.40 },
    incentivos: [INC_COBRANZA], para: "a Lucía Paredes" },
  { id: "corr-1", semilla: 1048, nombre: "Andrés Zamora", tipo: "Corredores de zona", zona: "Zona 1", esquema: "corredor", recibo: 1150000, cartera: 74,
    zonas: ["corr-1", "corr-1b"], extras: [["Lácteos", 118], ["Quesos", 56]], fueraDeRubro: true,
    cats: aCategorias(CATS_CORR_1), ventas: { g1: 66310480.90, g2: 14280950.35, fuera: 795400.00 }, objetivoVentas: 91000000,
    incentivos: [INC_VENTAS], para: "a Andrés Zamora" },
  { id: "corr-1b", semilla: 1122, nombre: "Andrés Zamora", tipo: "Corredores de zona", zona: "Zona 3", esquema: "corredor", recibo: 1150000, cartera: 28,
    zonas: ["corr-1", "corr-1b"], zonaAdicional: "corr-1",
    cats: aCategorias(CATS_CORR_1B), ventas: { g1: 13600000.00, g2: 2950000.00 }, objetivoVentas: 19000000,
    incentivos: [INC_VENTAS], para: "a Andrés Zamora" },
  { id: "corr-2", semilla: 1085, nombre: "Carolina Lagos", tipo: "Corredores de zona", zona: "Zona 2", esquema: "corredor", recibo: 1150000, cartera: 61,
    cats: aCategorias(CATS_CORR_2), ventas: { g1: 51870230.45, g2: 15116400.70 }, objetivoVentas: 74000000,
    incentivos: [INC_VENTAS], para: "a Carolina Lagos" }
];
/* PERSONAS es el estado vigente: se rearma con reconstruir() cada vez que cambia algo (carga, artículos, reglas, excepciones). */
const PERSONAS = [];

/* ----- Carga de ejemplo: el último archivo del mes, uno por razón social ----- */
const CARGA = {
  corte: "lunes 30/11 a las 19:40",
  archivos: [
    { id: "a", sistema: "Razón social A", detalle: "Línea seca: sucursales y corredores", nombre: "ventas_razon-social-a_2026-11-30.xlsx",
      lineas: 18412, remitos: 6085, facturas: 11903, notas: 424, periodo: "1 al 30 de noviembre", vendedores: "5 de 5", nuevos: 1, clientesNuevos: 0 },
    { id: "b", sistema: "Razón social B", detalle: "Línea fría: preventa", nombre: "ventas_razon-social-b_2026-11-30.xlsx",
      lineas: 9236, remitos: 3010, facturas: 6071, notas: 155, periodo: "1 al 30 de noviembre", vendedores: "2 de 2", nuevos: 1, clientesNuevos: 1 }
  ]
};
const CARGAS_PREVIAS = [
  { fecha: "jueves 26/11 a las 8:40", lineas: 24310, nuevos: 5, quien: "Administración" },
  { fecha: "lunes 23/11 a las 8:25", lineas: 21944, nuevos: 3, quien: "Administración" }
];

/* ----- Artículos nuevos: los que el sistema no conoce todavía. Hasta que se confirman, sus kilos no suman. ----- */
const ARTICULOS = [
  { id: "n1", codigo: "A-10482", nombre: "Fideos tirabuzón x 500 g", sistema: "Razón social A", visto: "martes 24/11", kgUnidad: 0.5,
    seca: "Fideos y arroz", fria: "", porque: "Por el nombre: «fideos».", ventas: [{ persona: "suc-a", kg: 60 }, { persona: "corr-1", kg: 180 }] },
  { id: "n2", codigo: "A-10497", nombre: "Yerba mate suave x 1 kg", sistema: "Razón social A", visto: "martes 24/11", kgUnidad: 1,
    seca: "Infusiones", fria: "", porque: "Por artículos parecidos que ya tienen categoría.", ventas: [{ persona: "suc-b", kg: 24 }, { persona: "corr-2", kg: 90 }] },
  { id: "n3", codigo: "A-10511", nombre: "Galletitas surtidas x 400 g", sistema: "Razón social A", visto: "miércoles 25/11", kgUnidad: 0.4,
    seca: "Galletitas", fria: "", porque: "Por el nombre: «galletitas».", duda: "También podría ir en Snacks o en Golosinas. Conviene revisarla.",
    ventas: [{ persona: "corr-2", kg: 36 }, { persona: "suc-a", kg: 12 }] },
  { id: "n4", codigo: "B-7730", nombre: "Yogur bebible de frutilla x 1 l", sistema: "Razón social B", visto: "miércoles 25/11", kgUnidad: 1,
    seca: "", fria: "Yogures y postres", porque: "Por artículos parecidos que ya tienen categoría.", ventas: [{ persona: "prev-1", kg: 48 }, { persona: "prev-2", kg: 32 }] },
  { id: "n5", codigo: "B-7741", nombre: "Queso rallado x 150 g", sistema: "Razón social B", visto: "jueves 26/11", kgUnidad: 0.15,
    seca: "", fria: "Quesos", porque: "Por el nombre: «queso».", ventas: [{ persona: "prev-2", kg: 9 }] },
  { id: "n6", codigo: "A-10533", nombre: "Arvejas en lata x 350 g", sistema: "Razón social A", visto: "viernes 27/11", kgUnidad: 0.35, enCarga: true,
    seca: "Conservas", fria: "", porque: "Por el nombre: «en lata».", ventas: [{ persona: "suc-b", kg: 21 }, { persona: "corr-1", kg: 42 }] },
  { id: "n7", codigo: "B-7752", nombre: "Ñoquis de papa x 500 g", sistema: "Razón social B", visto: "sábado 28/11", kgUnidad: 0.5, enCarga: true,
    seca: "", fria: "Pastas frescas", porque: "Por el nombre: «ñoquis».", ventas: [{ persona: "prev-1", kg: 15 }] }
];

/* ----- Excepciones: cuando se decide pagar distinto a la regla, queda anotado quién lo aprobó y por qué ----- */
const TIPOS_EXCEPCION = { "sin-cobertura": "Liquidar sin ponderar por cobertura", "sin-tope": "Liquidar sin el tope total", "promedio": "Usar de objetivo el promedio de los últimos 3 meses" };
const EXCEPCIONES_INI = [
  { id: "x1", persona: "prev-1", tipo: "sin-cobertura", motivo: "Recibió una cartera nueva a mitad de mes.", aprobo: "Gerencia comercial", fecha: "24/11" }
];

const HISTORIAL = [
  { mes: "Octubre 2026", personas: 7, total: 9412480.35, cerrado: "2/11" },
  { mes: "Septiembre 2026", personas: 7, total: 9140215.90, cerrado: "1/10" }
];

const NOVEDADES_INI = { "prev-2": { vac: 5 }, "suc-b": { susp: 1 } };
function estadoInicial() {
  const nov = {}; PERSONAS_INI.forEach(p => { nov[p.id] = { vac: 0, susp: 0, ...(NOVEDADES_INI[p.id] || {}) }; });
  return { carga: false, archivos: {}, confirmados: {}, excepciones: JSON.parse(JSON.stringify(EXCEPCIONES_INI)), pesos: {}, objetivos: {}, checks: {}, cerrado: false,
    novedades: nov, clientesConf: {}, acciones: JSON.parse(JSON.stringify(typeof ACCIONES_INI !== "undefined" ? ACCIONES_INI : [])), mapaTipos: { ...(typeof MAPA_TIPOS_INI !== "undefined" ? MAPA_TIPOS_INI : {}) }, codMarca: {} };
}
function articulosVisibles(est) { return ARTICULOS.filter(a => !a.enCarga || est.carga); }
function articulosPendientes(est) { return articulosVisibles(est).filter(a => !est.confirmados[a.id]); }

function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function r1(n) { return Math.round(n * 10) / 10; }
function r2(n) { return Math.round(n * 100) / 100; }

/* Rearma PERSONAS y PERIODO desde los datos iniciales más lo que diga el estado. Siempre parte de cero: no acumula. */
var VER_DATOS = 0, EST_DATOS = null;
function reconstruir(est) {
  VER_DATOS++; EST_DATOS = est;
  const base = JSON.parse(JSON.stringify(PERSONAS_INI));
  Object.assign(PERIODO, PERIODO_INI);
  if (est.carga) { PERIODO.diasTrab = PERIODO.diasHab; PERIODO.corte = CARGA.corte; }
  const k = PERIODO_INI.diasHab / PERIODO_INI.diasTrab;
  base.forEach((p, i) => {
    const r = rng(p.semilla || 900 + i * 37);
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
    const rx = rng((p.semilla || 900) + 5000);
    p.extras = (p.extras || []).map(x => ({ nombre: x[0], vol: est.carga ? r1(x[1] * k * (0.9 + rx() * 0.25)) : x[1] }));
    if (est.excepciones.some(x => x.persona === p.id && x.tipo === "promedio") && typeof promedio3 === "function")
      p.cats.forEach(c => { const pr = promedio3(p.id, c.nombre); if (pr) c.obj = pr; });
    const nv = (est.novedades || {})[p.id];
    if (nv) p.novedades = { ...nv };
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
  if (p.zonaAdicional) lineas.push({ tipo: "basico", label: "Básico", detalle: "Lo cobra una sola vez, en su zona principal", monto: 0, estado: "na" });
  else lineas.push({ tipo: "basico", label: "Básico", detalle: pct0(e.basico) + " de la base", monto: r2(base * e.basico) });
  const minimo = e.minimo || 0, habilita = cumpl >= minimo;
  lineas.push({ tipo: "objetivo", label: "Objetivo de venta en kilos", detalle: habilita ? pct2(cumpl) + " de " + pesos0(bolsa) : pct2(cumpl) + ": no llega al mínimo de " + pct0(minimo) + " para cobrar la parte variable",
    monto: habilita ? r2(bolsa * cumpl) : 0, clave: habilita, estado: habilita ? undefined : "no" });
  e.comisiones.forEach(c => {
    if (c.opcional && !(p.ventas[c.id] > 0)) return;
    lineas.push({ tipo: "comision", label: "Comisión " + pctN(c.tasa) + " sobre " + (c.sobre || "venta"), detalle: "sobre " + pesos0(p.ventas[c.id] || 0), monto: r2((p.ventas[c.id] || 0) * c.tasa) });
  });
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
  const nv = p.novedades || {};
  if (nv.vac) lineas.push({ tipo: "novedad", label: "Adicional de vacaciones", detalle: nv.vac + (nv.vac === 1 ? " día" : " días") + " × " + pctN(RECIBO.vacDia) + " de la base", monto: r2(base * RECIBO.vacDia * nv.vac) });
  if (nv.susp) lineas.push({ tipo: "novedad", label: "Suspensión", detalle: nv.susp + (nv.susp === 1 ? " día" : " días") + " × 1/" + Math.round(1 / RECIBO.suspDia) + " de la base", monto: -r2(base * RECIBO.suspDia * nv.susp) });
  if (RECIBO.sac && p.novedades) lineas.push({ tipo: "novedad", label: "Aguinaldo (SAC)", detalle: "la mitad de la base (cierres de junio y diciembre)", monto: p.zonaAdicional ? 0 : r2(base / 2) });
  const total = r2(lineas.reduce((s, l) => s + l.monto, 0));
  const empujar = cats.filter(c => c.sumaAlObjetivo > 0).sort((a, b) => b.sumaAlObjetivo - a.sumaAlObjetivo).slice(0, 3);
  const por = t => r2(lineas.filter(l => l.tipo === t).reduce((s, l) => s + l.monto, 0));
  return { esquema: e, cob, base, bolsa, cats, cumplHoy, cumplCierre, cumpl, ventasTotal, lineas, total, empujar,
    neto: r2(total * (1 - RECIBO.retencion)), habilita,
    partes: { basico: por("basico"), objetivo: por("objetivo"), comision: por("comision"), extra: por("extra"), novedad: por("novedad") } };
}
/* La liquidación oficial de una persona: con cobertura salvo que tenga una excepción. */
function liquidar(p, modo) { return calcular(p, modo, p.cobertura); }


/* ===== Clientes, artículos y ventas por cliente (v4). Todo inventado: nombres, códigos, precios y kilos. =====
   Las ventas de cada persona se reparten entre sus clientes y artículos, y la suma da siempre los kilos de cada categoría. */
const MESES = ["Agosto", "Septiembre", "Octubre", "Noviembre"];
const MES_ACT = 3;
const RAZONES = { A: "Razón social A", B: "Razón social B" };
const lineaDe = cat => CATEGORIAS_FRIA.includes(cat) ? "fria" : "seca";
const razonDe = cat => lineaDe(cat) === "fria" ? "B" : "A";

/* Catálogo de ejemplo: [código, artículo, categoría, kg por unidad, precio de lista por unidad, cuánto se vende, código de la marca principal]
   El último campo solo lo llevan los artículos de la marca principal ("" = de la marca, sin el código cargado todavía). */
const CATALOGO = [
  ["A-10102", "Fideos spaghetti x 500 g", "Fideos y arroz", 0.5, 1150, 5], ["A-10107", "Fideos mostachol x 500 g", "Fideos y arroz", 0.5, 1150, 4],
  ["A-10115", "Fideos al huevo x 500 g", "Fideos y arroz", 0.5, 1600, 2], ["A-10121", "Arroz largo fino x 1 kg", "Fideos y arroz", 1, 1900, 5],
  ["A-10128", "Arroz parboil x 1 kg", "Fideos y arroz", 1, 2300, 2],
  ["A-10204", "Yerba mate x 1 kg", "Infusiones", 1, 4800, 6], ["A-10209", "Yerba mate x 500 g", "Infusiones", 0.5, 2500, 4],
  ["A-10213", "Té en saquitos x 50", "Infusiones", 0.1, 1400, 2], ["A-10218", "Café molido x 250 g", "Infusiones", 0.25, 5200, 1],
  ["A-10222", "Mate cocido x 50", "Infusiones", 0.15, 1300, 2],
  ["A-10303", "Aceite de girasol x 1,5 l", "Aceites y aderezos", 1.4, 3900, 6], ["A-10306", "Aceite de girasol x 900 ml", "Aceites y aderezos", 0.85, 2500, 4],
  ["A-10311", "Mayonesa x 475 g", "Aceites y aderezos", 0.475, 2100, 3], ["A-10316", "Vinagre de alcohol x 1 l", "Aceites y aderezos", 1, 900, 2],
  ["A-10320", "Kétchup x 250 g", "Aceites y aderezos", 0.25, 1200, 1],
  ["A-10405", "Tomate triturado x 520 g", "Conservas", 0.52, 950, 6], ["A-10409", "Arvejas x 350 g", "Conservas", 0.35, 800, 3],
  ["A-10414", "Duraznos en almíbar x 820 g", "Conservas", 0.82, 2900, 2], ["A-10419", "Atún en aceite x 170 g", "Conservas", 0.17, 2600, 2],
  ["A-10502", "Galletitas de agua x 300 g", "Galletitas", 0.3, 1100, 5], ["A-10507", "Galletitas dulces x 250 g", "Galletitas", 0.25, 1300, 4],
  ["A-10513", "Bizcochos de grasa x 200 g", "Galletitas", 0.2, 900, 3], ["A-10518", "Obleas x 100 g", "Galletitas", 0.1, 700, 2],
  ["A-10601", "Lentejas x 500 g", "Legumbres", 0.5, 1700, 4], ["A-10606", "Porotos alubia x 500 g", "Legumbres", 0.5, 1900, 3],
  ["A-10610", "Garbanzos x 500 g", "Legumbres", 0.5, 2100, 2],
  ["A-10703", "Alfajor simple x 50 g", "Golosinas", 0.05, 600, 5], ["A-10708", "Caramelos surtidos x 800 g", "Golosinas", 0.8, 3900, 3],
  ["A-10712", "Chocolate con leche x 100 g", "Golosinas", 0.1, 2200, 2], ["A-10717", "Chupetines x 48", "Golosinas", 0.6, 4100, 2],
  ["A-10804", "Gaseosa cola x 2,25 l", "Bebidas", 2.25, 2900, 6], ["A-10809", "Agua mineral x 2 l", "Bebidas", 2, 1100, 4],
  ["A-10813", "Jugo listo x 1 l", "Bebidas", 1, 1300, 3], ["A-10817", "Soda x 2 l", "Bebidas", 2, 800, 3],
  ["A-10902", "Papas fritas x 150 g", "Snacks", 0.15, 1900, 4], ["A-10906", "Maní salado x 200 g", "Snacks", 0.2, 1300, 3],
  ["A-10911", "Palitos salados x 100 g", "Snacks", 0.1, 700, 3],
  ["A-11003", "Lavandina x 2 l", "Limpieza", 2, 1200, 5], ["A-11008", "Detergente x 750 ml", "Limpieza", 0.75, 1700, 4],
  ["A-11012", "Jabón en polvo x 800 g", "Limpieza", 0.8, 3500, 3], ["A-11017", "Limpiador de pisos x 900 ml", "Limpieza", 0.9, 1300, 3],
  ["B-7101", "Leche entera x 1 l", "Lácteos", 1, 1350, 7, "MP-20114"], ["B-7104", "Leche descremada x 1 l", "Lácteos", 1, 1400, 4, "MP-20117"],
  ["B-7109", "Manteca x 200 g", "Lácteos", 0.2, 2800, 3, "MP-20231"], ["B-7113", "Crema de leche x 360 g", "Lácteos", 0.36, 3100, 3, "MP-20245"],
  ["B-7118", "Dulce de leche x 400 g", "Lácteos", 0.4, 2600, 4, "MP-20302"],
  ["B-7202", "Queso cremoso x kg", "Quesos", 1, 9800, 5, "MP-30110"], ["B-7206", "Queso de rallar x kg", "Quesos", 1, 16500, 2, "MP-30126"],
  ["B-7211", "Queso en barra x kg", "Quesos", 1, 11200, 3], ["B-7215", "Queso untable x 300 g", "Quesos", 0.3, 2900, 3, ""],
  ["B-7303", "Jamón cocido x kg", "Embutidos", 1, 12900, 5], ["B-7307", "Salame x kg", "Embutidos", 1, 14800, 3],
  ["B-7312", "Mortadela x kg", "Embutidos", 1, 6900, 3], ["B-7316", "Salchichas x 6", "Embutidos", 0.225, 1700, 4],
  ["B-7404", "Yogur bebible x 1 l", "Yogures y postres", 1, 2100, 5, "MP-40108"], ["B-7408", "Yogur firme x 120 g", "Yogures y postres", 0.12, 700, 4, "MP-40115"],
  ["B-7413", "Postre de chocolate x 120 g", "Yogures y postres", 0.12, 750, 3], ["B-7417", "Flan x 4", "Yogures y postres", 0.4, 1900, 2],
  ["B-7502", "Tallarines frescos x 500 g", "Pastas frescas", 0.5, 2300, 4], ["B-7507", "Ravioles x 500 g", "Pastas frescas", 0.5, 3400, 3],
  ["B-7511", "Sorrentinos x 500 g", "Pastas frescas", 0.5, 3900, 2],
  ["B-7603", "Hamburguesas x 4", "Congelados", 0.32, 2600, 4], ["B-7608", "Nuggets de pollo x 400 g", "Congelados", 0.4, 3100, 3],
  ["B-7612", "Papas congeladas x 1 kg", "Congelados", 1, 3700, 3], ["B-7617", "Espinaca congelada x 500 g", "Congelados", 0.5, 1900, 2],
  ["B-7702", "Tapas de empanadas x 12", "Tapas y masas", 0.33, 1500, 5, "MP-50102"], ["B-7706", "Tapas para tarta x 2", "Tapas y masas", 0.4, 1600, 3, "MP-50111"],
  ["B-7711", "Masa de pizza x 2", "Tapas y masas", 0.6, 2300, 2],
  ["B-7801", "Huevos blancos x 30", "Huevos", 1.8, 6200, 5], ["B-7805", "Huevos color x 12", "Huevos", 0.72, 2700, 3]
];
const ARTS = CATALOGO.map((f, i) => ({ id: "art" + i, cod: f[0], nombre: f[1], cat: f[2], kgU: f[3], lista: f[4], pop: f[5], marca: f.length > 6, codMarca: f[6] || "" }));
const ART = {}; ARTS.forEach(a => { ART[a.id] = a; });

/* Tipos de cliente de uso interno y categorías de cliente que pide la marca principal (inventadas) */
const TIPOS_CLIENTE = ["Almacén", "Despensa", "Autoservicio", "Kiosco", "Rotisería", "Restaurante", "Panadería", "Confitería", "Hotel", "Consumidor final"];
const CATS_MARCA = ["Tradicional", "Autoservicios", "Gastronomía", "Panadería y confitería", "Consumidor final"];
const MAPA_TIPOS_INI = { "Almacén": "Tradicional", "Despensa": "Tradicional", "Kiosco": "Tradicional", "Autoservicio": "Autoservicios", "Rotisería": "Gastronomía",
  "Restaurante": "Gastronomía", "Hotel": "Gastronomía", "Panadería": "Panadería y confitería", "Confitería": "Panadería y confitería", "Consumidor final": "Consumidor final" };
const NOMBRES_CLIENTE = ["El Molle", "La Loma", "El Sauce", "La Rueda", "El Faro", "La Huella", "La Posta", "El Puente", "El Arroyo", "La Vertiente", "El Algarrobo",
  "Las Tunas", "El Cardón", "La Brisa", "El Trigal", "La Masa", "El Buen Sabor", "La Familia", "El Parque", "La Avenida", "El Barrio", "La Estación", "La Vía",
  "El Rincón", "El Progreso", "La Amistad", "El Encuentro", "La Parada", "El Tala", "La Higuera", "El Nogal", "La Palmera", "Las Lomas", "La Fuente", "El Aljibe",
  "La Tranquera", "El Corral", "La Ronda", "El Abasto", "La Cantina", "La Parrilla", "El Rancho", "La Chacra", "La Cosecha", "El Granero", "Los Naranjos",
  "La Glorieta", "El Jacarandá", "El Lapacho", "La Calandria", "El Hornero", "La Golondrina", "El Zorzal", "La Torcaza", "El Benteveo", "Del Barrio"];
/* Clientes que el sistema todavía no conoce: aparecen con un tipo sugerido para confirmar */
const NUEVOS_SPEC = [
  { persona: "prev-2", tipo: "Rotisería", visto: "martes 24/11", porque: "Por el nombre: «rotisería»." },
  { persona: "corr-2", tipo: "Kiosco", visto: "miércoles 25/11", porque: "Por el nombre: «kiosco».", duda: "Compra como un almacén chico: conviene revisarlo." },
  { persona: "suc-b", tipo: "Panadería", visto: "jueves 26/11", porque: "Por el nombre: «panadería»." },
  { persona: "prev-1", tipo: "Restaurante", visto: "sábado 28/11", porque: "Por el nombre: «restaurante».", enCarga: true }
];

const CLIENTES = [], CLI = {}, VENTAS_EST = {}, HIST = [];
(function armarVentas() {
  const r = rng(20261216), ri = (a, b) => a + Math.floor(r() * (b - a + 1));
  const usados = new Set(); let cod = 1040;
  // Cuando se agotan las combinaciones, sigue con una segunda lista sin usar el sorteo (así los demás números no cambian)
  const NOMBRES_2 = ["Don Ramón", "Doña Elsa", "Don Lucho", "Doña Tota", "Los Primos", "Las Mellizas", "Mi Esperanza", "Lo de Nora", "Lo de Chicho", "Doña Coca", "Don Tito", "El Tano", "Doña Ñata", "Don Beto", "Doña Chela", "Los Changos", "Doña Pocha", "Don Cacho", "El Vecino", "Los Amigos", "La Esquina Azul", "El Sol de Mayo", "El Lucero", "La Retama", "El Chañar", "La Jarilla", "El Mistol", "Las Achiras", "La Tablada", "La Quinta", "El Paraíso", "La Bendición", "Dos Hermanos", "Mi Barrio", "La Placita", "El Pasaje", "La Lomita", "El Tropezón", "La Delicia", "El Ahorro", "La Economía", "El Surtido", "La Provisión", "Lo de Tere", "Don Quique", "Doña Irma", "Lo de Pancho", "El Churqui", "La Tusca", "El Quebracho", "La Cortadera", "El Cebil", "La Pirca", "El Abra", "La Banda", "El Bajo", "La Cuesta", "El Recodo", "El Pozo", "La Toma", "La Bajada"];
  const nombre = tipo => { for (let k = 0; k < 400; k++) { const n = tipo + " " + NOMBRES_CLIENTE[Math.floor(r() * NOMBRES_CLIENTE.length)]; if (!usados.has(n)) { usados.add(n); return n; } }
    for (const x of NOMBRES_2) { const n = tipo + " " + x; if (!usados.has(n)) { usados.add(n); return n; } } return tipo + " " + cod; };
  const MIX = { seca: [["Almacén", 4], ["Despensa", 3], ["Autoservicio", 2], ["Kiosco", 2], ["Panadería", 1]],
    fria: [["Almacén", 3], ["Despensa", 2], ["Rotisería", 3], ["Restaurante", 2], ["Autoservicio", 2], ["Hotel", 1], ["Confitería", 1]] };
  const elegir = mix => { let x = r() * mix.reduce((s, m) => s + m[1], 0); for (const m of mix) if ((x -= m[1]) < 0) return m[0]; return mix[0][0]; };
  const alta = (c) => { CLIENTES.push(c); CLI[c.id] = c; return c; };
  const barajar = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  PERSONAS_INI.forEach(p => {
    const linea = p.esquema === "preventa" ? "fria" : "seca", ids = [];
    let mostrador = null;
    if (p.esquema === "sucursal") mostrador = alta({ id: "c" + (cod += 3), cod: "C-" + cod, nombre: "Mostrador " + p.nombre + " (consumidor final)", tipo: "Consumidor final", persona: p.id, mostrador: true }).id;
    for (let i = 0; i < (p.cartera || 24); i++) { const tipo = elegir(MIX[linea]); ids.push(alta({ id: "c" + (cod += ri(1, 4)), cod: "C-" + cod, nombre: nombre(tipo), tipo, persona: p.id }).id); }
    const nuevos = NUEVOS_SPEC.filter(n => n.persona === p.id).map(n => alta({ id: "c" + (cod += ri(1, 4)), cod: "C-" + cod, nombre: nombre(n.tipo), tipo: null, sugerido: n.tipo,
      nuevo: true, enCarga: !!n.enCarga, visto: n.visto, porque: n.porque, duda: n.duda, persona: p.id }).id);
    const E = VENTAS_EST[p.id] = { clientes: (mostrador ? [mostrador] : []).concat(ids, nuevos), cats: {} };
    // categorías en las que después de la carga hay más clientes con compra (mismo sorteo que reconstruir)
    const rr = rng(p.semilla), sube = {};
    p.cats.forEach(c => { rr(); const b = rr(); sube[c.nombre] = c.cliObj ? Math.round(b * 2.4) : 0; });
    const grupos = p.cats.map(c => ({ cat: c.nombre, cliObj: c.cliObj, cliAct: c.cliAct, ref: c.obj, extra: false }))
      .concat((p.extras || []).map(x => ({ cat: x[0], ref: x[1] * 1.14, extra: true })));
    let nNuevo = 0, nCarga = 0;
    grupos.forEach((g, gi) => {
      let orden = barajar(ids);
      let nMax, nAct;
      if (g.cliObj) { nMax = Math.min(ids.length, g.cliObj + 3); nAct = g.cliAct; }
      else if (p.fueraDeRubro && g.extra) { nMax = 4; nAct = 3; }
      else { nMax = ri(10, 15); nAct = nMax - 2; }
      if (mostrador) orden = [mostrador].concat(orden);
      orden = orden.slice(0, nMax);
      const sinHist = {};
      nuevos.forEach(id => {
        const c = CLI[id];
        if (c.enCarga) { if (!g.extra && sube[g.cat] >= 1 && !nCarga) { orden.splice(nAct, 0, id); nMax++; nCarga++; sinHist[id] = 1; } }
        else if (!g.extra && nNuevo < 2 && gi % 3 === 0) { orden.splice(Math.floor(nAct / 2), 0, id); nMax++; nNuevo++; sinHist[id] = 1; }
      });
      const arts = ARTS.filter(a => a.cat === g.cat);
      const comp = orden.map((id, i) => {
        const k = Math.min(arts.length, 1 + Math.floor(r() * 3)), items = [], pool = arts.slice();
        for (let j = 0; j < k; j++) {
          let x = r() * pool.reduce((s, a) => s + a.pop, 0), q = 0;
          for (; q < pool.length - 1; q++) if ((x -= pool[q].pop) < 0) break;
          const a = pool.splice(q, 1)[0];
          items.push({ a: a.id, s: a.pop * (0.5 + r()), keep: [r() < 0.85, r() < 0.88, r() < 0.9] });
        }
        const w = CLI[id].mostrador ? 7 : 0.25 + Math.pow(r(), 2) * 2.2;
        const hist = [0, 1, 2].map(m => sinHist[id] ? 0 : (i < nAct * 0.7 ? (r() < 0.95) : (r() < 0.82)) ? 0.6 + r() * 0.8 : 0);
        return { id, w, cur: 0.7 + r() * 0.6, items, hist };
      });
      const histTot = [0, 1, 2].map(() => g.ref * (0.8 + r() * 0.32));
      E.cats[g.cat] = { orden, nMax, nAct, comp, extra: g.extra, histTot };
      for (let m = 0; m < 3; m++) {
        const partes = [];
        comp.forEach(b => b.hist[m] && b.items.forEach(it => it.keep[m] && partes.push([b.id, it.a, b.w * it.s * b.hist[m]])));
        const tot = partes.reduce((s, x) => s + x[2], 0) || 1;
        partes.forEach(x => HIST.push({ p: p.id, cli: x[0], art: ART[x[1]], cat: g.cat, kg: r1(histTot[m] * x[2] / tot), m }));
      }
    });
  });
})();

/* Promedio de los últimos 3 meses de una persona en una categoría (referencia para objetivos y excepciones) */
function promedio3(pid, cat) {
  const e = VENTAS_EST[pid] && VENTAS_EST[pid].cats[cat];
  return e ? Math.round(e.histTot.reduce((s, x) => s + x, 0) / 3 / 10) * 10 : 0;
}
function tipoDe(c, est) { est = est || EST_DATOS; return c.nuevo ? ((est && est.clientesConf[c.id]) || null) : c.tipo; }
function clienteVisible(c, est) { est = est || EST_DATOS; return !c.enCarga || (est && est.carga); }
function clientesPendientes(est) { return CLIENTES.filter(c => c.nuevo && clienteVisible(c, est) && !est.clientesConf[c.id]); }

/* Ventas del mes en curso por cliente y artículo, armadas sobre los kilos vigentes de cada persona y categoría */
let _vm = null;
function ventasMes() {
  if (_vm && _vm.v === VER_DATOS) return _vm.l;
  const est = EST_DATOS, l = [];
  PERSONAS.forEach(p => {
    const E = VENTAS_EST[p.id]; if (!E) return;
    const grupos = p.cats.map(c => ({ cat: c.nombre, vol: c.vol, cliAct: c.cliObj ? c.cliAct : null })).concat((p.extras || []).map(x => ({ cat: x.nombre, vol: x.vol, cliAct: null })));
    grupos.forEach(g => {
      const e = E.cats[g.cat]; if (!e) return;
      const nuevos = [];
      articulosVisibles(est).forEach(a => {
        const conf = est.confirmados[a.id]; if (!conf) return;
        const cat = p.esquema === "preventa" ? conf.fria : conf.seca;
        if (cat !== g.cat || e.extra) return;
        a.ventas.filter(v => v.persona === p.id).forEach(v => nuevos.push({ art: { id: a.id, cod: a.codigo, nombre: a.nombre, cat, kgU: conf.kgUnidad || a.kgUnidad, nuevo: true }, kg: v.kg }));
      });
      const kgNuevos = nuevos.reduce((s, x) => s + x.kg, 0);
      const nAct = g.cliAct != null ? Math.min(g.cliAct, e.orden.length) : e.nAct;
      const act = e.comp.slice(0, nAct).filter(b => clienteVisible(CLI[b.id], est));
      const partes = [];
      act.forEach(b => b.items.forEach(it => partes.push([b.id, it.a, b.w * it.s * b.cur])));
      const tot = partes.reduce((s, x) => s + x[2], 0) || 1, resto = Math.max(0, g.vol - kgNuevos);
      partes.forEach(x => l.push({ p: p.id, cli: x[0], art: ART[x[1]], cat: g.cat, kg: resto * x[2] / tot, m: MES_ACT }));
      nuevos.forEach(n => [0.55, 0.3, 0.15].forEach((f, i) => act[i] && l.push({ p: p.id, cli: act[i].id, art: n.art, cat: g.cat, kg: n.kg * f, m: MES_ACT })));
    });
  });
  _vm = { v: VER_DATOS, l };
  return l;
}
function unidades(x) { return x.kg > 0 ? Math.max(1, Math.round(x.kg / (x.art.kgU || 1))) : 0; }
function normal(s) { return String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); }
/* Buscador: encuentra lo que «contiene» cada palabra, sin importar tildes ni mayúsculas */
function coincide(texto, q) { const t = normal(texto); return normal(q).split(/\s+/).filter(Boolean).every(w => t.includes(w)); }

/* ----- Informe para la marca principal ----- */
const DIA_FACTURA = {}, NRO_FACTURA = {};
(function () { const r = rng(777); CLIENTES.forEach((c, i) => { DIA_FACTURA[c.id] = 2 + Math.floor(r() * 24); NRO_FACTURA[c.id] = 40210 + i * 7 + Math.floor(r() * 6); }); })();
const kgMarcaCliente = (l, cli, cat) => l.filter(x => x.cli === cli && x.art.marca && (!cat || x.cat === cat)).reduce((s, x) => s + x.kg, 0);
/* Acciones comerciales del mes, cargadas antes de armar el informe */
const ACCIONES_INI = (function () {
  const q = VENTAS_EST["prev-2"].cats["Quesos"], cli = q.comp.slice(0, q.nAct).filter(b => CLI[b.id].tipo === "Restaurante" || CLI[b.id].tipo === "Rotisería")[0] || q.comp[0];
  return [
    { id: "ac1", tipo: "fecha", desc: "10 + 2 en leche entera de la marca", arts: ["B-7101"], desde: 1, hasta: 15, formato: "nm", n: 10, m: 2 },
    { id: "ac2", tipo: "cliente", desc: "Precio especial autorizado por teléfono", cliente: cli.id, cat: "Quesos", formato: "pct", valor: 8 },
    { id: "ac3", tipo: "volumen", desc: "Desde 60 kg de yogures de la marca en el mes", cat: "Yogures y postres", minKg: 60, formato: "pct", valor: 5 }
  ];
})();
const ESPECIALES = (function () {   // tres ventas con precio por debajo de la lista que ninguna acción explica
  const r = rng(31), out = [];
  ["prev-1", "suc-b", "prev-2"].forEach(pid => {
    const e = VENTAS_EST[pid].cats["Lácteos"]; const b = e.comp[1 + Math.floor(r() * Math.min(4, e.nAct - 1))];
    const it = b.items.find(i => ART[i.a].marca && ART[i.a].cod !== "B-7101"); if (it) out.push({ cli: b.id, art: it.a, desc: 0.06 + r() * 0.03 });
  });
  return out;
})();
function descAccion(ac) { return ac.formato === "nm" ? ac.m / (ac.n + ac.m) : ac.valor / 100; }
function textoAccion(ac) { return ac.formato === "nm" ? ac.n + " + " + ac.m : pctN(ac.valor / 100); }
function cubre(ac, x, l) {
  if (ac.arts && ac.arts.length && !ac.arts.includes(x.art.cod)) return false;
  if (ac.cat && x.cat !== ac.cat) return false;
  if (ac.tipo === "fecha" && !(x.dia >= ac.desde && x.dia <= ac.hasta)) return false;
  if (ac.tipo === "cliente" && x.cli !== ac.cliente) return false;
  if (ac.tipo === "volumen" && kgMarcaCliente(l, x.cli, ac.cat) < ac.minKg) return false;
  return true;
}
function informeMarca(est) {
  const l = ventasMes(), filas = [];
  l.filter(x => x.art.marca && x.kg > 0.05).forEach(x => {
    const c = CLI[x.cli], dia = Math.min(DIA_FACTURA[x.cli], PERIODO.diasTrab >= PERIODO.diasHab ? 30 : 26);
    const y = { ...x, dia };
    const real = ACCIONES_INI.filter(ac => cubre(ac, y, l)).reduce((m, ac) => Math.max(m, descAccion(ac)), 0);
    const esp = ESPECIALES.find(e => e.cli === x.cli && e.art === x.art.id);
    const desc = Math.max(real, esp ? esp.desc : 0);
    const accs = (est.acciones || []).filter(ac => cubre(ac, y, l));
    const tipo = tipoDe(c, est), catMarca = tipo ? (est.mapaTipos[tipo] || "Consumidor final") : "Consumidor final";
    const codMarca = x.art.codMarca || est.codMarca[x.art.id] || "";
    filas.push({ ...y, cliente: c, persona: x.p, tipo, catMarca, codMarca, und: unidades(x), lista: x.art.lista, vendido: r2(x.art.lista * (1 - desc)), desc,
      factura: "B 0002-000" + NRO_FACTURA[x.cli], accion: accs[0] || null, explicada: desc < 0.004 || accs.length > 0 });
  });
  filas.sort((a, b) => a.dia - b.dia || a.factura.localeCompare(b.factura));
  return filas;
}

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

if (typeof module !== "undefined") module.exports = { CATEGORIAS_SECA, CATEGORIAS_FRIA, PERIODO, PERIODO_INI, ESQUEMAS, ESQUEMAS_INI, PERSONAS, PERSONAS_INI, ARTICULOS, CARGA, RECIBO,
  CLIENTES, CLI, ARTS, HIST, VENTAS_EST, ACCIONES_INI, ESPECIALES, estadoInicial, reconstruir, articulosPendientes, clientesPendientes, calcular, liquidar, ventasMes, informeMarca,
  promedio3, tipoDe, coincide, unidades, pesos, pct2 };
