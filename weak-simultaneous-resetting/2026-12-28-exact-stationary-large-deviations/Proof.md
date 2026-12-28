# Exact stationary rare-event law for frequent weak simultaneous resetting

Internally audited mathematical candidate, December 28, 2026. No peer review or confirmed historical priority.

## Source, scope and prior

Tobias Galla, *A diffusion approximation for systems with frequent weak resetting*, arXiv:2602.21635v1 (25 Feb 2026), https://arxiv.org/html/2602.21635v1, Eqs. (6)–(8), Supplemental §S2. Author institution https://ifisc.uib-csic.es/en/publications/a-diffusion-approximation-for-systems-with-frequen/ lists Submitted (2026); arXiv history v1 only. Exact source linear model particles independently follow drift γ X_i with additive Brownian noise and share all simultaneous proportional reset times at rate λ/s, X_i→(1−s)X_i. Its diffusion approximation replaces common jumps with multiplicative common Brownian noise of amplitude √(λs), computes approximate stationary fourth-order correlations, and exhibits conditional iid structure. We study exact stationary *rare deviations* of the latent variance, and show quantitative failure of the diffusion approximation on that scale.

Mandatory prior: He WRS-P000194-v1, 30 Nov 2026, https://worldresearchstate.com/research/papers/WRS-P000194/v/1/ Thm3 gives exact stationary existence, exact second/fourth moment thresholds/covariance and diffusion corrections for proportional reset with fixed batches including common reset case. No novelty asserted for these. Exponential Lévy integral representation, Cramér/Kesten tail theory and Mellin recursions are classical (Carmona–Petit–Yor 1997 Mellin recurrence; Bertoin–Yor 2005 *Exponential functionals of Lévy processes*, Probab. Surveys 2, DOI 10.1214/154957805100000122, arXiv:math/0511265 §2/Cor5; Maulik–Zwart SPA 116 (2006), 156–177, https://pure.tue.nl/ws/portalfiles/portal/1937483/582757.pdf; Patie–Savov 2013 generalized Weierstrass products/Wiener–Hopf, C. R. Math. 351). Dufresne inverse-gamma law for Brownian exponential functional is classical. The claimed distinct theorem is small-s speed 1/s stationary LDP, its exact rate-vs-diffusion comparison, and the many-particle sampling-vs-common-noise LDP phases. No first stationarity, tail/index or full Galla-source solution claim.

Internal direct gate: exact source ID 2602.21635 absent both public math/science GitHub search; author Galla only irrelevant Gallai graph matches; direct current main README math fc62f4ed, SCOREBOARD 7c53f7c and science README 44da1e6e exact source/author/weak or partial resetting terms absent. Literature review WRS exact source found He P000194 only; its full proportional-reset theorem does not state the stationary small-s LDP. Conventional exact stationary small-s LDP keyword searches found only Galla's source and unrelated time-additive full-resetting large deviations (Meylahn et al., PRE 2015); no matching LDP found. Gärtner–Ellis (e.g. Dembo–Zeitouni textbook, Section 2.3) is classical and credited explicitly. Further direct registry screening completed with no matching LDP found; priority provisional. No experimental or equipment validation claim.

## Exact model

Fix constants 0<γ<λ, D>0 and reset size 0<s<1. Write a_s=1−s and r_s=λ/s. Each particle on R is driven between resets by dX_i=γX_i dt+√(2D)dW_i with independent standard Brownian W_i, and at times of a single common independent Poisson process rate r_s all are simultaneously reset X_i→a_s X_i.

For two-sided stationary construction, conditioned on Poisson history, the centered stationary coordinates have independent N(0,V_s) laws with common conditional variance
V_s=2D∫_0∞ exp(2γt) a_s^{2N_t} dt,                         (1)
where N is a Poisson process of rate r_s (backward history observed from a fixed stationary time, which has same law). This integral is finite a.s. by SLLN: γ+r_s log(a_s)<γ−λ<0; exponential decay for sufficiently large time on every typical Poisson realization. The analogous stochastic convolution with independent two-sided Brownian drivers thus yields canonical stationary joint law. Formula (1) follows by propagating each Brownian increment to present through deterministic drift growth and every subsequent multiplicative reset. In particular the unconditional stationary vector can be represented as X_i=√V_s Z_i with iid N(0,1) independent of V_s. In actual time the variance process between resets solves dV/dt=2γ V+2D and at resets V→a_s²V. This is a stationary Markov process by the convolution construction.

## Theorem A — Mellin domain and recursion (classical mechanism, self-contained)

