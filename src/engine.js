/* ===== Datos de ejemplo y motor de cálculo =====
   Todo lo que hay acá es inventado: personas, zonas, kilos, clientes e importes. No corresponde a ninguna empresa ni persona real.
   Las reglas de cada esquema están en ESQUEMAS y se cambian ahí (o desde la pantalla «Objetivos y reglas»). */

const PERIODO_INI = { mes: "Noviembre 2026", diasTrab: 22, diasHab: 25, corte: "jueves 26/11 a las 8:40" };
const PERIODO = { ...PERIODO_INI };

const ESQUEMAS = {
  sucursal: {
    nombre: "Sucursal", resumen: "Kilos de panadería",
    mide: "Kilos por categoría de panadería",
    basico: 0.17, variable: 0.80, topeCategoria: 2, topeTotal: 1.2, usaCobertura: false,
    comisiones: [
      { id: "g1", label: "Comisión 1 % sobre venta", grupo: "Grupo 1 de categorías", tasa: 0.01 },
      { id: "g2", label: "Comisión 2 % sobre venta", grupo: "Grupo 2 de categorías", tasa: 0.02 },
      { id: "fiambres", label: "Comisión 1 % sobre fiambres", grupo: "Fiambres", tasa: 0.01 }
    ]
  },
  preventa: {
    nombre: "Preventa de fiambres", resumen: "Kilos de fiambres y cobertura",
    mide: "Kilos por categoría de fiambres y cobertura de clientes",
    basico: 0.20, variable: 0.80, topeCategoria: 2, topeTotal: 1.2, usaCobertura: true,
    comisiones: [
      { id: "g1", label: "Comisión 1 % sobre venta", grupo: "Grupo 1 de categorías", tasa: 0.01 },
      { id: "g2", label: "Comisión 2 % sobre venta", grupo: "Grupo 2 de categorías", tasa: 0.02 }
    ]
  },
  corredor: {
    nombre: "Corredor de zona", resumen: "Kilos de panadería y cobertura",
    mide: "Kilos por categoría de panadería y cobertura de clientes",
    basico: 0.20, variable: 0.80, topeCategoria: 2, topeTotal: 1.2, usaCobertura: true,
    comisiones: [
      { id: "g1", label: "Comisión 1 % sobre venta", grupo: "Grupo 1 de categorías", tasa: 0.01 },
      { id: "g2", label: "Comisión 2 % sobre venta", grupo: "Grupo 2 de categorías", tasa: 0.02 }
    ]
  }
};
const ESQUEMAS_INI = JSON.parse(JSON.stringify(ESQUEMAS));

/* categoría: [nombre, objetivo kg, vendido kg, peso %, clientes objetivo, clientes que compraron] */
const CATS_SUC_A = [
  ["Aditivos", 210, 111.2, 10], ["Azúcares y sales", 1800, 359.2, 2], ["Cereales y almidón", 140, 90, 3], ["Chocolates y cacao", 160, 74.7, 3],
  ["Cremas", 390, 311.8, 3], ["Descartables", 170, 40.4, 2], ["Dulces y mermeladas", 120, 24.4, 3], ["Emulsionantes y conservantes", 35, 25.1, 1],
  ["Esencias y colorantes", 45, 24, 2], ["Especias y semillas", 50, 43.9, 1], ["Frutas", 150, 80.7, 1], ["Grasas y aceites", 160, 61, 8],
  ["Harinas de trigo", 5200, 389.3, 8], ["Jalea", 65, 4.9, 3], ["Levadura", 570, 86.8, 12], ["Maquinarias", 1, 0, 0],
  ["Margarinas especiales", 640, 55.4, 8], ["Margarinas hojaldre", 600, 7.4, 5], ["Margarinas masas", 65, 0, 5], ["Otros", 35, 0.9, 1],
  ["Polvo para hornear", 20, 12.6, 1], ["Premezclas", 270, 85.2, 5], ["Repostería", 30, 4.5, 4], ["Ropa y utensilios", 55, 49.6, 5],
  ["Salsas", 130, 53.3, 2], ["Salvado", 420, 29, 2]
];

