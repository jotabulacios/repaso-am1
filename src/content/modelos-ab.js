const r = String.raw

export const modeloA = {
  id: 'modelo-a',
  nombre: 'Modelo A',
  origen: 'practica',
  puntos: [2, 3, 3, 2],
  ejercicios: [
    {
      consigna: 'Calcular las integrales indicando el método utilizado:',
      items: [
        {
          label: 'a',
          enunciado: r`$$\int x\cos(3x)\,dx$$`,
          temas: ['partes'],
          pistas: [
            r`Polinomio por trigonométrica: ¿qué método usás?`,
            r`Por partes. Con LIATE: $u=x$ (algebraica) y $dv=\cos(3x)\,dx$.`,
            r`$\int\cos(3x)\,dx=\frac{\sin(3x)}{3}$ y $\int\sin(3x)\,dx=-\frac{\cos(3x)}{3}$. Cuidado con los signos.`,
          ],
          pasos: [
            r`**Por partes:** $u=x\Rightarrow du=dx$; $\ dv=\cos(3x)\,dx\Rightarrow v=\frac{\sin(3x)}{3}$.`,
            r`$$\int x\cos(3x)\,dx=\frac{x\sin(3x)}{3}-\frac13\int\sin(3x)\,dx$$`,
            r`$-\frac13\int\sin(3x)\,dx=-\frac13\cdot\left(-\frac{\cos(3x)}{3}\right)=+\frac{\cos(3x)}{9}$.`,
          ],
          respuesta: r`$$\frac{x\sin(3x)}{3}+\frac{\cos(3x)}{9}+C$$`,
        },
        {
          label: 'b',
          enunciado: r`$$\int\frac{x^3+2x^2+1}{x+1}\,dx$$`,
          temas: ['ruffini'],
          pistas: [
            r`Grado 3 arriba, grado 1 abajo: primero hay que dividir.`,
            r`El divisor es $x+1=x-(-1)$, así que Ruffini va con $-1$.`,
            r`Coeficientes completos: $1,\ 2,\ 0,\ 1$ (falta el término con $x$).`,
          ],
          pasos: [
            r`**Ruffini con $a=-1$:**
$$\begin{array}{c|cccc} & 1 & 2 & 0 & 1\\ -1 & & -1 & -1 & 1\\ \hline & 1 & 1 & -1 & \boxed{2}\end{array}$$`,
            r`Cociente $x^2+x-1$, resto $2$:
$$\frac{x^3+2x^2+1}{x+1}=x^2+x-1+\frac{2}{x+1}$$`,
            r`Integramos término a término.`,
          ],
          respuesta: r`$$\frac{x^3}{3}+\frac{x^2}{2}-x+2\ln|x+1|+C$$`,
        },
      ],
    },
    {
      consigna: 'Calcular el área encerrada entre las funciones y graficar el área buscada:',
      items: [
        {
          enunciado: r`$$f(x)=x^2-2x-3\qquad g(x)=-x^2+2x+3$$`,
          temas: ['area'],
          pistas: [
            r`Igualá $f$ y $g$ para encontrar los cortes.`,
            r`Queda $x^2-2x-3=0$: $x=-1$ y $x=3$.`,
            r`En $x=0$: $f=-3$ y $g=3$, así que $g$ va arriba.`,
          ],
          pasos: [
            r`**Cortes:** $2x^2-4x-6=0\Rightarrow x^2-2x-3=0\Rightarrow x=-1,\ x=3$.`,
            r`**Arriba:** $g$ (en $x=0$ vale $3$ contra $-3$).`,
            r`$$A=\int_{-1}^{3}\left(-2x^2+4x+6\right)dx=\left[-\frac{2x^3}{3}+2x^2+6x\right]_{-1}^{3}=18-\left(-\frac{10}{3}\right)$$`,
          ],
          respuesta: r`$$A=\frac{64}{3}\approx21{,}33$$`,
          graficoSolucion: {
            xmin: -2, xmax: 4, ymin: -5, ymax: 5.5,
            curvas: [
              { f: (x) => x * x - 2 * x - 3, desde: -1.8, hasta: 3.8, color: 'a', label: 'f' },
              { f: (x) => -x * x + 2 * x + 3, desde: -1.8, hasta: 3.8, color: 'b', label: 'g' },
            ],
            relleno: { arriba: 1, abajo: 0, desde: -1, hasta: 3 },
            puntos: [[-1, 0], [3, 0]],
          },
        },
      ],
    },
    {
      consigna: 'Determinar si la integral es convergente o divergente; si converge, indicar el valor:',
      items: [
        {
          enunciado: r`$$\int_2^{+\infty}\left(\frac{3}{x^3}+e^{-2x}\right)dx$$`,
          temas: ['impropias'],
          pistas: [
            r`Reemplazá el $\infty$ por $b$ y tomá el límite.`,
            r`$\int3x^{-3}dx=-\frac{3}{2x^2}$ y $\int e^{-2x}dx=-\frac{e^{-2x}}{2}$.`,
            r`Los dos términos tienden a $0$ cuando $b\to\infty$. Solo queda restar lo que da en $x=2$.`,
          ],
          pasos: [
            r`**Primitiva:** $-\frac{3}{2x^2}-\frac{e^{-2x}}{2}$.`,
            r`$$\lim_{b\to\infty}\left[-\frac{3}{2x^2}-\frac{e^{-2x}}{2}\right]_2^b=0-\left(-\frac38-\frac{e^{-4}}{2}\right)$$`,
          ],
          respuesta: r`Converge: $$\frac38+\frac{e^{-4}}{2}\approx0{,}384$$`,
        },
      ],
    },
    {
      consigna: 'Resolver y clasificar las ecuaciones diferenciales de primer orden; encontrar la solución particular:',
      items: [
        {
          label: 'a',
          enunciado: r`$$\left(2xy+e^x\right)dx+\left(x^2+3y^2\right)dy=0\qquad y(0)=1$$`,
          temas: ['exactas'],
          pistas: [
            r`Forma $M\,dx+N\,dy=0$: probá si es exacta.`,
            r`$M_y=2x$ y $N_x=2x$: es exacta.`,
            r`Integrá $N$ en $y$: $x^2y+y^3+h(x)$. Después derivá en $x$ e igualá a $M$.`,
          ],
          pasos: [
            r`**Exacta:** $M=2xy+e^x$, $N=x^2+3y^2$. $M_y=2x=N_x$ ✓.`,
            r`$F=\int(x^2+3y^2)\,dy=x^2y+y^3+h(x)$.`,
            r`$F_x=2xy+h'(x)=2xy+e^x\Rightarrow h'(x)=e^x\Rightarrow h(x)=e^x$.`,
            r`$x^2y+y^3+e^x=C$. Con $y(0)=1$: $0+1+1=C=2$.`,
          ],
          respuesta: r`$$x^2y+y^3+e^x=2$$`,
        },
        {
          label: 'b',
          enunciado: r`$$\frac{y'}{3x^2}=e^{\,x^3+y}\qquad y(0)=0$$`,
          temas: ['separables'],
          pistas: [
            r`Partí la exponencial: $e^{x^3+y}=e^{x^3}\cdot e^{y}$.`,
            r`Separá: $e^{-y}\,dy=3x^2e^{x^3}dx$.`,
            r`La derecha sale con $t=x^3$. Usá la condición inicial antes de despejar.`,
          ],
          pasos: [
            r`**Separables:** $\frac{dy}{dx}=3x^2e^{x^3}e^{y}\Rightarrow e^{-y}dy=3x^2e^{x^3}dx$.`,
            r`**Integramos:** $-e^{-y}=e^{x^3}+C$.`,
            r`Con $y(0)=0$: $-1=1+C\Rightarrow C=-2$. Entonces $e^{-y}=2-e^{x^3}$.`,
            r`Aplicamos $\ln$ y cambiamos el signo.`,
          ],
          respuesta: r`$$y=-\ln\left(2-e^{x^3}\right)$$`,
        },
      ],
    },
  ],
}

