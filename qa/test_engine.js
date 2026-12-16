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

// 1. Sucursal, con 20 días trabajados de 25. Base 1.000.000, básico 15 % = 150.000, parte variable 750.000.
//    A la fecha: A 40/100 × 60 = 24 puntos; B 480/200 pasa 1,5 veces su peso y queda en 60. Suma 84 %.
//    Al cierre:  A 50/100 × 60 = 30 puntos; B sigue en 60. Suma 90 %.
//    Comisiones 0,8 % de 1.000.000 + 1,5 % de 500.000 + 0,5 % de 2.000.000 = 8.000 + 7.500 + 10.000;
//    incentivo 35.000 porque vende 3.500.000 sobre un objetivo de 3.000.000.
const per = { diasTrab: 20, diasHab: 25 };
const suc = { esquema: "sucursal", recibo: 1000000, cats: [cat("A", 100, 40, 0.6), cat("B", 200, 480, 0.4)],
  ventas: { g1: 1000000, g2: 500000, fria: 2000000 }, objetivoVentas: 3000000,
  incentivos: [{ label: "Incentivo", monto: 35000, regla: "ventas" }] };
let r = calcular(suc, "hoy", false, per);
chk("Sucursal a mano, a la fecha: cumplimiento", r.cumpl, 0.84, 1e-9);
chk("Sucursal a mano, a la fecha: total", r.total, 150000 + 630000 + 25500 + 35000);
r = calcular(suc, "cierre", false, per);
chk("Sucursal a mano, al cierre: cumplimiento", r.cumpl, 0.90, 1e-9);
chk("Sucursal a mano, al cierre: total", r.total, 150000 + 675000 + 25500 + 35000);
chk("Sucursal a mano: el total es la suma de los conceptos", r.total, r.partes.basico + r.partes.objetivo + r.partes.comision + r.partes.extra);

// 2. Tope total: C pasa 1,5 veces su peso (70 × 1,5 = 105 puntos) + 30 de D = 135 % y se paga 130 %. Con «sin tope», 135 %.
const tope = { esquema: "sucursal", recibo: 1000000, cats: [cat("C", 100, 300, 0.7), cat("D", 100, 100, 0.3)], ventas: {}, objetivoVentas: 1, incentivos: [] };
chk("Tope total: 135 % se paga como 130 %", calcular(tope, "hoy", false, { diasTrab: 1, diasHab: 1 }).cumpl, 1.3, 1e-9);
chk("Excepción sin tope: 135 %", calcular({ ...tope, sinTope: true }, "hoy", false, { diasTrab: 1, diasHab: 1 }).cumpl, 1.35, 1e-9);

// 3. Preventa con cobertura. Básico 18 % = 180.000. Una categoría al 80 % con 10 clientes de 20.
//    Con cobertura: 80 % × 10/20 = 40 % de 750.000 = 300.000. Sin cobertura: 600.000.
//    Cobranza dentro del tope: 4 % de la base = 40.000, más incentivo 35.000.
const uno = { diasTrab: 1, diasHab: 1 };
const prev = { esquema: "preventa", recibo: 1000000, cats: [cat("A", 100, 80, 1, 20, 10)], ventas: { g1: 0, g2: 0 }, objetivoVentas: 1,
  cobranza: { pct: 0.04, saldoCtaCte: 0.3, tope: 0.4 }, incentivos: [{ label: "Incentivo", monto: 35000, regla: "cobranza" }] };
chk("Preventa a mano, con cobertura: total", calcular(prev, "hoy", true, uno).total, 180000 + 300000 + 40000 + 35000);
chk("Preventa a mano, sin cobertura: total", calcular(prev, "hoy", false, uno).total, 180000 + 600000 + 40000 + 35000);
prev.cobranza.saldoCtaCte = 0.5;
chk("Preventa a mano, cobranza fuera del tope: total", calcular(prev, "hoy", false, uno).total, 180000 + 600000);