Let M_s(q)=E[V_s^q], q∈R, with infinite values allowed. Define
F_s(q)=r_s(1−a_s^{2q})−2γq.
There is a unique positive root q_s of F_s(q)=0, with F_s positive on (0,q_s), negative for q>q_s, and negative for q<0. Indeed F_s is strictly concave, F_s(0)=0, F_s'(0)=−2r_s log a_s−2γ>0, and F_s(q)→−∞ as q→∞. Then:

- M_s(q) finite exactly for q<q_s, all negative moments included, M_s(q_s)=∞.
- For q≠0, q<q_s:
  M_s(q)/M_s(q−1)=2Dq/F_s(q).                              (2)
- At q=0 continuous extension:
  M_s(0)/M_s(−1)=D/(−γ−r_s log a_s).                         (3)

Proof. Negative moments first: for integer k≥1 and time S_k of k-th Poisson jump, for t<S_k we have N_t≤k−1 and exp(2γt)≥1, so V_s≥2D a_s^{2(k−1)} S_k. The Erlang(k,r_s) variable S_k has all inverse moments of orders <k by its density. Choose k arbitrarily large to prove all negative moments.

For q>0, write G(t)=2D e^{2γt}a_s^{2N_t}, U(t)=∫_t∞G(u)du. Pathwise U positive, absolutely continuous, U'=−G a.e., U(0)=V_s and U(∞)=0. Chain rule gives
V_s^q=q∫_0∞ G(t)U(t)^{q−1}dt.
For deterministic t, conditional on N through t, U(t) has law e^{2γt}a_s^{2N_t}V_s' where V_s' independent copy from subsequent increments (deterministic t has no Poisson atom). Thus Tonelli gives
M_s(q)=2D q M_s(q−1)∫_0∞ exp[2γq t+r_s t(a_s^{2q}−1)]dt.
For 0<q≤1 initial M_s(q−1) finite positive; then iterate recurrence by unit steps as long as q<q_s. If q≥q_s integral diverges and M_s(q−1)>0 (possibly infinite). Exact threshold follows.

For q<0, apply ordinary chain rule on the piecewise differentiable positive stationary V(t). On finite [0,T], pathwise finite Poisson jumps, V never zero, so
V(T)^q−V(0)^q
 =∫_0^T q[2γV(t)^q+2D V(t)^{q−1}]dt
   +Σ_{τ≤T}(a_s^{2q}−1)V(τ−)^q.
Expectations of absolute integrands finite by stationarity and already established negative moments. Poisson compensation valid since integrand predictable nonnegative up to fixed sign; expected sum is r_s(a_s^{2q}−1)T M_s(q). Stationarity implies mean difference zero, giving (2).
For log analog, E|log V| finite by any small positive moment and inverse moment; chain rule and Poisson compensation yield
0=2γ+2D M_s(−1)+2r_s log a_s,
which is (3). No unproved analytic Mellin continuation.

## Theorem B — exact stationary LDP

Let ℓ_s=−log(1−s)/s, ℓ_s→1. Define h(t)=D/[λ∫_0^1e^{−2tu}du−γ] on t<θ_c, where θ_c>0 uniquely solves
λ(1−e^{−2θ_c})=2γ θ_c.                                  (4)
At t=0 use h(0)=D/(λ−γ). Define
Λ(θ)=∫_0^θ log h(t)dt for θ<θ_c;
Λ(θ_c)=lim_{θ↑θ_c}Λ(θ) (finite);
Λ(θ)=+∞ for θ>θ_c.                                     (5)

Then Y_s=log V_s obeys full large deviation principle at speed 1/s as s→0, with good strictly convex rate
I(y)=sup_{θ≤θ_c}[θ y−Λ(θ)].                              (6)
For every real y the unique maximizing θ is interior and determined by log h(θ)=y. The zero of I is uniquely y_0=log[D/(λ−γ)]. Thus (5) gives a one-dimensional explicit exact rare-event law, not solely asymptotic variance.

Proof. Set h_s(t)=D/[λ∫_0^{ℓ_s}e^{−2tu}du−γ] on its positive-denominator region. Direct algebra rewrites (2) as M_s(q)/M_s(q−1)=h_s(sq), since
(1−a_s^{2q})/(2 s q)=∫_0^{ℓ_s} e^{−2 s q u}du;
(3) is exactly h_s(0). The positive root of denominator is θ_{c,s}=s q_s. It is uniquely defined since the integral strictly decreases continuously from +∞ to 0 as t runs R. Since ℓ_s>1, θ_{c,s}>θ_c, and uniform convergence of integrals on compact t intervals proves θ_{c,s}→θ_c.

