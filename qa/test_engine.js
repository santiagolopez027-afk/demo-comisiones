// Control del cálculo. Los casos de arriba están hechos a mano, con números redondos, para comprobar cada regla por separado.
//   node qa/test_engine.js
const E = require("../src/engine.js");
const { PERSONAS, PERIODO, calcular, liquidar, estadoInicial, reconstruir, articulosPendientes } = E;
let fallas = 0;
const chk = (nombre, got, exp, tol = 0.005) => {
  const ok = typeof exp === "boolean" ? got === exp : Math.abs(got - exp) <= tol;
  if (!ok) fallas++;
  console.log((ok ? "OK   " : "FALLA") + " " + nombre.padEnd(62) + String(got).padStart(14) + "  esperado " + exp);
};
const cat = (nombre, obj, vol, peso, cliObj = 0, cliAct = 0) => ({ nombre, obj, vol, peso, cliObj, cliAct });

// 1. Sucursal, con 20 días trabajados de 25. Base 1.300.000, básico 17 % = 221.000, parte variable 1.040.000.
//    A la fecha: A 40/100 × 60 = 24 puntos; B 480/200 pasa el doble y queda en 80. Suma 104 %.
//    Al cierre:  A 50/100 × 60 = 30 puntos; B sigue en 80. Suma 110 %.
//    Comisiones 10.000 + 10.000 + 20.000; incentivo 35.000 porque vende 3.500.000 sobre un objetivo de 3.000.000.
const per = { diasTrab: 20, diasHab: 25 };
const suc = { esquema: "sucursal", recibo: 1000000, cats: [cat("A", 100, 40, 0.6), cat("B", 200, 480, 0.4)],
  ventas: { g1: 1000000, g2: 500000, fiambres: 2000000 }, objetivoVentas: 3000000,
  incentivos: [{ label: "Incentivo", monto: 35000, regla: "ventas" }] };
let r = calcular(suc, "hoy", false, per);
chk("Sucursal a mano, a la fecha: cumplimiento", r.cumpl, 1.04, 1e-9);
chk("Sucursal a mano, a la fecha: total", r.total, 221000 + 1081600 + 40000 + 35000);
r = calcular(suc, "cierre", false, per);
chk("Sucursal a mano, al cierre: cumplimiento", r.cumpl, 1.10, 1e-9);
chk("Sucursal a mano, al cierre: total", r.total, 1440000);
chk("Sucursal a mano: el total es la suma de los conceptos", r.total, r.partes.basico + r.partes.objetivo + r.partes.comision + r.partes.extra);

// 2. Tope total: 140 + 30 puntos da 170 % y se paga 120 %. Con la excepción «sin tope», 170 %.
const tope = { esquema: "sucursal", recibo: 1000000, cats: [cat("C", 100, 300, 0.7), cat("D", 100, 100, 0.3)], ventas: {}, objetivoVentas: 1, incentivos: [] };
chk("Tope total: 170 % se paga como 120 %", calcular(tope, "hoy", false, { diasTrab: 1, diasHab: 1 }).cumpl, 1.2, 1e-9);
chk("Excepción sin tope: 170 %", calcular({ ...tope, sinTope: true }, "hoy", false, { diasTrab: 1, diasHab: 1 }).cumpl, 1.7, 1e-9);

// 3. Preventa con cobertura. Básico 20 % = 260.000. Una categoría al 50 % con 10 clientes de 20.
//    Con cobertura: 50 % × 10/20 = 25 % de 1.040.000 = 260.000. Sin cobertura: 520.000.
//    Cobranza dentro del tope: 5 % de la base = 65.000, más incentivo 35.000.
const prev = { esquema: "preventa", recibo: 1000000, cats: [cat("A", 100, 50, 1, 20, 10)], ventas: { g1: 0, g2: 0 }, objetivoVentas: 1,
  cobranza: { pct: 0.05, saldoCtaCte: 0.4, tope: 0.5 }, incentivos: [{ label: "Incentivo", monto: 35000, regla: "cobranza" }] };
chk("Preventa a mano, con cobertura: total", calcular(prev, "hoy", true, { diasTrab: 1, diasHab: 1 }).total, 260000 + 260000 + 65000 + 35000);
chk("Preventa a mano, sin cobertura: total", calcular(prev, "hoy", false, { diasTrab: 1, diasHab: 1 }).total, 260000 + 520000 + 65000 + 35000);
prev.cobranza.saldoCtaCte = 0.6;
chk("Preventa a mano, cobranza fuera del tope: total", calcular(prev, "hoy", false, { diasTrab: 1, diasHab: 1 }).total, 260000 + 520000);

// 4. Los datos de ejemplo, en el estado inicial
chk("Arranca en el día 22 de 25", PERIODO.diasTrab, 22, 0);
for (const p of PERSONAS) {
  chk(p.nombre + ": los pesos suman 100", +(p.cats.reduce((s, c) => s + c.peso, 0) * 100).toFixed(4), 100, 0.001);
  const c = liquidar(p, "cierre");
  chk(p.nombre + ": cumplimiento entre 0 y 120 %", c.cumpl >= 0 && c.cumpl <= 1.2, true);
  chk(p.nombre + ": total = suma de los conceptos", c.total, c.lineas.reduce((s, l) => s + l.monto, 0));
}
const inicial = PERSONAS.map(p => liquidar(p, "cierre").total);
chk("Artículos nuevos al arrancar", articulosPendientes(estadoInicial()).length, 5, 0);

// 5. La carga de ejemplo completa el mes: a la fecha y proyectado tienen que coincidir
const est = estadoInicial();
est.carga = true; reconstruir(est);
chk("Con la carga, el mes queda en 25 de 25", PERIODO.diasTrab, 25, 0);
for (const p of PERSONAS) chk(p.nombre + ": con el mes completo, a la fecha = proyectado", liquidar(p, "hoy").total, liquidar(p, "cierre").total, 0);
chk("La carga trae 2 artículos nuevos más", articulosPendientes(est).length, 7, 0);

// 6. Confirmar un artículo suma sus kilos a la categoría elegida, y no a otra
const kg = (id, nombre) => PERSONAS.find(p => p.id === id).cats.find(c => c.nombre === nombre).vol;
const antes = kg("suc-a", "Margarinas hojaldre"), antesOtra = kg("suc-a", "Levadura");
est.confirmados.n1 = { pan: "Margarinas hojaldre", fia: "" }; reconstruir(est);
chk("Confirmar el artículo suma 40 kg a la sucursal", +(kg("suc-a", "Margarinas hojaldre") - antes).toFixed(1), 40, 0);
chk("Y no toca otra categoría", kg("suc-a", "Levadura"), antesOtra, 0);

// 7. Una excepción «sin cobertura» cambia la liquidación oficial, y sacarla la devuelve
est.excepciones = []; reconstruir(est);
const conCob = liquidar(PERSONAS.find(p => p.id === "prev-1"), "cierre").total;
est.excepciones = [{ id: "t", persona: "prev-1", tipo: "sin-cobertura" }]; reconstruir(est);
chk("La excepción sin cobertura cambia el total", liquidar(PERSONAS.find(p => p.id === "prev-1"), "cierre").total !== conCob, true);

// 8. Volver al estado inicial deja todo como al principio
reconstruir(estadoInicial());
PERSONAS.forEach((p, i) => chk(p.nombre + ": al reiniciar vuelve al total inicial", liquidar(p, "cierre").total, inicial[i], 0));

console.log(fallas ? fallas + " control(es) con diferencia" : "Todo en orden");
process.exit(fallas ? 1 : 0);
