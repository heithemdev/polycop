# Chapitre 2 : équations non linéaires

Cours manuscrit remis au propre. Les calculs ont été revérifiés.

## 1. Le problème

Résoudre $f(x) = 0$, c'est trouver les valeurs de $x$ qui annulent $f$. Trois façons :
- **analytique** : isoler $x$ par le calcul ;
- **graphique** : lire où la courbe coupe l'axe des $x$ ;
- **numérique** : dichotomie, point fixe, Newton, sécante, quand le calcul exact est impossible.

### Démarche

1. **Séparer les racines** : trouver des intervalles $[a, b]$ contenant **une seule** racine.
2. **Approcher** la racine avec une méthode numérique et une précision $\varepsilon$ donnée.

### Existence et unicité

- **Existence** (théorème des valeurs intermédiaires) : si $f$ est continue sur $[a,b]$ et $f(a) \cdot f(b) < 0$, il existe $c \in\, ]a,b[$ tel que $f(c) = 0$.
- **Unicité** : $f$ est strictement monotone sur $[a,b]$. Il suffit que $f'(x) \ne 0$ sur $[a,b]$.

## 2. Dichotomie (bissection)

On coupe l'intervalle en deux et on garde la moitié qui contient la racine.

1. Vérifier l'existence et l'unicité sur $[a, b]$.
2. Calculer le milieu $x_0 = \dfrac{a+b}{2}$, puis $f(x_0)$.
3. Si $f(x_0) = 0$ : arrêt. Si $f(a) \cdot f(x_0) < 0$ : $b \leftarrow x_0$. Sinon : $a \leftarrow x_0$.
4. Recommencer jusqu'à $|b - a| < \varepsilon$. La racine approchée est le milieu du dernier intervalle.

**Nombre de divisions nécessaires** :

$$n \ge \frac{\ln\left(\dfrac{b-a}{2\varepsilon}\right)}{\ln 2}, \quad n \text{ entier}$$

Il ne dépend que de la longueur de l'intervalle et de $\varepsilon$. La méthode converge **toujours**, mais **lentement**.

::: exemple ln(x) − x² + 2 = 0 sur [0,1 ; 0,5], ε = 0,01
$n \ge \dfrac{\ln(0{,}4 / 0{,}02)}{\ln 2} = 4{,}32$, donc $n = 5$.

| $i$ | $a$ | $x_0$ | $b$ | $f(a)$ | $f(x_0)$ |
|---|---|---|---|---|---|
| 0 | 0,1 | 0,3 | 0,5 | − | + |
| 1 | 0,1 | 0,2 | 0,3 | − | + |
| 2 | 0,1 | 0,15 | 0,2 | − | + |
| 3 | 0,1 | 0,125 | 0,15 | − | − |
| 4 | 0,125 | 0,1375 | 0,15 | − | − |
| 5 | 0,1375 | **0,14375** | 0,15 | − | + |

La racine est $x \simeq 0{,}14$ (valeur précise : 0,1379).
:::

## 3. Méthode du point fixe

**Point fixe** : $c$ est un point fixe de $g$ si $g(c) = c$. C'est l'intersection de la courbe de $g$ avec la droite $y = x$.

On transforme $f(x) = 0$ en $x = g(x)$, avec $g$ continue. Par exemple $\ln x + x^2 - 2 = 0$ donne $x = \sqrt{2 - \ln x}$.

$$x_0 \text{ donné}, \qquad x_{n+1} = g(x_n), \qquad \text{arrêt quand } |x_{n+1} - x_n| < \varepsilon$$

### Conditions de convergence

1. $g$ est continue et dérivable sur $[a,b]$ ;
2. $[a,b]$ est **stable** : $x \in [a,b] \Rightarrow g(x) \in [a,b]$ ;
3. $g$ est **contractante** : $\max\limits_{[a,b]} |g'(x)| \le K < 1$.

### Interprétation géométrique

<div class="fig"><svg width="223.6" height="210.4" viewBox="0 0 223.6 210.4" font-size="12" font-family="inherit"><path d="M26 184.4H209.6M26 184.4V14.0" stroke="#222" stroke-width="1.2" fill="none"/><text x="207.6" y="178.4" text-anchor="middle">x</text><text x="34" y="18.0">y</text><path d="M26 184.4L184.4 26.0" stroke="#555" stroke-width="1.8" fill="none"/><path d="M188.8 184.4L188.8 54.6" stroke="#c0392b" stroke-width="1.8" fill="none" stroke-dasharray="5 4"/><path d="M188.8 54.6L155.8 54.6" stroke="#c0392b" stroke-width="1.8" fill="none" stroke-dasharray="5 4"/><path d="M155.8 54.6L155.8 71.1" stroke="#c0392b" stroke-width="1.8" fill="none" stroke-dasharray="5 4"/><path d="M155.8 71.1L139.3 71.1" stroke="#c0392b" stroke-width="1.8" fill="none" stroke-dasharray="5 4"/><path d="M139.3 71.1L139.3 79.3" stroke="#c0392b" stroke-width="1.8" fill="none" stroke-dasharray="5 4"/><path d="M139.3 79.3L131.1 79.3" stroke="#c0392b" stroke-width="1.8" fill="none" stroke-dasharray="5 4"/><path d="M131.1 79.3L131.1 83.5" stroke="#c0392b" stroke-width="1.8" fill="none" stroke-dasharray="5 4"/><path d="M131.1 83.5L126.9 83.5" stroke="#c0392b" stroke-width="1.8" fill="none" stroke-dasharray="5 4"/><path d="M126.9 83.5L126.9 85.5" stroke="#c0392b" stroke-width="1.8" fill="none" stroke-dasharray="5 4"/><path d="M126.9 85.5L124.9 85.5" stroke="#c0392b" stroke-width="1.8" fill="none" stroke-dasharray="5 4"/><path d="M124.9 85.5L124.9 86.6" stroke="#c0392b" stroke-width="1.8" fill="none" stroke-dasharray="5 4"/><path d="M124.9 86.6L123.8 86.6" stroke="#c0392b" stroke-width="1.8" fill="none" stroke-dasharray="5 4"/><path d="M26.0 136.0L28.1 134.9L30.3 133.9L32.4 132.8L34.6 131.7L36.7 130.6L38.9 129.6L41.0 128.5L43.2 127.4L45.3 126.3L47.5 125.3L49.6 124.2L51.7 123.1L53.9 122.1L56.0 121.0L58.2 119.9L60.3 118.8L62.5 117.8L64.6 116.7L66.8 115.6L68.9 114.6L71.0 113.5L73.2 112.4L75.3 111.3L77.5 110.3L79.6 109.2L81.8 108.1L83.9 107.0L86.1 106.0L88.2 104.9L90.3 103.8L92.5 102.8L94.6 101.7L96.8 100.6L98.9 99.5L101.1 98.5L103.2 97.4L105.4 96.3L107.5 95.2L109.7 94.2L111.8 93.1L113.9 92.0L116.1 91.0L118.2 89.9L120.4 88.8L122.5 87.7L124.7 86.7L126.8 85.6L129.0 84.5L131.1 83.4L133.2 82.4L135.4 81.3L137.5 80.2L139.7 79.2L141.8 78.1L144.0 77.0L146.1 75.9L148.3 74.9L150.4 73.8L152.6 72.7L154.7 71.7L156.8 70.6L159.0 69.5L161.1 68.4L163.3 67.4L165.4 66.3L167.6 65.2L169.7 64.1L171.9 63.1L174.0 62.0L176.2 60.9L178.3 59.9L180.4 58.8L182.6 57.7L184.7 56.6L186.9 55.6L189.0 54.5L191.2 53.4L193.3 52.3L195.5 51.3L197.6 50.2" stroke="#2b63a8" stroke-width="1.8" fill="none"/><text x="98.1" y="23.8" fill="#1b1c22">0 < g′ < 1</text></svg>&nbsp;&nbsp;&nbsp;<svg width="223.6" height="210.4" viewBox="0 0 223.6 210.4" font-size="12" font-family="inherit"><path d="M26 184.4H209.6M26 184.4V14.0" stroke="#222" stroke-width="1.2" fill="none"/><text x="207.6" y="178.4" text-anchor="middle">x</text><text x="34" y="18.0">y</text><path d="M26 184.4L184.4 26.0" stroke="#555" stroke-width="1.8" fill="none"/><path d="M175.6 184.4L175.6 142.6" stroke="#c0392b" stroke-width="1.8" fill="none" stroke-dasharray="5 4"/><path d="M175.6 142.6L67.8 142.6" stroke="#c0392b" stroke-width="1.8" fill="none" stroke-dasharray="5 4"/><path d="M67.8 142.6L67.8 61.8" stroke="#c0392b" stroke-width="1.8" fill="none" stroke-dasharray="5 4"/><path d="M67.8 61.8L148.6 61.8" stroke="#c0392b" stroke-width="1.8" fill="none" stroke-dasharray="5 4"/><path d="M148.6 61.8L148.6 122.4" stroke="#c0392b" stroke-width="1.8" fill="none" stroke-dasharray="5 4"/><path d="M148.6 122.4L88.0 122.4" stroke="#c0392b" stroke-width="1.8" fill="none" stroke-dasharray="5 4"/><path d="M88.0 122.4L88.0 76.9" stroke="#c0392b" stroke-width="1.8" fill="none" stroke-dasharray="5 4"/><path d="M88.0 76.9L133.5 76.9" stroke="#c0392b" stroke-width="1.8" fill="none" stroke-dasharray="5 4"/><path d="M133.5 76.9L133.5 111.0" stroke="#c0392b" stroke-width="1.8" fill="none" stroke-dasharray="5 4"/><path d="M133.5 111.0L99.4 111.0" stroke="#c0392b" stroke-width="1.8" fill="none" stroke-dasharray="5 4"/><path d="M99.4 111.0L99.4 85.4" stroke="#c0392b" stroke-width="1.8" fill="none" stroke-dasharray="5 4"/><path d="M99.4 85.4L125.0 85.4" stroke="#c0392b" stroke-width="1.8" fill="none" stroke-dasharray="5 4"/><path d="M125.0 85.4L125.0 104.6" stroke="#c0392b" stroke-width="1.8" fill="none" stroke-dasharray="5 4"/><path d="M125.0 104.6L105.8 104.6" stroke="#c0392b" stroke-width="1.8" fill="none" stroke-dasharray="5 4"/><path d="M105.8 104.6L105.8 90.2" stroke="#c0392b" stroke-width="1.8" fill="none" stroke-dasharray="5 4"/><path d="M105.8 90.2L120.2 90.2" stroke="#c0392b" stroke-width="1.8" fill="none" stroke-dasharray="5 4"/><path d="M26.0 30.4L28.1 32.0L30.3 33.6L32.4 35.2L34.6 36.8L36.7 38.4L38.9 40.1L41.0 41.7L43.2 43.3L45.3 44.9L47.5 46.5L49.6 48.1L51.7 49.7L53.9 51.3L56.0 52.9L58.2 54.5L60.3 56.1L62.5 57.7L64.6 59.4L66.8 61.0L68.9 62.6L71.0 64.2L73.2 65.8L75.3 67.4L77.5 69.0L79.6 70.6L81.8 72.2L83.9 73.8L86.1 75.4L88.2 77.1L90.3 78.7L92.5 80.3L94.6 81.9L96.8 83.5L98.9 85.1L101.1 86.7L103.2 88.3L105.4 89.9L107.5 91.5L109.7 93.1L111.8 94.8L113.9 96.4L116.1 98.0L118.2 99.6L120.4 101.2L122.5 102.8L124.7 104.4L126.8 106.0L129.0 107.6L131.1 109.2L133.2 110.8L135.4 112.4L137.5 114.1L139.7 115.7L141.8 117.3L144.0 118.9L146.1 120.5L148.3 122.1L150.4 123.7L152.6 125.3L154.7 126.9L156.8 128.5L159.0 130.1L161.1 131.8L163.3 133.4L165.4 135.0L167.6 136.6L169.7 138.2L171.9 139.8L174.0 141.4L176.2 143.0L178.3 144.6L180.4 146.2L182.6 147.8L184.7 149.4L186.9 151.1L189.0 152.7L191.2 154.3L193.3 155.9L195.5 157.5L197.6 159.1" stroke="#2b63a8" stroke-width="1.8" fill="none"/><text x="98.1" y="23.8" fill="#1b1c22">−1 < g′ < 0</text></svg>&nbsp;&nbsp;&nbsp;<svg width="223.6" height="210.4" viewBox="0 0 223.6 210.4" font-size="12" font-family="inherit"><path d="M26 184.4H209.6M26 184.4V14.0" stroke="#222" stroke-width="1.2" fill="none"/><text x="207.6" y="178.4" text-anchor="middle">x</text><text x="34" y="18.0">y</text><path d="M26 184.4L184.4 26.0" stroke="#555" stroke-width="1.8" fill="none"/><path d="M85.4 184.4L85.4 114.2" stroke="#c0392b" stroke-width="1.8" fill="none" stroke-dasharray="5 4"/><path d="M85.4 114.2L96.2 114.2" stroke="#c0392b" stroke-width="1.8" fill="none" stroke-dasharray="5 4"/><path d="M96.2 114.2L96.2 95.9" stroke="#c0392b" stroke-width="1.8" fill="none" stroke-dasharray="5 4"/><path d="M96.2 95.9L114.5 95.9" stroke="#c0392b" stroke-width="1.8" fill="none" stroke-dasharray="5 4"/><path d="M114.5 95.9L114.5 64.7" stroke="#c0392b" stroke-width="1.8" fill="none" stroke-dasharray="5 4"/><path d="M114.5 64.7L145.7 64.7" stroke="#c0392b" stroke-width="1.8" fill="none" stroke-dasharray="5 4"/><path d="M145.7 64.7L145.7 26.0" stroke="#c0392b" stroke-width="1.8" fill="none" stroke-dasharray="5 4"/><path d="M44.2 184.3L45.4 182.3L46.5 180.3L47.7 178.3L48.8 176.4L50.0 174.4L51.2 172.4L52.3 170.4L53.5 168.5L54.7 166.5L55.8 164.5L57.0 162.5L58.1 160.6L59.3 158.6L60.5 156.6L61.6 154.6L62.8 152.7L64.0 150.7L65.1 148.7L66.3 146.7L67.4 144.7L68.6 142.8L69.8 140.8L70.9 138.8L72.1 136.8L73.3 134.9L74.4 132.9L75.6 130.9L76.7 128.9L77.9 127.0L79.1 125.0L80.2 123.0L81.4 121.0L82.6 119.1L83.7 117.1L84.9 115.1L86.0 113.1L87.2 111.2L88.4 109.2L89.5 107.2L90.7 105.2L91.9 103.2L93.0 101.3L94.2 99.3L95.3 97.3L96.5 95.3L97.7 93.4L98.8 91.4L100.0 89.4L101.2 87.4L102.3 85.5L103.5 83.5L104.6 81.5L105.8 79.5L107.0 77.6L108.1 75.6L109.3 73.6L110.5 71.6L111.6 69.6L112.8 67.7L113.9 65.7L115.1 63.7L116.3 61.7L117.4 59.8L118.6 57.8L119.8 55.8L120.9 53.8L122.1 51.9L123.2 49.9L124.4 47.9L125.6 45.9L126.7 44.0L127.9 42.0L129.1 40.0L130.2 38.0L131.4 36.0L132.5 34.1L133.7 32.1L134.9 30.1L136.0 28.1L137.2 26.2" stroke="#2b63a8" stroke-width="1.8" fill="none"/><text x="98.1" y="23.8" fill="#1b1c22">g′ > 1 : diverge</text></svg></div>

- $0 < g' < 1$ : convergence en escalier.   $-1 < g' < 0$ : convergence en spirale.
- $|g'| > 1$ : divergence.

::: exemple f(x) = x² − 2x − 3, racines 3 et −1, avec x₀ = 4
| $n$ | $g_1(x) = \sqrt{2x+3}$ | $g_2(x) = \dfrac{x^2 - 3}{2}$ | $g_3(x) = \dfrac{3}{x-2}$ |
|---|---|---|---|
| 1 | 3,32 | 6,5 | 1,5 |
| 2 | 3,10 | 19,63 | −6 |
| 3 | 3,03 | 191,07 | −0,375 |
| 4 | 3,01 | | −1,26 |
| 5 | 3,00 | | −0,92 |
| 6 | | | −1,03 |
| | **converge vers 3** | **diverge** | **converge vers −1** |

Le choix de $g$ décide de la convergence, et même de la racine trouvée.
:::

## 4. Méthode de Newton-Raphson

On remplace la courbe par sa **tangente** en $x_n$. L'équation de la tangente en $x_0$ est $y = f(x_0) + f'(x_0)(x - x_0)$. Elle coupe l'axe en $x_1$ :

$$0 = f(x_0) + f'(x_0)(x_1 - x_0) \;\Rightarrow\; \boxed{x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}}$$

<div class="fig"><svg width="412" height="303.6" viewBox="0 0 412 303.6" font-size="12" font-family="inherit"><path d="M26 230H398M26 277.6V14" stroke="#222" stroke-width="1.2" fill="none"/><text x="396" y="224" text-anchor="middle">x</text><text x="34" y="18">y</text><path d="M338.0 230L338.0 40.7" stroke="#888" stroke-width="1.8" fill="none" stroke-dasharray="5 4"/><path d="M345.2 30.9L189.1 242.2" stroke="#c0392b" stroke-width="1.8" fill="none"/><path d="M198.1 230L198.1 189.3" stroke="#888" stroke-width="1.8" fill="none" stroke-dasharray="5 4"/><path d="M213.1 177.7L133.4 239.3" stroke="#c0392b" stroke-width="1.8" fill="none"/><path d="M26.0 260.6L30.1 260.3L34.2 260.0L38.3 259.6L42.4 259.1L46.4 258.6L50.5 258.0L54.6 257.3L58.7 256.5L62.8 255.7L66.9 254.8L71.0 253.9L75.1 252.8L79.1 251.7L83.2 250.6L87.3 249.3L91.4 248.0L95.5 246.6L99.6 245.2L103.7 243.7L107.8 242.1L111.8 240.4L115.9 238.7L120.0 236.9L124.1 235.0L128.2 233.1L132.3 231.1L136.4 229.0L140.4 226.9L144.5 224.7L148.6 222.4L152.7 220.1L156.8 217.6L160.9 215.2L165.0 212.6L169.1 210.0L173.2 207.3L177.2 204.5L181.3 201.7L185.4 198.8L189.5 195.8L193.6 192.7L197.7 189.6L201.8 186.5L205.8 183.2L209.9 179.9L214.0 176.5L218.1 173.0L222.2 169.5L226.3 165.9L230.4 162.2L234.5 158.5L238.6 154.7L242.6 150.8L246.7 146.9L250.8 142.8L254.9 138.8L259.0 134.6L263.1 130.4L267.2 126.1L271.2 121.7L275.3 117.3L279.4 112.8L283.5 108.2L287.6 103.6L291.7 98.9L295.8 94.1L299.9 89.2L304.0 84.3L308.0 79.3L312.1 74.3L316.2 69.2L320.3 64.0L324.4 58.7L328.5 53.4L332.6 48.0L336.7 42.5L340.7 36.9L344.8 31.3L348.9 25.6L353.0 19.9" stroke="#2b63a8" stroke-width="1.8" fill="none"/><circle cx="338.0" cy="230" r="3.6" fill="#222"/><text x="332.0" y="246" font-weight="700">x₀</text><circle cx="198.1" cy="230" r="3.6" fill="#222"/><text x="194.1" y="246" font-weight="700">x₁</text><circle cx="145.4" cy="230" r="3.6" fill="#222"/><text x="147.4" y="246" font-weight="700">x₂</text><circle cx="134.4" cy="230" r="3.6" fill="#222"/><text x="122.4" y="222" font-weight="700">α</text><text x="242.0" y="77.0" fill="#2b63a8">f</text><text x="347.0" y="97.4" fill="#c0392b">tangente</text></svg></div>

1. Choisir $x_0$ proche de la racine.
2. Calculer $f'$ et appliquer la formule.
3. Arrêter quand $|x_{n+1} - x_n| < \varepsilon$.

### Conditions de convergence

- $f$ est de classe $C^2$ sur $[a,b]$ ;
- $f'(x) \ne 0$ et $f''(x) \ne 0$ sur $[a,b]$ ;
- $f(x_0) \cdot f''(x_0) > 0$.

::: exemple f(x) = ln(x) − x² + 2 sur [0,1 ; 0,5], ε = 10⁻⁴, x₀ = 0,3
$f'(x) = \dfrac1x - 2x$

| $x_1$ | $x_2$ | $x_3$ | $x_4$ | $x_5$ | $x_6$ |
|---|---|---|---|---|---|
| 0,0417 | 0,0910 | 0,1285 | 0,1376 | 0,1379 | 0,1379 |

$|x_6 - x_5| < 10^{-4}$ : la racine est $x \simeq 0{,}1379$.
:::

## 5. Méthode de la sécante

On remplace la tangente par la **droite passant par deux points** de la courbe. Plus besoin de $f'$, mais il faut deux valeurs de départ $x_0$ et $x_1$.

$$\boxed{x_{n+1} = x_n - \frac{x_n - x_{n-1}}{f(x_n) - f(x_{n-1})}\, f(x_n)}$$

<div class="fig"><svg width="412" height="303.6" viewBox="0 0 412 303.6" font-size="12" font-family="inherit"><path d="M26 230H398M26 277.6V14" stroke="#222" stroke-width="1.2" fill="none"/><text x="396" y="224" text-anchor="middle">x</text><text x="34" y="18">y</text><path d="M35.0 267.5L347.0 33.9" stroke="#c0392b" stroke-width="1.8" fill="none"/><path d="M61.1 269.9L344.0 35.7" stroke="#c0392b" stroke-width="1.8" fill="none"/><path d="M47.0 230L47.0 258.5" stroke="#888" stroke-width="1.8" fill="none" stroke-dasharray="5 4"/><path d="M338.0 230L338.0 40.7" stroke="#888" stroke-width="1.8" fill="none" stroke-dasharray="5 4"/><path d="M85.1 230L85.1 250.0" stroke="#888" stroke-width="1.8" fill="none" stroke-dasharray="5 4"/><path d="M26.0 260.6L30.1 260.3L34.2 260.0L38.3 259.6L42.4 259.1L46.4 258.6L50.5 258.0L54.6 257.3L58.7 256.5L62.8 255.7L66.9 254.8L71.0 253.9L75.1 252.8L79.1 251.7L83.2 250.6L87.3 249.3L91.4 248.0L95.5 246.6L99.6 245.2L103.7 243.7L107.8 242.1L111.8 240.4L115.9 238.7L120.0 236.9L124.1 235.0L128.2 233.1L132.3 231.1L136.4 229.0L140.4 226.9L144.5 224.7L148.6 222.4L152.7 220.1L156.8 217.6L160.9 215.2L165.0 212.6L169.1 210.0L173.2 207.3L177.2 204.5L181.3 201.7L185.4 198.8L189.5 195.8L193.6 192.7L197.7 189.6L201.8 186.5L205.8 183.2L209.9 179.9L214.0 176.5L218.1 173.0L222.2 169.5L226.3 165.9L230.4 162.2L234.5 158.5L238.6 154.7L242.6 150.8L246.7 146.9L250.8 142.8L254.9 138.8L259.0 134.6L263.1 130.4L267.2 126.1L271.2 121.7L275.3 117.3L279.4 112.8L283.5 108.2L287.6 103.6L291.7 98.9L295.8 94.1L299.9 89.2L304.0 84.3L308.0 79.3L312.1 74.3L316.2 69.2L320.3 64.0L324.4 58.7L328.5 53.4L332.6 48.0L336.7 42.5L340.7 36.9L344.8 31.3L348.9 25.6L353.0 19.9" stroke="#2b63a8" stroke-width="1.8" fill="none"/><circle cx="47.0" cy="230" r="3.6" fill="#222"/><text x="41.0" y="222" font-weight="700">x₀</text><circle cx="338.0" cy="230" r="3.6" fill="#222"/><text x="332.0" y="246" font-weight="700">x₁</text><circle cx="85.1" cy="230" r="3.6" fill="#222"/><text x="81.1" y="222" font-weight="700">x₂</text><circle cx="109.2" cy="230" r="3.6" fill="#222"/><text x="107.2" y="246" font-weight="700">x₃</text><text x="242.0" y="77.0" fill="#2b63a8">f</text></svg></div>

### Conditions de convergence

$f$ de classe $C^2$, $f(a) \cdot f(b) < 0$, et $f'(x) \cdot f''(x) \ne 0$ sur $[a,b]$. Les quatre cas ($f$ croissante ou décroissante, convexe ou concave) conviennent.

::: exemple f(x) = x³ + 3x + 1 sur [−1 ; 0], ε = 10⁻³
$x_0 = -1$, $x_1 = 0$.

| $x_2$ | $x_3$ | $x_4$ | $x_5$ |
|---|---|---|---|
| −0,2500 | −0,3265 | −0,3221 | −0,3222 |

$|x_5 - x_4| \simeq 9 \times 10^{-5} < 10^{-3}$ : la racine est $x \simeq -0{,}322$.
:::

::: note Correction
Dans le cours manuscrit, l'exemple de la sécante passe par −0,240 et −0,226 et s'arrête à $x_8$. En refaisant le calcul, la méthode s'arrête dès $x_5$, avec la même racine −0,322.
:::

## 6. Comparer les méthodes

| Méthode | Il faut | Avantage | Limite |
|---|---|---|---|
| Dichotomie | $f(a) f(b) < 0$ | Converge toujours | Lente |
| Point fixe | $x = g(x)$, $\lvert g' \rvert < 1$ | Simple | Dépend du choix de $g$ |
| Newton | $f'$ et un bon $x_0$ | Très rapide | Peut diverger |
| Sécante | Deux points | Rapide, sans $f'$ | Un peu moins que Newton |