const CATS_SUC_B = [
  ["Aditivos", 210, 266.8, 10], ["Azúcares y sales", 1700, 663.3, 2], ["Cereales y almidón", 130, 129.1, 3], ["Chocolates y cacao", 170, 147, 3],
  ["Cremas", 440, 693.5, 3], ["Descartables", 210, 122.4, 2], ["Dulces y mermeladas", 140, 59, 3], ["Emulsionantes y conservantes", 30, 65.3, 1],
  ["Esencias y colorantes", 65, 56.8, 2], ["Especias y semillas", 60, 104.3, 1], ["Frutas", 110, 102.8, 1], ["Grasas y aceites", 250, 209.3, 8],
  ["Harinas de trigo", 4800, 1369.3, 8], ["Jalea", 90, 30.1, 3], ["Levadura", 410, 119.7, 12], ["Maquinarias", 1, 0, 0],
  ["Margarinas especiales", 880, 105.7, 8], ["Margarinas hojaldre", 560, 233.1, 5], ["Margarinas masas", 55, 35.4, 5], ["Otros", 30, 0, 1],
  ["Polvo para hornear", 25, 32.5, 1], ["Premezclas", 220, 220.9, 5], ["Repostería", 40, 16.6, 4], ["Ropa y utensilios", 60, 138, 5],
  ["Salsas", 95, 110.8, 2], ["Salvado", 470, 92.1, 2]
];

const CATS_PREV_1 = [
  ["Cremas", 250, 263.2, 4, 26, 17], ["Crudos", 17, 0, 4, 13, 0], ["Fiambres", 1, 0, 0, 17, 0], ["Encurtidos", 250, 2.2, 4, 6, 0],
  ["Jamones", 150, 64.9, 4, 15, 6], ["Levaduras", 120, 97.4, 4, 21, 17], ["Manteca y margarinas", 420, 143, 4, 46, 32],
  ["Mortadelas", 290, 75.3, 7, 32, 12], ["Otros", 2650, 15.6, 4, 20, 6], ["Paletas", 150, 44.5, 8, 32, 2], ["Quesos blandos", 2000, 1089.6, 20, 54, 46],
  ["Quesos duros", 210, 136, 5, 12, 14], ["Quesos semiduros", 2300, 732.9, 10, 50, 21], ["Salames", 120, 39.3, 10, 35, 12],
  ["Salchichas", 240, 263.1, 5, 13, 15], ["Untables", 610, 441.3, 7, 39, 23]
];

const CATS_PREV_2 = [
  ["Cremas", 190, 303.1, 4, 22, 16], ["Crudos", 16, 3, 4, 14, 0], ["Fiambres", 1, 0, 0, 16, 0], ["Encurtidos", 230, 64.2, 4, 7, 0],
  ["Jamones", 160, 90.2, 4, 11, 5], ["Levaduras", 160, 184.4, 4, 30, 27], ["Manteca y margarinas", 390, 167.9, 4, 41, 31],
  ["Mortadelas", 280, 169.4, 7, 26, 8], ["Otros", 3600, 262.4, 4, 19, 4], ["Paletas", 150, 61.4, 8, 27, 2], ["Quesos blandos", 1550, 1251.2, 20, 58, 45],
  ["Quesos duros", 180, 126.7, 5, 12, 14], ["Quesos semiduros", 3200, 1396, 10, 42, 16], ["Salames", 95, 61.7, 10, 27, 9],
  ["Salchichas", 260, 232.8, 5, 16, 18], ["Untables", 580, 425.2, 7, 35, 16]
];

