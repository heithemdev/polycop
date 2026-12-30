# Chapitre 5 : intégration numérique

Cours manuscrit remis au propre. Les calculs ont été revérifiés.

On veut approcher $I = \displaystyle\int_a^b f(x)\,dx$ quand on ne connaît pas de primitive, ou quand $f$ est donnée par un **tableau de valeurs**.

On découpe $[a,b]$ en $n$ intervalles de largeur $h = \dfrac{b-a}{n}$, avec $x_i = a + ih$.

<div class="fig"><svg width="292" height="184" viewBox="0 0 292 184" font-size="12" font-family="inherit"><polygon points="26,158 74,158 74,86.9 26,86.9" fill="#a9cbe8" fill-opacity=".45"/><polygon points="74,158 122,158 122,38.7 74,38.7" fill="#f3b27a" fill-opacity=".45"/><polygon points="122,158 170,158 170,77.9 122,77.9" fill="#a9cbe8" fill-opacity=".45"/><polygon points="170,158 218,158 218,127.0 170,127.0" fill="#f3b27a" fill-opacity=".45"/><polygon points="218,158 266,158 266,141.4 218,141.4" fill="#a9cbe8" fill-opacity=".45"/><path d="M26 158H278M26 158V14" stroke="#222" stroke-width="1.2" fill="none"/><text x="276" y="152" text-anchor="middle">x</text><text x="34" y="18">y</text><text x="74" y="172" text-anchor="middle" fill="#666" font-size="10">1</text><text x="122" y="172" text-anchor="middle" fill="#666" font-size="10">2</text><text x="170" y="172" text-anchor="middle" fill="#666" font-size="10">3</text><text x="218" y="172" text-anchor="middle" fill="#666" font-size="10">4</text><text x="266" y="172" text-anchor="middle" fill="#666" font-size="10">5</text><text x="21" y="117" text-anchor="end" fill="#666" font-size="10">1</text><text x="21" y="73" text-anchor="end" fill="#666" font-size="10">2</text><text x="21" y="29" text-anchor="end" fill="#666" font-size="10">3</text><path d="M26.0 114.0L29.0 111.2L32.0 108.2L35.0 105.0L38.0 101.6L41.0 98.2L44.0 94.5L47.0 90.8L50.0 86.9L53.0 83.0L56.0 79.0L59.0 75.0L62.0 71.0L65.0 67.1L68.0 63.2L71.0 59.5L74.0 55.9L77.0 52.6L80.0 49.5L83.0 46.8L86.0 44.3L89.0 42.3L92.0 40.7L95.0 39.5L98.0 38.7L101.0 38.4L104.0 38.6L107.0 39.2L110.0 40.3L113.0 41.8L116.0 43.8L119.0 46.1L122.0 48.8L125.0 51.8L128.0 55.0L131.0 58.5L134.0 62.2L137.0 66.0L140.0 70.0L143.0 73.9L146.0 77.9L149.0 81.9L152.0 85.9L155.0 89.8L158.0 93.6L161.0 97.2L164.0 100.7L167.0 104.1L170.0 107.3L173.0 110.4L176.0 113.3L179.0 116.0L182.0 118.5L185.0 120.9L188.0 123.1L191.0 125.1L194.0 127.0L197.0 128.8L200.0 130.4L203.0 131.8L206.0 133.2L209.0 134.4L212.0 135.5L215.0 136.5L218.0 137.4L221.0 138.2L224.0 138.9L227.0 139.5L230.0 140.0L233.0 140.5L236.0 140.9L239.0 141.2L242.0 141.4L245.0 141.6L248.0 141.8L251.0 141.8L254.0 141.8L257.0 141.7L260.0 141.6L263.0 141.4L266.0 141.1" stroke="#2b63a8" stroke-width="1.8" fill="none"/><text x="117.2" y="21.6" fill="#1b1c22">Point milieu</text></svg>&nbsp;&nbsp;&nbsp;<svg width="292" height="184" viewBox="0 0 292 184" font-size="12" font-family="inherit"><polygon points="26,158 74,158 74,55.9 26,114.0" fill="#a9cbe8" fill-opacity=".45"/><polygon points="74,158 122,158 122,48.8 74,55.9" fill="#f3b27a" fill-opacity=".45"/><polygon points="122,158 170,158 170,107.3 122,48.8" fill="#a9cbe8" fill-opacity=".45"/><polygon points="170,158 218,158 218,137.4 170,107.3" fill="#f3b27a" fill-opacity=".45"/><polygon points="218,158 266,158 266,141.1 218,137.4" fill="#a9cbe8" fill-opacity=".45"/><path d="M26 158H278M26 158V14" stroke="#222" stroke-width="1.2" fill="none"/><text x="276" y="152" text-anchor="middle">x</text><text x="34" y="18">y</text><text x="74" y="172" text-anchor="middle" fill="#666" font-size="10">1</text><text x="122" y="172" text-anchor="middle" fill="#666" font-size="10">2</text><text x="170" y="172" text-anchor="middle" fill="#666" font-size="10">3</text><text x="218" y="172" text-anchor="middle" fill="#666" font-size="10">4</text><text x="266" y="172" text-anchor="middle" fill="#666" font-size="10">5</text><text x="21" y="117" text-anchor="end" fill="#666" font-size="10">1</text><text x="21" y="73" text-anchor="end" fill="#666" font-size="10">2</text><text x="21" y="29" text-anchor="end" fill="#666" font-size="10">3</text><path d="M26.0 114.0L29.0 111.2L32.0 108.2L35.0 105.0L38.0 101.6L41.0 98.2L44.0 94.5L47.0 90.8L50.0 86.9L53.0 83.0L56.0 79.0L59.0 75.0L62.0 71.0L65.0 67.1L68.0 63.2L71.0 59.5L74.0 55.9L77.0 52.6L80.0 49.5L83.0 46.8L86.0 44.3L89.0 42.3L92.0 40.7L95.0 39.5L98.0 38.7L101.0 38.4L104.0 38.6L107.0 39.2L110.0 40.3L113.0 41.8L116.0 43.8L119.0 46.1L122.0 48.8L125.0 51.8L128.0 55.0L131.0 58.5L134.0 62.2L137.0 66.0L140.0 70.0L143.0 73.9L146.0 77.9L149.0 81.9L152.0 85.9L155.0 89.8L158.0 93.6L161.0 97.2L164.0 100.7L167.0 104.1L170.0 107.3L173.0 110.4L176.0 113.3L179.0 116.0L182.0 118.5L185.0 120.9L188.0 123.1L191.0 125.1L194.0 127.0L197.0 128.8L200.0 130.4L203.0 131.8L206.0 133.2L209.0 134.4L212.0 135.5L215.0 136.5L218.0 137.4L221.0 138.2L224.0 138.9L227.0 139.5L230.0 140.0L233.0 140.5L236.0 140.9L239.0 141.2L242.0 141.4L245.0 141.6L248.0 141.8L251.0 141.8L254.0 141.8L257.0 141.7L260.0 141.6L263.0 141.4L266.0 141.1" stroke="#2b63a8" stroke-width="1.8" fill="none"/><text x="117.2" y="21.6" fill="#1b1c22">Trapèzes</text></svg></div>

