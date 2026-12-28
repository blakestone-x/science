# Exact moment phase of reflected-path rare uphill reconstruction; low-noise and weak-activity thresholds, sharp truncation risk

Frozen candidate 2026-12-28, independent cold and direct priority review required. Mathematical stochastic transport only, no experimental validation.

## 1. Source and actual scope

M. Tasinkevych, X. M. Le, A. Ryabov, "Uphill and downhill first passage of an active Brownian particle: Asymmetry and exact path reweighting", arXiv:2609.27425v1, September 23 2026, https://arxiv.org/html/2609.27425v1 . Eq.(5) and (6) specify independent translational and angular Brownian motions, projected state X∈(−1/2,1/2), angular coordinate φ∈S¹, initial X=0 and uniform φ. Eq.(20),(21): Σ=F X_T + (U/Dtilde)∫cosφ ∘dX, with initial X0=0; independent noises make Itô and Stratonovich equal. Eq.(23)–(26) use W=exp(−Σ) on downhill paths to reconstruct uphill laws, and §VI and conclusion discuss experimental rare uphill reconstruction. Their reweighting identity is correct. It does not itself imply finite variance, and this is the new question addressed here. No claim to refute that identity or their numerical examples.

We treat more generally fixed a>0, D>0, angular diffusion κ>0, smooth real f on circle, independently driven
  dX=f(φ)dt+sqrt(2D)dB,
  dφ=sqrt(2κ)dC,
  T=inf{t:|X_t|=a}, X0=0, φ0 uniform.
The source is a=1/2, D=Dtilde, κ=1, f=D F+U cosφ. Define Σ_t=D^-1∫_0^t f(φ_s)dX_s and W_t=e^(−Σ_t); W=W_T. Since [f(φ),X]=0, this exactly matches the source functional. The notation f is projected drift, not dimensional external force. Downhill event E_+={X_T=a}; Π_+>0, Π_->0 for every D>0 by nondegenerate translational Brownian motion. All probability assertions about conditional weights are in P_f(·|E_+), with analogous upward result by reflection.