// 3c. Mínimo para cobrar la parte variable (35 % en el ejemplo): con 34 % el objetivo no paga; con 35 %, sí.
const minimo = { esquema: "preventa", recibo: 1000000, cats: [cat("A", 100, 34, 1)], ventas: {}, objetivoVentas: 1, incentivos: [] };
r = calcular(minimo, "hoy", false, uno);
chk("Mínimo: con 34 % el objetivo en kilos paga 0", r.partes.objetivo, 0);
chk("Mínimo: con 34 % no habilita", r.habilita, false);
minimo.cats[0].vol = 35;
chk("Mínimo: con 35 % paga 35 % de 750.000", calcular(minimo, "hoy", false, uno).partes.objetivo, 262500);

// 3d. Zona adicional: el básico va solo en la principal
chk("Zona adicional: básico 0", calcular({ ...minimo, zonaAdicional: "otra" }, "hoy", false, uno).partes.basico, 0);
chk("Zona principal: básico 18 %", calcular(minimo, "hoy", false, uno).partes.basico, 180000);

// 3e. Ítems del recibo: 5 días de vacaciones al 1 % de la base por día = 50.000; 3 días de suspensión a 1/30 = −100.000; aguinaldo, la mitad de la base
r = calcular({ ...minimo, novedades: { vac: 5, susp: 3 } }, "hoy", false, uno);
chk("Recibo: vacaciones 5 días, suspensión 3 días", r.partes.novedad, 50000 - 100000);
chk("Recibo: neto con retención del 17 %", r.neto, +(r.total * 0.83).toFixed(2));
E.RECIBO.sac = true;
chk("Recibo: aguinaldo, la mitad de la base", calcular({ ...minimo, novedades: { vac: 0, susp: 0 } }, "hoy", false, uno).partes.novedad, 500000);
chk("Recibo: el aguinaldo no se repite en la zona adicional", calcular({ ...minimo, zonaAdicional: "otra", novedades: {} }, "hoy", false, uno).partes.novedad, 0);
E.RECIBO.sac = false;

// 3f. Venta fuera del rubro: comisiona 0,5 % y no suma al objetivo
const fuera = { ...minimo, ventas: { fuera: 1000000 } };
chk("Fuera del rubro: comisión 0,5 % de 1.000.000", calcular(fuera, "hoy", false, uno).partes.comision, 5000);
chk("Fuera del rubro: sin venta, la línea no aparece", calcular(minimo, "hoy", false, uno).lineas.some(l => /fuera/.test(l.label)), false);

// 3b. Reglas propias de una persona (p.reglas) en lugar de las del esquema, con multiplicador de base
const propia = { ...prev, cats: [cat("A", 100, 50, 1, 20, 10)], cobranza: undefined, incentivos: [], reglas: { basico: 0.1, variable: 0.5, factorBase: 2, topeCategoria: 3, topeTotal: 9, usaCobertura: false, comisiones: [] } };
chk("Reglas propias: base 2.000.000, básico 200.000 + 50 % × 1.000.000", calcular(propia, "hoy", false, { diasTrab: 1, diasHab: 1 }).total, 200000 + 500000);