## 1. Méthode des rectangles

| Variante | Formule |
|---|---|
| Point gauche | $I_{RG} = h \displaystyle\sum_{i=0}^{n-1} f(x_i)$ |
| Point droit | $I_{RD} = h \displaystyle\sum_{i=1}^{n} f(x_i)$ |
| **Point milieu** | $I_{RPM} = h \displaystyle\sum_{i=1}^{n} f(\alpha_i)$, avec $\alpha_i = \dfrac{x_{i-1} + x_i}{2}$ |

**Erreur du point milieu** :

$$E \le \frac{(b-a)^3}{24\,n^2}\,M_2, \quad M_2 = \max_{[a,b]} |f''(x)| \qquad\Rightarrow\qquad n \ge \sqrt{\frac{M_2 (b-a)^3}{24\,E}}$$

::: exemple ∫₀⁵ e^{sin x} dx, n = 5, h = 1
| $\alpha_i$ | 0,5 | 1,5 | 2,5 | 3,5 | 4,5 |
|---|---|---|---|---|---|
| $f(\alpha_i)$ | 1,6151 | 2,7115 | 1,8193 | 0,7041 | 0,3762 |

$I_{RPM} = 1 \times 7{,}2263 \simeq \mathbf{7{,}226}$ (valeur exacte : 7,1891).

