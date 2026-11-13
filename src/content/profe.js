const r = String.raw

export const tema1 = {
  id: 'tema-1',
  nombre: 'Tema 1',
  origen: 'profe',
  puntos: [2, 3, 3, 2],
  ejercicios: [
    {
      consigna: 'Calcular las integrales indicando el método utilizado:',
      items: [
        {
          label: 'a',
          enunciado: r`$$\int x^5\ln(x)\,dx$$`,
          temas: ['partes'],
          pistas: [
            r`Es un producto de un polinomio por un logaritmo. ¿Qué método sirve para productos de funciones de distinto tipo?`,
            r`Por partes. Según LIATE, el logaritmo va primero: $u=\ln x$ y $dv=x^5dx$.`,
            r`$du=\frac1x\,dx$ y $v=\frac{x^6}{6}$. Al hacer $v\,du$ se simplifica una $x$.`,
          ],
          pasos: [
            r`**Método: por partes.** Elegimos $u=\ln x$ porque al derivarlo se simplifica.
$$u=\ln x\Rightarrow du=\frac1x\,dx\qquad dv=x^5dx\Rightarrow v=\frac{x^6}{6}$$`,
            r`Aplicamos $\int u\,dv=uv-\int v\,du$:
$$\int x^5\ln x\,dx=\frac{x^6}{6}\ln x-\int\frac{x^6}{6}\cdot\frac1x\,dx=\frac{x^6}{6}\ln x-\frac16\int x^5\,dx$$`,
            r`La integral que queda es inmediata: $\frac16\int x^5dx=\frac{x^6}{36}$.`,
          ],
          respuesta: r`$$\int x^5\ln(x)\,dx=\frac{x^6\ln(x)}{6}-\frac{x^6}{36}+C$$`,
        },
        {
          label: 'b',
          enunciado: r`$$\int\frac{x^3+x}{x-1}\,dx$$`,
          temas: ['ruffini'],
          pistas: [
            r`Compará los grados: arriba grado 3, abajo grado 1. ¿Se puede usar fracciones simples directamente?`,
            r`No: con el grado de arriba mayor, primero hay que dividir. Como el divisor es $x-1$, usá Ruffini con $1$.`,
            r`Escribí el numerador completo: $1x^3+0x^2+1x+0$. Los coeficientes son $1,0,1,0$.`,
          ],
          pasos: [
            r`**¿Por qué no fracciones simples?** Solo se usan cuando el grado del numerador es menor. Acá es 3 contra 1, así que **primero se divide**.`,
            r`**Ruffini con $a=1$.** Coeficientes $1,\ 0,\ 1,\ 0$. Bajamos el $1$; $1\cdot1=1\to0+1=1$; $1\cdot1=1\to1+1=2$; $2\cdot1=2\to0+2=2$.
$$\begin{array}{c|cccc} & 1 & 0 & 1 & 0\\ 1 & & 1 & 1 & 2\\ \hline & 1 & 1 & 2 & \boxed{2}\end{array}$$`,
            r`Cociente $x^2+x+2$ (un grado menos), resto $2$:
$$\frac{x^3+x}{x-1}=x^2+x+2+\frac{2}{x-1}$$
Chequeo: $(x-1)(x^2+x+2)+2=x^3+x$ ✓`,
            r`Integramos término a término. La última da logaritmo: $\int\frac{2}{x-1}dx=2\ln|x-1|$.`,
            r`**Otra forma:** con $t=x-1$ ($x=t+1$) queda $\int\left(t^2+3t+4+\frac2t\right)dt$, que da lo mismo salvo una constante.`,
          ],
          respuesta: r`$$\int\frac{x^3+x}{x-1}\,dx=\frac{x^3}{3}+\frac{x^2}{2}+2x+2\ln|x-1|+C$$`,
        },
      ],
    },
    {
      consigna: 'Calcular el área encerrada entre las funciones y graficar el área buscada:',
      items: [
        {
          enunciado: r`$$f(x)=x^2+3x+3\qquad g(x)=-x^2+x+7$$`,
          temas: ['area'],
          pistas: [
            r`Primero los límites de integración: ¿dónde se cortan las dos curvas?`,
            r`Igualando queda $x^2+x-2=0$, con raíces $x=-2$ y $x=1$.`,
            r`Probá con $x=0$ para ver cuál queda arriba, y después integrá arriba menos abajo.`,
          ],
          pasos: [
            r`**Cortes:** $x^2+3x+3=-x^2+x+7\Rightarrow2x^2+2x-4=0\Rightarrow x^2+x-2=0\Rightarrow x=-2,\ x=1$.`,
            r`**¿Cuál arriba?** En $x=0$: $f(0)=3$, $g(0)=7$. Arriba está $g$.`,
            r`**Integral:**
$$A=\int_{-2}^{1}\big(-2x^2-2x+4\big)dx=\left[-\frac{2x^3}{3}-x^2+4x\right]_{-2}^{1}$$`,
            r`**Evaluamos:** $\left(-\frac23-1+4\right)-\left(\frac{16}{3}-4-8\right)=\frac73+\frac{20}{3}=9$.`,
          ],
          respuesta: r`$$A=9$$`,
          graficoSolucion: {
            xmin: -3.5, xmax: 2.5, ymin: -1, ymax: 9,
            curvas: [
              { f: (x) => x * x + 3 * x + 3, desde: -3.4, hasta: 1.6, color: 'a', label: 'f' },
              { f: (x) => -x * x + x + 7, desde: -3.2, hasta: 2.4, color: 'b', label: 'g' },
            ],
            relleno: { arriba: 1, abajo: 0, desde: -2, hasta: 1 },
            puntos: [[-2, 1], [1, 7]],
          },
        },
      ],
    },
    {
      consigna: 'Determinar si la integral es convergente o divergente; si converge, indicar el valor:',
      items: [
        {
          enunciado: r`$$\int_1^{+\infty}\left(\frac{5}{x^2}+e^{-x}\right)dx$$`,
          temas: ['impropias'],
          pistas: [
            r`Es impropia: reemplazá el $\infty$ por $b$ y tomá el límite.`,
            r`Primitivas: $\int5x^{-2}dx=-\frac5x$ y $\int e^{-x}dx=-e^{-x}$.`,
            r`Cuando $b\to\infty$: $\frac5b\to0$ y $e^{-b}\to0$.`,
          ],
          pasos: [
            r`**Primitiva:** $\int\left(5x^{-2}+e^{-x}\right)dx=-\frac5x-e^{-x}$.`,
            r`**Límite:**
$$\lim_{b\to\infty}\left[-\frac5x-e^{-x}\right]_1^b=\lim_{b\to\infty}\left(-\frac5b-e^{-b}\right)-\left(-5-e^{-1}\right)$$`,
            r`El límite vale $0$, así que queda $0+5+e^{-1}$.`,
          ],
          respuesta: r`Converge: $$5+e^{-1}\approx5{,}37$$`,
        },
      ],
    },
    {
      consigna: 'Resolver y clasificar las ecuaciones diferenciales de primer orden; encontrar la solución particular:',
      items: [
        {
          label: 'a',
          enunciado: r`$$\left[y^2e^x-\cos(x)\right]dx+2ye^x\,dy=0\qquad y(0)=5$$`,
          temas: ['exactas'],
          pistas: [
            r`Está escrita como $M\,dx+N\,dy=0$. ¿Qué tipo de ecuación suele venir así?`,
            r`Probá si es exacta: $M=y^2e^x-\cos x$, $N=2ye^x$. Calculá $M_y$ y $N_x$.`,
            r`Las dos dan $2ye^x$. Integrá $N$ respecto de $y$ (es la más corta) y sumá $h(x)$.`,
          ],
          pasos: [
            r`**Clasificación: exacta.** $M_y=2y\,e^x$ (la $x$ es fija; $\cos x$ no tiene $y$) y $N_x=2y\,e^x$ (la $y$ es fija). Son iguales.`,
            r`**Integramos $N$ en $y$:** $F=\int2ye^x\,dy=y^2e^x+h(x)$.`,
            r`**Buscamos $h(x)$:** $F_x=y^2e^x+h'(x)$ tiene que ser igual a $M=y^2e^x-\cos x$. Entonces $h'(x)=-\cos x$ y $h(x)=-\sin x$.`,
            r`**Solución general:** $y^2e^x-\sin x=C$. Con $y(0)=5$: $25-0=C$, así que $C=25$.`,
            r`**Verificación:** $F_x=y^2e^x-\cos x=M$ ✓ y $F_y=2ye^x=N$ ✓.`,
          ],
          respuesta: r`$$y^2e^x-\sin(x)=25\qquad\left(y=\sqrt{(25+\sin x)\,e^{-x}}\right)$$`,
        },
        {
          label: 'b',
          enunciado: r`$$\frac{y'}{2x}=e^{x^2-y}\qquad y(1)=0$$`,
          temas: ['separables'],
          pistas: [
            r`Usá que $e^{x^2-y}=e^{x^2}\cdot e^{-y}$. ¿Se pueden separar las variables?`,
            r`Sí: pasá $e^{-y}$ dividiendo, que es lo mismo que multiplicar por $e^{y}$.`,
            r`Queda $e^y\,dy=2xe^{x^2}dx$. La derecha se integra con $t=x^2$.`,
          ],
          pasos: [
            r`**Clasificación: variables separables.**
$$\frac{dy}{dx}=2x\,e^{x^2}e^{-y}\ \Rightarrow\ e^{y}\,dy=2x\,e^{x^2}dx$$`,
            r`**Integramos:** $\int e^ydy=e^y$ y $\int2xe^{x^2}dx=e^{x^2}$ (sustitución $t=x^2$). Queda $e^y=e^{x^2}+C$.`,
            r`**Condición inicial** $y(1)=0$: $e^0=e^1+C$, así que $C=1-e$.`,
            r`**Despejamos:** $e^y=e^{x^2}+1-e$ y aplicamos $\ln$.`,
          ],
          respuesta: r`$$y=\ln\left(e^{x^2}+1-e\right)$$`,
        },
      ],
    },
  ],
}

