import { ramas } from './final-profe.js'

const r = String.raw
const base = { origen: 'practica', instancia: 'final', duracion: '2,5 horas', puntos: [3, 1, 2, 2, 2] }
const C1 = 'Realizar el análisis completo de la función: dominio, imagen, conjuntos de positividad, negatividad y ceros, intervalos de crecimiento y decrecimiento, máximos y mínimos relativos/absolutos y asíntotas. Graficar.'
const C2 = 'Usando las reglas de derivación, hallar la función derivada. Indicar si la función no es derivable en algún punto.'
const C3 = 'Responder cada consigna justificando:'
const C4 = 'Calcular el área encerrada entre las curvas. Graficar en un par de ejes cartesianos.'
const C5 = 'Resolver y clasificar la ecuación diferencial de orden superior; encontrar la solución particular del problema de valor inicial:'

/* ======================= FINAL 1 ======================= */
export const final1 = {
  ...base,
  id: 'final-1',
  nombre: 'Final 1',
  ejercicios: [
    {
      consigna: C1,
      items: [
        {
          enunciado: r`$$f(x)=\frac{x^2-1}{x^2-9}$$`,
          temas: ['analisis-funcion'],
          pistas: [
            r`Dominio: ¿dónde se anula $x^2-9$? ¿Es par?`,
            r`Esta sí tiene ceros: $x^2-1=0$. Para el signo, tabla con $-3,-1,1,3$.`,
            r`$f'(x)=\frac{-16x}{(x^2-9)^2}$. A.H.: grados iguales, cociente de coeficientes principales.`,
          ],
          pasos: [
            r`**Dominio:** $\mathbb R-\{-3,3\}$. **Par:** $f(-x)=f(x)$.
**Ceros:** $x^2-1=0\Rightarrow C_0=\{-1,\,1\}$. Corta al eje $y$ en $f(0)=\frac{-1}{-9}=\frac19$.`,
            r`**Signo** (tabla con $-3,-1,1,3$): numerador y denominador tienen el mismo signo cuando $|x|<1$ o $|x|>3$.
$C^+=(-\infty,-3)\cup(-1,1)\cup(3,+\infty)$ $\qquad C^-=(-3,-1)\cup(1,3)$.`,
            r`**Derivada:**
$$f'(x)=\frac{2x(x^2-9)-(x^2-1)2x}{(x^2-9)^2}=\frac{-16x}{(x^2-9)^2}$$`,
            r`**Crecimiento:** el signo de $f'$ es el de $-x$. Crece en $(-\infty,-3)\cup(-3,0)$; decrece en $(0,3)\cup(3,+\infty)$.
**Máximo relativo** en $\left(0,\frac19\right)$ (no absoluto: hay valores mayores que $1$).`,
            r`**Asíntotas:** A.V. $x=-3$ y $x=3$. A.H.: $\lim_{x\to\pm\infty}f=\frac11=1$, entonces $y=1$.`,
            r`**Imagen:** en $(-3,3)$ va de $-\infty$ al máximo $\frac19$: $\left(-\infty,\frac19\right]$. Afuera va de $+\infty$ a $1$ sin alcanzarlo: $(1,+\infty)$.
$$\text{Im}f=\left(-\infty,\tfrac19\right]\cup(1,+\infty)$$`,
          ],
          respuesta: r`Dom $=\mathbb R-\{\pm3\}$; $C_0=\{\pm1\}$; $C^+=(-\infty,-3)\cup(-1,1)\cup(3,\infty)$; $C^-=(-3,-1)\cup(1,3)$. Crece en $(-\infty,-3)\cup(-3,0)$, decrece en $(0,3)\cup(3,\infty)$. Máx. relativo $(0,\frac19)$. A.V. $x=\pm3$, A.H. $y=1$. $\text{Im}=(-\infty,\frac19]\cup(1,\infty)$.`,
          graficoSolucion: {
            xmin: -7, xmax: 7, ymin: -6, ymax: 7,
            curvas: ramas((x) => (x * x - 1) / (x * x - 9), [-3, 3], -7, 7),
            asintotas: [{ x: -3 }, { x: 3 }, { y: 1 }],
            puntos: [[0, 1 / 9], [-1, 0], [1, 0]],
          },
        },
      ],
    },
    {
      consigna: C2,
      items: [
        {
          enunciado: r`$$g(x)=e^{x^2}\sin(3x)+\sqrt[3]{x-1}$$`,
          temas: ['derivadas'],
          pistas: [
            r`Primer término: producto de $e^{x^2}$ por $\sin(3x)$, y cada factor tiene una cadena.`,
            r`Escribí la raíz cúbica como potencia: $(x-1)^{1/3}$.`,
            r`$\left((x-1)^{1/3}\right)'=\frac13(x-1)^{-2/3}$. ¿Qué pasa en $x=1$?`,
          ],
          pasos: [
            r`**Producto:** $\left(e^{x^2}\right)'=2x\,e^{x^2}$ y $\left(\sin3x\right)'=3\cos3x$:
$$\left(e^{x^2}\sin3x\right)'=2x\,e^{x^2}\sin3x+3e^{x^2}\cos3x$$`,
            r`**Raíz cúbica:** $\left((x-1)^{1/3}\right)'=\frac13(x-1)^{-2/3}=\dfrac{1}{3\sqrt[3]{(x-1)^2}}$.`,
            r`**Derivabilidad:** $g$ está definida en todo $\mathbb R$ (la raíz cúbica admite negativos), pero en $x=1$ la derivada tiene denominador $0$: **no es derivable en $x=1$** (la tangente es vertical).`,
          ],
          respuesta: r`$$g'(x)=e^{x^2}\big(2x\sin3x+3\cos3x\big)+\frac{1}{3\sqrt[3]{(x-1)^2}}$$ No es derivable en $x=1$.`,
        },
      ],
    },
    {
      consigna: C3,
      items: [
        {
          label: 'a',
          enunciado: r`¿Cuándo una relación es una **función**? Dar un ejemplo y un contraejemplo.`,
          temas: ['funciones-conceptos'],
          pistas: [r`Pensá en cuántas imágenes puede tener cada $x$.`, r`A cada elemento del dominio le corresponde una sola imagen.`, r`Una circunferencia no es función: una recta vertical la corta dos veces.`],
          pasos: [
            r`Una relación es **función** si a cada elemento del dominio le asigna **una única** imagen. Gráficamente: toda recta vertical corta al gráfico a lo sumo una vez.`,
            r`**Ejemplo:** $y=x^2$. **Contraejemplo:** $x^2+y^2=1$, porque a $x=0$ le corresponden $y=1$ e $y=-1$.`,
          ],
          respuesta: r`Cuando a cada $x$ del dominio le corresponde una única imagen. Ej: $y=x^2$. Contraejemplo: $x^2+y^2=1$.`,
        },
        {
          label: 'b',
          enunciado: r`La función $g(x)=x^3-x$, ¿es par? ¿es impar? Justificar.`,
          temas: ['funciones-conceptos'],
          pistas: [r`Calculá $g(-x)$.`, r`$(-x)^3=-x^3$.`, r`Comparalo con $-g(x)$.`],
          pasos: [r`$$g(-x)=(-x)^3-(-x)=-x^3+x=-(x^3-x)=-g(x)$$`, r`Es **impar** (simétrica respecto del origen). No es par: $g(2)=6$ y $g(-2)=-6$.`],
          respuesta: r`Es **impar**: $g(-x)=-g(x)$. No es par.`,
        },
        {
          label: 'c',
          enunciado: r`Si conozco la **posición** de un móvil en función del tiempo, ¿cómo obtengo su velocidad y su aceleración?`,
          temas: ['cinematica'],
          pistas: [r`Es el camino inverso a integrar.`, r`La velocidad es la tasa de cambio de la posición.`, r`Derivando dos veces se llega a la aceleración.`],
          pasos: [r`La velocidad es la **derivada** de la posición: $v(t)=x'(t)$. La aceleración es la derivada de la velocidad: $a(t)=v'(t)=x''(t)$.`, r`Ejemplo: $x(t)=t^3-2t$ da $v(t)=3t^2-2$ y $a(t)=6t$.`],
          respuesta: r`Derivando: $v(t)=x'(t)$ y $a(t)=x''(t)$.`,
        },
        {
          label: 'd',
          enunciado: r`¿Cómo reconozco una ecuación diferencial **exacta**? Dar un ejemplo.`,
          temas: ['clasificacion-ed', 'exactas'],
          pistas: [r`Tiene que estar escrita como $M\,dx+N\,dy=0$.`, r`Hay una condición sobre derivadas cruzadas.`, r`$M_y=N_x$.`],
          pasos: [
            r`Se escribe como $M(x,y)\,dx+N(x,y)\,dy=0$ y es exacta si $\dfrac{\partial M}{\partial y}=\dfrac{\partial N}{\partial x}$. En ese caso hay una $F(x,y)$ con $F_x=M$, $F_y=N$, y la solución es $F(x,y)=C$.`,
            r`**Ejemplo:** $(2xy+e^x)\,dx+(x^2+3y^2)\,dy=0$: $M_y=2x=N_x$.`,
          ],
          respuesta: r`Forma $M\,dx+N\,dy=0$ con $M_y=N_x$. Ej: $(2xy+e^x)dx+(x^2+3y^2)dy=0$.`,
        },
      ],
    },
    {
      consigna: C4,
      items: [
        {
          enunciado: r`$$y=|x|\qquad y=6-x^2\qquad x=1$$`,
          temas: ['area'],
          pistas: [
            r`Dibujá: la "V" de $|x|$, la parábola triste con vértice $(0,6)$ y la recta vertical $x=1$.`,
            r`Cortes de la "V" con la parábola: para $x\ge0$, $x=6-x^2$; para $x<0$, $-x=6-x^2$.`,
            r`Cortan en $x=-2$ y $x=2$. La región va de $x=-2$ a $x=1$, parábola arriba. Partí en $0$.`,
          ],
          pasos: [
            r`**Cortes:** $x\ge0$: $x^2+x-6=0\Rightarrow x=2$. $\ x<0$: $x^2-x-6=0\Rightarrow x=-2$. La recta $x=1$ cierra la región por la derecha: va de $x=-2$ a $x=1$.`,
            r`$$A=\int_{-2}^{0}\big[(6-x^2)-(-x)\big]dx+\int_{0}^{1}\big[(6-x^2)-x\big]dx$$`,
            r`**Primera:** $\left[6x-\frac{x^3}{3}+\frac{x^2}{2}\right]_{-2}^{0}=-\left(-12+\frac83+2\right)=\frac{22}{3}$.
**Segunda:** $\left[6x-\frac{x^3}{3}-\frac{x^2}{2}\right]_{0}^{1}=6-\frac13-\frac12=\frac{31}{6}$.`,
            r`**Total:** $\frac{44}{6}+\frac{31}{6}=\frac{75}{6}=\frac{25}{2}$.`,
          ],
          respuesta: r`$$A=\frac{25}{2}=12{,}5$$`,
          graficoSolucion: {
            xmin: -3, xmax: 3, ymin: -1, ymax: 7,
            curvas: [
              { f: (x) => 6 - x * x, desde: -2.6, hasta: 2.6, color: 'b', label: '6−x²' },
              { f: (x) => Math.abs(x), desde: -2.9, hasta: 2.9, color: 'a', label: '|x|' },
            ],
            relleno: { arriba: 0, abajo: 1, desde: -2, hasta: 1 },
            rectas: [{ x: 1 }],
            puntos: [[-2, 2], [1, 5], [1, 1]],
          },
        },
      ],
    },
    {
      consigna: C5,
      items: [
        {
          enunciado: r`$$y''-4y'+3y=6x-8+4e^{2x}\qquad y(0)=0\qquad y'(0)=0$$`,
          temas: ['no-homogenea', 'segundo-orden'],
          pistas: [
            r`Homogénea: $r^2-4r+3=0$.`,
            r`Raíces $1$ y $3$. Como $e^{2x}$ no es solución de la homogénea, proponé $y_p=Ex+F+Ke^{2x}$.`,
            r`Para $Ke^{2x}$: $4K-8K+3K=-K$, que tiene que dar $4$.`,
          ],
          pasos: [
            r`**Homogénea:** $r^2-4r+3=0\Rightarrow r=1,\ r=3$: $\ y_h=Ae^{x}+Be^{3x}$.`,
            r`**Propuesta:** $y_p=Ex+F+Ke^{2x}$. $\ y_p'=E+2Ke^{2x}$, $\ y_p''=4Ke^{2x}$.`,
            r`**Reemplazamos:** $4Ke^{2x}-4E-8Ke^{2x}+3Ex+3F+3Ke^{2x}=6x-8+4e^{2x}$.
$e^{2x}$: $-K=4\Rightarrow K=-4$. $\ x$: $3E=6\Rightarrow E=2$. $\ $Const.: $3F-4E=-8\Rightarrow F=0$.
$$y_p=2x-4e^{2x}$$`,
            r`**General:** $y=Ae^x+Be^{3x}+2x-4e^{2x}$, $\ y'=Ae^x+3Be^{3x}+2-8e^{2x}$.`,
            r`**Condiciones:** $A+B-4=0$ y $A+3B+2-8=0\Rightarrow A+B=4$, $A+3B=6\Rightarrow B=1$, $A=3$.`,
          ],
          respuesta: r`$$y=3e^{x}+e^{3x}+2x-4e^{2x}$$`,
        },
      ],
    },
  ],
}