const CATS_CORR_1 = [
  ["Aditivos", 1050, 813.9, 10, 17, 8], ["Azúcares y sales", 5300, 4752.2, 2, 30, 16], ["Cereales y almidón", 440, 331.1, 3, 0, 0],
  ["Chocolates y cacao", 600, 531.7, 3, 22, 8], ["Cremas", 260, 123.2, 3, 15, 8], ["Descartables", 95, 6.5, 2, 0, 0],
  ["Dulces y mermeladas", 740, 489.7, 3, 34, 8], ["Emulsionantes y conservantes", 120, 127.8, 1, 0, 0], ["Esencias y colorantes", 380, 132.2, 2, 22, 11],
  ["Especias y semillas", 80, 72.1, 1, 11, 7], ["Frutas", 990, 244.4, 1, 0, 0], ["Grasas y aceites", 6400, 14671.3, 8, 15, 14],
  ["Harinas de trigo", 4950, 762.4, 8, 18, 3], ["Jalea", 570, 643.1, 3, 32, 11], ["Levadura", 3050, 3022.5, 12, 51, 26], ["Maquinarias", 1, 0, 0, 0, 0],
  ["Margarinas especiales", 4750, 6962.8, 8, 36, 17], ["Margarinas hojaldre", 1550, 537.7, 5, 29, 14], ["Margarinas masas", 1300, 217.9, 5, 7, 2],
  ["Otros", 60, 45.6, 1, 0, 0], ["Polvo para hornear", 90, 47.9, 1, 11, 3], ["Premezclas", 1700, 1914.5, 5, 14, 16], ["Repostería", 80, 7.4, 4, 0, 0],
  ["Ropa y utensilios", 80, 121.4, 5, 0, 0], ["Salsas", 300, 252.1, 2, 6, 4], ["Salvado", 750, 547.5, 2, 22, 7]
];

const CATS_CORR_2 = [
  ["Aditivos", 1650, 733.1, 10, 17, 7], ["Azúcares y sales", 4900, 2423.1, 2, 29, 17], ["Cereales y almidón", 410, 236.7, 3, 0, 0],
  ["Chocolates y cacao", 550, 349.9, 3, 21, 10], ["Cremas", 180, 62.5, 3, 12, 7], ["Descartables", 120, 5.2, 2, 0, 0],
  ["Dulces y mermeladas", 630, 359.9, 3, 33, 9], ["Emulsionantes y conservantes", 130, 111.3, 1, 0, 0], ["Esencias y colorantes", 310, 73.2, 2, 18, 6],
  ["Especias y semillas", 120, 69.9, 1, 12, 7], ["Frutas", 950, 142.2, 1, 0, 0], ["Grasas y aceites", 5100, 6578.2, 8, 19, 18],
  ["Harinas de trigo", 4950, 200.1, 8, 18, 3], ["Jalea", 730, 424.7, 3, 24, 8], ["Levadura", 3650, 2339.4, 12, 47, 23], ["Maquinarias", 1, 0, 0, 0, 0],
  ["Margarinas especiales", 3350, 2303.3, 8, 40, 12], ["Margarinas hojaldre", 1700, 636.7, 5, 25, 11], ["Margarinas masas", 980, 114, 5, 8, 2],
  ["Otros", 50, 18.4, 1, 0, 0], ["Polvo para hornear", 55, 19.6, 1, 15, 5], ["Premezclas", 1600, 1315, 5, 11, 8], ["Repostería", 80, 8.5, 4, 0, 0],
  ["Ropa y utensilios", 80, 64.7, 5, 0, 0], ["Salsas", 220, 117.3, 2, 7, 5], ["Salvado", 640, 283.5, 2, 23, 9]
];

function aCategorias(filas) {
  return filas.map(f => ({ nombre: f[0], obj: f[1], vol: f[2], peso: f[3] / 100, cliObj: f[4] || 0, cliAct: f[5] || 0 }));
}
const CATEGORIAS_PAN = CATS_SUC_A.map(f => f[0]);
const CATEGORIAS_FIA = CATS_PREV_1.map(f => f[0]);

const INC_VENTAS = { label: "Incentivo por superar el objetivo en pesos", monto: 35000, regla: "ventas" };
const INC_COBRANZA = { label: "Incentivo de cobranza", monto: 35000, regla: "cobranza" };