For arbitrary real q with |q|≤1, M_s(q) is bounded above and away from zero uniformly as s→0. Indeed Jensen/Hölder bounds M_s(±u) for u∈[0,1] by max(1,M_s(±1)); use M_s(1) finite for all sufficiently small s since q_s→∞, with M_s(1)=h_s(s) bounded, and M_s(−1)=1/h_s(0) bounded. Cauchy gives M_s(q)M_s(−q)≥1. Thus the logarithmic moment on a base fractional strip is uniformly O(1).

For θ fixed interior θ<θ_c, put q=θ/s. For q≥0, repeatedly multiply (2) from base remainder δ∈[0,1), obtaining log M_s(q)=log M_s(δ)+Σ over unit-step j from δ+1 to q of log h_s(sj). For q<0, start from δ=q−floor(q)∈[0,1), and iterate (2)/(3) backwards down to q, subtracting the log ratios at grid points δ,δ−1,...,q+1. Every intermediate moment finite because q<q_s and base small, and q=0 ratio covered by (3). Riemann convergence, since h_s→h uniformly away from θ_c, yields
lim_{s→0} s log E exp[(θ/s)Y_s]=Λ(θ).                    (7)
At θ>θ_c eventually q>q_s, so moment +∞.
At θ=θ_c, the q-s recursion is still finite since θ_{c,s}>θ_c. Need endpoint Riemann control. For t near θ_c from below, using ℓ_s−1 comparable to s (e.g. ∫_0^1 (1−su)^{-1}du−1 is between s/2 and s/[2(1−s)]), derivative w.r.t. t of λ∫_0^1e^{−2tu}du strictly negative and continuous, and extra interval [1,ℓ_s] contributes comparable to s. Thus positive denominator of h_s(t) is bounded above/below by constants times (θ_c−t)+s uniformly for θ_c−ε≤t≤θ_c, small s. Consequently |log h_s(t)|≤C+|log((θ_c−t)+s)| there. The grid t values are spaced s including endpoint θ_c; for tail length ε,
Σ_{0≤j≤ε/s} s |log((j+1)s)| = O(ε(1+|log ε|))+o(1),
by comparison with integrable |log x| on (0,ε]. This vanishes as ε↓0 uniformly in small s. Interior Riemann convergence and matching integrability of log h yield (7) also at θ_c with finite Λ.

The derivative Λ'(θ)=log h(θ), strictly increasing, since denominator λ∫_0^1 e^{−2θu}du−γ strictly decreasing. As θ→−∞ integral diverges and log h→−∞. As θ↑θ_c denominator vanishes linearly, log h→+∞. Therefore Λ smooth strictly convex on domain interior, steep at upper finite boundary, continuous there. Every y real is exposed by a unique interior θ(y); Λ'(0)=y0. Apply the Gärtner–Ellis theorem (complete scaled log mgf limits and steepness verified). For clarity this can be proved directly: two fixed mgf values at negative and positive interior θ give exponential tightness by Markov. Compact upper bound follows from finite cover by the local exponential-Chernoff estimates at θ(y). For given y, tilt by e^{θ(y)Y_s/s}/M_s(θ(y)/s). Under tilted law, probability outside any neighborhood of y is exponentially small by Markov with θ(y)±δ, since (7) differentiable there. Undo tilt gives local lower bound −I(y) in limit of shrinking neighborhoods. Cover closed sets with exponential tightness, lower-bound open sets via points. Goodness follows from linear lower bounds using fixed mixed-sign θ and hence I(y)→∞ as |y|→∞. Strict convexity follows from strict monotonic smooth derivative and inverse θ(y). This proves full LDP.

## Theorem C — exact failure of diffusion approximation on both rare tails

Set μ=λ−γ>0. Source Eq.6 diffusion approximation is
dX_i=−μ X_i dt+√(2D)dW_i+√(λs)X_i dB,
with same independent common B. Its stationary conditional variance is
Ṽ_s=2D∫_0∞ exp[2√(λs)B_t−(2μ+λs)t]dt
in law. By Brownian scaling and classical Dufresne identity,
Ṽ_s =(D/(λs))/Γ_{μ/(λs)+1/2},
where Γ_a denotes a unit-rate Gamma variable of shape a, equality in law. For Ỹ_s=log Ṽ_s, full LDP speed1/s has rate Ĩ, scaled log-mgf
Λ̃(θ)=∫_0^θ log[D/(μ−λt)]dt for θ<θ_d=μ/λ,
extended continuously finite at θ_d, infinite beyond. Derive by gamma moments and Stirling (at θ=θ_d residual shape 1/2, log integrable), or same moment-grid recursion for inverse Gamma. Details: ratio \tilde M_s(q)/\tilde M_s(q−1)=D/[μ+λs/2−λs q]. Positive moment threshold s q_s^diff=θ_d+s/2; base fractional strip moments uniformly bounded as above; endpoint denominator comparable (θ_d−t)+s/2. Same Riemann and tilt proof.

