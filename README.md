# Simulación de Turismo Enológico

Este proyecto es un **Simulador Interactivo de Tiempos de Llegada** desarrollado en HTML, CSS (TailwindCSS) y JavaScript. El objetivo principal de la aplicación es modelar y simular los tiempos de llegada de turistas en un entorno de turismo enológico, utilizando métodos matemáticos y estadísticos para la generación de números pseudoaleatorios y variables aleatorias continuas.

## Características Principales

El simulador implementa de manera interactiva los siguientes conceptos de simulación y estadística:

1. **Generador Congruencial Lineal Mixto (GCLM):** 
   Se utiliza para generar una secuencia de números pseudoaleatorios distribuidos de manera uniforme entre 0 y 1. Permite la configuración de los siguientes parámetros desde la interfaz:
   - Semilla inicial ($X_0$)
   - Multiplicador ($a$)
   - Incremento ($c$)
   - Módulo ($m$)
   - Cantidad de números a generar ($N$)

2. **Prueba de Rachas:**
   Aplica una prueba estadística para evaluar empíricamente la independencia de la secuencia de números generada por el GCLM. Calcula el número de rachas ($R$), la media ($E(R)$), la varianza ($V(R)$) y el estadístico $Z$, determinando automáticamente si la sucesión es dependiente o independiente (nivel de confianza del 95%).

3. **Transformada Inversa (Distribución Exponencial):**
   Utiliza los números pseudoaleatorios uniformes generados previamente para aplicar el método de la transformada inversa, generando tiempos de llegada que siguen una distribución exponencial basada en una tasa de llegada ($\lambda$ turistas/hora) definida por el usuario.

4. **Visualización de Resultados:**
   - **Histograma Interactivo:** Integración con Chart.js para mostrar un histograma de los tiempos de llegada simulados (densidad empírica) superpuesto con la curva continua teórica de la densidad de probabilidad exponencial.
   - **Tabla de Datos:** Despliega de forma tabulada los valores generados iteración por iteración (número del turista, $X_i$ calculado por el GCLM, $U_i$ uniforme y el tiempo asociado en horas).

## Tecnologías Utilizadas

- **HTML5:** Para la estructura semántica de la aplicación.
- **Tailwind CSS (vía CDN):** Framework de utilidades CSS para un diseño ágil, responsivo, moderno y estilizado.
- **JavaScript Vanilla:** Implementa toda la lógica matemática de simulación, la gestión de eventos y la manipulación del DOM. Emplea `BigInt` para garantizar la precisión al operar con grandes valores en el generador congruencial.
- **Chart.js (vía CDN):** Biblioteca para el renderizado del histograma estadístico en un elemento `<canvas>`.

## Estructura del Proyecto

- `index.html`: Archivo principal. Contiene la interfaz gráfica de usuario, los enlaces a los CDNs requeridos, y la lógica (en una etiqueta `<script>`) encargada de capturar parámetros, invocar a las funciones de simulación y actualizar la UI y los gráficos.
- `funciones.js`: Archivo que concentra la lógica de negocio y matemática pura:
  - `genCongruencialLinealMixto(x, a, b, mod, max_n)`: Genera los números pseudoaleatorios.
  - `estadisticoPruebaRacha(n_aleatorios)`: Realiza la prueba de independencia.
  - `transformadaInversaExponencial(numerosU, lambda)`: Calcula los tiempos de llegada bajo la distribución exponencial.

## Instrucciones de Uso

1. Abre el archivo `index.html` en cualquier navegador web moderno (no requiere servidor local ni instalación de dependencias, requiere conexión a Internet la primera vez para cargar Tailwind y Chart.js).
2. En el panel lateral izquierdo, bajo **Parámetros del GCLM**, configura la semilla ($X_0$), el multiplicador ($a$), el incremento ($c$), el módulo ($m$) y el total de números ($N$).
3. En la sección **Distribución Exponencial**, establece la tasa de llegada en turistas por hora ($\lambda$).
4. Presiona el botón **"Ejecutar Simulación"**.
5. Los resultados se actualizarán dinámicamente en la pantalla:
   - Las tarjetas superiores indicarán el resultado de la **Prueba de Rachas**.
   - El **Gráfico** central mostrará el comportamiento de los datos simulados frente al modelo teórico.
   - En la parte inferior, la **Tabla** mostrará los primeros registros detallados de los cálculos efectuados.
