const r = String.raw

export const modeloC = {
  id: 'modelo-c',
  nombre: 'Modelo C',
  origen: 'practica',
  puntos: [2, 3, 3, 2],
  ejercicios: [
    {
      consigna: 'Calcular las integrales indicando el método utilizado:',
      items: [
        {
          label: 'a',
          enunciado: r`$$\int x^2e^{x}\,dx$$`,
          temas: ['partes'],
          pistas: [
            r`Polinomio por exponencial: por partes con $u=x^2$.`,
            r`Después de la primera vez queda $\int2x\,e^xdx$: sigue siendo un producto.`,
            r`Aplicá partes otra vez con $u=2x$. Cuidado con el signo menos delante.`,
          ],
          pasos: [
            r`**Primera vez:** $u=x^2$, $du=2x\,dx$; $dv=e^xdx$, $v=e^x$.
$$\int x^2e^xdx=x^2e^x-\int2x\,e^xdx$$`,
            r`**Segunda vez:** $u=2x$, $du=2dx$; $v=e^x$.
$$\int2xe^xdx=2xe^x-2e^x$$`,
            r`$$x^2e^x-(2xe^x-2e^x)=e^x(x^2-2x+2)$$`,
          ],
          respuesta: r`$$e^x\left(x^2-2x+2\right)+C$$`,
        },
        {
          label: 'b',
          enunciado: r`$$\int\frac{x+7}{x^2+x-6}\,dx$$`,
          temas: ['fracciones'],
          pistas: [
            r`Grado 1 contra grado 2: fracciones simples.`,
            r`Raíces de $x^2+x-6$: $2$ y $-3$.`,
            r`$x+7=A(x+3)+B(x-2)$: reemplazá $x=2$ y $x=-3$.`,
          ],
          pasos: [
            r`$x^2+x-6=(x-2)(x+3)$.`,
            r`$$x+7=A(x+3)+B(x-2)$$`,
            r`$x=2$: $9=5A\Rightarrow A=\frac95$.
$x=-3$: $4=-5B\Rightarrow B=-\frac45$.`,
          ],
          respuesta: r`$$\frac95\ln|x-2|-\frac45\ln|x+3|+C$$`,
        },
      ],
    },
    {
      consigna: 'Calcular el área encerrada entre las funciones y graficar el área buscada:',
      items: [
        {
          enunciado: r`$$f(x)=x^2-4\qquad g(x)=2x-1$$`,
          temas: ['area'],
          pistas: [
            r`Igualá la parábola y la recta.`,
            r`$x^2-2x-3=0$: cortes en $-1$ y $3$.`,
            r`En $x=0$, la recta vale $-1$ y la parábola $-4$: arriba va la recta.`,
          ],
          pasos: [
            r`**Cortes:** $x^2-4=2x-1\Rightarrow x^2-2x-3=0\Rightarrow x=-1,\ x=3$.`,
            r`$$A=\int_{-1}^{3}\big[(2x-1)-(x^2-4)\big]dx=\int_{-1}^{3}(-x^2+2x+3)\,dx$$`,
            r`$$\left[-\frac{x^3}{3}+x^2+3x\right]_{-1}^{3}=9-\left(-\frac53\right)$$`,
          ],
          respuesta: r`$$A=\frac{32}{3}\approx10{,}67$$`,
          graficoSolucion: {
            xmin: -2.5, xmax: 4, ymin: -5, ymax: 7,
            curvas: [
              { f: (x) => x * x - 4, desde: -2.4, hasta: 3.6, color: 'a', label: 'f' },
              { f: (x) => 2 * x - 1, desde: -2.4, hasta: 3.9, color: 'b', label: 'g' },
            ],
            relleno: { arriba: 1, abajo: 0, desde: -1, hasta: 3 },
            puntos: [[-1, -3], [3, 5]],
          },
        },
      ],
    },
    {
      consigna: 'Determinar si la integral es convergente o divergente; si converge, indicar el valor:',
      items: [
        {
          enunciado: r`$$\int_1^{+\infty}\left(\frac{2}{x}+3e^{-x}\right)dx$$`,
          temas: ['impropias'],
          pistas: [
            r`¿Cuál es la primitiva de $\frac2x$?`,
            r`Es $2\ln x$. ¿Qué pasa con $\ln b$ cuando $b\to\infty$?`,
            r`Con que una parte diverja, la integral entera diverge.`,
          ],
          pasos: [
            r`**Primitiva:** $2\ln x-3e^{-x}$.`,
            r`$$\lim_{b\to\infty}\left(2\ln b-3e^{-b}\right)-\left(0-3e^{-1}\right)=+\infty$$`,
            r`La parte de $3e^{-x}$ converge, pero $\int_1^\infty\frac1x\,dx$ diverge ($p=1$).`,
          ],
          respuesta: r`**Diverge.**`,
        },
      ],
    },
    {
      consigna: 'Resolver y clasificar las ecuaciones diferenciales de primer orden; encontrar la solución particular:',
      items: [
        {
          label: 'a',
          enunciado: r`$$\left(3x^2y+2\right)dx+\left(x^3+2y\right)dy=0\qquad y(0)=2$$`,
          temas: ['exactas'],
          pistas: [
            r`Forma $M\,dx+N\,dy$: probá si es exacta.`,
            r`$M_y=3x^2$ y $N_x=3x^2$.`,
            r`Integrá $N$ en $y$: $x^3y+y^2+h(x)$, y buscá $h$.`,
          ],
          pasos: [
            r`**Exacta:** $M_y=3x^2=N_x$ ✓.`,
            r`$F=\int(x^3+2y)\,dy=x^3y+y^2+h(x)$.`,
            r`$F_x=3x^2y+h'(x)=3x^2y+2\Rightarrow h(x)=2x$.`,
            r`$x^3y+y^2+2x=C$. Con $y(0)=2$: $C=4$.`,
          ],
          respuesta: r`$$x^3y+y^2+2x=4$$`,
        },
        {
          label: 'b',
          enunciado: r`$$y'=2x\left(y^2+1\right)\qquad y(0)=1$$`,
          temas: ['separables'],
          pistas: [
            r`Ya está como producto de algo con $x$ por algo con $y$.`,
            r`$\frac{dy}{y^2+1}=2x\,dx$.`,
            r`$\int\frac{1}{1+y^2}dy=\arctan y$. Y $\arctan(1)=\frac\pi4$.`,
          ],
          pasos: [
            r`**Separables:** $\frac{dy}{y^2+1}=2x\,dx$.`,
            r`**Integramos:** $\arctan y=x^2+C$.`,
            r`Con $y(0)=1$: $\frac\pi4=C$. Aplicamos tangente a los dos lados.`,
          ],
          respuesta: r`$$y=\tan\left(x^2+\frac\pi4\right)$$`,
        },
      ],
    },
  ],
}