// 4. Los datos de ejemplo, en el estado inicial
chk("Arranca en el día 22 de 25", PERIODO.diasTrab, 22, 0);
for (const p of PERSONAS) {
  chk(p.nombre + ": los pesos suman 100", +(p.cats.reduce((s, c) => s + c.peso, 0) * 100).toFixed(4), 100, 0.001);
  const c = liquidar(p, "cierre");
  chk(p.nombre + ": cumplimiento entre 0 y el tope", c.cumpl >= 0 && c.cumpl <= E.ESQUEMAS[p.esquema].topeTotal, true);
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
const antes = kg("suc-a", "Fideos y arroz"), antesOtra = kg("suc-a", "Infusiones");
est.confirmados.n1 = { seca: "Fideos y arroz", fria: "" }; reconstruir(est);
chk("Confirmar el artículo suma 60 kg a la sucursal", +(kg("suc-a", "Fideos y arroz") - antes).toFixed(1), 60, 0);
chk("Y no toca otra categoría", kg("suc-a", "Infusiones"), antesOtra, 0);

// 7. Una excepción «sin cobertura» cambia la liquidación oficial, y sacarla la devuelve
est.excepciones = []; reconstruir(est);
const conCob = liquidar(PERSONAS.find(p => p.id === "prev-1"), "cierre").total;
est.excepciones = [{ id: "t", persona: "prev-1", tipo: "sin-cobertura" }]; reconstruir(est);
chk("La excepción sin cobertura cambia el total", liquidar(PERSONAS.find(p => p.id === "prev-1"), "cierre").total !== conCob, true);

// 7b. Los clientes y artículos que ve el panel suman exactamente lo mismo que la liquidación, en todos los estados
function consistencia(nombre, e) {
  reconstruir(e); const l = E.ventasMes(); let mal = 0;
  PERSONAS.forEach(p => {
    p.cats.forEach(c => { const ls = l.filter(x => x.p === p.id && x.cat === c.nombre), k = ls.reduce((s, x) => s + x.kg, 0), n = new Set(ls.map(x => x.cli)).size;
      if (Math.abs(k - c.vol) > 0.05 || (c.cliObj && n !== c.cliAct)) mal++; });
    (p.extras || []).forEach(x => { const k = l.filter(y => y.p === p.id && y.cat === x.nombre).reduce((s, y) => s + y.kg, 0); if (Math.abs(k - x.vol) > 0.05) mal++; });
  });
  chk(nombre + ": kilos y clientes por categoría = liquidación", mal, 0, 0);
}
let e2 = estadoInicial(); consistencia("Estado inicial", e2);
e2.carga = true; consistencia("Con la carga", e2);
e2.confirmados.n1 = { seca: "Fideos y arroz", fria: "", kgUnidad: 0.5 }; e2.confirmados.n4 = { seca: "", fria: "Yogures y postres", kgUnidad: 1 }; consistencia("Con artículos confirmados", e2);
chk("Con la carga aparece 1 cliente nuevo más", E.clientesPendientes(e2).length, 4, 0);

// 7c. Informe para la marca: 3 ventas bajo la lista sin acción; si se quita una acción cargada, aparecen más para revisar
let e3 = estadoInicial(); reconstruir(e3);
const sinAcc = est => E.informeMarca(est).filter(x => !x.explicada).length;
chk("Marca: 3 ventas bajo la lista sin acción", sinAcc(e3), 3, 0);
chk("Marca: solo artículos de la marca", E.informeMarca(e3).every(x => x.art.marca), true);
const conTodas = sinAcc(e3); e3.acciones = e3.acciones.filter(a => a.id !== "ac1");
chk("Marca: sin la acción 10 + 2 hay más líneas para revisar", sinAcc(e3) > conTodas, true);
const fx = E.informeMarca(e3).find(x => !x.codMarca);
chk("Marca: hay un artículo sin código de la marca", !!fx, true);
e3.codMarca[fx.art.id] = "MP-9999";
chk("Marca: al cargar el código ya no falta", E.informeMarca(e3).some(x => !x.codMarca), false);
const filaN = E.informeMarca(e3).find(x => x.cliente.nuevo && !x.tipo);
chk("Marca: hay un cliente nuevo con compras de la marca", !!filaN, true);
if (filaN) {
  chk("Marca: cliente sin tipo va como consumidor final", filaN.catMarca === "Consumidor final", true);
  e3.clientesConf[filaN.cli] = filaN.cliente.sugerido;
  chk("Marca: con el tipo confirmado toma su categoría", E.informeMarca(e3).find(x => x.cli === filaN.cli).catMarca === e3.mapaTipos[filaN.cliente.sugerido], true);
}

// 7d. Buscador: «contiene», sin tildes ni mayúsculas
chk("Buscador: «lacteos» encuentra «Lácteos»", E.coincide("Lácteos de la marca", "lacteos"), true);
chk("Buscador: las palabras en cualquier orden", E.coincide("Queso cremoso x kg", "cremoso queso"), true);
chk("Buscador: si falta una palabra no coincide", E.coincide("Queso cremoso x kg", "queso rallado"), false);

// 8. Volver al estado inicial deja todo como al principio
reconstruir(estadoInicial());
PERSONAS.forEach((p, i) => chk(p.nombre + ": al reiniciar vuelve al total inicial", liquidar(p, "cierre").total, inicial[i], 0));

console.log(fallas ? fallas + " control(es) con diferencia" : "Todo en orden");
process.exit(fallas ? 1 : 0);
