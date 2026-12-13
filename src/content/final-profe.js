const r = String.raw

// Gráficos reutilizables
const ramas = (f, cortes, xmin, xmax, eps = 0.04) => {
  const lims = [xmin, ...cortes, xmax]
  return lims.slice(0, -1).map((a, i) => ({
    f,
    desde: i === 0 ? a : a + eps,
    hasta: i === lims.length - 2 ? lims[i + 1] : lims[i + 1] - eps,
    color: 'a',
  }))
}

export const finalProfe = {
  id: 'final-profe',
  nombre: 'Final del profesor',
  origen: 'profe',
  instancia: 'final',
  duracion: '2,5 horas',
  puntos: [3, 1, 2, 2, 2],
  ejercicios: [
    {
      consigna: 'Realizar el análisis completo de la función: dominio, imagen, conjuntos de positividad, negatividad y ceros, intervalos de crecimiento y decrecimiento, máximos y mínimos relativos/absolutos y asíntotas. Graficar.',
      items: [
        {
          enunciado: r`$$f(x)=\frac{x^2+8}{4-x^2}$$`,
          temas: ['analisis-funcion'],
          pistas: [
            r`Empezá por el dominio: ¿qué valores de $x$ anulan el denominador? Fijate también si es par: ¿qué pasa con $f(-x)$?`,
            r`El numerador $x^2+8$ es siempre positivo, así que no tiene ceros y el signo lo decide $4-x^2$. Para el crecimiento, derivá con la regla del cociente.`,
            r`Te tiene que dar $f'(x)=\frac{24x}{(4-x^2)^2}$. El denominador es siempre positivo, así que el signo de $f'$ es el de $x$. Para la asíntota horizontal, calculá el límite en $\pm\infty$ (grados iguales: cociente de coeficientes principales).`,
          ],
          pasos: [
            r`**Dominio:** $4-x^2=0\Rightarrow x=\pm2$. Entonces $\text{Dom}f=\mathbb R-\{-2,\,2\}$.
**Paridad:** $f(-x)=\frac{x^2+8}{4-x^2}=f(x)$, es **par** (simétrica respecto del eje $y$).`,
            r`**Ceros:** $x^2+8=0$ no tiene solución real: $C_0=\varnothing$. Tampoco corta al eje $x$; corta al eje $y$ en $f(0)=2$.
**Signo:** el numerador siempre es positivo, así que manda $4-x^2$:
$C^+=(-2,\,2)$ $\qquad C^-=(-\infty,-2)\cup(2,+\infty)$.`,
            r`**Derivada** (regla del cociente):
$$f'(x)=\frac{2x(4-x^2)-(x^2+8)(-2x)}{(4-x^2)^2}=\frac{8x-2x^3+2x^3+16x}{(4-x^2)^2}=\frac{24x}{(4-x^2)^2}$$`,
            r`**Crecimiento:** el denominador es positivo, el signo de $f'$ es el de $x$.
Decrece en $(-\infty,-2)$ y en $(-2,0)$. Crece en $(0,2)$ y en $(2,+\infty)$.
**Extremos:** $f'$ pasa de $-$ a $+$ en $x=0$: **mínimo relativo** en $(0,\,2)$. No es absoluto, porque la función toma valores negativos. No hay máximos.`,
            r`**Asíntotas verticales:** $x=-2$ y $x=2$. Por ejemplo $\lim_{x\to2^-}f=+\infty$ y $\lim_{x\to2^+}f=-\infty$.
**Asíntota horizontal:** $\lim_{x\to\pm\infty}\frac{x^2+8}{4-x^2}=\frac{1}{-1}=-1$, entonces $y=-1$. No hay oblicua.`,
            r`**Imagen:** en $(-2,2)$ la función va de $+\infty$ al mínimo $2$ y vuelve a $+\infty$: da $[2,+\infty)$. Afuera va de $-1$ (sin alcanzarlo) a $-\infty$: da $(-\infty,-1)$.
$$\text{Im}f=(-\infty,-1)\cup[2,+\infty)$$`,
          ],
          respuesta: r`Dom $=\mathbb R-\{\pm2\}$; $\ C_0=\varnothing$; $\ C^+=(-2,2)$; $\ C^-=(-\infty,-2)\cup(2,\infty)$. Decrece en $(-\infty,-2)\cup(-2,0)$, crece en $(0,2)\cup(2,\infty)$. Mínimo relativo $(0,2)$. A.V. $x=\pm2$, A.H. $y=-1$. $\ \text{Im}=(-\infty,-1)\cup[2,+\infty)$.`,
          graficoSolucion: {
            xmin: -6, xmax: 6, ymin: -7, ymax: 9,
            curvas: ramas((x) => (x * x + 8) / (4 - x * x), [-2, 2], -6, 6),
            asintotas: [{ x: -2 }, { x: 2 }, { y: -1 }],
            puntos: [[0, 2]],
          },
        },
      ],
    },
    {
      consigna: 'Usando las reglas de derivación, hallar la función derivada. Indicar si la función no es derivable en algún punto.',
      items: [
        {
          enunciado: r`$$g(x)=\cos\!\left(x^2\ln(5x)\right)-\frac{e^x}{x^3}$$`,
          temas: ['derivadas'],
          pistas: [
            r`Son dos términos: un coseno compuesto (regla de la cadena) menos un cociente.`,
            r`Para el coseno: $(\cos u)'=-\sin(u)\cdot u'$ con $u=x^2\ln(5x)$, y $u'$ sale por regla del producto. Recordá que $(\ln 5x)'=\frac{5}{5x}=\frac1x$.`,
            r`Para el cociente: $\left(\frac{e^x}{x^3}\right)'=\frac{e^x x^3-e^x\cdot3x^2}{x^6}$. Simplificá $x^2$. Para la derivabilidad, mirá el dominio: ¿dónde está definido $\ln(5x)$?`,
          ],
          pasos: [
            r`**Primer término** (cadena + producto): $u=x^2\ln(5x)$,
$$u'=2x\ln(5x)+x^2\cdot\frac{5}{5x}=2x\ln(5x)+x$$
$$\left(\cos u\right)'=-\sin\!\left(x^2\ln(5x)\right)\cdot\big(2x\ln(5x)+x\big)$$`,
            r`**Segundo término** (cociente):
$$\left(\frac{e^x}{x^3}\right)'=\frac{e^x\,x^3-e^x\,3x^2}{x^6}=\frac{e^x\,(x-3)}{x^4}$$`,
            r`**Derivabilidad:** $\ln(5x)$ exige $5x>0$, o sea $x>0$; además $x^3\neq0$. El dominio es $(0,+\infty)$ y en todo ese intervalo la derivada existe. $g$ **no es derivable en $x\le0$**, porque ahí ni siquiera está definida.`,
          ],
          respuesta: r`$$g'(x)=-\sin\!\left(x^2\ln(5x)\right)\big(2x\ln(5x)+x\big)-\frac{e^x(x-3)}{x^4}$$ Derivable en todo su dominio $(0,+\infty)$; no es derivable para $x\le0$.`,
        },
      ],
    },
    {
      consigna: 'Responder cada consigna justificando:',
      items: [
        {
          label: 'a',
          enunciado: r`¿Cuándo una relación funcional es **inyectiva** y cuándo es **sobreyectiva**? Dar un ejemplo y un contraejemplo de cada tipo.`,
          temas: ['funciones-conceptos'],
          pistas: [
            r`Inyectiva tiene que ver con que no se "repitan" imágenes.`,
            r`Sobreyectiva tiene que ver con que la imagen cubra todo el codominio.`,
            r`$x^2$ sirve como contraejemplo de las dos cosas (con dominio y codominio $\mathbb R$).`,
          ],
          pasos: [
            r`**Inyectiva:** a valores distintos de $x$ les corresponden imágenes distintas: si $f(a)=f(b)$ entonces $a=b$. Gráficamente, cualquier recta horizontal corta al gráfico a lo sumo una vez.
Ejemplo: $f(x)=2x+1$. Contraejemplo: $f(x)=x^2$, porque $f(-2)=f(2)=4$.`,
            r`**Sobreyectiva:** todo elemento del codominio es imagen de algún $x$; la imagen coincide con el codominio.
Ejemplo: $f:\mathbb R\to\mathbb R$, $f(x)=x^3$. Contraejemplo: $f:\mathbb R\to\mathbb R$, $f(x)=x^2$, porque ningún $x$ da imagen negativa.`,
          ],
          respuesta: r`Inyectiva: $f(a)=f(b)\Rightarrow a=b$. Sobreyectiva: $\text{Im}f=$ codominio. Ejemplos: $2x+1$ (inyectiva), $x^3$ (sobreyectiva en $\mathbb R$). Contraejemplo de ambas: $x^2$ de $\mathbb R$ en $\mathbb R$.`,
        },
        {
          label: 'b',
          enunciado: r`La función $f(x)=x^6-x^4-x^2$, ¿es par? ¿es impar? Justificar.`,
          temas: ['funciones-conceptos'],
          pistas: [
            r`Calculá $f(-x)$ y comparalo con $f(x)$ y con $-f(x)$.`,
            r`Una potencia par de $-x$ es igual a la de $x$: $(-x)^6=x^6$.`,
            r`Si $f(-x)=f(x)$, es par.`,
          ],
          pasos: [
            r`$$f(-x)=(-x)^6-(-x)^4-(-x)^2=x^6-x^4-x^2=f(x)$$`,
            r`Como $f(-x)=f(x)$ para todo $x$, es **par**: su gráfico es simétrico respecto del eje $y$. No es impar, porque para eso haría falta $f(-x)=-f(x)$, y por ejemplo $f(1)=-1\neq1$.`,
          ],
          respuesta: r`Es **par** ($f(-x)=f(x)$) y no es impar.`,
        },
        {
          label: 'c',
          enunciado: r`Si conozco la función que describe la velocidad de un móvil en función del tiempo, ¿cómo puedo saber en qué posición se encuentra en un determinado instante?`,
          temas: ['cinematica'],
          pistas: [
            r`¿Qué relación hay entre la posición y la velocidad: derivada o integral?`,
            r`La velocidad es la derivada de la posición, así que la posición es una primitiva de la velocidad.`,
            r`Al integrar aparece una constante. ¿Qué dato hace falta para calcularla?`,
          ],
          pasos: [
            r`Como $v(t)=x'(t)$, la posición se obtiene **integrando**: $x(t)=\int v(t)\,dt=V(t)+C$.`,
            r`La constante $C$ se calcula con un dato: la posición en un instante conocido, por ejemplo $x(0)=x_0$. Después se reemplaza el instante pedido.`,
            r`Con integral definida: $x(t_1)=x(t_0)+\int_{t_0}^{t_1}v(t)\,dt$.
Ejemplo: $v(t)=3t^2-2t$ y $x(0)=5$ dan $x(t)=t^3-t^2+5$; en $t=2$, $x=9$.`,
          ],
          respuesta: r`Integrando la velocidad: $x(t)=\int v(t)\,dt$, y usando la posición en un instante conocido para hallar la constante. Equivale a $x(t_1)=x(t_0)+\int_{t_0}^{t_1}v\,dt$.`,
        },
        {
          label: 'd',
          enunciado: r`¿Cómo reconozco una ecuación diferencial **lineal**? Dar un ejemplo y un contraejemplo.`,
          temas: ['clasificacion-ed'],
          pistas: [
            r`Pensá en cómo aparecen $y$, $y'$, $y''$: ¿elevadas a alguna potencia? ¿multiplicadas entre sí?`,
            r`En una lineal, $y$ y sus derivadas aparecen a la primera potencia y los coeficientes dependen solo de $x$.`,
            r`Contraejemplo fácil: que aparezca $y^2$ o $y\cdot y'$.`,
          ],
          pasos: [
            r`Una ED es **lineal** si se puede escribir como
$$a_n(x)\,y^{(n)}+\dots+a_1(x)\,y'+a_0(x)\,y=g(x)$$
O sea: $y$ y sus derivadas aparecen a la primera potencia, no se multiplican entre sí, no están dentro de otras funciones, y los coeficientes dependen solo de $x$.`,
            r`**Ejemplo:** $y'+2x\,y=e^x$ (lineal de primer orden). También $y''-y'-6y=\cos 2x$.
**Contraejemplo:** $y'+y^2=x$ (aparece $y^2$) o $y\,y'=x$ (producto de $y$ por $y'$).`,
          ],
          respuesta: r`Lineal: $a_n(x)y^{(n)}+\dots+a_0(x)y=g(x)$, con $y$ y derivadas a la primera potencia y sin productos entre ellas. Ej: $y'+2xy=e^x$. Contraejemplo: $y'+y^2=x$.`,
        },
      ],
    },
    {
      consigna: 'Calcular el área encerrada entre las curvas. Graficar en un par de ejes cartesianos.',
      items: [
        {
          enunciado: r`$$y=|x|+2\qquad y=x^3-4\qquad x=-1$$`,
          temas: ['area'],
          pistas: [
            r`Dibujá las tres: una "V" con vértice en $(0,2)$, una cúbica que corta al eje $y$ en $-4$, y una recta vertical.`,
            r`Buscá dónde se cortan la "V" y la cúbica. Probá por separado $x\ge0$ (donde $|x|=x$) y $x<0$ (donde $|x|=-x$).`,
            r`Para $x\ge0$: $x+2=x^3-4$ tiene raíz $x=2$. Para $x<0$ no hay corte. La región va de $x=-1$ a $x=2$, con la "V" arriba. Partí la integral en $0$.`,
          ],
          pasos: [
            r`**Cortes:** para $x\ge0$: $x+2=x^3-4\Rightarrow x^3-x-6=0$. Probando, $x=2$ es raíz ($8-2-6=0$).
Para $x<0$: $-x+2=x^3-4\Rightarrow x^3+x-6=0$, que no tiene raíces negativas.
La región queda entre $x=-1$ (la recta) y $x=2$, con $y=|x|+2$ arriba y $y=x^3-4$ abajo.`,
            r`**Partimos en $x=0$** por el valor absoluto:
$$A=\int_{-1}^{0}\big[(-x+2)-(x^3-4)\big]dx+\int_{0}^{2}\big[(x+2)-(x^3-4)\big]dx$$`,
            r`**Primera:** $\int_{-1}^{0}(-x^3-x+6)\,dx=\left[-\frac{x^4}{4}-\frac{x^2}{2}+6x\right]_{-1}^{0}=0-\left(-\frac14-\frac12-6\right)=\frac{27}{4}$.`,
            r`**Segunda:** $\int_{0}^{2}(-x^3+x+6)\,dx=\left[-\frac{x^4}{4}+\frac{x^2}{2}+6x\right]_{0}^{2}=-4+2+12=10$.`,
            r`**Total:** $\frac{27}{4}+10=\frac{67}{4}$.`,
          ],
          respuesta: r`$$A=\frac{67}{4}=16{,}75$$`,
          graficoSolucion: {
            xmin: -2, xmax: 3, ymin: -6, ymax: 6,
            curvas: [
              { f: (x) => Math.abs(x) + 2, desde: -1.9, hasta: 2.9, color: 'b', label: '|x|+2' },
              { f: (x) => x ** 3 - 4, desde: -1.2, hasta: 2.25, color: 'a', label: 'x³−4' },
            ],
            relleno: { arriba: 0, abajo: 1, desde: -1, hasta: 2 },
            rectas: [{ x: -1 }],
            puntos: [[2, 4], [-1, 3], [-1, -5]],
          },
        },
      ],
    },
    {
      consigna: 'Resolver y clasificar la ecuación diferencial de orden superior; encontrar la solución particular del problema de valor inicial:',
      items: [
        {
          enunciado: r`$$y''-y'-6y=52\cos(2x)-36x\qquad y(0)=2\qquad y'(0)=-6$$`,
          temas: ['no-homogenea', 'segundo-orden'],
          pistas: [
            r`Es lineal de 2° orden a coeficientes constantes y **no homogénea**. La solución es $y=y_h+y_p$.`,
            r`Homogénea: $r^2-r-6=0$, raíces $3$ y $-2$. Para $y_p$, proponé un término para el coseno y otro para el polinomio: $y_p=C\cos2x+D\sin2x+Ex+F$.`,
            r`Reemplazá y separá: lo que acompaña a $\cos2x$ tiene que sumar $52$, lo de $\sin2x$ tiene que dar $0$, lo de $x$ da $-36$ y la constante da $0$.`,
          ],
          pasos: [
            r`**Clasificación:** lineal de 2° orden, coeficientes constantes, **no homogénea**.
**Homogénea:** $r^2-r-6=0\Rightarrow r=3,\ r=-2$:
$$y_h=Ae^{3x}+Be^{-2x}$$`,
            r`**Propuesta para $y_p$:** $y_p=C\cos2x+D\sin2x+Ex+F$.
$y_p'=-2C\sin2x+2D\cos2x+E\qquad y_p''=-4C\cos2x-4D\sin2x$`,
            r`**Reemplazamos** en $y''-y'-6y$ y agrupamos:
$\cos2x$: $-4C-2D-6C=-10C-2D$
$\sin2x$: $-4D+2C-6D=2C-10D$
$x$: $-6E$ $\qquad$ constante: $-E-6F$`,
            r`**Igualamos coeficientes** con $52\cos2x-36x$:
$-10C-2D=52$ y $2C-10D=0\Rightarrow C=5D\Rightarrow-52D=52\Rightarrow D=-1,\ C=-5$.
$-6E=-36\Rightarrow E=6$; $\ -E-6F=0\Rightarrow F=-1$.
$$y_p=-5\cos2x-\sin2x+6x-1$$`,
            r`**Solución general:** $y=Ae^{3x}+Be^{-2x}-5\cos2x-\sin2x+6x-1$.
$y'=3Ae^{3x}-2Be^{-2x}+10\sin2x-2\cos2x+6$.`,
            r`**Condiciones iniciales:**
$y(0)=A+B-5-1=2\Rightarrow A+B=8$.
$y'(0)=3A-2B-2+6=-6\Rightarrow3A-2B=-10$.
Con $A=8-B$: $24-5B=-10\Rightarrow B=\frac{34}{5}$, $A=\frac65$.`,
          ],
          respuesta: r`$$y=\frac65e^{3x}+\frac{34}{5}e^{-2x}-5\cos(2x)-\sin(2x)+6x-1$$`,
        },
      ],
    },
  ],
}

export { ramas }