export const modeloD = {
  id: 'modelo-d',
  nombre: 'Modelo D',
  origen: 'practica',
  puntos: [3, 2, 2, 3],
  ejercicios: [
    {
      consigna: 'Calcular las integrales indicando el método utilizado:',
      items: [
        {
          label: 'a',
          enunciado: r`$$\int\frac{\ln(x)^2}{x}\,dx$$`,
          temas: ['sustitucion'],
          pistas: [
            r`¿Cuál es la derivada de $\ln x$? ¿Aparece en la integral?`,
            r`$\frac1x$ está en la integral. Probá $t=\ln x$.`,
            r`Queda $\int t^2\,dt$.`,
          ],
          pasos: [
            r`**Sustitución:** $t=\ln x\Rightarrow dt=\frac1xdx$.`,
            r`$$\int t^2\,dt=\frac{t^3}{3}+C$$`,
          ],
          respuesta: r`$$\frac{\ln(x)^3}{3}+C$$`,
        },
        {
          label: 'b',
          enunciado: r`$$\int\frac{3x^2+2x-4}{x^3-4x}\,dx$$`,
          temas: ['fracciones'],
          pistas: [
            r`Grado 2 contra grado 3: fracciones simples.`,
            r`$x^3-4x=x(x-2)(x+2)$.`,
            r`Reemplazá $x=0$, $x=2$ y $x=-2$.`,
          ],
          pasos: [
            r`$x^3-4x=x(x^2-4)=x(x-2)(x+2)$.`,
            r`$$3x^2+2x-4=A(x-2)(x+2)+B\,x(x+2)+D\,x(x-2)$$`,
            r`$x=0$: $-4=-4A\Rightarrow A=1$.
$x=2$: $12=8B\Rightarrow B=\frac32$.
$x=-2$: $4=8D\Rightarrow D=\frac12$.`,
          ],
          respuesta: r`$$\ln|x|+\frac32\ln|x-2|+\frac12\ln|x+2|+C$$`,
        },
      ],
    },
    {
      consigna: 'Analizar la convergencia de la integral; si converge, indicar el valor:',
      items: [
        {
          enunciado: r`$$\int_0^{+\infty}\frac{2x}{\left(x^2+1\right)^2}\,dx$$`,
          temas: ['impropias', 'sustitucion'],
          pistas: [
            r`Para la primitiva: ¿la derivada de $x^2+1$ aparece arriba?`,
            r`Con $t=x^2+1$ queda $\int\frac{dt}{t^2}=-\frac1t$.`,
            r`Evaluá $-\frac{1}{x^2+1}$ entre $0$ y $b$.`,
          ],
          pasos: [
            r`**Primitiva:** $t=x^2+1$, $dt=2x\,dx$: $\int t^{-2}dt=-\frac1t=-\frac{1}{x^2+1}$.`,
            r`$$\lim_{b\to\infty}\left(-\frac{1}{b^2+1}\right)-(-1)=0+1$$`,
          ],
          respuesta: r`Converge: $$1$$`,
        },
      ],
    },
    {
      consigna: 'Calcular el área sombreada:',
      items: [
        {
          enunciado: r`Los puntos marcados son $(-2,0)$, $(1,3)$ y el vértice de la parábola $(0,4)$.`,
          grafico: {
            xmin: -3, xmax: 2.5, ymin: -1, ymax: 5,
            curvas: [
              { f: (x) => -x * x + 4, desde: -2.3, hasta: 1.6, color: 'ink' },
              { f: (x) => x + 2, desde: -2.6, hasta: 1.8, color: 'ink' },
            ],
            relleno: { arriba: 0, abajo: 1, desde: -2, hasta: 1 },
            puntos: [[-2, 0], [1, 3], [0, 4]],
          },
          temas: ['area'],
          pistas: [
            r`La parábola tiene vértice $(0,4)$ y es "triste" (abre hacia abajo).`,
            r`$y=-x^2+4$. La recta por $(-2,0)$ y $(1,3)$ es $y=x+2$.`,
            r`Acá la **parábola** va arriba. Integrá entre $-2$ y $1$.`,
          ],
          pasos: [
            r`**Parábola:** $y=ax^2+4$ con $(-2,0)$: $0=4a+4\Rightarrow a=-1$.`,
            r`**Recta:** $m=\frac{3-0}{1+2}=1$: $y=x+2$.`,
            r`$$A=\int_{-2}^{1}\big[(-x^2+4)-(x+2)\big]dx=\int_{-2}^{1}(-x^2-x+2)\,dx=\frac76+\frac{10}{3}$$`,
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
          enunciado: r`$$x\,y'=2xy+x^3y\qquad y(0)=4$$`,
          temas: ['separables'],
          pistas: [
            r`Factor común a la derecha.`,
            r`$x\,y\,(2+x^2)$: simplificá la $x$.`,
            r`$\frac{dy}{y}=(2+x^2)\,dx$.`,
          ],
          pasos: [
            r`**Separables:** $y'=y(2+x^2)\Rightarrow\frac{dy}{y}=(2+x^2)\,dx$.`,
            r`$\ln|y|=2x+\frac{x^3}{3}+C\Rightarrow y=K\,e^{2x+x^3/3}$.`,
            r`Con $y(0)=4$: $K=4$.`,
          ],
          respuesta: r`$$y=4\,e^{\,2x+\frac{x^3}{3}}$$`,
        },
        {
          label: 'b',
          enunciado: r`$$y''+4y=4y'\qquad y(0)=1\qquad y'(0)=5$$`,
          temas: ['segundo-orden'],
          pistas: [
            r`Ordená: $y''-4y'+4y=0$.`,
            r`$r^2-4r+4=(r-2)^2$: raíz doble.`,
            r`Con raíz doble: $y=(A+Bx)e^{2x}$. Para $y'$ usá la regla del producto.`,
          ],
          pasos: [
            r`$y''-4y'+4y=0$. **Polinomio:** $(r-2)^2=0\Rightarrow r=2$ doble.`,
            r`$$y=(A+Bx)e^{2x}\qquad y'=Be^{2x}+2(A+Bx)e^{2x}$$`,
            r`$y(0)=A=1$; $y'(0)=B+2A=5\Rightarrow B=3$.`,
          ],
          respuesta: r`$$y=(1+3x)\,e^{2x}$$`,
        },
      ],
    },
  ],
}
