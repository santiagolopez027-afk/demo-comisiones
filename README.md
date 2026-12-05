# Demo Comisiones — prototipo navegable

Prototipo del panel de comisiones para una distribuidora: avance de cada persona contra sus objetivos en kilos, liquidación y qué conviene empujar de acá al cierre.
Todo corre en el navegador, sin servidor. Las personas y la empresa son de ejemplo.

- `src/index.src.html` — la página (estructura, estilos e interfaz)
- `src/engine.js` — datos de ejemplo y motor de cálculo
- `build.py` — arma `index.html` a partir de `src/`
- `qa/test_engine.js` — control del cálculo contra dos casos de referencia
- `fonts/`, `img/` — tipografías libres (con sus licencias) y logos
- `referencias-diseno.md` — referencia de diseño, decisiones de marca y de dónde salió cada pieza
- Publicado en https://demo-comisiones.potenta.ai

Potenta AI · 2026

## Cómo se arma

```
python build.py            # deja index.html en la raíz, con tipografías libres
node qa/test_engine.js     # los casos de referencia tienen que dar «Todo en orden»
```

Se edita en `src/` y se vuelve a correr `build.py`. `index.html` no se toca a mano.

Las tipografías de la marca (Gotham Ultra y Cera Pro) tienen licencia y no están en este repo. El sitio público usa Metropolis y Outfit, que son libres. Para una vista privada con las de la marca: `python build.py --fuentes marca --salida <carpeta>` y copiar a `<carpeta>/fonts` los cuatro `.woff2` del kit de Potenta AI.

## Cómo calcula

Cada persona tiene un esquema (`ESQUEMAS` en `engine.js`): sucursal, preventa de fiambres o corredor de zona.

- **Base:** importe del recibo por 1,3.
- **Básico:** un porcentaje fijo de la base.
- **Objetivo de venta en kilos:** la parte variable de la base por el cumplimiento. El cumplimiento suma, por categoría, kilos sobre objetivo por el peso de la categoría. Cada categoría suma como máximo el doble de su peso y el total tiene tope de 120 %.
- **Cierre proyectado:** kilos vendidos, dividido días trabajados, por días hábiles del mes.
- **Cobertura de clientes:** en los esquemas que la usan, cada categoría se pondera por clientes que compraron sobre clientes objetivo. Se prende y se apaga desde la pantalla.
- **Comisiones:** un porcentaje sobre la venta de cada grupo de categorías.
- **Incentivos:** importes fijos que se pagan si se cumple una condición (objetivo en pesos, cobranza).

## Versiones

### v1 (5/12/2026)

- **Avance por persona:** cumplimiento a la fecha y proyectado, liquidación, las tres categorías que más suman, avance por categoría con vendido, proyección, clientes y puntos, y el mensaje de avance para WhatsApp.
- Seis personas de ejemplo en los tres esquemas.
- Las otras pantallas del menú (tablero del mes, carga de ventas, artículos nuevos, objetivos y reglas, cierre del mes) figuran «en armado», con lo que va a tener cada una.
- Las rutas son `#avance`, `#tablero`, `#carga`, `#articulos`, `#reglas` y `#cierre`.
