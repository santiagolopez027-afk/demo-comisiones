"""Arma index.html (un solo archivo de página) a partir de src/.

    python build.py                      # tipografías libres, para el sitio público
    python build.py --fuentes marca --salida <carpeta>   # tipografías de la marca, para una vista privada

Las tipografías de la marca (Gotham Ultra y Cera Pro) tienen licencia y no van en este repo:
con --fuentes marca hay que copiar a <carpeta>/fonts los cuatro .woff2 del kit de Potenta AI.
"""
import argparse
import os
import re

AQUI = os.path.dirname(os.path.abspath(__file__))

FUENTES = {
    "libres": {
        "faces": [
            ("Outfit", "fonts/outfit-300.woff2", 300),
            ("Outfit", "fonts/outfit-400.woff2", 400),
            ("Outfit", "fonts/outfit-700.woff2", 700),
            ("Metropolis", "fonts/metropolis-900.woff2", 900),
        ],
        "display": '"Metropolis","Arial Black","Segoe UI Black",sans-serif',
        "body": '"Outfit","Avenir Next","Segoe UI",system-ui,sans-serif',
    },
    "marca": {
        "faces": [
            ("Cera Pro", "fonts/cerapro-light.woff2", 300),
            ("Cera Pro", "fonts/cerapro-regular.woff2", 400),
            ("Cera Pro", "fonts/cerapro-bold.woff2", 700),
            ("Gotham Ultra", "fonts/gotham-ultra.woff2", 900),
        ],
        "display": '"Gotham Ultra","Arial Black","Segoe UI Black",sans-serif',
        "body": '"Cera Pro","Avenir Next","Segoe UI",system-ui,sans-serif',
    },
}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--fuentes", choices=sorted(FUENTES), default="libres")
    ap.add_argument("--salida", default=AQUI)
    a = ap.parse_args()

    f = FUENTES[a.fuentes]
    src = open(os.path.join(AQUI, "src", "index.src.html"), encoding="utf8").read()
    eng = open(os.path.join(AQUI, "src", "engine.js"), encoding="utf8").read()
    eng = re.sub(r"\nif \(typeof module.*\n?$", "\n", eng).strip()

    faces = "\n".join(
        '@font-face{font-family:"%s";src:url(%s) format("woff2");font-weight:%d;font-display:swap}' % x
        for x in f["faces"]
    )
    for marca in ("/*__FUENTES__*/", "__DISPLAY__", "__BODY__", "/*__ENGINE__*/"):
        assert marca in src, "falta " + marca
    out = (src.replace("/*__FUENTES__*/", faces)
              .replace("__DISPLAY__", f["display"])
              .replace("__BODY__", f["body"])
              .replace("/*__ENGINE__*/", eng))

    os.makedirs(a.salida, exist_ok=True)
    destino = os.path.join(a.salida, "index.html")
    open(destino, "w", encoding="utf8").write(out)
    print("index.html:", len(out.encode("utf8")), "bytes, tipografías", a.fuentes, "→", destino)
    faltan = [x[1] for x in f["faces"] if not os.path.exists(os.path.join(a.salida, x[1]))]
    if faltan:
        print("Faltan en la carpeta de salida:", ", ".join(faltan))


if __name__ == "__main__":
    main()