const PERSONAS_INI = [
  { id: "suc-a", nombre: "Sucursal A", tipo: "Sucursales", esquema: "sucursal", recibo: 1180000,
    cats: aCategorias(CATS_SUC_A), ventas: { g1: 3862450.30, g2: 4215980.75, fiambres: 9640310.40 }, objetivoVentas: 30500000,
    incentivos: [INC_VENTAS], para: "al encargado de la sucursal" },
  { id: "suc-b", nombre: "Sucursal B", tipo: "Sucursales", esquema: "sucursal", recibo: 1180000,
    cats: aCategorias(CATS_SUC_B), ventas: { g1: 9204115.60, g2: 5873340.10, fiambres: 12980455.25 }, objetivoVentas: 29800000,
    incentivos: [INC_VENTAS], para: "a la encargada de la sucursal" },
  { id: "prev-1", nombre: "Martín Rivas", tipo: "Preventa de fiambres", esquema: "preventa", recibo: 1180000, cartera: 78,
    cats: aCategorias(CATS_PREV_1), ventas: { g1: 15420300.85, g2: 2690115.40 }, objetivoVentas: 26200000,
    cobranza: { pct: 0.05, saldoCtaCte: 0.56, tope: 0.50 },
    incentivos: [INC_COBRANZA], para: "a Martín Rivas" },
  { id: "prev-2", nombre: "Lucía Paredes", tipo: "Preventa de fiambres", esquema: "preventa", recibo: 1180000, cartera: 66,
    cats: aCategorias(CATS_PREV_2), ventas: { g1: 20115870.20, g2: 3204660.95 }, objetivoVentas: 24500000,
    cobranza: { pct: 0.05, saldoCtaCte: 0.38, tope: 0.50 },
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
    { id: "a", sistema: "Sistema A", detalle: "Panadería: sucursales y corredores", nombre: "ventas_sistema-a_2026-11-30.xlsx",
      lineas: 18412, remitos: 6085, facturas: 11903, notas: 424, periodo: "1 al 30 de noviembre", vendedores: "4 de 4", nuevos: 1 },
    { id: "b", sistema: "Sistema B", detalle: "Fiambres: preventistas", nombre: "ventas_sistema-b_2026-11-30.xlsx",
      lineas: 9236, remitos: 3010, facturas: 6071, notas: 155, periodo: "1 al 30 de noviembre", vendedores: "2 de 2", nuevos: 1 }
  ]
};
const CARGAS_PREVIAS = [
  { fecha: "jueves 26/11 a las 8:40", lineas: 24310, nuevos: 5, quien: "Administración" },
  { fecha: "lunes 23/11 a las 8:25", lineas: 21944, nuevos: 3, quien: "Administración" }
];

/* ----- Artículos nuevos: los que el sistema no conoce todavía. Hasta que se confirman, sus kilos no suman. ----- */
const ARTICULOS = [
  { id: "n1", codigo: "A-10482", nombre: "Margarina para hojaldre en placas x 10 kg", sistema: "Sistema A", visto: "martes 24/11", kgUnidad: 10,
    pan: "Margarinas hojaldre", fia: "", porque: "Por el nombre: «margarina» y «hojaldre».", ventas: [{ persona: "suc-a", kg: 40 }, { persona: "corr-1", kg: 120 }] },
  { id: "n2", codigo: "A-10497", nombre: "Levadura seca instantánea x 500 g", sistema: "Sistema A", visto: "martes 24/11", kgUnidad: 0.5,
    pan: "Levadura", fia: "Levaduras", porque: "Por artículos parecidos que ya tienen categoría.", ventas: [{ persona: "suc-b", kg: 6.5 }, { persona: "prev-1", kg: 4 }] },
  { id: "n3", codigo: "A-10511", nombre: "Harina integral con semillas x 25 kg", sistema: "Sistema A", visto: "miércoles 25/11", kgUnidad: 25,
    pan: "Harinas de trigo", fia: "", porque: "Por el nombre: «harina».", duda: "También podría ir en Premezclas o en Salvado. Conviene revisarla.",
    ventas: [{ persona: "corr-2", kg: 75 }, { persona: "suc-a", kg: 25 }] },
  { id: "n4", codigo: "B-7730", nombre: "Queso cremoso en barra x 4 kg", sistema: "Sistema B", visto: "miércoles 25/11", kgUnidad: 4,
    pan: "", fia: "Quesos blandos", porque: "Por artículos parecidos que ya tienen categoría.", ventas: [{ persona: "prev-1", kg: 48 }, { persona: "prev-2", kg: 32 }] },
  { id: "n5", codigo: "B-7741", nombre: "Salame picado fino x kg", sistema: "Sistema B", visto: "jueves 26/11", kgUnidad: 1,
    pan: "", fia: "Salames", porque: "Por el nombre: «salame».", ventas: [{ persona: "prev-2", kg: 11.5 }] },
  { id: "n6", codigo: "A-10533", nombre: "Dulce de leche repostero x 10 kg", sistema: "Sistema A", visto: "viernes 27/11", kgUnidad: 10, enCarga: true,
    pan: "Dulces y mermeladas", fia: "", porque: "Por el nombre: «dulce».", ventas: [{ persona: "suc-b", kg: 30 }, { persona: "corr-1", kg: 50 }] },
  { id: "n7", codigo: "B-7752", nombre: "Jamón cocido feteado x 200 g", sistema: "Sistema B", visto: "sábado 28/11", kgUnidad: 0.2, enCarga: true,
    pan: "", fia: "Jamones", porque: "Por el nombre: «jamón».", ventas: [{ persona: "prev-1", kg: 9.6 }] }
];

