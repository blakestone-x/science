# Exact two-sided Pareto tails of active Brownian reflected-path likelihood weights and estimator limit laws

Frozen candidate 2026-12-28. This is separate companion to exact 20,801B moment-phase result Tasinkevych-Le-Ryabov-ActiveBrownian-UphillDownhill-Reweighting-AllSmoothAngularDrifts-Exact-AllRealMoment-Phase-InfiniteVariance-LowNoise-WeakActivity-TruncationRisk-Companion-20261229.md and mandatory He priority editorial Tasinkevych-Le-Ryabov-ActiveBrownian-MomentPhase-Mandatory-He-WRS-P003072-Prior-Editorial-20261229.md (2139B). Independent cold proof and direct priority needed, no publication by author.

## 1. Source and prior scopes

Tasinkevych–Le–Ryabov arXiv:2609.27425v1 Eqs.(20)–(31), §VI, exact uphill-downhill reflected-path reweighting and rare uphill reconstruction. Their original identity is correct. Mandatory Zixuan He, *Same-duration first-passage reweighting between unequally distant walls*, WRS-P003072-v1 Dec4 2026, https://worldresearchstate.com/research/papers/WRS-P003072/v/1/ (direct full-text checked by independent prior lane), Theorem1 and Eqs4–6 exact directional and half-weight identities, sharp all-p>1 short-time distance condition, §5 Eq10 long-time sufficient bound, passive entire criterion. Equal distances reduce transport to reflection. Neither original nor He states the following exact all-duration power-law tails, pole residue, stable or critical Gaussian limits. Classical prior Girsanov/Feynman–Kac gauge, compact positive operators and analytic perturbation, classical Wiener–Ikehara (e.g. J. Korevaar, Distributional Wiener–Ikehara theorem and twin primes, Indagationes Mathematicae 16(1) (2005) 37–49, https://staff.fnwi.uva.nl/j.korevaar/DisWieIke.pdf , classical Laplace–Stieltjes form in introduction), generalized iid stable and normal domains of attraction (Feller vol II Ch XVII) explicitly credited. This is model-specific spectral nonlattice verification and residue/tail application, not first Tauberian or generic stable CLT. Direct conventional search for source rare estimator tail no exact match; WRS mandatory prior as above, Diderot first-passage reweighting0. Provisional priority.

Model: a,D,κ>0, nonconstant smooth real f on S¹, independent B,C with
 dX=f(φ)dt+sqrt(2D)dB, dφ=sqrt(2κ)dC,
 T=first exit of X from (−a,a), initial μ0=δ0(dx)dφ/(2π).
Define W_t=exp[−D^-1∫_0^t f(φ_s)dX_s], W=W_T. Ito/Stratonovich agree. E_+= {X_T=a} and Π_+=P_f(E_+)>0. Source a=1/2, κ=1, f=D F+Ucosφ. All below concern conditional law P_+=P_f(·|E_+), iid samples only. For other side same derivation with exit function g_z^- and associated constants. Passive constant f excluded because conditional W deterministic.

From moment-phase companion, for real r the killed semigroup K_r(t) of
 L_r=D∂xx+κ∂φφ +(1−2r)f∂x+r(r−1)f²/D
