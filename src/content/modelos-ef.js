const r = String.raw

export const modeloE = {
  id: 'modelo-e',
  nombre: 'Modelo E',
  origen: 'practica',
  puntos: [2, 3, 3, 2],
  ejercicios: [
    {
      consigna: 'Calcular las integrales indicando el método utilizado:',
      items: [
        {
          label: 'a',
          enunciado: r`$$\int(2x+1)\,e^{x}\,dx$$`,
          temas: ['partes'],
          pistas: [
            r`Polinomio por exponencial.`,
            r`Por partes con $u=2x+1$ y $dv=e^xdx$.`,
            r`$du=2\,dx$. La integral que queda es $\int2e^xdx$.`,
          ],
          pasos: [
            r`**Por partes:** $u=2x+1$, $du=2dx$; $dv=e^xdx$, $v=e^x$.`,
            r`$$\int(2x+1)e^xdx=(2x+1)e^x-\int2e^xdx=(2x+1)e^x-2e^x$$`,
            r`Sacamos $e^x$ factor común.`,
          ],
          respuesta: r`$$(2x-1)\,e^x+C$$`,
        },
        {
          label: 'b',
          enunciado: r`$$\int\frac{x^3-2x^2+3}{x-2}\,dx$$`,
          temas: ['ruffini'],
          pistas: [
            r`Grado 3 contra grado 1: hay que dividir.`,
            r`Ruffini con $2$. Ojo: falta el término con $x$, poné un $0$.`,
            r`Coeficientes: $1,\ -2,\ 0,\ 3$.`,
          ],
          pasos: [
            r`**Ruffini con $a=2$:**
$$\begin{array}{c|cccc} & 1 & -2 & 0 & 3\\ 2 & & 2 & 0 & 0\\ \hline & 1 & 0 & 0 & \boxed{3}\end{array}$$`,
            r`Cociente $x^2$, resto $3$:
$$\frac{x^3-2x^2+3}{x-2}=x^2+\frac{3}{x-2}$$`,
          ],
          respuesta: r`$$\frac{x^3}{3}+3\ln|x-2|+C$$`,
        },
      ],
    },
    {
      consigna: 'Calcular el área encerrada entre las funciones y graficar el área buscada:',
      items: [
        {
          enunciado: r`$$f(x)=x^2-2x\qquad g(x)=x+4$$`,
          temas: ['area'],
          pistas: [
            r`Igualá: $x^2-2x=x+4$.`,
            r`$x^2-3x-4=0$: cortes en $-1$ y $4$.`,
            r`En $x=0$ la recta vale $4$ y la parábola $0$: arriba va la recta.`,
          ],
          pasos: [
            r`**Cortes:** $x^2-3x-4=0\Rightarrow x=-1,\ x=4$.`,
            r`$$A=\int_{-1}^{4}\big[(x+4)-(x^2-2x)\big]dx=\int_{-1}^{4}(-x^2+3x+4)\,dx$$`,
            r`$$\left[-\frac{x^3}{3}+\frac{3x^2}{2}+4x\right]_{-1}^{4}=\frac{56}{3}+\frac{13}{6}$$`,
          ],
          respuesta: r`$$A=\frac{125}{6}\approx20{,}83$$`,
          graficoSolucion: {
            xmin: -2, xmax: 5, ymin: -2, ymax: 9,
            curvas: [
              { f: (x) => x * x - 2 * x, desde: -1.6, hasta: 4.5, color: 'a', label: 'f' },
              { f: (x) => x + 4, desde: -1.8, hasta: 4.8, color: 'b', label: 'g' },
            ],
            relleno: { arriba: 1, abajo: 0, desde: -1, hasta: 4 },
            puntos: [[-1, 3], [4, 8]],
          },
        },
      ],
    },
    {
      consigna: 'Determinar si la integral es convergente o divergente; si converge, indicar el valor:',
      items: [
        {
          enunciado: r`$$\int_1^{+\infty}\left(\frac{6}{x^3}+2e^{-2x}\right)dx$$`,
          temas: ['impropias'],
          pistas: [
            r`Primitiva: $\int6x^{-3}dx$ y $\int2e^{-2x}dx$.`,
            r`Dan $-\frac{3}{x^2}$ y $-e^{-2x}$.`,
            r`En el infinito los dos tienden a $0$.`,
          ],
          pasos: [
            r`**Primitiva:** $-\frac3{x^2}-e^{-2x}$.`,
            r`$$\lim_{b\to\infty}\left(-\frac{3}{b^2}-e^{-2b}\right)-\left(-3-e^{-2}\right)=0+3+e^{-2}$$`,
          ],
          respuesta: r`Converge: $$3+e^{-2}\approx3{,}135$$`,
        },
      ],
    },
    {
      consigna: 'Resolver y clasificar las ecuaciones diferenciales de primer orden; encontrar la solución particular:',
      items: [
        {
          label: 'a',
          enunciado: r`$$\left(2x\,e^{y}+3x^2\right)dx+\left(x^2e^{y}-1\right)dy=0\qquad y(1)=0$$`,
          temas: ['exactas'],
          pistas: [
            r`Probá si es exacta.`,
            r`$M_y=2xe^y$ y $N_x=2xe^y$.`,
            r`$\int(x^2e^y-1)\,dy=x^2e^y-y+h(x)$.`,
          ],
          pasos: [
            r`**Exacta:** $M_y=2xe^y=N_x$ ✓.`,
            r`$F=x^2e^y-y+h(x)$.`,
            r`$F_x=2xe^y+h'(x)=2xe^y+3x^2\Rightarrow h(x)=x^3$.`,
            r`$x^2e^y-y+x^3=C$. Con $y(1)=0$: $1-0+1=C=2$.`,
          ],
          respuesta: r`$$x^2e^{y}+x^3-y=2$$`,
        },
        {
          label: 'b',
          enunciado: r`$$y\,y'=x\,e^{x}\qquad y(0)=2$$`,
          temas: ['separables', 'partes'],
          pistas: [
            r`Ya está casi separada: $y\,dy=x\,e^x\,dx$.`,
            r`La izquierda da $\frac{y^2}{2}$. La derecha es por partes.`,
            r`$\int xe^xdx=e^x(x-1)$.`,
          ],
          pasos: [
            r`**Separables:** $y\,dy=x\,e^xdx$.`,
            r`$\frac{y^2}{2}=e^x(x-1)+C$ (la derecha, por partes con $u=x$).`,
            r`Con $y(0)=2$: $2=-1+C\Rightarrow C=3$. Despejamos con raíz positiva porque $y(0)>0$.`,
          ],
          respuesta: r`$$y=\sqrt{2e^x(x-1)+6}$$`,
        },
      ],
    },
  ],
}

