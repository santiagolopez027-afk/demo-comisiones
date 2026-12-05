// Control del cálculo: los dos casos de referencia tienen que dar estos valores.
//   node qa/test_engine.js
const { PERSONAS, calcular, pesos, pct2 } = require("../src/engine.js");
const by = id => PERSONAS.find(p => p.id === id);
let fallas = 0;
const chk = (nombre, got, exp, tol) => { const ok = Math.abs(got - exp) <= tol; if (!ok) fallas++; console.log((ok ? "OK   " : "FALLA") + " " + nombre.padEnd(48) + String(got).padStart(14) + "  referencia " + exp); };
let r = calcular(by("suc-centro"), "hoy", false);
chk("Sucursal Centro, a la fecha: cumplimiento %", +(r.cumpl * 100).toFixed(2), 32.51, 0.005);
chk("Sucursal Centro, a la fecha: total", r.total, 924184.76, 1);
r = calcular(by("suc-centro"), "cierre", false);
chk("Sucursal Centro, cierre: cumplimiento %", +(r.cumpl * 100).toFixed(2), 36.95, 0.005);
chk("Sucursal Centro, cierre: total", r.total, 981909.07, 1);
r = calcular(by("prev-ruiz"), "cierre", false);
chk("Tomás Ruiz, cierre sin cobertura: cumplimiento %", +(r.cumpl * 100).toFixed(2), 45.51, 0.005);
chk("Tomás Ruiz, cierre sin cobertura: total", r.total, 1139104.59, 0.01);
r = calcular(by("prev-ruiz"), "cierre", true);
chk("Tomás Ruiz, cierre con cobertura: cumplimiento %", +(r.cumpl * 100).toFixed(2), 31.15, 0.6);
for (const p of PERSONAS) {
  const peso = p.cats.reduce((s, c) => s + c.peso, 0);
  chk(p.nombre + ": los pesos suman 100", +(peso * 100).toFixed(2), 100, 0.001);
}
console.log(fallas ? fallas + " control(es) con diferencia" : "Todo en orden");
process.exit(fallas ? 1 : 0);
