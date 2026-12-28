# Exact finite-time structural identification of every coefficient in the counter-flow heat exchanger PDE from one inlet and one outlet

Frozen mathematical candidate 2026-12-28. Request independent cold proofs and direct specialty priority before any public use. No hardware test, adaptive convergence claim, or new engineering apparatus.

## 1. Source and prior

M. C. Belhadjoudja, M. Maghenem, E. Witrant, "Spectral Boundary Observer for Counter-Flow Heat Exchangers", arXiv:2604.26863v1, 29 April 2026, https://arxiv.org/html/2604.26863v1, Eq.(1),(2),(5) and §V. Their exact first-order 2×2 counter-flow model has four positive constant coefficients, known inlet temperatures and measured cold temperature at x=0. Their observer assumes all four coefficients known, and §V lines398–401 explicitly raises handling unknown heat transfer coefficients c1,c2 and variable velocities as future research. Our theorem is structural identification of all four *constant* coefficients from a prescribed perturbation with zero initial perturbation; it is not adaptive estimation from arbitrary unknown initial conditions nor a solution to the time-dependent PDE observer problem.

Mandatory prior:
* Hsu–Gilbert, "Transfer functions of heat exchangers", AIChE J. 8 (1962), 593–598, DOI 10.1002/aic.690080506, and Koppel's 1960s transfer-function literature are classical antecedents to the matrix-exponential calculation. No first transfer function, characteristic method or delay discovery is claimed.
* Ghousein–Witrant–Bhanot–Petagna, Automatica 114 (2020), 108824, DOI 10.1016/j.automatica.2020.108824, direct author preprint https://www.gipsa-lab.grenoble-inp.fr/~emmanuel.witrant/papers/20_Ghousein_Automatica_preprint.pdf , derives an adaptive observer with unknown in-domain parameters for a related counterflow system using boundary measurements; preprint p.10 explicitly describes four extremity sensors, p.12 experimental case one shared HTC with persistent input excitation. Their later Ghousein–Witrant et al. Automatica 2023 uncertain PDE/ODE observer likewise credits that four-temperature prior. We do not claim first coefficient estimation or first adaptive observer.
* Kadima Kazaku–Dochain–Kahilu–Kasongo et al., "Parameter Estimation of Hyperbolic Model of Counterflow Heat Exchanger", IFAC-PapersOnLine 56(2) (2023) 3235–3240, DOI 10.1016/j.ifacol.2023.10.1462, direct abstract describes practical identifiability, numerical least squares and Levenberg–Marquardt for the method-of-lines system with laboratory data. Prior studies on practical parameter identification/sensitivity also exist. Our distinction is exact global finite-time injectivity and nonidentifiability classification for the original constant-coefficient PDE with a single outlet trace and one prescribed smooth inlet perturbation.
* The Goldstein–Kac telegraph process, asymmetric two-speed two-rate versions and first-exit formulas are classical; e.g. Ratanov, "On telegraph processes, their first passage times and running extrema", Statistics & Probability Letters (2021), and Cinque 2022, DOI 10.1016/j.spl.2022.109431. We use the elementary path/characteristic representation; no first telegraph formula claim.

Direct indexed searches exact source, counterflow PDE identifiability, wavefront parameter reconstruction, exact cold outlet transient frequency, and transfer functions returned above conventional related works but no exact one-trace four-parameter recovery/earliest horizon result. Live GitHub default branch exact ID 2604.26863 returned zero. Indexed WRS exact source query no match; independent direct WRS/Diderot pending. Priority provisional, especially historic engineering literature.

## 2. Model, definitions and main theorem

On x∈[0,1], t≥0, source PDE:
  ∂_t h=−u1 ∂_x h+c1(c−h),
  ∂_t c= u2 ∂_x c+c2(h−c),
  h(0,t)=g_h(t), c(1,t)=g_c(t), y(t)=c(0,t)
with all u1,u2,c1,c2>0. Normalize length to 1 as source; for known physical length, rescale x and velocities. Here initial *perturbation* h(x,0)=c(x,0)=0. This applies either to a known identical uniform baseline after subtraction, or exactly to the difference of two experiments governed by the same constants with the SAME initial profile and prescribed inlet difference. By linearity the unknown common initial profile cancels. It does not apply to two independently unknown differing initial states, arbitrary time varying coefficients, axial conduction, unmodeled wall states, or an arbitrary single field history.

Define
  τ=1/u2, S=1/u1+1/u2 (>τ),
  p=c1/u1, q=c2/u2, b=p/S>0.
All four coordinates (τ,S,p,q), τ∈(0,S), p,q>0, parameterize the positive model one-to-one.