For each θ≠0, ∫_0^1 e^{−2θu}du > ∫_0^1(1−2θu)du =1−θ, by strict convexity of exp. In particular θ_c>θ_d, since exact denominator at θ_d is positive. For θ<θ_d and θ≠0 we have h(θ)<h̃(θ). Integrating gives Λ(θ)<Λ̃(θ) for 0<θ<θ_d, and Λ(θ)>Λ̃(θ) for θ<0.

Consequences:
- If y>y0, choose unique positive interior maximizer θ̃(y) of diffusion Legendre transform. Exact I(y)≥θ̃(y)y−Λ(θ̃(y))>Ĩ(y).
- If y<y0, exact interior maximizer θ(y)<0, so I(y)=θ(y)y−Λ(θ(y))<θ(y)y−Λ̃(θ(y))≤Ĩ(y).
- Equality at y0 where both zero.

Thus even though both models have the same typical limiting conditional variance, diffusion approximation strictly overestimates the large right-tail stationary conditional variance probabilities on exponential scale (exact rate larger), and strictly underestimates large left-tail probabilities (exact rate smaller). For fixed threshold y>y0, strict convexity/rate monotonicity gives lim s log P(Y_s≥y)=−I(y), both open/closed bounds meet by continuity; analogous for y<y0 lower tail. Corresponding diffusion asymptotics use Ĩ. This is a stationary small-reset-size statement, not about transient first passage or physical measurements.

## Theorem D — population-size / common-noise rare-event competition

Let n_s≥1 integer, and in the exact stationary simultaneous-reset system observe the second-moment empirical statistic
\widehat V_s=(1/n_s)Σ_{i=1}^{n_s} X_i².
By conditional Gaussian law, \widehat V_s has law V_s Q_{n_s} with independent Q_n=χ²_n/n. Therefore log \widehat V_s is sum Y_s+Z_{n_s}, Z_n=log Q_n.

Classical chi-square Cramér theorem: as n→∞, Q_n (mean of iid square standard Gaussians) obeys speed n with rate (q−1−log q)/2, q>0, +∞ otherwise. For log Q_n the rate is J(z)=(e^z−1−z)/2 on R. This follows by mgf Eexp(tZ_i²)=(1−2t)^{-1/2}, t<1/2. Log transformation at zero requires checking tails: Q_n>0 and P(Q_n≤e^{-L})≤exp[−n J(−L)] by Chernoff, with J(−L)→∞. Hence extended contraction or direct upper/lower on log variable gives full good LDP.

- If n_s s→∞, then for any ε>0, P(|Z_{n_s}|>ε)≤2e^{-n_s c_ε} with c_ε=min(J(ε),J(−ε))>0, so s log probability→−∞. Thus log \widehat V_s exponentially equivalent to Y_s at speed1/s and inherits exact I.
- If n_s s→c∈(0,∞), then n_s→∞ and Z_{n_s} obeys speed1/s with rate cJ. Independence and good LDPs imply joint rate I(y)+cJ(z) (prove rectangles for lower, finite product cover on compact/exponential tightness for upper). Continuous sum contraction gives good rate
I_c(u)=inf_{y∈R}[I(y)+cJ(u−y)].
- If n_s→∞ and n_s s→0, use speed n_s. For any ε>0, P(|Y_s−y0|>ε)≤exp[−c_ε'/s] for sufficiently small s by Theorem B and positive inf I outside neighborhood; hence 1/n_s log probability→−∞. Then log \widehat V_s exponentially equivalent to y0+Z_{n_s} on speed n_s and inherits rate J(u−y0). If n_s stays bounded no population concentration or such LDP is claimed.

This shows precisely which fluctuation mechanism determines empirical rare events as population grows relative to reciprocal reset size; it applies only to full common simultaneous reset of all sampled particles, not arbitrary batches or asynchronous reset.

## Verification checklist

Check positive and negative moment domains, recurrence using tail integral and stationarity generator compensation, base fractional strip uniform control, ℓ_s identity and endpoint finite mgf, steepness/y range and tilted proof; verify factor of 2 in Dufresne normalization, strict inequalities and rate comparison directions. Population phase speed convention and small n exception explicit. Full prior gate must focus actual speed1/s LDP, not common stationary existence or classical exponential functional mechanism; no first claim without further literature.
