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
| Interruptor de cobertura, selector segmentado, diálogo, tablas, lista de control, campos | Hechos a mano |
| Íconos del menú | Trazos propios, mismo grosor |
| Logos | Kit de `piezas-potenta` |
| Tipografías | Gotham Ultra y Cera Pro, del kit de Potenta AI (licencias de la marca). Variante libre: Metropolis y Outfit, de `@fontsource` (`fonts/LICENCIAS.md`) |

Animación: una sola, las barras crecen al cargar o al cambiar de persona. Respeta `prefers-reduced-motion`.

## Las otras cinco pantallas (v2)

Mismo sistema que la primera: tarjetas blancas con líneas finas y un solo bloque fuerte por pantalla, el azul de marca, que siempre lleva la plata (total del tablero, efecto de un cambio de regla, total a liquidar).

- Cada pantalla resuelve una tarea y tiene un solo botón principal: procesar la carga, confirmar las sugerencias, cerrar el mes. En el tablero la acción es abrir una persona.
- El tablero arranca por la tabla de personas y no por una fila de indicadores. Los totales van al pie de la tabla.
- En celular las tablas pasan a filas apiladas con su rótulo; no se achica la letra.
- La numeración 1, 2, 3 se usa solo en la carga, que es una secuencia de verdad.
- Estados con la paleta de la marca: turquesa para lo que está bien, azul tinta para lo que pide atención.
- Sin animaciones nuevas: siguen creciendo solo las barras.

## Datos

Todo inventado: personas, zonas, sucursales, kilos, clientes e importes. Los nombres se eligieron comprobando que no coincidieran con nadie. Las reglas de cada esquema están en `src/engine.js` y el control, en `qa/test_engine.js`.

## Lo que sumó la v4 (16/12/2026)

Pedidos de la reunión del 15/12 con el cliente. Mismo sistema: nada de tarjetas nuevas con estilo propio, solo filas, filtros y una tabla ancha.

- **Tablero por categoría y por artículo**: el mismo tablero se recorre como una tabla dinámica (categoría → persona → cliente → artículo, o artículo → persona → cliente), con migas para volver. Las filas que abren algo llevan «›».
- **Clientes de cada persona** en su avance: quién compró, quién compraba y este mes no, con una barrita de los últimos cuatro meses. Cada cliente abre una ficha con lo que compra artículo por artículo. Los buscadores encuentran lo que «contiene» cada palabra, sin tildes ni mayúsculas.
- **Altas pendientes**: artículos sin categoría y clientes nuevos con el tipo sugerido.
- **Informe para la marca**: cuatro pasos (códigos, categorías de cliente, acciones comerciales, vista previa). En la tabla, gris lo que se manda y verde el control interno, como la planilla que pidieron; amarillo lo que hay que revisar. La marca es anónima («la marca principal») y sus códigos son inventados.
- **Ver como** administración, gerencia o vendedora, con una franja turquesa arriba que dice desde qué vista se mira.
- Recibo: vacaciones, suspensiones, aguinaldo y neto estimado; mínimo para cobrar la parte variable; zonas adicionales sin básico; venta fuera del rubro que comisiona y no suma al objetivo.
- Nombres de clientes: dos listas inventadas (lugares y apodos), controladas contra los archivos del cliente; ninguno coincide.
