# Referencias de diseño — Panel de comisiones (prototipo)

Proyecto: prototipo navegable del panel de comisiones para una distribuidora (Potenta AI, dic 2026).
Método: skill `diseno-web-referencias`, camino «Sin React» (una página HTML estática, sirve como artifact y en GitHub Pages).

## Marca

Potenta AI, tomada del skill `piezas-potenta` (manual de marca y sistema de piezas aprobado).

- Azul profundo `#0B3AA8` (barra lateral y bloque de liquidación), azul `#1357F9` (acciones y barras), turquesa `#08EAA5` como único acento.
- Títulos de pantalla y cifras grandes en Gotham Ultra en mayúsculas. Todo el resto en Cera Pro (Light, Regular, Bold).
- Bloque de liquidación con el fondo de marca: azul profundo con brillo abajo a la derecha e isotipo blanco al 7 % como marca de agua. Es la única capa decorativa.
- Wordmark siempre como imagen. Títulos sin punto final.
- Tema único (claro) a propósito.

El sitio va con las tipografías de la marca: Santi confirmó el 5/12/2026 que Potenta AI tiene las licencias («las tipo usá las mías, tengo licencias»). La primera subida (5/12, a la madrugada) fue con equivalentes de licencia abierta, Metropolis 900 para títulos y Outfit para textos, mientras eso no estaba confirmado; `build.py` las conserva como variante (`--fuentes libres`).

## Referencia

No hubo navegador disponible (pedido desde el celular), así que la referencia salió del catálogo de 21st.dev.

- «Dashboard Shell» de isaiahbjork — https://21st.dev (id 43212, librería @bjork-ui).

Qué se tomó (estructura y ritmo, nada de textos, colores ni marca):

- Barra lateral con ítems de 36-38 px, texto de 14 px, activo con fondo suave y una barrita de acento en el borde.
- Barra lateral que pasa a cajón en pantallas angostas, con barra superior y botón de menú.
- Contenido con ancho máximo de ~1200 px, separaciones de 16-20 px y tarjetas con borde fino en lugar de sombras.
- Título de pantalla de 24-30 px con una línea de contexto debajo y los controles a la derecha.
- Listas con barras finas (6-10 px) para comparar valores.

Qué se hizo distinto, por el tema:

- No hay fila de cuatro indicadores iguales. Arriba van las dos cosas que importan: el cumplimiento en kilos y la liquidación.
- La liquidación va como un recibo: conceptos, importes y total abajo.
- Cada categoría se muestra con una barra que marca vendido, proyección y objetivo, y con sus puntos sobre el peso.
- «Lo que más suma de acá al cierre» lleva números porque es un ranking real.

## Piezas y de dónde salieron

| Pieza | Fuente |
|---|---|
| Estructura del panel (barra lateral, cajón, encabezado) | 21st.dev «Dashboard Shell», rehecha a mano en HTML y CSS |
| Interruptor de cobertura, selector segmentado, diálogo | Hechos a mano |
| Íconos del menú | Trazos propios, mismo grosor |
| Logos | Kit de `piezas-potenta` |
| Tipografías | Gotham Ultra y Cera Pro, del kit de Potenta AI (licencias de la marca). Variante libre: Metropolis y Outfit, de `@fontsource` (`fonts/LICENCIAS.md`) |

Animación: una sola, las barras crecen al cargar o al cambiar de persona. Respeta `prefers-reduced-motion`.

## Datos

Personas y empresa de ejemplo. Las reglas de cada esquema están en `src/engine.js`. «Sucursal Centro» y «Tomás Ruiz» son los dos casos de referencia del control (`qa/test_engine.js`); el resto son variaciones.