/* ======================= FINAL 2 ======================= */
export const final2 = {
  ...base,
  id: 'final-2',
  nombre: 'Final 2',
  ejercicios: [
    {
      consigna: C1,
      items: [
        {
          enunciado: r`$$f(x)=\frac{x}{x^2-4}$$`,
          temas: ['analisis-funcion'],
          pistas: [
            r`Fijate si es par o impar: calculá $f(-x)$.`,
            r`Es impar. El único cero es $x=0$. Para el signo, tabla con $-2,0,2$.`,
            r`$f'(x)=\frac{-(x^2+4)}{(x^2-4)^2}$: ¿puede ser cero? ¿qué signo tiene siempre?`,
          ],
          pasos: [
            r`**Dominio:** $\mathbb R-\{-2,2\}$. **Impar:** $f(-x)=\frac{-x}{x^2-4}=-f(x)$.
**Ceros:** $C_0=\{0\}$.`,
            r`**Signo** (tabla con $-2,0,2$): $C^+=(-2,0)\cup(2,+\infty)$ $\qquad C^-=(-\infty,-2)\cup(0,2)$.`,
            r`**Derivada:**
$$f'(x)=\frac{(x^2-4)-x\cdot2x}{(x^2-4)^2}=\frac{-x^2-4}{(x^2-4)^2}=-\frac{x^2+4}{(x^2-4)^2}$$`,
            r`**Crecimiento:** $f'(x)<0$ en todo el dominio: **decrece** en $(-\infty,-2)$, $(-2,2)$ y $(2,+\infty)$. Nunca se anula: **no hay extremos**.`,
            r`**Asíntotas:** A.V. $x=\pm2$. A.H.: grado de arriba menor que el de abajo, $\lim_{x\to\pm\infty}f=0$: $y=0$.`,
            r`**Imagen:** en $(-2,2)$ va de $+\infty$ a $-\infty$, así que toma todos los valores: $\text{Im}f=\mathbb R$.`,
          ],
          respuesta: r`Dom $=\mathbb R-\{\pm2\}$; impar; $C_0=\{0\}$; $C^+=(-2,0)\cup(2,\infty)$; $C^-=(-\infty,-2)\cup(0,2)$. Decrece en todo su dominio, sin extremos. A.V. $x=\pm2$, A.H. $y=0$. $\text{Im}=\mathbb R$.`,
          graficoSolucion: {
            xmin: -6, xmax: 6, ymin: -5, ymax: 5,
            curvas: ramas((x) => x / (x * x - 4), [-2, 2], -6, 6),
            asintotas: [{ x: -2 }, { x: 2 }],
            puntos: [[0, 0]],
          },
        },
      ],
    },
    {
      consigna: C2,
      items: [
        {
          enunciado: r`$$g(x)=\ln\!\left(x^2+1\right)\cos(2x)-\frac{x^2}{e^{3x}}$$`,
          temas: ['derivadas'],
          pistas: [
            r`Primer término: producto, y cada factor con cadena.`,
            r`$\left(\ln(x^2+1)\right)'=\frac{2x}{x^2+1}$ y $(\cos2x)'=-2\sin2x$.`,
            r`El cociente se puede escribir como $x^2e^{-3x}$ y derivar como producto.`,
          ],
          pasos: [
            r`**Producto:**
$$\left(\ln(x^2+1)\cos2x\right)'=\frac{2x}{x^2+1}\cos2x-2\ln(x^2+1)\sin2x$$`,
            r`**Cociente** (o producto $x^2e^{-3x}$): $\left(x^2e^{-3x}\right)'=2xe^{-3x}-3x^2e^{-3x}=\dfrac{x(2-3x)}{e^{3x}}$.`,
            r`**Derivabilidad:** $x^2+1>0$ siempre y $e^{3x}\neq0$: el dominio es $\mathbb R$ y $g$ es **derivable en todo $\mathbb R$**.`,
          ],
          respuesta: r`$$g'(x)=\frac{2x\cos2x}{x^2+1}-2\ln(x^2+1)\sin2x-\frac{x(2-3x)}{e^{3x}}$$ Derivable en todo $\mathbb R$.`,
        },
      ],
    },
    {
      consigna: C3,
      items: [
        {
          label: 'a',
          enunciado: r`¿Qué son el **dominio** y la **imagen** de una función? Calcularlos para $f(x)=\sqrt{x-2}$.`,
          temas: ['funciones-conceptos', 'analisis-funcion'],
          pistas: [r`Dominio: los $x$ donde se puede calcular la función.`, r`La raíz cuadrada pide argumento no negativo.`, r`La raíz cuadrada nunca da negativo.`],
          pasos: [
            r`**Dominio:** conjunto de valores de $x$ para los que $f$ está definida. **Imagen:** conjunto de valores que toma $f(x)$.`,
            r`Para $\sqrt{x-2}$: hace falta $x-2\ge0$, entonces $\text{Dom}=[2,+\infty)$. La raíz da valores desde $0$ (en $x=2$) en adelante: $\text{Im}=[0,+\infty)$.`,
          ],
          respuesta: r`$\text{Dom}f=[2,+\infty)$, $\ \text{Im}f=[0,+\infty)$.`,
        },
        {
          label: 'b',
          enunciado: r`La función $h(x)=x^3+x^2$, ¿es par? ¿es impar? Justificar.`,
          temas: ['funciones-conceptos'],
          pistas: [r`Calculá $h(-x)$.`, r`Tiene una potencia par y una impar.`, r`Probá con un número: $h(1)$ y $h(-1)$.`],
          pasos: [r`$h(-x)=-x^3+x^2$, que no es igual a $h(x)$ ni a $-h(x)=-x^3-x^2$.`, r`Con números: $h(1)=2$, $h(-1)=0$. **Ni par ni impar.**`],
          respuesta: r`**Ni par ni impar**: $h(-1)=0$ no es igual a $h(1)=2$ ni a $-h(1)=-2$.`,
        },
        {
          label: 'c',
          enunciado: r`¿Qué representa $\displaystyle\int_{t_1}^{t_2}v(t)\,dt$ si $v(t)$ es la velocidad de un móvil?`,
          temas: ['cinematica'],
          pistas: [r`La integral de la velocidad es una posición.`, r`Al ser definida, aparece una resta.`, r`Regla de Barrow: $x(t_2)-x(t_1)$.`],
          pasos: [r`Como $x(t)$ es primitiva de $v(t)$, por Barrow $\int_{t_1}^{t_2}v\,dt=x(t_2)-x(t_1)$: es el **desplazamiento** entre $t_1$ y $t_2$.`, r`Ejemplo: $v(t)=2t$, de $0$ a $3$: $\int_0^3 2t\,dt=9$ metros.`],
          respuesta: r`El desplazamiento $x(t_2)-x(t_1)$ entre esos instantes.`,
        },
        {
          label: 'd',
          enunciado: r`¿Cuándo una ecuación diferencial es de **variables separables**? Dar un ejemplo y un contraejemplo.`,
          temas: ['clasificacion-ed', 'separables'],
          pistas: [r`Pensá en si se puede llevar todo lo de $y$ a un lado y lo de $x$ al otro.`, r`$y'=g(x)\cdot h(y)$.`, r`$y'=x+y$ no se puede separar.`],
          pasos: [r`Es separable si se puede escribir $y'=g(x)\,h(y)$: un producto de algo que solo depende de $x$ por algo que solo depende de $y$.`, r`**Ejemplo:** $y'=2x(y^2+1)$. **Contraejemplo:** $y'=x+y$ (es una suma, no se puede separar; es lineal).`],
          respuesta: r`Si $y'=g(x)\,h(y)$. Ej: $y'=2x(y^2+1)$. Contraejemplo: $y'=x+y$.`,
        },
      ],
    },
    {
      consigna: C4,
      items: [
        {
          enunciado: r`$$y=x^3-3x\qquad y=x$$`,
          temas: ['area'],
          pistas: [
            r`Igualá: $x^3-3x=x$.`,
            r`$x^3-4x=x(x-2)(x+2)=0$: tres cortes. Ojo: entre $-2$ y $0$ arriba está una, y entre $0$ y $2$ la otra.`,
            r`La región es simétrica: podés calcular una mitad y multiplicar por 2.`,
          ],
          pasos: [
            r`**Cortes:** $x^3-4x=0\Rightarrow x=-2,\ 0,\ 2$.`,
            r`**¿Cuál arriba?** En $x=-1$: cúbica $=2$, recta $=-1$ $\Rightarrow$ cúbica arriba. En $x=1$: cúbica $=-2$, recta $=1$ $\Rightarrow$ recta arriba.`,
            r`$$A=\int_{-2}^{0}(x^3-4x)\,dx+\int_{0}^{2}(4x-x^3)\,dx=4+4$$`,
          ],
          respuesta: r`$$A=8$$`,
          graficoSolucion: {
            xmin: -3, xmax: 3, ymin: -4, ymax: 4,
            curvas: [
              { f: (x) => x ** 3 - 3 * x, desde: -2.35, hasta: 2.35, color: 'a', label: 'x³−3x' },
              { f: (x) => x, desde: -2.9, hasta: 2.9, color: 'b', label: 'x' },
            ],
            relleno: { arriba: 0, abajo: 1, desde: -2, hasta: 2 },
            puntos: [[-2, -2], [0, 0], [2, 2]],
          },
        },
      ],
    },
    {
      consigna: C5,
      items: [
        {
          enunciado: r`$$y''+4y=8x^2+5e^{x}\qquad y(0)=1\qquad y'(0)=3$$`,
          temas: ['no-homogenea', 'segundo-orden'],
          pistas: [
            r`Homogénea: $r^2+4=0$. ¿Qué tipo de raíces son?`,
            r`$r=\pm2i$: $y_h=A\cos2x+B\sin2x$. Para $8x^2$ proponé un polinomio **completo** de grado 2.`,
            r`$y_p=ax^2+bx+c+Ke^x$.`,
          ],
          pasos: [
            r`**Homogénea:** $r^2+4=0\Rightarrow r=\pm2i$ ($\alpha=0$, $\beta=2$): $\ y_h=A\cos2x+B\sin2x$.`,
            r`**Propuesta:** $y_p=ax^2+bx+c+Ke^x$. $\ y_p''=2a+Ke^x$.`,
            r`**Reemplazamos:** $2a+Ke^x+4ax^2+4bx+4c+4Ke^x=8x^2+5e^x$.
$x^2$: $4a=8\Rightarrow a=2$. $\ x$: $b=0$. $\ $Const.: $2a+4c=0\Rightarrow c=-1$. $\ e^x$: $5K=5\Rightarrow K=1$.
$$y_p=2x^2-1+e^x$$`,
            r`**General:** $y=A\cos2x+B\sin2x+2x^2-1+e^x$. $\ y'=-2A\sin2x+2B\cos2x+4x+e^x$.`,
            r`**Condiciones:** $y(0)=A-1+1=1\Rightarrow A=1$. $\ y'(0)=2B+1=3\Rightarrow B=1$.`,
          ],
          respuesta: r`$$y=\cos2x+\sin2x+2x^2-1+e^x$$`,
        },
      ],
    },
  ],
}

