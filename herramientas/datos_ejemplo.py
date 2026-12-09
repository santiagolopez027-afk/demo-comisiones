"""Datos de ejemplo del panel, inventados del todo: categorías generales de una distribuidora de alimentos,
pesos y objetivos propios, kilos y clientes generados. Imprime los arreglos para src/engine.js."""
import random
SECA = [("Fideos y arroz", 15, 900), ("Infusiones", 14, 600), ("Aceites y aderezos", 12, 700), ("Conservas", 10, 450),
        ("Galletitas", 10, 380), ("Legumbres", 8, 300), ("Golosinas", 8, 220), ("Bebidas", 8, 1600), ("Snacks", 8, 160), ("Limpieza", 7, 520)]
FRIA = [("Lácteos", 20, 1400), ("Quesos", 18, 650), ("Embutidos", 15, 420), ("Yogures y postres", 12, 520),
        ("Pastas frescas", 10, 300), ("Congelados", 10, 380), ("Tapas y masas", 8, 260), ("Huevos", 7, 900)]
assert sum(p for _, p, _ in SECA) == 100 and sum(p for _, p, _ in FRIA) == 100
TOPE_CAT = 1.5
DT, DH = 22, 25
# id, lista, escala de kilos, objetivo de cumplimiento proyectado, usa cobertura, semilla, categoría que se pasa del tope
PERS = [("SUC_A", SECA, 1.0, 0.58, False, 11, None), ("SUC_B", SECA, 1.05, 0.92, False, 23, None),
        ("PREV_1", FRIA, 1.0, 0.48, False, 37, None), ("PREV_2", FRIA, 0.95, 0.62, True, 41, None),
        ("CORR_1", SECA, 3.2, 1.08, True, 53, "Aceites y aderezos"), ("CORR_2", SECA, 2.8, 0.74, True, 67, None)]

def r10(x): return max(10, int(round(x / 10.0)) * 10)

for pid, lista, esc, meta, cob, seed, topeada in PERS:
    rnd = random.Random(seed)
    filas = []
    for nombre, peso, kg in lista:
        obj = r10(kg * esc * rnd.uniform(0.8, 1.25))
        ratio = rnd.uniform(0.45, 1.45)
        if nombre == topeada: ratio = 2.1
        cliObj = rnd.randint(10, 48) if (cob or pid.startswith("PREV")) else 0
        cov = rnd.uniform(0.5, 1.0) if cliObj else 1
        cliAct = min(cliObj + 2, round(cliObj * cov)) if cliObj else 0
        filas.append([nombre, obj, ratio, peso, cliObj, cliAct])
    # ajustar el ritmo para llegar al cumplimiento buscado (proyectado al cierre)
    def cumpl(k):
        s = 0
        for n, obj, ratio, peso, co, ca in filas:
            pct = ratio * k if n != topeada else ratio
            if pct > TOPE_CAT: s += peso / 100 * TOPE_CAT; continue
            f = (ca / co) if (cob and co) else 1
            s += pct * peso / 100 * f
        return min(1.3, s)
    lo, hi = 0.05, 3
    for _ in range(60):
        mid = (lo + hi) / 2
        if cumpl(mid) < meta: lo = mid
        else: hi = mid
    k = (lo + hi) / 2
    out = []
    for n, obj, ratio, peso, co, ca in filas:
        pct = ratio * k if n != topeada else ratio
        vol = round(obj * pct * DT / DH, 1)
        out.append([n, obj, vol, peso] + ([co, ca] if co else []))
    txt = ", ".join("[" + ", ".join(repr(v) if not isinstance(v, str) else '"' + v + '"' for v in f) + "]" for f in out)
    print(f"const CATS_{pid} = [{txt}];   // proyectado {cumpl(k):.3f}")