Prior: Girsanov change of measure up to bounded stopping times, Feynman–Kac gaugeability/principal eigenvalue correspondence (classical; e.g. Chung–Zhao, From Brownian Motion to Schrödinger's Equation, Springer 1995, and Pinsky, Positive Harmonic Functions and Diffusion, Cambridge 1995), positive compact heat-semigroup Perron theory, Kato analytic perturbation, and Stroock–Varadhan support theorem are standard inputs explicitly credited. Importance sampling finite second moment and bias–variance balancing are classical; not first generic likelihood-ratio or gauge criterion claim. Distinct source-specific advances are exact all-real moment phase with finite threshold for every nonconstant angular drift, sharp low translational-noise and weak-activity threshold scaling, and exact truncation-risk rates. Conventional exact source/title and rare reconstruction variance searches found original paper but no matching phase. Live repo exact ID 2609.27425 zero. Direct independent WRS/Diderot gate requested; provisional priority.

## 2. Exact tilted moment criterion including critical equality

For r∈R define the Dirichlet, angular-periodic elliptic generator
  L_r=D∂_xx+κ∂_φφ+(1−2r)f(φ)∂_x + r(r−1)f(φ)^2/D.       (1)
Let λ(r) be its principal real eigenvalue, spectral bound (larger sign convention); let K_r(t) be killed Feynman–Kac semigroup. For every bounded nonnegative test g:
  K_r(t)g(z)=E_f^z[W_t^r g(X_t,φ_t) 1_{T>t}]
            =E_{(1−2r)f}^z[exp(∫_0^t r(r−1)f(φ_s)^2/D ds) g(X_t,φ_t)1_{T>t}]. (2)
Indeed for deterministic bounded t or bounded stopping U, log density changing f to (1−2r)f is
  −(r/D)∫ f dX − (r(r−1)/D)∫ f² ds,
by completing squares in Girsanov. Bounded f gives all required Novikov conditions on finite horizons, and the identity on {T≤n} before passing by nonnegative monotone convergence avoids asserting uniform integrability of an arbitrary unbounded stopped exponential. Reflection X↦−X changes f to −f and preserves φ0, so at r=1, E_f[W 1_{E_+}]=Π_- exactly (source identity). All finite-horizon moments of W stopped by a fixed bound exist, since potential bounded on finite horizon.

**Criterion.** For every r∈R,
  E_f[W^r|E_+]<∞ iff λ(r)<0.                            (3)
At λ(r)=0 the moment diverges, not just at positive λ. The same criterion holds for E_- under P_f, with r interpreted for W defined identically on that side.

Proof: Set g_r(z)=E_f^z[W_T^r 1_{T≤1,E_+}], where W here uses the increment from starting z. By bounded stopping Girsanov as above, g_r≤exp(max(0,r(r−1))||f||∞²/D), positive at every interior z (uniform ellipticity implies positive probability of exit through selected boundary within unit time). It is bounded Borel and nonzero in L². By strong Markov and multiplicativity of W increments, decompose exit into integer time slabs:
  E_f[W^r 1_{E_+}]=Σ_{n=0}^∞ μ0 K_r(n) g_r,             (4)
μ0=δ0(dx)dφ/(2π). Endpoint atoms at integer times are irrelevant or choose half-open slabs; exit distribution is atom-free since uniformly elliptic killed diffusion has density for positive t, or use a consistent interval (n,n+1] and T>n; T>0 a.s. No ordinary path normalization until dividing by Π_+.

For each fixed r, K_r(1) is compact on L² of the bounded smooth cylinder, with strictly positive interior transition kernel and bounded potential. Standard elliptic heat kernels imply smoothing L²→bounded continuous interior functions at positive times. Positivity-improving compact integral operator has positive spectral radius ρ, simple positive left/right PF eigenvectors, with all other eigenvalues of modulus strictly smaller (Jentzsch/Perron theorem). Positive radius also follows from kernel lower bound on a compact interior ball. Semigroup invariance identifies ρ=e^λ(r), λ principal elliptic eigenvalue; no imaginary peripheral issue. Normalize left/right pairing to one. Thus e^(−nλ) K_r(n)g_r converges in L² exponentially to positive eigenfunction times strictly positive coefficient. Apply K_r(1) and evaluate μ0 to justify point evaluation of initial delta by smoothing; μ0 of positive eigenfunction is strictly positive. Consequently
  μ0 K_r(n)g_r ∼ C_r e^(nλ(r)), C_r>0.                 (5)
Summation (4) proves (3), including equality and either side since both exit functions positive. This establishes the classical gauge criterion directly in the needed directional form, rather than presuming full-boundary gauge divergence automatically applies to one selected side.

## 3. The complete moment interval and all active drifts

λ(r)=λ(1−r) follows by spatial reflection of (1). λ(0)=λ(1)<0: for the killed process at r=0, over any fixed duration e.g.1, from every start there is a uniform positive chance of leaving if Brownian net displacement exceeds 2a+||f||∞ in the appropriate units. Indeed if still inside at that time, net displacement cannot be that large regardless of angle-driven drift. Independent future increments and bounded drift yield an exponential survival upper bound. The same for r=1 by reflection. λ(r) is continuous and locally real analytic: common domain H² with Dirichlet x and periodic angle, smooth bounded lower-order coefficients polynomial in r, sectorial elliptic analytic family type A. Isolated principal simple eigenvalue yields local analytic perturbation. λ is convex by (2), Hölder applied to E_f^z[W_t^r 1_{T>t}] then t→∞, whose log/time tends to λ(r) by the PF argument (initial 1 nonzero). This argument for any fixed interior z uses smoothing as above.

If f is constant, W on either exit side is deterministic e^(∓fa/D); all real moments finite. Equivalently gauge transform e^{−(1−2r) f x/(2D)} removes drift in L_r and leaves constant potential −f²/(4D), so λ(r)=−Dπ²/(4a²)−f²/(4D)<0 for all r.

If f is nonconstant, choose φ_H,φ_L with f_H>f_L. There exists a smooth (or piecewise smooth) deterministic interior loop, ending at same angular and spatial position, with
  J=−∫ f(φ) dX >0.
For example hold φ_H while moving X left a distance ℓ>0; hold X fixed while rotate to φ_L; move X right ℓ there; hold X fixed while rotate back. Then J=(f_H−f_L)ℓ>0. Take ℓ<a/4, base x=0, and fixed total loop time t0>0. For any start z in sufficiently small compact interior box B around the base, prepend a smooth rotation at fixed x to base angle and a small move in x to center; the latter changes J by at most ||f||∞ times box radius. By choosing small B, all controlled paths remain strictly inside and end at base with J>2c for some c>0; common time t0 chosen by fixed parametrization of all phases. Angular rotations on local lift/circle can be smooth; no cost restriction is needed.

Make this a positive-probability stochastic event using the standard support theorem on the augmented process (X,φ,J_t) with
 dJ_t=−f(φ_t)∘dX_t,
 dX=fdt+sqrt(2D)dB, dφ=sqrt(2κ)dC.
The Itô/Stratonovich correction for J is zero because [f(φ),X]=0. All coefficients and derivatives bounded on angular lift, independent of unbounded coordinates except linear identity, so the classical support theorem applies on each finite horizon. Controlled ODE is precisely the path above with ordinary integral J. The open event that X stays strictly inside, endpoint lies in interior B and J_t0>c has positive probability for each z∈B. Dependence on initial state is continuous in probability in uniform path topology (smooth Lipschitz SDE, stochastic-integral coordinate included), so probability of open event is lower semicontinuous. Compact B gives uniform positive probability m>0. For r>0, (2) now gives
 K_r(t0)1_B(z)≥m exp(r c/D), z∈B.
Iteration gives λ(r)≥[log m+r c/D]/t0. Hence λ(r)→∞ as r→∞; symmetry gives other tail. Convexity, λ(1)<0 and continuity imply one unique r_*>1 with λ(r_*)=0, strict negative below it on the right half r≥1/2 and strict positive above it. For uniqueness, a point with λ=0 to the right of 1 has strictly positive chord slope from (1,λ(1)), and convexity forces all subsequent values positive. Symmetry gives left root 1−r_*.

**Full phase.** For every smooth nonconstant f, all downhill weight moments are finite exactly on
  1−r_*<r<r_*,
both endpoints infinite. In particular the source estimator of splitting ratio has finite variance iff r_*>2 (equivalently λ(2)<0). Unbiasedness E W=Π_-/Π_+ is unaffected, and first moment always finite. Weights unbounded on either exit side: the preceding repeated-loop events followed by a bounded-time positive-probability exit event with incremental weight bounded below show arbitrarily large W with positive probability. Alternatively divergence of some moments already implies unboundedness. Thus for nonconstant f trivial zero-variance case does not occur.

## 4. Sharp low translational-noise threshold for sign-changing active drift

Fix a,κ>0 and a family smooth f_D converging uniformly as D↓0 to a continuous f0 taking both strictly positive and strictly negative values. (The source example U>0 fixed, F bounded, f_D=DF+Ucosφ has f0=Ucosφ.) For small D the drift is nonconstant, with unique threshold r_*(D). There are constants c,C>0 independent of sufficiently small D with
  cD ≤ r_*(D)−1 ≤ CD.                                  (6)
Thus every fixed r>1 moment, including variance r=2, diverges for all sufficiently small D in this regime. This is a failure of statistical efficiency, not of the exact reflected identity.

Lower bound. At r=1+αD with α fixed positive bounded, tilt drift (1−2r)f_D=−(1+2αD)f_D is uniformly bounded and has a fixed-sign angle region with uniform nonzero magnitude for small D, by uniform convergence. From any starting angle, with uniform positive probability angular Brownian motion reaches the interior of that region within e.g.1 and then remains inside for a fixed dwell time sufficient to travel more than 2a+1 under the tilted drift. This follows from strictly positive circle transition density at time1 and common positive Brownian confinement probability on the region for fixed dwell time. The translational Brownian term sqrt(2D)B has uniformly probability at least e.g.1/2 to have sup norm ≤1/4 on this block for small D, independently of angle. If not already exited earlier, the fixed-sign dwell then forces exit from interval regardless of initial position. Thus killed tilted survival admits uniform bound C0 exp(−η t) for all small D, all α in bounded interval, by iterating blocks. Potential r(r−1) f_D²/D=(1+αD)α f_D² is at most C1 α uniformly on that interval. Equation (2) gives λ_D(1+αD)≤−η+C1α<0 for sufficiently small fixed α>0. This proves r_*−1≥cD.

Upper bound. Work under probability P_{−f_D} (not the r-specific drift), and on deterministic horizon use
  E_{f_D}[W_t^r 1_event]=E_{−f_D}[W_t^{r−1} 1_event],       (7)
the exact Girsanov relation at r=1. We construct a natural reversed-drift loop with positive work under P_{−f_D}, using angular controls only, uniform as D→0.

Choose φ+ and φ− with f0(φ+)>0>f0(φ−), and a base angle φ+ at x=0. Choose small common time t0 such that t0 sup_D||f_D||∞<a/4. Design an angular controlled path from any start in small angular box to φ+, dwell there, rotate to φ−, dwell there, rotate back to φ+. Use three fixed transition durations, sufficiently short relative to t0, so that contribution to ∫ f0 dt of all transitions can be made much smaller than the available range produced by positive/negative dwell times, and take dwell times whose sum is the fixed remainder of t0. As dwell-time allocation varies, ∫ f0 dt ranges across a fixed open interval containing 0, uniformly over starts in the small angle box. For any start x in suitably small spatial box around 0, choose allocation giving ∫ f0 dt=x exactly; hence trajectory under deterministic x'=−f0(φ) ends at 0. Both dwell periods then have a positive uniform lower bound by taking all transition durations and spatial radius small enough. Thus ∫ f0² dt≥2c>0 uniformly and all spatial trajectories stay inside by time/speed bound. Rotations can be smooth with uniformly bounded angular control energy ∫|φ'|²dt; dwell lengths vary continuously and remain positive. Each controlled angular path ends at φ+, and by uniform continuity of f0, a sufficiently small angular sup tube ensures endpoints and ∫ f0² satisfy same strict inequalities with margins. Uniform probability m0>0 of this tube follows from Cameron–Martin translation of circle Brownian lift: fixed small Brownian sup event has probability a0>0, energy of shifts uniformly bounded, and Cauchy–Schwarz gives shifted tube probability ≥a0² exp(−energy/(2κ)) up to fixed convention. Uniform convergence f_D→f0 preserves margins. No restriction on rate derivatives of f_D required for this step.

Conditional on the angular path, B is independent, and both sqrt(2D) sup|B| and sqrt(2D)|∫_0^t0 f_D(φ_s)dB_s| tend to zero in probability uniformly over angular paths (latter variance ≤2D t0 sup||f_D||²). Thus with uniform conditional probability at least1/2 for small D, under P_{−f_D} the actual process stays inside, ends in interior B (fixed small starting box), and
  −∫ f_D dX = ∫ f_D² dt−sqrt(2D)∫ f_D dB ≥ c.
All inequalities simultaneous by union bound. With probability m=m0/2 independent of D and start B, W_t0≥e^(c/D). For r=1+αD, (7) gives K_r(t0)1_B≥m exp(α c) on B. Iteration and growth characterization imply λ_D(1+αD)≥(log m+α c)/t0>0 for fixed large α. Therefore threshold upper bound in (6). Both constants depend on angular diffusion, a, limit drift and family uniform bounds; no claimed exact coefficient.

## 5. Sharp weak-activity threshold for fixed D

Fix D,a,κ>0 and v∈R, let f_U(φ)=v+U cosφ with U↓0 positive. Then
  U r_*(U) → R_*∈(0,∞).                               (8)
The constant is the unique positive root of the principal eigenvalue of the following Dirichlet generator at parameter R:
  A_R^0=D∂_xx+κ∂_φφ+(v−2R cosφ)∂_x
                 +(R² cos²φ−R v cosφ)/D.             (9)
No elementary expression claimed.

Proof: on survival {T>t}, the constant v contribution in W_t^r is exp(−rv(X_t−X0)/D), bounded above and below by positive t-independent constants for each fixed U,r. Therefore it does not affect log growth rate λ_U(r), even if those constants vary with U,r. Set R=Ur. The remaining weight is exp[−(R/D)∫cosφ dX]. Completing squares in Girsanov as in §2 gives generator
  A_R^U=D∂_xx+κ∂_φφ+(v+(U−2R)cosφ)∂_x
             +[(R²−RU)cos²φ−Rv cosφ]/D.
For every R and U>0 its principal eigenvalue Λ_U(R)=λ_U(R/U). For U=0 this defines the nontrivial additive functional of the passive drift v with independently evolving angle, not the identically constant source passive weight. By elliptic simple-eigenvalue continuity Λ_U(R)→Λ_0(R) for each R as U↓0 (fixed D>0, common domain and coefficients continuous). Λ_0 even since φ→φ+π swaps R sign, convex by Hölder, Λ_0(0)<0 by killed exit, and Λ_0(R)→∞ as R→∞ using the interior closed-loop support argument §3 with additive J=−∫cosφ dX under base process dX=v dt+sqrt(2D)dB. Hence unique positive root R_*. For any R_-<R_*<R_+ on positive side Λ_0(R_-)<0<Λ_0(R_+); continuity yields same signs for small U, so R_-<U r_*(U)<R_+. Let bracket shrink, proving (8). In particular for fixed D,v small activity has finite variance, in contrast to §4. No interchange with D→0 asserted.

## 6. Sharp deterministic time-truncation MSE for the splitting estimator

Consider n iid completed downhill paths (conditional law P_f(·|E_+)). The source weight W is the unnormalized uphill/downhill splitting ratio estimator: m=E_+ W=Π_-/Π_+. Define hard time-truncated estimator
  mhat_{n,N}=n^-1 Σ_{i=1}^n W_i 1_{T_i≤N}
with integer N≥0 (N=∞ permitted when finite second moment). This is a biased but finite-variance approximation for finite N. We classify mean squared error for fixed model f nonconstant, as n→∞; constants depend on parameters. No minimum across alternative importance sampling proposals, no optimality claim for all estimators, no finite-N ratio CLT assertion.

Set a0=−λ(1)>0 and b0=λ(2). From §2 precise positive slab asymptotic (5),
  B_N=m−E_+[W 1_{T≤N}]=Θ(exp(−a0 N)),
  E_+[W² 1_{T≤N}]=Θ(exp(b0 N)) if b0>0,
                        Θ(N) if b0=0,
                        converges to finite moment if b0<0,
as N→∞. Conditional normalization Π_+ just a fixed factor. Means ≤m, so variances have the same diverging orders if b0≥0; if b0<0 they converge by dominated convergence to finite strictly positive Var(W), using nonconstant drift's unbounded weight. Therefore for large N,
  MSE(mhat_{n,N})=B_N²+n^-1 Var(W1_{T≤N}).
If b0>0 choose integer N=(log n)/(2a0+b0)+O(1), yielding Θ(n^(−2a0/(2a0+b0))). No other deterministic N improves this order: either N below the balancing value gives no smaller order bias², or above yields no smaller order variance/n. If N stays bounded along subsequence, positive bias bounded below so worse. If b0=0, choose N=(log n)/(2a0)+O(1), MSE Θ(log n/n). Any N≤(log n)/(4a0) gives bias² at least c n^-1/2, while N above gives variance/n at least c log n/n (bounded N excluded). If b0<0, N=∞ unbiased estimator MSE Var(W)/n; any large finite N has variance bounded below by positive constant, bounded N positive bias, so best deterministic truncation order Θ(1/n). In passive constant drift conditioned W constant, untruncated variance zero, exactly separate.

These risk statements concern deterministic exit-time truncation of the *splitting ratio mean* from iid completed downhill paths; an experimental dataset of correlated trajectories or an algorithm that cannot condition on exit side is outside scope. The source time density reconstruction on a bounded time bin always has finite all weight moments when the bin is truncated, by bounded-time Girsanov. But a total-weight normalization across unbounded τ may have infinite second moment. For any nontrivial finite-time CDF target F_-(t)∈(0,1), the standard self-normalized influence W(1_{T≤t}−F_-(t)) has infinite variance when b0≥0, because the second-moment tail T>t diverges while finite bin is bounded in expectation. The finite-N ratio itself lies in [0,1] and thus has finite variance; no blanket claim of absence of every possible CLT or stable limit. This distinction is essential. No physical or empirical claim.

## 7. Release checks

Check source latest version, WRS/Diderot/LTS and other specialty direct prior before release, then dual mathematical cold. Classical Girsanov, FK and gauge/Perron ingredients already known; distinct all-smooth-drift threshold, sharp D and U orders, and source-specific truncated-risk phase. No public edits by author.