Prescribe only the cold inlet perturbation g_c(t)=t² for t≥0, g_h=0. Equivalently extend by t_+² before start; C¹ and zero initial compatibility exactly meet source regularity. One may change the common amplitude to any known nonzero value by linearity, or truncate smoothly after observation T; the result only depends on inputs up to T.

**Main theorem.** For every positive quadruple and arbitrary finite observation horizon T>0, trace y on [0,T] is identically zero if T≤τ. Otherwise it determines all four constants uniquely among all positive quadruples (including alternatives with different unknown τ). In fact arbitrarily short right neighborhoods after first cold arrival suffice. Define z=t−τ and three exact wavefront coefficients J,A,D by
  y(τ+z)=J z²+(A/3) z³+(D/12) z⁴+O(z⁵), z↓0.
Then τ=inf{t∈[0,T]:y(t)>0}, and
  J=e^(−q),  A=J p q/S,
  D/A=−(q+1)/S−b+q b/2.                             (1)
Consequently the inverse is explicit:
  q=−log J,  b=A/(J q),
  S=(q+1)/(−D/A−b+q b/2),
  p=bS,
  u2=1/τ, u1=1/(S−τ), c2=q u2, c1=p u1.             (2)
Here 0<J<1, A>0 and the displayed denominator is strictly positive by true-model identities. At the critical T=τ the observed function is still zero, including its endpoint value and left derivatives; a right neighborhood is necessary. For all cold-only inlet histories (zero initial perturbation), observations are identically zero before τ; no choice of waveform can extract information earlier. This is exact finite-horizon obstruction for the cold-only experiment, not a statement that a hot-inlet perturbation cannot reveal partial information earlier.

## 3. Backward characteristic representation