/* ======================= FINAL 3 ======================= */
export const final3 = {
  ...base,
  id: 'final-3',
  nombre: 'Final 3',
  ejercicios: [
    {
      consigna: C1,
      items: [
        {
          enunciado: r`$$f(x)=\frac{x^2}{x-1}$$`,
          temas: ['analisis-funcion'],
          pistas: [
            r`El grado de arriba supera en 1 al de abajo: no hay asíntota horizontal, pero sí **oblicua**.`,
            r`Para la oblicua, dividí $x^2$ por $x-1$ (Ruffini con 1).`,
            r`$f'(x)=\frac{x(x-2)}{(x-1)^2}$. Puntos críticos: $0$ y $2$.`,
          ],
          pasos: [
            r`**Dominio:** $\mathbb R-\{1\}$. **Ceros:** $C_0=\{0\}$. No es par ni impar.
**Signo:** $x^2\ge0$, manda $x-1$: $C^+=(1,+\infty)$, $C^-=(-\infty,0)\cup(0,1)$.`,
            r`**Derivada:**
$$f'(x)=\frac{2x(x-1)-x^2}{(x-1)^2}=\frac{x^2-2x}{(x-1)^2}=\frac{x(x-2)}{(x-1)^2}$$`,
            r`**Crecimiento** (tabla con $0,1,2$): crece en $(-\infty,0)\cup(2,+\infty)$; decrece en $(0,1)\cup(1,2)$.
**Máximo relativo** $(0,0)$; **mínimo relativo** $(2,4)$. Ninguno es absoluto.`,
            r`**A.V.:** $x=1$. **Oblicua:** dividiendo, $\frac{x^2}{x-1}=x+1+\frac{1}{x-1}$. Cuando $x\to\pm\infty$ el último término tiende a $0$: $y=x+1$.`,
            r`**Imagen:** a la izquierda de $1$ llega hasta el máximo $0$; a la derecha, desde el mínimo $4$:
$$\text{Im}f=(-\infty,0]\cup[4,+\infty)$$`,
          ],
          respuesta: r`Dom $=\mathbb R-\{1\}$; $C_0=\{0\}$; $C^+=(1,\infty)$; $C^-=(-\infty,0)\cup(0,1)$. Crece en $(-\infty,0)\cup(2,\infty)$, decrece en $(0,1)\cup(1,2)$. Máx. rel. $(0,0)$, mín. rel. $(2,4)$. A.V. $x=1$, A.O. $y=x+1$. $\text{Im}=(-\infty,0]\cup[4,\infty)$.`,
          graficoSolucion: {
            xmin: -5, xmax: 6, ymin: -8, ymax: 11,
            curvas: ramas((x) => (x * x) / (x - 1), [1], -5, 6),
            asintotas: [{ x: 1 }, { f: (x) => x + 1 }],
            puntos: [[0, 0], [2, 4]],
          },
        },
      ],
    },
    {
      consigna: C2,
      items: [
        {
          enunciado: r`$$g(x)=x\sqrt{x^2+3}-\frac{\sin(x)}{x^2}$$`,
          temas: ['derivadas'],
          pistas: [
            r`Primer término: producto de $x$ por una raíz con cadena.`,
            r`$\left(\sqrt{x^2+3}\right)'=\frac{2x}{2\sqrt{x^2+3}}=\frac{x}{\sqrt{x^2+3}}$.`,
            r`Cociente: $\frac{\cos x\cdot x^2-\sin x\cdot2x}{x^4}$. ¿Dónde no está definida $g$?`,
          ],
          pasos: [
            r`**Producto:** $\left(x\sqrt{x^2+3}\right)'=\sqrt{x^2+3}+x\cdot\dfrac{x}{\sqrt{x^2+3}}=\sqrt{x^2+3}+\dfrac{x^2}{\sqrt{x^2+3}}$.`,
            r`**Cociente:** $\left(\dfrac{\sin x}{x^2}\right)'=\dfrac{x^2\cos x-2x\sin x}{x^4}=\dfrac{x\cos x-2\sin x}{x^3}$.`,
            r`**Derivabilidad:** $x^2+3>0$ siempre, pero $\frac{\sin x}{x^2}$ no está definida en $x=0$. **No es derivable en $x=0$**; en el resto sí.`,
          ],
          respuesta: r`$$g'(x)=\sqrt{x^2+3}+\frac{x^2}{\sqrt{x^2+3}}-\frac{x\cos x-2\sin x}{x^3}$$ No es derivable en $x=0$ (no pertenece al dominio).`,
        },
      ],
    },
    {
      consigna: C3,
      items: [
        {
          label: 'a',
          enunciado: r`¿Qué es una **asíntota**? ¿Qué tipos hay y cómo se calculan?`,
          temas: ['analisis-funcion'],
          pistas: [r`Es una recta a la que la función se acerca.`, r`Hay verticales, horizontales y oblicuas.`, r`Cada una se calcula con un límite distinto.`],
          pasos: [
            r`Una asíntota es una recta a la que el gráfico de la función se acerca cada vez más.`,
            r`**Vertical** $x=a$: si $\lim_{x\to a}f(x)=\pm\infty$ (típicamente donde se anula el denominador). **Horizontal** $y=L$: si $\lim_{x\to\pm\infty}f(x)=L$. **Oblicua** $y=mx+b$: con $m=\lim\frac{f(x)}{x}$ y $b=\lim\big(f(x)-mx\big)$, o dividiendo polinomios.`,
          ],
          respuesta: r`Recta a la que se acerca el gráfico. Vertical ($\lim_{x\to a}f=\pm\infty$), horizontal ($\lim_{x\to\pm\infty}f=L$) y oblicua ($y=mx+b$).`,
        },
        {
          label: 'b',
          enunciado: r`La función $f(x)=\cos(x)+x^2$, ¿es par? ¿es impar? Justificar.`,
          temas: ['funciones-conceptos'],
          pistas: [r`Calculá $f(-x)$.`, r`El coseno es par: $\cos(-x)=\cos x$.`, r`$(-x)^2=x^2$.`],
          pasos: [r`$f(-x)=\cos(-x)+(-x)^2=\cos x+x^2=f(x)$.`, r`Es **par**. No es impar: $f(0)=1\neq0$.`],
          respuesta: r`Es **par**: $f(-x)=f(x)$.`,
        },
        {
          label: 'c',
          enunciado: r`Si conozco la **aceleración** de un móvil, $a(t)=6t$, y que $v(0)=2$, ¿cómo obtengo la velocidad?`,
          temas: ['cinematica'],
          pistas: [r`La aceleración es la derivada de la velocidad.`, r`Integrá $a(t)$.`, r`Usá $v(0)=2$ para la constante.`],
          pasos: [r`$v(t)=\int a(t)\,dt=\int6t\,dt=3t^2+C$.`, r`Con $v(0)=2$: $C=2$. Entonces $v(t)=3t^2+2$.`],
          respuesta: r`Integrando: $v(t)=3t^2+2$.`,
        },
        {
          label: 'd',
          enunciado: r`¿Qué diferencia hay entre una ED lineal de 2° orden **homogénea** y una **no homogénea**? Dar un ejemplo de cada una.`,
          temas: ['clasificacion-ed', 'no-homogenea'],
          pistas: [r`Mirá el lado derecho de la ecuación.`, r`En la homogénea el lado derecho es cero.`, r`La no homogénea necesita además una $y_p$.`],
          pasos: [r`**Homogénea:** $a\,y''+b\,y'+c\,y=0$. Ej: $y''-y'-6y=0$. **No homogénea:** el lado derecho es una $g(x)\neq0$. Ej: $y''-y'-6y=52\cos2x$.`, r`En la no homogénea la solución es $y=y_h+y_p$: la de la homogénea más una particular.`],
          respuesta: r`Homogénea: lado derecho $0$ (ej. $y''-y'-6y=0$). No homogénea: lado derecho $g(x)\neq0$ (ej. $y''-y'-6y=\cos2x$), solución $y_h+y_p$.`,
        },
      ],
    },
    {
      consigna: C4,
      items: [
        {
          enunciado: r`$$y=x^2\qquad y=-x+6\qquad y=0\ \text{(eje }x\text{)}$$`,
          temas: ['area'],
          pistas: [
            r`Dibujá las tres. La región queda apoyada sobre el eje $x$.`,
            r`Parábola y recta se cortan en $x=2$ (del lado positivo). La recta corta al eje $x$ en $x=6$.`,
            r`Hay que partir en $x=2$: antes, el techo es la parábola; después, la recta.`,
          ],
          pasos: [
            r`**Cortes:** $x^2=-x+6\Rightarrow x^2+x-6=0\Rightarrow x=2$ (el $-3$ queda fuera de la región). Recta con el eje: $x=6$. Parábola con el eje: $x=0$.`,
            r`$$A=\int_{0}^{2}x^2\,dx+\int_{2}^{6}(6-x)\,dx=\frac83+\left[6x-\frac{x^2}{2}\right]_2^6=\frac83+8$$`,
          ],
          respuesta: r`$$A=\frac{32}{3}\approx10{,}67$$`,
          graficoSolucion: {
            xmin: -1, xmax: 7, ymin: -1, ymax: 7,
            curvas: [
              { f: (x) => (x < 2 ? x * x : 6 - x), desde: 0, hasta: 6, oculta: true },
              { f: () => 0, desde: 0, hasta: 6, oculta: true },
              { f: (x) => x * x, desde: -0.2, hasta: 2.6, color: 'a', label: 'x²' },
              { f: (x) => 6 - x, desde: 0.5, hasta: 6.8, color: 'b', label: '6−x' },
            ],
            relleno: { arriba: 0, abajo: 1, desde: 0, hasta: 6 },
            puntos: [[2, 4], [6, 0], [0, 0]],
          },
        },
      ],
    },
    {
      consigna: C5,
      items: [
        {
          enunciado: r`$$y''+2y'+y=9e^{2x}+x+2\qquad y(0)=3\qquad y'(0)=0$$`,
          temas: ['no-homogenea', 'segundo-orden'],
          pistas: [
            r`Homogénea: $r^2+2r+1=(r+1)^2$.`,
            r`Raíz doble $-1$: $y_h=(A+Bx)e^{-x}$. Proponé $y_p=Ke^{2x}+ax+b$.`,
            r`Para $Ke^{2x}$: $4K+4K+K=9K$.`,
          ],
          pasos: [
            r`**Homogénea:** $(r+1)^2=0\Rightarrow r=-1$ doble: $\ y_h=(A+Bx)e^{-x}$.`,
            r`**Propuesta:** $y_p=Ke^{2x}+ax+b$. $\ y_p'=2Ke^{2x}+a$, $\ y_p''=4Ke^{2x}$.`,
            r`**Reemplazamos:** $9Ke^{2x}+2a+ax+b=9e^{2x}+x+2$.
$K=1$; $\ a=1$; $\ 2a+b=2\Rightarrow b=0$. $\quad y_p=e^{2x}+x$.`,
            r`**General:** $y=(A+Bx)e^{-x}+e^{2x}+x$. $\ y'=Be^{-x}-(A+Bx)e^{-x}+2e^{2x}+1$.`,
            r`**Condiciones:** $y(0)=A+1=3\Rightarrow A=2$. $\ y'(0)=B-A+3=0\Rightarrow B=-1$.`,
          ],
          respuesta: r`$$y=(2-x)\,e^{-x}+e^{2x}+x$$`,
        },
      ],
    },
  ],
}