export const tema2 = {
  id: 'tema-2',
  nombre: 'Tema 2',
  origen: 'profe',
  puntos: [3, 2, 2, 3],
  ejercicios: [
    {
      consigna: 'Calcular las integrales indicando el método utilizado:',
      items: [
        {
          label: 'a',
          enunciado: r`$$\int\sin(x)^3\cos(x)\,dx$$`,
          temas: ['sustitucion'],
          pistas: [
            r`¿Ves una función y su derivada en la integral?`,
            r`La derivada de $\sin x$ es $\cos x$, y está multiplicando.`,
            r`Con $t=\sin x$, $dt=\cos x\,dx$ y queda $\int t^3\,dt$.`,
          ],
          pasos: [
            r`**Método: sustitución.** $t=\sin x\Rightarrow dt=\cos x\,dx$.`,
            r`$$\int\sin^3x\cos x\,dx=\int t^3\,dt=\frac{t^4}{4}+C$$`,
            r`Volvemos a $x$ reemplazando $t=\sin x$.`,
          ],
          respuesta: r`$$\int\sin(x)^3\cos(x)\,dx=\frac{\sin(x)^4}{4}+C$$`,
        },
        {
          label: 'b',
          enunciado: r`$$\int\frac{4x-2}{x^3-x^2-2x}\,dx$$`,
          temas: ['fracciones'],
          pistas: [
            r`Grado 1 arriba, grado 3 abajo: ¿qué método corresponde?`,
            r`Fracciones simples. Factorizá: sacá $x$ factor común y después Bhaskara.`,
            r`$x^3-x^2-2x=x(x-2)(x+1)$. Planteá $\frac Ax+\frac{B}{x-2}+\frac{D}{x+1}$ y reemplazá $x=0$, $x=2$ y $x=-1$.`,
          ],
          pasos: [
            r`**Factorizamos:** $x^3-x^2-2x=x\,(x^2-x-2)=x\,(x-2)(x+1)$.`,
            r`**Planteamos:**
$$4x-2=A(x-2)(x+1)+B\,x(x+1)+D\,x(x-2)$$`,
            r`**Reemplazamos por las raíces:**
$x=0$: $-2=-2A\Rightarrow A=1$.
$x=2$: $6=6B\Rightarrow B=1$.
$x=-1$: $-6=3D\Rightarrow D=-2$.`,
            r`**Integramos** cada fracción como un logaritmo.`,
          ],
          respuesta: r`$$\int\frac{4x-2}{x^3-x^2-2x}\,dx=\ln|x|+\ln|x-2|-2\ln|x+1|+C$$`,
        },
      ],
    },
    {
      consigna: 'Analizar la convergencia de la integral; si converge, indicar el valor:',
      items: [
        {
          enunciado: r`$$\int_0^{+\infty}x\,e^{-x}\,dx$$`,
          temas: ['impropias', 'partes'],
          pistas: [
            r`Primero conseguí la primitiva: es un producto de un polinomio por una exponencial.`,
            r`Por partes con $u=x$, $dv=e^{-x}dx$. Da $-e^{-x}(x+1)$.`,
            r`En el límite aparece $\frac{b+1}{e^b}$: es $\frac\infty\infty$, usá L'Hôpital.`,
          ],
          pasos: [
            r`**Primitiva por partes:** $u=x$, $du=dx$, $dv=e^{-x}dx$, $v=-e^{-x}$.
$$\int xe^{-x}dx=-xe^{-x}+\int e^{-x}dx=-e^{-x}(x+1)$$`,
            r`**Límite:**
$$\lim_{b\to\infty}\Big[-e^{-x}(x+1)\Big]_0^b=\lim_{b\to\infty}\left(-\frac{b+1}{e^b}\right)-(-1)$$`,
            r`**L'Hôpital:** $\frac{b+1}{e^b}\to\frac{1}{e^b}\to0$. Queda $0+1=1$.`,
          ],
          respuesta: r`Converge: $$\int_0^{+\infty}x\,e^{-x}\,dx=1$$`,
        },
      ],
    },
    {
      consigna: 'Calcular el área sombreada:',
      items: [
        {
          enunciado: r`Los puntos marcados son $(-2,1)$, $(1,4)$ y el vértice de la parábola $(-1,0)$.`,
          grafico: {
            xmin: -3, xmax: 2, ymin: -1, ymax: 5,
            curvas: [
              { f: (x) => (x + 1) ** 2, desde: -2.4, hasta: 1.2, color: 'ink' },
              { f: (x) => x + 3, desde: -2.4, hasta: 1.4, color: 'ink' },
            ],
            relleno: { arriba: 1, abajo: 0, desde: -2, hasta: 1 },
            puntos: [[-2, 1], [1, 4], [-1, 0]],
          },
          temas: ['area'],
          pistas: [
            r`Primero sacá las dos ecuaciones del gráfico.`,
            r`Parábola con vértice $(-1,0)$: $y=a(x+1)^2$. Usá el punto $(1,4)$ para hallar $a$.`,
            r`Recta por $(-2,1)$ y $(1,4)$: pendiente $1$. Integrá recta menos parábola entre $-2$ y $1$.`,
          ],
          pasos: [
            r`**Parábola:** $y=a(x+1)^2$. Con $(1,4)$: $4=4a\Rightarrow a=1$. Queda $y=(x+1)^2=x^2+2x+1$.`,
            r`**Recta:** $m=\frac{4-1}{1-(-2)}=1$ y $y-1=1\,(x+2)$, o sea $y=x+3$.`,
            r`**Integral** (la recta está arriba):
$$A=\int_{-2}^{1}\big[(x+3)-(x^2+2x+1)\big]dx=\int_{-2}^{1}\left(-x^2-x+2\right)dx$$`,
            r`$$\left[-\frac{x^3}{3}-\frac{x^2}{2}+2x\right]_{-2}^{1}=\frac76-\left(-\frac{10}{3}\right)=\frac{27}{6}$$`,
          ],
          respuesta: r`$$A=\frac92=4{,}5$$`,
        },
      ],
    },
    {
      consigna: 'Resolver y clasificar las ecuaciones diferenciales; encontrar la solución particular:',
      items: [
        {
          label: 'a',
          enunciado: r`$$x\,y'=xy+x^2y+x^4y\qquad y(0)=5$$`,
          temas: ['separables'],
          pistas: [
            r`Mirá el lado derecho: ¿hay algo en común en los tres términos?`,
            r`Sacá factor común $x\,y$: queda $x\,y\,(1+x+x^3)$.`,
            r`Simplificá la $x$ y separá: $\frac{dy}{y}=(1+x+x^3)\,dx$.`,
          ],
          pasos: [
            r`**Clasificación: variables separables.** $x\,y'=x\,y\,(1+x+x^3)\Rightarrow y'=y\,(1+x+x^3)$.`,
            r`**Separamos e integramos:**
$$\frac{dy}{y}=(1+x+x^3)\,dx\ \Rightarrow\ \ln|y|=x+\frac{x^2}{2}+\frac{x^4}{4}+C$$`,
            r`**Despejamos:** $y=K\,e^{x+\frac{x^2}{2}+\frac{x^4}{4}}$. Con $y(0)=5$: $K=5$.`,
          ],
          respuesta: r`$$y=5\,e^{\,x+\frac{x^2}{2}+\frac{x^4}{4}}$$`,
        },
        {
          label: 'b',
          enunciado: r`$$y''+2y'=15y\qquad y(0)=2\qquad y'(0)=-3$$`,
          temas: ['segundo-orden'],
          pistas: [
            r`Pasá todo a un lado para que quede igualado a cero.`,
            r`Polinomio característico de $y''+2y'-15y=0$: $r^2+2r-15=0$.`,
            r`Raíces $3$ y $-5$. La solución es $Ae^{3x}+Be^{-5x}$; armá el sistema con $y(0)$ e $y'(0)$.`,
          ],
          pasos: [
            r`**Clasificación:** lineal de segundo orden, homogénea, a coeficientes constantes. Todo a un lado: $y''+2y'-15y=0$.`,
            r`**Polinomio característico** ($y''\to r^2$, $y'\to r$, $y\to1$):
$$r^2+2r-15=0\Rightarrow r=\frac{-2\pm8}{2}\Rightarrow r_1=3,\ r_2=-5$$`,
            r`**Solución general** (dos raíces reales distintas):
$$y=Ae^{3x}+Be^{-5x}\qquad y'=3Ae^{3x}-5Be^{-5x}$$`,
            r`**Condiciones iniciales:** $A+B=2$ y $3A-5B=-3$. Con $A=2-B$: $6-8B=-3\Rightarrow B=\frac98$, $A=\frac78$.`,
            r`**Verificación:** $y(0)=\frac78+\frac98=2$ ✓ y $y'(0)=\frac{21}{8}-\frac{45}{8}=-3$ ✓.`,
          ],
          respuesta: r`$$y=\frac78e^{3x}+\frac98e^{-5x}$$`,
        },
      ],
    },
  ],
}