has real simple principal spectral bound λ(r), analytic convex, λ(r)=λ(1−r), λ(0)=λ(1)<0, and finite threshold r_*>1 with λ(r)<0 iff 1−r_*<r<r_*. λ crosses upward at r_* and downward at r_-=1−r_*, hence λ'(r_*)>0 and λ'(r_-)<0 (convexity: λ'(r_*)≥−λ(1)/(r_*−1)>0; symmetry exact). For real r the killed kernel compact strictly positive in interior, positive right and left PF eigenvectors, K_r(1) spectral radius e^λ.

**Main theorem.** Let R_r,L_r^* denote positive right and left PF eigenfunctions of K_r(1) at r=r_* or r_-, normalized by ∫ L_r^* R_r=1 (notation L_r^* here denotes eigenfunction, not adjoint differential expression). Let
  g_r(x,φ)=E_f^{x,φ}[W_T^r 1_{T≤1,E_+}],
where W starts at this state. Define
  C_+ = μ0(R_{r_*}) ∫ L_{r_*}^* g_{r_*} /(Π_+ λ'(r_*)),
  C_- = μ0(R_{r_-}) ∫ L_{r_-}^* g_{r_-} /(Π_+ [−λ'(r_-)]).
Both constants finite and strictly positive, invariant under reciprocal scaling of eigenfunctions. Then
  P_+(W>w) ∼ c_+ w^{-r_*}, c_+=C_+/r_*,
  P_+(W<ε) ∼ c_- ε^{r_*−1}, c_-=C_-/(r_*−1).          (1)
All tails exact regular variation (not just logarithmic exponent or moment obstruction), no periodic multiplicative modulation. The positive and negative threshold residues determine the constants. Model-specific exact transition kernel verification below.

## 2. Entire finite-time complex tilt on the killed cylinder

For z∈C and t=1 define bounded operator
  K_z g(x,φ)=E_f^{x,φ}[W_1^z g(X_1,φ_1)1_{T>1}],
with W^z=exp(z log W) using real log. The process can be continued outside the interval for definition of W_1, then killed by indicator. For real z this is K_z(1) above by bounded Girsanov. Define g_z as above at complex z, with bounded stopping T≤1.

For each real r the real kernel k_r(x,φ;x',φ') is bounded on the compact cylinder interior (uniformly elliptic killed drift diffusion with bounded smooth potential and t=1 positive), strictly positive. For complex z, integrated transition measure is dominated in total variation by real K_Re z, so admits kernel k_z with |k_z|≤k_Re z. Entire analyticity in Hilbert–Schmidt norm follows directly from weighted conditional kernel representation (given explicitly below), with local dominating kernels. For z in |z−z0|<δ/2 and r0=Re z0, pointwise |W_1^{z0}| exp(δ |log W_1|)≤W_1^{r0+δ}+W_1^{r0−δ}. This gives Hilbert–Schmidt domination of the absolute sum of the Taylor series kernel terms at radius δ/2 by k_{r0+δ}+k_{r0−δ}; the same domination controls Taylor remainders, e.g. on radius δ/2 the tail after m terms bounded by 2^-m times the exponential radius-δ sum. Both real kernels bounded, finite-volume domain. Consequently K_z entire as compact operator on complex L²; likewise g_z entire L² (bounded stopping term with uniform real moment bounds from bounded Girsanov), scalar μ0 g_z entire, and row functional μ0 K_z entire in L² dual norm by integrating kernels at fixed x=0 against uniform angle and using same bounded-kernel domination. This handles singular initial measure without assuming point evaluation continuous on L².

For each z with r_-<Re z<r_*, absolute convergence of slab expansion from earlier proof gives
  M(z):=E_+ W^z
    =Π_+^-1 [ μ0 g_z + μ0 K_z (I−K_z)^−1 g_z ].       (2)
Indeed |K_z^n g_z|≤K_Re z^n g_Re z, and radius(K_Re z)<1. In particular radius(K_z)≤radius(K_Re z)<1 by operator positivity/norm domination iterated, so resolvent expression valid. Formula (2) extends M meromorphically wherever I−K_z invertible or near isolated simple obstruction by analytic Fredholm theorem; only local continuation across two critical vertical lines needed.

## 3. Strict complex kernel domination, no nonreal boundary pole

For every real r and γ≠0,
  |k_{r+iγ}(x,φ;x',φ')| < k_r(x,φ;x',φ')                 (3)
for interior spatial endpoints, in the kernel version below (a.e. sufficient). This strict comparison is specific to nonconstant f and independent angular/translational noises.

To prove, condition on initial and final angle and use the ordinary circle Brownian bridge law of angular path φ_s on [0,1]; its endpoint density is strictly positive. Fix such a continuous angular path. Let b(s)=f(φ_s), deterministic continuous bounded. Then
 X_1=x+∫ b(s)ds+sqrt(2D) B_1,
 Y=log W_1=−D^-1∫b(s)²ds−sqrt(2/D)∫b(s)dB_s.
Conditional on this angular path and prescribed spatial endpoint x', B_1 fixed and the remaining B path is standard Gaussian Brownian bridge plus linear endpoint interpolation. The deterministic stochastic integral has Gaussian conditional distribution; conditional variance of Y exactly
  (2/D)[ ∫_0^1 b(s)^2 ds−(∫_0^1 b(s)ds)^2 ].        (4)
This follows by projection of Wiener integral onto B_1 (covariance ∫b). It is strictly positive whenever b is not a.e. constant. The conditional Brownian bridge and integral can be represented by unconditioned bridge plus deterministic endpoint shift; thus a measurable version of conditional kernel exists for every spatial endpoint, and conditional variance formula holds in that version. Conditioning on the event T>1 (spatial path stays inside) merely restricts this Gaussian joint law; whenever (4)>0, the resulting sub-probability law of Y is absolutely continuous. It has positive mass: for any continuous angular path and both x,x' interior, the Brownian bridge has positive probability to be uniformly close to the continuous deterministic bridge which cancels the angle-dependent integrated drift and interpolates linearly between x and x'. This deterministic bridge is continuous with zero endpoints after removal of endpoint interpolation; standard Brownian bridge full support in that space gives positive probability. The spatial line stays strictly inside, so sufficiently close paths survive. Exponential weight e^{rY}>0 preserves nonzero absolutely continuous mass, with finite expectation by Gaussian moments.

For the angular bridge between ANY two angles, positive probability exists of visiting an open angle set where f is near one value at some fixed interior time, and another disjoint f-value set at a later fixed interior time, because circle Brownian heat kernel strictly positive and bridge intermediate joint density is a product of positive transition densities divided by positive endpoint density. By continuity, b then is nonconstant on intervals of positive time measure. The spatial endpoint normal density conditional on angular path is positive since D>0. Integrate over angular bridges with that positive density and angle endpoint density. Thus the full unnormalized conditional transition/output law of Y has a nonzero absolutely continuous component, even if other angular paths yield atoms because f has plateaux. For γ≠0, e^{iγY} cannot be constant a.s. under a measure with nonzero AC component (each phase level set countable). Equality in the complex triangle inequality would require exactly such constant phase for e^{rY} weighted measure. Therefore strict inequality (3).

More formally the conditional kernel is
 k_z((x,φ),(x',φ'))=p_ang(1,φ,φ') E_angbridge[
   p_spat(x'|b) E_Bbridge[e^{zY}1_{T>1}|B_1=(x'−x−∫b)/sqrt(2D)] ],
where conditional deterministic integrals and Bbridge law as above. The formula is a version by disintegration and independence of angular/translational Brownian motions. For fixed endpoints all exponential Gaussian moments finite; uniform bounds also follow from real elliptic kernel. This validates analyticity domination in §2 and strict inequality without requiring global Hörmander rank at every angle.

At either critical line r=r_* or r=r_-, real K_r has PF radius1. For γ≠0, complex compact K_{r+iγ} has radius strictly below1. Indeed kernel domination implies ≤1. If radius were1, compactness ensures an eigenvector h≠0 with eigenvalue modulus1. Pair pointwise inequalities
 |h|=|K_{r+iγ}h|≤|K_{r+iγ}| |h|<K_r |h|
with strictly positive left PF eigenfunction of K_r. Here strict inequality holds a.e. as h nonzero on positive-measure set and kernel comparison strict for interior pairs. Integrating contradicts equality of left pairing with K_r|h| because left eigenvalue1. All integrals finite by bounded operator and L² functions/left eigen. Thus 1 is not in spectrum and (2) holomorphic across every point of the two vertical lines other than the real critical roots. This is the required nonlattice step; moment divergence alone would not yield power-law tails.

## 4. Simple real pole and its exact residue

At real critical r=r_* or r_-, K_r has simple PF eigenvalue1 and rest spectrum inside unit disk. By entire compact analytic perturbation, locally in complex z the eigenvalue branch β(z) and rank-one Riesz projection P_z are holomorphic, β(r)=1, and β'(r)=λ'(r)≠0 (on real neighborhood β=e^λ). For complementary subspace the resolvent is holomorphic in this neighborhood. Thus
 (I−K_z)^−1= P_z/(1−β(z)) + holomorphic remainder,
 P_r g=R_r ∫ L_r^* g.
Insert in (2). For r=r_*,
  M(z)= C_+/(r_*−z) + holomorphic remainder;             (5)
the coefficient positive exactly as main theorem because μ0 K_r R_r=μ0 R_r, and β'(r)>0. For r=r_-,
  M(z)= C_-/(z−r_-) + holomorphic remainder.             (6)
Here derivative λ'(r_-)<0, sign correct. In either case other complex points of same vertical line have invertible I−K_z by §3; inverse holomorphic locally by continuous inverse theorem. Hence after subtracting relevant pole the Mellin function extends holomorphically through every point of its boundary line. No global strip beyond line or uniform control at infinite imaginary part is asserted or needed.

## 5. Exact tails by classical Laplace–Stieltjes Wiener–Ikehara

We state explicitly the Tauberian theorem used: if U(y) is nondecreasing, right-continuous, zero for y<0, locally finite and ∫_0∞ e^(−s y)dU(y) converges for Re s>1, and its transform minus C/(s−1) extends continuously to Re s=1 (analytic continuation through every point is stronger), then U(y)~C e^y as y→∞ for C>0. This is the classical Wiener–Ikehara Laplace–Stieltjes form, as in Korevaar prior cited above, not a Tauberian argument from mere real-axis asymptotic.

For upper tail set Y=log W, r=r_*>0, C=C_+. Let M_pos(z)=E_+[e^{zY}1_{Y≥0}], holomorphic on Re z<r (including arbitrarily negative real part); in original strip M_pos=M−E[e^{zY}1_{Y<0}]. The subtracted negative-tail term is holomorphic on Re z>0 by exponential domination on Y<0, so (5) and all complex boundary continuations hold for M_pos. Define
 U(y)=E_+[e^{(r+1)Y}1_{0≤Y≤y}], y≥0, U(y)=0 for y<0.
This is nondecreasing right-continuous and finite for finite y, includes possible atom at0. Its Laplace–Stieltjes transform for Re s>1 is M_pos(r+1−s). At s=1 this has positive pole C/(s−1); subtracting it gives local holomorphic extension at each vertical-line point by §3–4. On every compact vertical segment these local extensions patch continuously by analytic uniqueness on overlap, sufficient for classical theorem; no need uniform control as |Im s|→∞. Hence U(y)~C e^y.

Recover strict upper tail using integration by parts for the right-continuous distribution function U, excluding possible boundary atom:
 P_+(Y>y)=∫_(y,∞) e^{−(r+1)t} dU(t)
        =−e^{−(r+1)y} U(y)+(r+1)∫_y∞ e^{−(r+1)t} U(t)dt
        ∼(C/r)e^{−r y}.
Indeed boundary at ∞ vanishes, and U(t)~C e^t uniformly in the relative sense for all t≥y as y→∞; subtracting two positive-order constants yields positive C/r. This directly gives W>w tail, no continuity of W distribution required.

For lower tail use Y'=-log W, r'=r_*−1=−r_->0, transform M(−z). Formula (6) gives C_-/(r'−z) and the same holomorphic boundary property; repeat to obtain P_+(Y'>y)~C_-/r' e^(−r'y) and hence W<ε. This proves (1).

The original exact reflection gives optional cross-side constants: for any function of weight, P_f on uphill is the W tilt of downhill with weight inverted, since reflected path has W(ℛω)=1/W(ω). Thus
 P_f(W<ε | E_−)=(Π_+/Π_−) E_+[W1_{W>1/ε}]
    ∼ (Π_+/Π_−) (r_*/(r_*−1)) c_+ ε^(r_*−1),
using ordinary tail integration of regularly varying upper tail. Analogous upper tail on uphill from downhill lower tail by integration of W 1_{W<ε}; constants are reciprocal relations, not independent new reflection principle.

## 6. Exact fluctuation regimes of the iid rare-event estimator

Let m=E_+W=Π_−/Π_+, and iid observed conditional downhill weights W_i. Let S_n=Σ_i W_i. By (1) and classical stable-domain theorems for iid positive variables:
* If 1<r_*<2, n^(−1/r_*) (S_n−n m) converges to the centered strictly r_*-stable law Z with Lévy measure r_* c_+ x^(−r_*−1)1_{x>0} dx and characteristic exponent ∫_0∞(e^(itx)−1−itx) r_* c_+ x^(−r_*−1) dx. The convention subtracts full mean, valid integral convergence at zero and infinity for r_*∈(1,2). No negative heavy tail since W−m bounded below.
* If r_*=2, centered truncated second moment E[(W−m)²1_{|W−m|≤u}]∼2 c_+ log u by tail integration (a term u²P(W>u) bounded and centering negligible). Choose a_n=sqrt(c_+ n log n). Then n ℓ(a_n)/a_n²→1, nP(|W−m|>a_n)→0, classical normal domain of attraction yields (S_n−nm)/a_n⇒N(0,1).
* If r_*>2, Var(W) finite positive, ordinary √n CLT for sample mean centered m, variance Var(W).

Equivalently the mean estimator fluctuations scale by n/a_n with a_n=n^(1/r_*) or sqrt(c_+n log n) in first two phases. The critical Gaussian is not a finite-variance ordinary √n CLT. These are unconditional sampling limit laws for the iid *downhill-conditioned weights*, not statistics of arbitrary correlated down/up trajectories.

The source normalized uphill time CDF has an equally sharp conditional result. For fixed finite t>0 let F_-(t)=P_f(T≤t|E_−)∈(0,1); known source identity implies E_+[W1_{T≤t}]=m F_-(t). Let
  hat F_n(t)= (Σ_i W_i1_{T_i≤t})/S_n.
Truncated numerator has finite second moment (bounded stopping) so its sample average error O_P(n^-1/2). In first two infinite-variance phases, scale n/a_n=o(sqrt n), thus numerator error negligible; denominator converges to m by law of large numbers and its centered fluctuation above. Ratio expansion then gives
  (n/a_n)[hat F_n(t)−F_-(t)] ⇒ −F_-(t) Z/m,              (7)
where Z is the stable law or standard normal of respective phase. For any finite collection of finite times use same numerator joint bound, giving rank-one joint fluctuations all driven by denominator. No process-level tightness assertion. In finite-variance phase the ordinary multivariate ratio CLT uses centered influence vector W_i(1_{T_i≤t_j}−F_-(t_j))/m. The finite-N ratio itself remains bounded and has finite variance; its asymptotic phase is not ordinary sample-mean variance assertion. Formula (7) explains precisely how a bounded-time CDF bin can still inherit heavy-tailed normalization from all durations. If Π_-/Π_+ known independently and fixed instead, bounded-bin numerator has ordinary finite-variance fluctuations; this alternative estimator is not contradicted.

No stochastic independence across physical trials is asserted; iid hypothesis explicit. No claim for full time density at a point, arbitrary smoothing, unobserved orientations, or apparatus. Classical stable law and Wiener–Ikehara inputs explicitly prior. No public edits.