export const modeloF = {
  id: 'modelo-f',
  nombre: 'Modelo F',
  origen: 'practica',
  puntos: [3, 2, 2, 3],
  ejercicios: [
    {
      consigna: 'Calcular las integrales indicando el método utilizado:',
      items: [
        {
          label: 'a',
          enunciado: r`$$\int\frac{e^{x}}{\left(e^{x}+1\right)^3}\,dx$$`,
          temas: ['sustitucion'],
          pistas: [
            r`¿Qué está elevado al cubo? ¿Su derivada aparece?`,
            r`$t=e^x+1$, $dt=e^xdx$.`,
            r`Queda $\int t^{-3}dt$.`,
          ],
          pasos: [
            r`**Sustitución:** $t=e^x+1$, $dt=e^xdx$.`,
            r`$$\int t^{-3}dt=\frac{t^{-2}}{-2}=-\frac{1}{2t^2}$$`,
          ],
          respuesta: r`$$-\frac{1}{2\,(e^x+1)^2}+C$$`,
        },
        {
          label: 'b',
          enunciado: r`$$\int\frac{x+5}{x^2+x-2}\,dx$$`,
          temas: ['fracciones'],
          pistas: [
            r`Fracciones simples: factorizá el denominador.`,
            r`$x^2+x-2=(x-1)(x+2)$.`,
            r`$x+5=A(x+2)+B(x-1)$: reemplazá $x=1$ y $x=-2$.`,
          ],
          pasos: [
            r`$x^2+x-2=(x-1)(x+2)$.`,
            r`$x=1$: $6=3A\Rightarrow A=2$.
$x=-2$: $3=-3B\Rightarrow B=-1$.`,
          ],
          respuesta: r`$$2\ln|x-1|-\ln|x+2|+C$$`,
        },
      ],
    },
    {
      consigna: 'Analizar la convergencia de la integral; si converge, indicar el valor:',
      items: [
        {
          enunciado: r`$$\int_1^{+\infty}\frac{x}{x^2+1}\,dx$$`,
          temas: ['impropias', 'sustitucion'],
          pistas: [
            r`La derivada de $x^2+1$ es $2x$: casi está arriba.`,
            r`Primitiva: $\frac12\ln(x^2+1)$.`,
            r`¿Qué hace $\ln(b^2+1)$ cuando $b\to\infty$?`,
          ],
          pasos: [
            r`**Primitiva:** $t=x^2+1$, $dt=2xdx$: $\frac12\int\frac{dt}{t}=\frac12\ln(x^2+1)$.`,
            r`$$\lim_{b\to\infty}\frac12\ln(b^2+1)-\frac12\ln2=+\infty$$`,
            r`**Intuición:** para $x$ grande, $\frac{x}{x^2+1}\approx\frac1x$, que diverge.`,
          ],
          respuesta: r`**Diverge.**`,
        },
      ],
    },
    {
      consigna: 'Calcular el área sombreada:',
      items: [
        {
          enunciado: r`Los puntos marcados son $(0,4)$, $(4,4)$ y el vértice de la parábola $(2,0)$.`,
          grafico: {
            xmin: -1, xmax: 5, ymin: -1, ymax: 5,
            curvas: [
              { f: (x) => (x - 2) ** 2, desde: -0.2, hasta: 4.2, color: 'ink' },
              { f: () => 4, desde: -0.6, hasta: 4.6, color: 'ink' },
            ],
            relleno: { arriba: 1, abajo: 0, desde: 0, hasta: 4 },
            puntos: [[0, 4], [4, 4], [2, 0]],
          },
          temas: ['area'],
          pistas: [
            r`La recta pasa por dos puntos con la misma altura: ¿qué recta es?`,
            r`Es horizontal: $y=4$. La parábola es $y=(x-2)^2$.`,
            r`Integrá $4-(x-2)^2$ entre $0$ y $4$.`,
          ],
          pasos: [
            r`**Parábola:** $y=a(x-2)^2$ con $(0,4)$: $a=1$.`,
            r`**Recta:** $y=4$.`,
            r`$$A=\int_0^4\big[4-(x^2-4x+4)\big]dx=\int_0^4(-x^2+4x)\,dx=-\frac{64}{3}+32$$`,
          ],
          respuesta: r`$$A=\frac{32}{3}\approx10{,}67$$`,
        },
      ],
    },
    {
      consigna: 'Resolver y clasificar las ecuaciones diferenciales; encontrar la solución particular:',
      items: [
        {
          label: 'a',
          enunciado: r`$$y'-\frac{y}{x}=x^2\qquad y(1)=3$$`,
          temas: ['lineal'],
          pistas: [
            r`Forma $y'+P(x)\,y=Q(x)$, con $P=-\frac1x$.`,
            r`$\mu=e^{-\ln x}=\frac1x$.`,
            r`Multiplicando: $\left(\frac yx\right)'=x$.`,
          ],
          pasos: [
            r`**Lineal:** $P=-\frac1x$, $Q=x^2$. $\mu=e^{-\ln x}=\frac1x$.`,
            r`$$\frac{y'}{x}-\frac{y}{x^2}=x\Rightarrow\left(\frac{y}{x}\right)'=x\Rightarrow\frac yx=\frac{x^2}{2}+C$$`,
            r`$y=\frac{x^3}{2}+Cx$. Con $y(1)=3$: $C=\frac52$.`,
          ],
          respuesta: r`$$y=\frac{x^3}{2}+\frac{5x}{2}$$`,
        },
        {
          label: 'b',
          enunciado: r`$$y''+2y'+5y=0\qquad y(0)=1\qquad y'(0)=1$$`,
          temas: ['segundo-orden'],
          pistas: [
            r`Polinomio: $r^2+2r+5=0$. Mirá el discriminante.`,
            r`$4-20=-16<0$: raíces complejas $-1\pm2i$.`,
            r`$y=e^{-x}(A\cos2x+B\sin2x)$. En $x=0$: $\cos0=1$, $\sin0=0$.`,
          ],
          pasos: [
            r`**Polinomio:** $r=\frac{-2\pm\sqrt{-16}}{2}=-1\pm2i$. Entonces $\alpha=-1$, $\beta=2$.`,
            r`$$y=e^{-x}\big(A\cos2x+B\sin2x\big)$$`,
            r`$y'=-e^{-x}(A\cos2x+B\sin2x)+e^{-x}(-2A\sin2x+2B\cos2x)$.`,
            r`$y(0)=A=1$; $y'(0)=-A+2B=1\Rightarrow B=1$.`,
          ],
          respuesta: r`$$y=e^{-x}\big(\cos(2x)+\sin(2x)\big)$$`,
        },
      ],
    },
  ],
}