export const modeloB = {
  id: 'modelo-b',
  nombre: 'Modelo B',
  origen: 'practica',
  puntos: [3, 2, 2, 3],
  ejercicios: [
    {
      consigna: 'Calcular las integrales indicando el método utilizado:',
      items: [
        {
          label: 'a',
          enunciado: r`$$\int x^2\left(x^3+1\right)^5dx$$`,
          temas: ['sustitucion'],
          pistas: [
            r`¿Qué hay "adentro" de la potencia? ¿Su derivada aparece afuera?`,
            r`$t=x^3+1$ tiene derivada $3x^2$, y afuera hay $x^2$.`,
            r`$x^2dx=\frac{dt}{3}$. Queda $\frac13\int t^5\,dt$.`,
          ],
          pasos: [
            r`**Sustitución:** $t=x^3+1\Rightarrow dt=3x^2dx\Rightarrow x^2dx=\frac{dt}{3}$.`,
            r`$$\int t^5\frac{dt}{3}=\frac13\cdot\frac{t^6}{6}=\frac{t^6}{18}$$`,
          ],
          respuesta: r`$$\frac{(x^3+1)^6}{18}+C$$`,
        },
        {
          label: 'b',
          enunciado: r`$$\int\frac{5x+3}{x^3+2x^2-3x}\,dx$$`,
          temas: ['fracciones'],
          pistas: [
            r`Grado menor arriba: fracciones simples.`,
            r`Sacá $x$ factor común: $x(x^2+2x-3)=x(x+3)(x-1)$.`,
            r`Reemplazá $x=0$, $x=-3$ y $x=1$ en $5x+3=A(x+3)(x-1)+Bx(x-1)+Dx(x+3)$.`,
          ],
          pasos: [
            r`**Factorizamos:** $x^3+2x^2-3x=x(x+3)(x-1)$.`,
            r`$$5x+3=A(x+3)(x-1)+B\,x(x-1)+D\,x(x+3)$$`,
            r`$x=0$: $3=-3A\Rightarrow A=-1$.
$x=-3$: $-12=12B\Rightarrow B=-1$.
$x=1$: $8=4D\Rightarrow D=2$.`,
          ],
          respuesta: r`$$-\ln|x|-\ln|x+3|+2\ln|x-1|+C$$`,
        },
      ],
    },
    {
      consigna: 'Analizar la convergencia de la integral; si converge, indicar el valor:',
      items: [
        {
          enunciado: r`$$\int_1^{+\infty}\frac{\ln(x)}{x^2}\,dx$$`,
          temas: ['impropias', 'partes'],
          pistas: [
            r`La primitiva sale por partes. ¿Quién es $u$ según LIATE?`,
            r`$u=\ln x$ y $dv=x^{-2}dx$, con $v=-\frac1x$.`,
            r`Primitiva: $-\frac{\ln x}{x}-\frac1x$. Para $\frac{\ln b}{b}$ usá L'Hôpital.`,
          ],
          pasos: [
            r`**Por partes:** $u=\ln x$, $du=\frac1xdx$; $dv=x^{-2}dx$, $v=-\frac1x$.
$$\int\frac{\ln x}{x^2}dx=-\frac{\ln x}{x}+\int\frac{1}{x^2}dx=-\frac{\ln x}{x}-\frac1x$$`,
            r`$$\lim_{b\to\infty}\left(-\frac{\ln b}{b}-\frac1b\right)-(0-1)$$`,
            r`**L'Hôpital:** $\frac{\ln b}{b}\to\frac{1/b}{1}\to0$. Queda $0+1$.`,
          ],
          respuesta: r`Converge: $$1$$`,
        },
      ],
    },
    {
      consigna: 'Calcular el área sombreada:',
      items: [
        {
          enunciado: r`Los puntos marcados son $(0,1)$, $(3,4)$ y el vértice de la parábola $(1,0)$.`,
          grafico: {
            xmin: -1.5, xmax: 4.5, ymin: -1, ymax: 5,
            curvas: [
              { f: (x) => (x - 1) ** 2, desde: -0.6, hasta: 3.2, color: 'ink' },
              { f: (x) => x + 1, desde: -0.6, hasta: 3.6, color: 'ink' },
            ],
            relleno: { arriba: 1, abajo: 0, desde: 0, hasta: 3 },
            puntos: [[0, 1], [3, 4], [1, 0]],
          },
          temas: ['area'],
          pistas: [
            r`Sacá la ecuación de la parábola usando el vértice.`,
            r`Parábola $y=(x-1)^2$. Recta por $(0,1)$ y $(3,4)$: $y=x+1$.`,
            r`Integrá recta menos parábola entre $0$ y $3$.`,
          ],
          pasos: [
            r`**Parábola:** $y=a(x-1)^2$ con $(0,1)$: $a=1$.`,
            r`**Recta:** $m=\frac{4-1}{3-0}=1$, ordenada al origen $1$: $y=x+1$.`,
            r`$$A=\int_0^3\big[(x+1)-(x-1)^2\big]dx=\int_0^3(3x-x^2)\,dx=\frac{27}{2}-9$$`,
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
          enunciado: r`$$y'+\frac{2y}{x}=x^2\qquad y(1)=1$$`,
          temas: ['lineal'],
          pistas: [
            r`Tiene la forma $y'+P(x)\,y=Q(x)$. ¿Cómo se llama?`,
            r`Lineal de primer orden con $P=\frac2x$. Factor integrante: $e^{\int\frac2xdx}$.`,
            r`$\mu=x^2$. Multiplicando queda $(x^2y)'=x^4$.`,
          ],
          pasos: [
            r`**Lineal:** $P(x)=\frac2x$, $Q(x)=x^2$.`,
            r`**Factor integrante:** $\mu=e^{2\ln x}=x^2$.`,
            r`$$x^2y'+2xy=x^4\Rightarrow(x^2y)'=x^4\Rightarrow x^2y=\frac{x^5}{5}+C$$`,
            r`Con $y(1)=1$: $1=\frac15+C\Rightarrow C=\frac45$. Dividimos por $x^2$.`,
          ],
          respuesta: r`$$y=\frac{x^3}{5}+\frac{4}{5x^2}$$`,
        },
        {
          label: 'b',
          enunciado: r`$$y''-y'=6y\qquad y(0)=1\qquad y'(0)=8$$`,
          temas: ['segundo-orden'],
          pistas: [
            r`Pasá el $6y$ a la izquierda.`,
            r`Polinomio: $r^2-r-6=0$.`,
            r`Raíces $3$ y $-2$. Armá $A+B=1$ y $3A-2B=8$.`,
          ],
          pasos: [
            r`$y''-y'-6y=0$. **Polinomio:** $r^2-r-6=0\Rightarrow r=\frac{1\pm5}{2}$: $r_1=3$, $r_2=-2$.`,
            r`$$y=Ae^{3x}+Be^{-2x}\qquad y'=3Ae^{3x}-2Be^{-2x}$$`,
            r`$A+B=1$ y $3A-2B=8$. Con $A=1-B$: $3-5B=8\Rightarrow B=-1$, $A=2$.`,
          ],
          respuesta: r`$$y=2e^{3x}-e^{-2x}$$`,
        },
      ],
    },
  ],
}