**Combien d'intervalles pour une erreur de $10^{-2}$ ?**
$f''(x) = e^{\sin x}(\cos^2 x - \sin x) = -e^{\sin x}(\sin^2 x + \sin x - 1)$. Le maximum de $|f''|$ est en $x = \frac{\pi}{2}$ : $M_2 = e$.
$n \ge \sqrt{\dfrac{125\,e}{24 \times 10^{-2}}} = 37{,}63$, donc $n = 38$.
:::

## 2. Méthode des trapèzes

Sur chaque intervalle, on remplace la courbe par un segment : $s_i = \dfrac h2 \big(f(x_{i-1}) + f(x_i)\big)$.

$$I_T = \frac h2 \Big( f(x_0) + f(x_n) + 2\sum_{i=1}^{n-1} f(x_i) \Big) \qquad E \le \frac{(b-a)^3}{12\,n^2}\,M_2$$

::: exemple La même intégrale, n = 5
| $x_i$ | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| $f(x_i)$ | 1 | 2,3198 | 2,4826 | 1,1516 | 0,4692 | 0,3833 |

$I_T = \dfrac12\big(1 + 0{,}3833 + 2(2{,}3198 + 2{,}4826 + 1{,}1516 + 0{,}4692)\big) \simeq \mathbf{7{,}115}$
:::

## 3. Méthode de Simpson

On remplace la courbe par des morceaux de **parabole**, sur deux intervalles à la fois. **$n$ doit être pair.**

$$I_S = \frac h3 \Big( f(a) + f(b) + 4\sum_{i \text{ impair}} f(x_i) + 2\sum_{i \text{ pair}} f(x_i) \Big)$$

$$E \le \frac{(b-a)^5}{180\,n^4}\,M_4, \quad M_4 = \max_{[a,b]} |f^{(4)}(x)| \qquad\Rightarrow\qquad n \ge \sqrt[4]{\frac{M_4 (b-a)^5}{180\,E}}$$

Dans la somme des pairs, on ne compte ni $x_0$ ni $x_n$.

::: exemple La même intégrale, n = 4, h = 1,25
| $x_i$ | 0 | 1,25 | 2,5 | 3,75 | 5 |
|---|---|---|---|---|---|
| $f(x_i)$ | 1 | 2,5831 | 1,8193 | 0,5646 | 0,3833 |

$I_S = \dfrac{1{,}25}{3}\big(1 + 0{,}3833 + 2 \times 1{,}8193 + 4(2{,}5831 + 0{,}5646)\big) \simeq \mathbf{7{,}339}$

**Pour une erreur de $10^{-2}$** : $M_4 = 4e$, donc $n \ge \sqrt[4]{\dfrac{4e \times 5^5}{180 \times 10^{-2}}} = 11{,}72$, soit $n = 12$. C'est bien moins que 38.
:::

::: note Correction
Les notes écrivent une racine **carrée** pour le $n$ de Simpson. C'est une racine **quatrième**, puisque l'erreur est en $1/n^4$.
:::

## 4. Résumé

Toutes ces méthodes s'écrivent $\displaystyle\int_a^b f(x)\,dx \simeq \sum_i w_i\, f(\alpha_i)$.

| Méthode | Points $\alpha_i$ | Poids $w_i$ | Erreur en |
|---|---|---|---|
| Point milieu | $\dfrac{x_{i-1} + x_i}{2}$ | $h$ | $1/n^2$ |
| Trapèzes | $x_i$ | $\dfrac h2$ aux bords, $h$ ailleurs | $1/n^2$ |
| Simpson | $x_i$ | $\dfrac h3$ aux bords, $\dfrac{4h}{3}$ impairs, $\dfrac{2h}{3}$ pairs | $1/n^4$ |