Let (X_t,I_t) be the piecewise-deterministic process on [0,1]×{h,c} moving at speeds −u1 for h and +u2 for c, flipping h→c at rate c1 and c→h at rate c2, stopped when it reaches (0,h) or (1,c) (outward from the generator's domain). From (0,c) it starts inward. Its first exit time ζ and side B∈{h,c} are well-defined; on each block of length L=max(1/u1,1/u2), probability of no flip before exiting is at least exp(−max(c1,c2)L)>0, so exit is almost surely finite, and has exponential tail. This tail is not needed for finite-horizon arguments.

The source PDE is precisely the backward generator equation with Dirichlet values on these exit states. With initial perturbation zero,
  y(t)=E[g_B(t−ζ) 1_{ζ≤t}].                          (3)
For rigor, condition on first flip or first boundary on each straight characteristic. This yields exactly the variation-of-constants characteristic integral equations with damping exp(−c_i s), incoming value at hitting time and coupling integral c_i exp(−c_i s) times the other field. The Markov expression satisfies them by the strong Markov property. On small intervals, the integral equation is unique by the uniform-norm contraction bound max_i(1−exp(−c_i t))<1; iterate in time, or use Gronwall. It agrees with the source's unique classical solution for C¹ boundary compatible initial conditions. Alternatively apply the backward formula first to smooth solutions and then unique mild extension. At (0,c) the starting direction points into the interval, not the absorbing exit (0,h), so there is no instantaneous exit.

For g_h=0 and g_c=t², write finite positive exit-time measure μ_c on [0,∞) for exit B=c. Then
  y(t)=∫(t−s)_+² μ_c(ds),
  y' continuous,   y''(t±)=2 μ_c([0,t]) or 2 μ_c([0,t)) as right/left derivatives of y'. This follows by dominated differentiation of y once and then one-sided differentiation. All cold exits have total rightward distance R and total leftward distance L with R−L=1, hence duration ζ=R/u2+L/u1=τ+S L. No cold exit occurs earlier than τ. A no-switch exit is at exactly τ with probability exp(−q). Every other cold exit has ≥2 flips and positive L almost surely, and no further atoms as proved below. Positivity y(t)≥e^(−q)(t−τ)² for t>τ recovers τ.

## 4. Exact first two continuous-density coefficients

Measure switch rates in spatial travel lengths: in state c, waiting distance Exp(q); in h, waiting distance Exp(p). These independent segment lengths follow directly by scaling independent exponential times by speeds. A cold exit after exactly 2n flips, n≥1, has n traversed hot/left distances ℓ_j>0 (all end by switching back), n cold/right distances r_0,...,r_{n−1}>0 ending by a switch, and final right distance r_n>0 determined by Σ_{i=0}^n r_i=1+L with L=Σ ℓ_j. The path success conditions require that each switch location lie in (0,1); straight segments then remain inside until final exit. In variables r_0,...,r_{n−1}, ℓ_1,...,ℓ_n the density, including survival of last cold segment, is
  (pq)^n exp[−q(1+L)−pL] = J(pq)^n exp[−(p+q)L]
times the indicator of the feasible region.

For fixed left vector ℓ, let V_n(ℓ) be the n-dimensional Lebesgue volume of the feasible r-vector. Since all nonnegative r_i and Σ_{i=0}^{n−1}r_i<1+L, 
  0≤V_n(ℓ)≤(1+L)^n/n!.
For L small, impose each r_i>L and Σ r_i<1. Every intermediate right position is strictly below 1 because cumulative right distance<1; each left endpoint is positive because the first right step>L and total left displacement ≤L; all intermediate left endpoints also below 1. Last cold segment positive and reaches 1 for the first time. Thus this restricted simplex is feasible, giving 
  V_n(ℓ)≥(1−nL)_+^n/n!.
For n=1 exact feasibility is r_0∈(L,1), V_1=1−L for 0<L<1.
For n=2 the bounds yield V_2=1/2+O(L) uniformly for all two left lengths with sum L→0.

For every n≥1 integrate over ℓ variables using L=Σ ℓ_j and ℓ_1,...,ℓ_{n−1}; Jacobian 1. The Lebesgue volume of the simplex of ℓ_1,...,ℓ_{n−1} with sum<L is L^{n−1}/(n−1)! (dimension n−1; no Euclidean slice normalization). Then time excess z=SL has density
  f_{2n}(z)= (J(pq)^n/S) exp[−(p+q)z/S]
       × ∫_{ℓ_1,...,ℓ_{n−1}>0,Σ ℓ_j<z/S}
            V_n(ℓ_1,...,ℓ_{n−1},z/S−Σ ℓ_j) dℓ_1...dℓ_{n−1}.
All densities exist by nonnegative Fubini; n=0 is separate atom. No finite-time infinite-switch contributions because rates finite. In particular for 0<z<S:
  f_2(z)=J(pq)/S (1−z/S) exp[−(p+q)z/S],
  f_4(z)=J(pq)² z/(2 S²)+O(z²).
The sum n≥3 is O(z²), by upper bound
  J(pq)^n/S × (1+z/S)^n/n! × (z/S)^{n−1}/(n−1)!
and local summability of the factorial series. Constants uniform on every compact positive quadruple set for z sufficiently small. Hence μ_c has exactly the atom J at τ and density near τ+z
  f_c(τ+z)=A + D z + O(z²),
  A=J pq/S,
  D=J[(pq)²/2−pq(p+q+1)]/S².
This proves (1) and the expansion of y by integrating (z−r)² against J atom and density:
  ∫_0^z (z−r)² dr=z³/3,
  ∫_0^z (z−r)² r dr=z⁴/12.
No asymptotic inverse Laplace argument or nonrigorous differentiation of an error term needed.

Independent algebra cross-check (classical transfer-function approach credited, not needed for proof). For s>0 Laplace transforms solve spatial ODE with matrix
  M=[−a_s,p;−q,b_s], a_s=(s+c1)/u1, b_s=(s+c2)/u2.
Set W=a_s+b_s=Ss+p+q, Δ=sqrt(W²/4−pq). Since (M−tr(M)I/2)²=Δ² I, its exponential is explicit. The cold-to-cold output transfer is
  H_c(s)= exp[(a_s−b_s)/2]/[cosh Δ + (W/(2Δ)) sinh Δ].
This equals E[e^(−sζ)1_{B=c}] by (3) or by ODE. Expanding Δ=W/2−pq/W−(pq)²/W³+O(W^-5) gives
  H_c(s)=e^(−τs−q)[1+(pq)/(S s)
            +((pq)²/2−pq(p+q+1))/(S² s²)+O(s^-3)],
in agreement with the direct density coefficients, including the finite-length −pq term. No Tauberian inference is used.

## 5. Quantitative inverse continuity on compact parameter boxes

This simple nonoptimal stability corollary does not require observing derivative data. Fix a compact set of positive quadruples K, T>max_K τ, and exact traces from the cold-only quadratic input. For θ,θ'∈K set ε=||y_θ−y_θ'||_{C([0,T])}. There exist K,T-dependent C,ε0>0 such that
  |θ−θ'|≤ C ε^(1/10) for 0<ε≤ε0.                 (4)
No statistical noise model or optimal exponent is claimed.

Proof: all J≥J_min>0. If τ≤τ', evaluate at τ'≤T, where y_θ' zero but y_θ≥J_min(τ'−τ)². Thus |τ−τ'|≤sqrt(ε/J_min). All traces uniformly Lipschitz on [0,T] since derivative convolution with finite measure mass≤1 gives |y'|≤2T. Align them at first arrival, comparing H(z)=y_θ(τ+z) and H'(z)=y_θ'(τ'+z) on fixed common [0,z0] with z0<T−max τ; difference≤C sqrt ε. The expansion H(z)=J z² + A z³/3 + D z⁴/12 + O(z⁵) has a uniform O(z⁵) remainder by the factorial bounds. Evaluate at z=h,2h,3h with h=ε^(1/10) times fixed positive unit constant and ε small enough. Divide each value by z² and invert the constant 3×3 Vandermonde in scaled variable k=1,2,3 to estimate differences of (J,h A/3,h² D/12). The remainder O(h³) and measurement error O(sqrt ε/h²) give
 |J−J'|≤C(sqrt ε/h²+h³),
 |A−A'|≤C(sqrt ε/h³+h²),
 |D−D'|≤C(sqrt ε/h⁴+h).
The worst is O(ε^(1/10)). Recovery (2) is uniformly Lipschitz on this compact family of true observables: denominators J,q,A,S−τ,τ and (q+1)/S uniformly positive, and each elementary reciprocal/log expression has bounded difference using positive lower bounds. Thus (4). This is an explicit inverse continuity guarantee for exact model traces and their sup-norm separation, not a validated numerical estimator for real equipment. If ε=0 use uniqueness; if ε≥ε0 compactness bounds any difference by enlarged C ε^1/10.

## 6. Complete hot-only and simultaneous-input identifiability phases

These supplementary statements clarify the precise information available before the cold transit and with only cross-channel forcing.

For hot-only perturbation g_h=t², g_c=0, define a=q/S and b=p/S. A successful backward path exiting (0,h) has equal total right and left distances R=L, so time ζ=SR. Couple to half-line x≥0 with no absorbing right endpoint, same segment-distance exponential rates q,p. Rescale spatial distances by S to obtain rates a,b and endpoint x'=S. All successful hot paths with time <S have total right distance<1, so cannot hit the far boundary. Hence hot-exit measure before S is exactly the half-line return-time law F_∞ determined only by a,b (defective where applicable). The half-line may never return; only finite times used. One-switch hot return density a exp[−(a+b)t], because its right distance x=t/S and both segment survival factors. Paths with ≥3 flips by time t have probability O(t³) using bounded-rate Poisson domination. Thus
   F_h(t)=a t−a(a+b)t²/2+O(t³),
   y_h(t)=a t³/3−a(a+b)t⁴/12+O(t⁵).
These two coefficients recover a,b from any T>0, a>0.

The finite-interval hot-exit measure is the half-line hot-return measure restricted to paths not hitting the level1 in state c before returning. Any discarded hot-return path has total right distance≥1, time≥S. For every t>S positive mass is discarded before t: the one-switch half-line paths with first right distance in (1,t/S) then no switch before returning. Thus F_∞−F_h≥0, zero on t<S and strictly positive for t>S, and likewise the quadratic convolved hot trace difference is strictly positive for every t>S (choose discarded return <t). From exact hot-only output we identify a,b and, if T>S, identify S as inf of times with strict discrepancy from computed half-line trace. If T≤S, only the lower bound S≥T is available (any such S' produces the same trace including endpoint). Even T arbitrarily long only identifies S,p=bS,q=aS; split into τ and S−τ remains completely undetermined, since the entire hot-exit law after scaling depends only on S,a,b and far level S, not how right/left transit times divide total equal-distance duration. This exact one-parameter family includes all τ∈(0,S). The equivalence for arbitrary hot input histories follows by convolution and these exit laws. In the initial interval T≤min(τ,τ') the cold channel contributes no information and hot channel has only the two-ratio law, so no arbitrary combination of the two boundary histories can distinguish all parameters before cold transit.

For both inlets simultaneously g_h=g_c=t², trace is convolution of total exit law. For t<τ<S, the same hot early coefficients identify a,b. Hot exits have no atoms: after at least one flip the total right travel length is the sum of completed right segments, vector with a joint density; time S times that sum cannot charge a point. The cold exits have sole atom at τ, since positive left segment sum has density by §4. Consequently the combined y''/2 has first and only jump at τ with size J=e^(−q), while before τ the hot-only law applies. For T>τ this determines τ,q and hence S=q/a, p=bS, reconstructing all four even without higher cold wavefront coefficients. For T≤τ, exactly the two ratios are identified, alternatives with same a,b and τ'≥T and S'>τ' produce identical traces; no alternative with τ'<T can match because its trace's y'' has jump. At T=τ no jump can be seen from the left. The cold-only theorem is stronger in excitation economy, and the simultaneous theorem shows a simpler alternative when both perturbations are available.

All statements concern one known model perturbation with zero initial difference; actual arbitrary unknown initial profile in a single unmatched run remains outside scope. No claim of overshoot attenuation, real-plant parameter retrieval, hardware efficiency, or safety. No public edits by author.