# Demo Comisiones — prototipo navegable

Prototipo del panel de comisiones para una distribuidora: avance de cada persona contra sus objetivos en kilos, liquidación, carga de ventas, artículos nuevos, reglas y cierre del mes.
Todo corre en el navegador, sin servidor.

**Todos los datos son inventados:** personas, zonas, sucursales, kilos, clientes e importes. No corresponden a ninguna empresa ni persona real.

- `src/index.src.html` — la página (estructura, estilos e interfaz)
- `src/engine.js` — datos de ejemplo y motor de cálculo
- `build.py` — arma `index.html` a partir de `src/`
- `qa/test_engine.js` — control del cálculo, con casos hechos a mano
- `fonts/`, `img/` — tipografías (con sus licencias) y logos
- `referencias-diseno.md` — referencia de diseño, decisiones de marca y de dónde salió cada pieza
- Publicado en https://demo-comisiones.potenta.ai

Potenta AI · 2026

## Cómo se arma

```
python build.py            # deja index.html en la raíz, con las tipografías de la marca
node qa/test_engine.js     # tiene que dar «Todo en orden»
```

Se edita en `src/` y se vuelve a correr `build.py`. `index.html` no se toca a mano.

El sitio usa las tipografías de la marca, Gotham Ultra y Cera Pro, con las licencias de Potenta AI: los archivos de `fonts/` son para este sitio y no se toman de acá para otro proyecto. Queda una variante con tipografías de licencia abierta (Metropolis y Outfit): `python build.py --fuentes libres`.

## Las pantallas

| Ruta | Pantalla | Para qué |
|---|---|---|
| `#tablero` | Tablero del mes | Todas las personas en una tabla: cumplimiento, venta, total a cobrar y quién necesita atención. Es la pantalla de entrada. |
| `#avance` | Avance por persona | Cumplimiento a la fecha y proyectado, liquidación, lo que más suma, avance por categoría y mensaje de avance. |
| `#carga` | Carga de ventas | Se cargan los dos archivos de ejemplo, se controla lo que trajeron y se procesa. |
| `#articulos` | Artículos nuevos | Los artículos que el sistema no conoce, con categoría sugerida. Al confirmarlos, sus kilos empiezan a sumar. |
| `#reglas` | Objetivos y reglas | Esquema, pesos, objetivos y excepciones. Cada cambio recalcula y muestra cuánto mueve la liquidación. |
| `#cierre` | Cierre del mes | Lista de control, liquidación por persona, descarga en CSV, impresión y cierre. |

El ejemplo arranca en el día hábil 22 de 25. Para recorrerlo de punta a punta: procesar la carga (completa el mes), confirmar los artículos, revisar las excepciones y cerrar. «Reiniciar el ejemplo», abajo en el menú, lo devuelve al principio. Nada se guarda: al recargar la página vuelve al estado inicial.

## Cómo calcula

Cada persona tiene un esquema (`ESQUEMAS` en `engine.js`): sucursal, preventa o corredor de zona. Los valores de ejemplo (porcentajes, topes, categorías y pesos) son inventados; cada empresa carga los suyos. Una persona puede traer sus propias reglas en `p.reglas`.

- **Base:** el sueldo de referencia de la persona (con un multiplicador opcional, `factorBase`).
- **Básico:** un porcentaje fijo de la base.
- **Objetivo de venta en kilos:** la parte variable de la base por el cumplimiento. El cumplimiento suma, por categoría, kilos sobre objetivo por el peso de la categoría. Cada categoría suma como máximo un múltiplo de su peso (`topeCategoria`) y el total tiene tope (`topeTotal`).
- **Cierre proyectado:** kilos vendidos, dividido días trabajados, por días hábiles del mes.
- **Cobertura de clientes:** en los esquemas que la usan, cada categoría se pondera por clientes que compraron sobre clientes objetivo.
- **Comisiones:** un porcentaje sobre la venta de cada grupo de categorías.
- **Incentivos:** importes fijos que se pagan si se cumple una condición (objetivo en pesos, cobranza).
- **Excepciones:** una persona puede liquidarse sin cobertura o sin el tope total; queda registrado quién lo aprobó y por qué.

`reconstruir(estado)` rearma los datos desde cero cada vez que cambia algo (carga, artículos, reglas, excepciones), así que ningún cambio se acumula sobre otro.

Los kilos, objetivos y clientes de cada persona salen de `herramientas/datos_ejemplo.py` (inventados, con semilla fija): imprime los arreglos `CATS_*` que van en `src/engine.js`.

## Control

`qa/test_engine.js` comprueba cada regla con casos de números redondos calculados a mano (sucursal, tope total, cobertura, cobranza) y que el ejemplo se mantiene coherente: los pesos suman 100, el total es la suma de los conceptos, la carga completa el mes, confirmar un artículo suma sus kilos y reiniciar deja todo como al principio.

## Versiones

### v3 (8/12/2026)

- Reglas, categorías y artículos de ejemplo inventados del todo: una distribuidora de alimentos genérica con línea seca y línea fría, porcentajes y topes propios.
- La escala del cumplimiento sigue al tope total del esquema.
- Favicon cuadrado.

### v2 (5/12/2026)

- Las cinco pantallas que estaban «en armado» ahora funcionan: tablero del mes, carga de ventas, artículos nuevos, objetivos y reglas, y cierre del mes.
- El ejemplo es un solo recorrido: lo que se hace en una pantalla cambia los números de las otras.
- Datos inventados del todo, con otros nombres, zonas e importes.
- El tablero pasa a ser la pantalla de entrada.

### v1 (5/12/2026)

- **Avance por persona:** cumplimiento a la fecha y proyectado, liquidación, las tres categorías que más suman, avance por categoría con vendido, proyección, clientes y puntos, y el mensaje de avance para WhatsApp.
- Seis personas de ejemplo en los tres esquemas.
- Las otras pantallas del menú figuraban «en armado», con lo que iba a tener cada una.