/* ----- Excepciones: cuando se decide pagar distinto a la regla, queda anotado quién lo aprobó y por qué ----- */
const TIPOS_EXCEPCION = { "sin-cobertura": "Liquidar sin ponderar por cobertura", "sin-tope": "Liquidar sin el tope total" };
const EXCEPCIONES_INI = [
  { id: "x1", persona: "prev-1", tipo: "sin-cobertura", motivo: "Recibió una cartera nueva a mitad de mes.", aprobo: "Gerencia comercial", fecha: "24/11" }
];

const HISTORIAL = [
  { mes: "Octubre 2026", personas: 6, total: 8412360.45, cerrado: "2/11" },
  { mes: "Septiembre 2026", personas: 6, total: 7985720.80, cerrado: "1/10" }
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
    p.cobertura = ESQUEMAS[p.esquema].usaCobertura && !est.excepciones.some(x => x.persona === p.id && x.tipo === "sin-cobertura");
    p.sinTope = est.excepciones.some(x => x.persona === p.id && x.tipo === "sin-tope");
  });
  articulosVisibles(est).forEach(a => {
    const conf = est.confirmados[a.id];
    if (!conf) return;
    a.ventas.forEach(v => {
      const p = base.find(x => x.id === v.persona);
      const c = p.cats.find(c => c.nombre === (p.esquema === "preventa" ? conf.fia : conf.pan));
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
  const e = ESQUEMAS[p.esquema];
  const factor = per.diasHab / per.diasTrab;
  const cob = !!(e.usaCobertura && conCobertura);
  const topeTotal = p.sinTope ? Infinity : e.topeTotal;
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
  const suma = k => Math.min(topeTotal, cats.reduce((s, c) => s + c[k], 0));
  const cumplHoy = suma("puntosHoy"), cumplCierre = suma("puntosCierre");
  const cumpl = modo === "cierre" ? cumplCierre : cumplHoy;
  const ventasTotal = Object.values(p.ventas).reduce((s, v) => s + v, 0);

  const lineas = [];
  lineas.push({ tipo: "basico", label: "Básico", detalle: pct0(e.basico) + " de la base", monto: r2(base * e.basico) });
  lineas.push({ tipo: "objetivo", label: "Objetivo de venta en kilos", detalle: pct2(cumpl) + " de " + pesos0(bolsa), monto: r2(bolsa * cumpl), clave: true });
  e.comisiones.forEach(c => lineas.push({ tipo: "comision", label: "Comisión " + pctN(c.tasa) + " sobre " + (c.id === "fiambres" ? "fiambres" : "venta"),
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

if (typeof module !== "undefined") module.exports = { PERIODO, PERIODO_INI, ESQUEMAS, ESQUEMAS_INI, PERSONAS, PERSONAS_INI, ARTICULOS, CARGA, estadoInicial, reconstruir, articulosPendientes, calcular, liquidar, pesos, pct2 };