/* ======================= FINAL 4 ======================= */
export const final4 = {
  ...base,
  id: 'final-4',
  nombre: 'Final 4',
  ejercicios: [
    {
      consigna: C1,
      items: [
        {
          enunciado: r`$$f(x)=\frac{x^2-4}{x^2+1}$$`,
          temas: ['analisis-funcion'],
          pistas: [
            r`¿El denominador se anula alguna vez? Eso define el dominio y si hay asíntotas verticales.`,
            r`$x^2+1>0$ siempre: dominio $\mathbb R$, sin A.V. Es par. Ceros en $\pm2$.`,
            r`$f'(x)=\frac{10x}{(x^2+1)^2}$. Para la imagen: $f(x)=1-\frac{5}{x^2+1}$.`,
          ],
          pasos: [
            r`**Dominio:** $\mathbb R$ (el denominador nunca se anula). **Par.**
**Ceros:** $C_0=\{-2,2\}$. **Signo:** manda $x^2-4$: $C^+=(-\infty,-2)\cup(2,+\infty)$, $C^-=(-2,2)$.`,
            r`**Derivada:**
$$f'(x)=\frac{2x(x^2+1)-(x^2-4)2x}{(x^2+1)^2}=\frac{10x}{(x^2+1)^2}$$`,
            r`**Crecimiento:** decrece en $(-\infty,0)$, crece en $(0,+\infty)$. **Mínimo** en $(0,-4)$, y es **absoluto** (es el menor valor de toda la función).`,
            r`**Asíntotas:** no hay verticales. A.H.: $\lim_{x\to\pm\infty}f=1$: $y=1$.`,
            r`**Imagen:** $f(x)=1-\frac{5}{x^2+1}$ es siempre menor que $1$ y como mínimo vale $-4$:
$$\text{Im}f=[-4,\,1)$$`,
          ],
          respuesta: r`Dom $=\mathbb R$; par; $C_0=\{\pm2\}$; $C^+=(-\infty,-2)\cup(2,\infty)$; $C^-=(-2,2)$. Decrece en $(-\infty,0)$, crece en $(0,\infty)$. Mínimo absoluto $(0,-4)$. Sin A.V.; A.H. $y=1$. $\text{Im}=[-4,1)$.`,
          graficoSolucion: {
            xmin: -6, xmax: 6, ymin: -5, ymax: 3,
            curvas: [{ f: (x) => (x * x - 4) / (x * x + 1), desde: -6, hasta: 6, color: 'a' }],
            asintotas: [{ y: 1 }],
            puntos: [[0, -4], [-2, 0], [2, 0]],
          },
        },
      ],
    },
    {
      consigna: C2,
      items: [
        {
          enunciado: r`$$g(x)=\sin^2(4x)+\frac{e^{2x}}{\ln(x)}$$`,
          temas: ['derivadas'],
          pistas: [
            r`$\sin^2(4x)=\big(\sin(4x)\big)^2$: doble cadena.`,
            r`$\left(\sin^2 4x\right)'=2\sin4x\cdot\cos4x\cdot4$.`,
            r`El cociente: cuidado con el dominio de $\ln x$ y con dónde se anula.`,
          ],
          pasos: [
            r`**Doble cadena:** $\left(\sin^2(4x)\right)'=2\sin(4x)\cdot\cos(4x)\cdot4=8\sin4x\cos4x$.`,
            r`**Cociente:**
$$\left(\frac{e^{2x}}{\ln x}\right)'=\frac{2e^{2x}\ln x-e^{2x}\cdot\frac1x}{(\ln x)^2}$$`,
            r`**Derivabilidad:** hace falta $x>0$ (por el $\ln$) y $\ln x\neq0$, o sea $x\neq1$. **No es derivable en $x\le0$ ni en $x=1$.**`,
          ],
          respuesta: r`$$g'(x)=8\sin4x\cos4x+\frac{e^{2x}\left(2\ln x-\frac1x\right)}{(\ln x)^2}$$ No es derivable en $x\le0$ ni en $x=1$.`,
        },
      ],
    },
    {
      consigna: C3,
      items: [
        {
          label: 'a',
          enunciado: r`¿Qué condición debe cumplir una función para tener **inversa**? Dar un ejemplo.`,
          temas: ['funciones-conceptos'],
          pistas: [r`Pensá en inyectiva y sobreyectiva.`, r`Tiene que ser biyectiva.`, r`$f(x)=2x+1$ tiene inversa fácil de despejar.`],
          pasos: [r`Tiene que ser **biyectiva** (inyectiva y sobreyectiva). Así cada $y$ viene de un único $x$ y se puede "volver".`, r`**Ejemplo:** $f(x)=2x+1$ de $\mathbb R$ en $\mathbb R$; despejando, $f^{-1}(x)=\frac{x-1}{2}$. $x^2$ en $\mathbb R$ no tiene inversa (no es inyectiva).`],
          respuesta: r`Ser biyectiva. Ej: $f(x)=2x+1$, con $f^{-1}(x)=\frac{x-1}{2}$.`,
        },
        {
          label: 'b',
          enunciado: r`La función $f(x)=x^5-3x^3+x$, ¿es par? ¿es impar? Justificar.`,
          temas: ['funciones-conceptos'],
          pistas: [r`Todas las potencias son impares.`, r`$(-x)^5=-x^5$.`, r`Compará $f(-x)$ con $-f(x)$.`],
          pasos: [r`$f(-x)=-x^5+3x^3-x=-(x^5-3x^3+x)=-f(x)$.`, r`Es **impar**. No es par: $f(1)=-1$ y $f(-1)=1$.`],
          respuesta: r`Es **impar**: $f(-x)=-f(x)$.`,
        },
        {
          label: 'c',
          enunciado: r`Un móvil tiene velocidad $v(t)=3t^2-2t$ (m/s) y en $t=0$ está en $x=5$ m. ¿Dónde está en $t=2$ s?`,
          temas: ['cinematica'],
          pistas: [r`Integrá la velocidad.`, r`$x(t)=t^3-t^2+C$.`, r`Con $x(0)=5$ sale $C$.`],
          pasos: [r`$x(t)=\int(3t^2-2t)\,dt=t^3-t^2+C$. Con $x(0)=5$: $C=5$.`, r`$x(2)=8-4+5=9$.`],
          respuesta: r`$x(2)=9$ m.`,
        },
        {
          label: 'd',
          enunciado: r`¿Qué es el **orden** de una ecuación diferencial? Dar un ejemplo de orden 1 y otro de orden 2.`,
          temas: ['clasificacion-ed'],
          pistas: [r`Mirá las derivadas que aparecen.`, r`Es la derivada de mayor orden.`, r`$y'$ es orden 1; $y''$ es orden 2.`],
          pasos: [r`El **orden** es el de la derivada más alta que aparece en la ecuación.`, r`**Orden 1:** $y'+\frac{2}{x}y=x^2$. **Orden 2:** $y''+4y=8x^2$.`],
          respuesta: r`El orden de la derivada más alta. Ej: $y'+y=x$ (orden 1), $y''+4y=0$ (orden 2).`,
        },
      ],
    },
    {
      consigna: C4,
      items: [
        {
          enunciado: r`$$y=2|x|\qquad y=x^2-3\qquad x=1$$`,
          temas: ['area'],
          pistas: [
            r`Dibujá: la "V" $2|x|$, la parábola con vértice $(0,-3)$ y la vertical $x=1$.`,
            r`Cortes: para $x\ge0$, $2x=x^2-3$; para $x<0$, $-2x=x^2-3$.`,
            r`Cortan en $x=\pm3$. La región va de $x=-3$ a $x=1$, con la "V" arriba. Partí en $0$.`,
          ],
          pasos: [
            r`**Cortes:** $x\ge0$: $x^2-2x-3=0\Rightarrow x=3$. $\ x<0$: $x^2+2x-3=0\Rightarrow x=-3$. La recta $x=1$ cierra la región: va de $-3$ a $1$.`,
            r`$$A=\int_{-3}^{0}\big[-2x-(x^2-3)\big]dx+\int_{0}^{1}\big[2x-(x^2-3)\big]dx$$`,
            r`**Primera:** $\left[-x^2-\frac{x^3}{3}+3x\right]_{-3}^{0}=-(-9+9-9)=9$.
**Segunda:** $\left[x^2-\frac{x^3}{3}+3x\right]_{0}^{1}=1-\frac13+3=\frac{11}{3}$.`,
            r`**Total:** $9+\frac{11}{3}=\frac{38}{3}$.`,
          ],
          respuesta: r`$$A=\frac{38}{3}\approx12{,}67$$`,
          graficoSolucion: {
            xmin: -4, xmax: 4, ymin: -4, ymax: 8,
            curvas: [
              { f: (x) => 2 * Math.abs(x), desde: -3.9, hasta: 3.9, color: 'b', label: '2|x|' },
              { f: (x) => x * x - 3, desde: -3.4, hasta: 3.4, color: 'a', label: 'x²−3' },
            ],
            relleno: { arriba: 0, abajo: 1, desde: -3, hasta: 1 },
            rectas: [{ x: 1 }],
            puntos: [[-3, 6], [1, 2], [1, -2]],
          },
        },
      ],
    },
    {
      consigna: C5,
      items: [
        {
          enunciado: r`$$y''-2y'-3y=10\sin(x)-3x+1\qquad y(0)=4\qquad y'(0)=3$$`,
          temas: ['no-homogenea', 'segundo-orden'],
          pistas: [
            r`Homogénea: $r^2-2r-3=0$.`,
            r`Raíces $3$ y $-1$. Para el seno proponé **seno y coseno**: $y_p=C\cos x+D\sin x+ax+b$.`,
            r`Del coseno: $-4C-2D=0$; del seno: $2C-4D=10$.`,
          ],
          pasos: [
            r`**Homogénea:** $r^2-2r-3=0\Rightarrow r=3,\ r=-1$: $\ y_h=Ae^{3x}+Be^{-x}$.`,
            r`**Propuesta:** $y_p=C\cos x+D\sin x+ax+b$. $\ y_p'=-C\sin x+D\cos x+a$, $\ y_p''=-C\cos x-D\sin x$.`,
            r`**Reemplazamos y agrupamos:**
$\cos x$: $-C-2D-3C=-4C-2D=0$. $\ \sin x$: $-D+2C-3D=2C-4D=10$.
$\Rightarrow D=-2C$, $\ 10C=10\Rightarrow C=1$, $D=-2$.
$x$: $-3a=-3\Rightarrow a=1$. $\ $Const.: $-2a-3b=1\Rightarrow b=-1$.`,
            r`**General:** $y=Ae^{3x}+Be^{-x}+\cos x-2\sin x+x-1$. $\ y'=3Ae^{3x}-Be^{-x}-\sin x-2\cos x+1$.`,
            r`**Condiciones:** $A+B+1-1=4\Rightarrow A+B=4$. $\ 3A-B-2+1=3\Rightarrow3A-B=4$. $\Rightarrow A=2$, $B=2$.`,
          ],
          respuesta: r`$$y=2e^{3x}+2e^{-x}+\cos x-2\sin x+x-1$$`,
        },
      ],
    },
  ],
}
