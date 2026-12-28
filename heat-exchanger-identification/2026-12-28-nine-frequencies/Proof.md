# Unknown-initial-state identification for the counter-flow heat exchanger: generic nine frequencies in any open band, global compact Lipschitz inverse

Frozen mathematical companion 2026-12-28, pending independent audits and disclosure review. No hardware validation and no claim of efficiency of a physical instrument. Source arXiv:2604.26863v1 Eq.(1),(2),(5), §V, and earlier exact 18,284-byte companion Belhadjoudja-Maghenem-Witrant-CounterFlowHeatExchanger-AllFourPositiveParameters-Exact-OneInletOneOutlet-FiniteDelay-StructuralIdentifiability-Telegraph-Wavefront-Companion-20261229.md. This theorem permits one arbitrary UNKNOWN H¹ initial profile and one bounded prescribed cold-inlet periodic/quasiperiodic excitation, distinguishing it from zero-initial or matched-baseline finite-time wavefront theorem.

## 1. Priority and scope

The same mandatory primary source and prior context apply: classical Hsu–Gilbert AIChE J.8 (1962) 593–598 transfer functions, Ghousein–Witrant–Bhanot–Petagna Automatica 114 (2020) 108824 four-extremity adaptive observer for related model, Kadima Kazaku et al. IFAC-PapersOnLine 56(2) (2023) 3235–3240 numerical practical parameter identification, and Goldstein–Kac telegraph representation. Frequency-response identification and finite analytic experiment selection are established methods. In particular E. D. Sontag, "For differential equations with r parameters, 2r+1 experiments are enough for identification", Journal of Nonlinear Science 12(6) (2002) 553–583, DOI 10.1007/s00332-002-0506-0, arXiv:math/0111135v2, is the mandatory PRIOR for generic 2r+1 analytic measurements; the generic nine-frequency argument below is a self-contained application/refinement in this setting, not a new generic experiment-count theorem. No statement that nine is optimal here. Also frequency-domain identifiability for finite descriptor LFT systems, Automatica 2023 "Frequency domain identifiability and sloppiness of descriptor systems with an LFT structure", is prior context, rather than this transport PDE. Distinct source-specific content is full global and infinitesimal injectivity of cold-to-cold transfer for all four positive constants, any frequency band, compact uniform Lipschitz inverse from one bounded multisine despite unknown initial PDE state, and quantitative finite-time averaging robustness.

Direct WRS live 13,749 papers exact source2604.26863 and heat exchanger identifiability zero; direct Diderot330 heat exchanger zero per independent prior lane. Live repo exact ID zero before this work. Direct conventional searches included "counterflow heat exchanger frequency response parameter identification multisine structural identifiability", "frequency identifiability four parameters transfer function", and generic frequencies/analytic identifiability. Historic transfer-function and general identification literature explicitly credited; no exact source-model statement above was located, provisional only.

## 2. Model and exact transfer

Let θ=(u1,u2,c1,c2)∈Θ=(0,∞)^4, source PDE and boundaries:
  ∂_t h=−u1 ∂_x h+c1(c−h),
  ∂_t c= u2 ∂_x c+c2(h−c),
  h(0,t)=g_h(t), c(1,t)=g_c(t), y(t)=c(0,t).
The unknown initial state (h0,c0) lies in H¹([0,1])², with source compatibility at t=0 to the supplied actual boundary histories. No knowledge of its interior values is required. For simplicity all input/output are mathematical perturbation temperatures, so one can use bounded signed inputs around a known reference.

Set τ=1/u2, S=1/u1+1/u2, p=c1/u1, q=c2/u2, b=p/S and d=pq. The coordinates (τ,S,p,q) with S>τ>0,p,q>0 and (τ,q,b,S) on corresponding open region give smooth mutually invertible parametrizations of Θ.

As in the finite-time companion, define stopped backward telegraph (X,I), velocity −u1 in h and +u2 in c, rates c1,c2 respectively. Starting at (0,c), ζ is first exit at (0,h) or (1,c), B denotes side, μ_c is law of ζ restricted to B=c. For arbitrary initial profile and bounded input:
 y(t)=E[g_B(t−ζ) 1_{ζ≤t}]+E[f_{I_t}(X_t)1_{ζ>t}],          (1)
where f_h=h0,f_c=c0. Condition on first flip gives the unique characteristic integral solution (source regularity ensures classical); the last term is the actual initial-state contribution. At fixed θ, and uniformly on any compact K⊂Θ, there exist C,δ>0 with P(ζ>t)≤C e^(−δt) for all t≥0 and every starting state: over each block of length L=max_K max(1/u1,1/u2), conditional no-switch probability ≥exp(−L max_K max(c1,c2)), and in that event exit occurs within L. Iterating blocks gives exponential tail without any spectral assumptions. Initial H¹ functions bounded by one-dimensional embedding.

For s∈C with Re s≥0 define
  H(s;θ)=∫e^(−s t) μ_c(dt)=E[e^(−sζ) 1_{B=c}].
By exponential tail it extends holomorphically to Re s>−δ' for some δ'>0, uniformly on compact θ sets. For Re s>0, classical Laplace transform spatial ODE
  M(s;θ)=[−a_s,p;−q,b_s], a_s=(s+c1)/u1, b_s=(s+c2)/u2,
  E(s;θ)=exp M(s;θ)
yields H=1/E22(s;θ) for zero hot input and unit cold input. Derivation: [h(1);g_c]=E[0;y], so g_c=E22 y. By analytic continuation E22 H=1 on the whole common strip, hence no zeros E22 there. The matrix exponential is entire in s and real-analytic in θ; H as reciprocal is real-analytic jointly in θ and real frequency ω on all Θ×R, and its θ derivatives holomorphic in s on the common strip for each compact parameter neighborhood. This follows from local analytic composition with E22 nonzero; no parameter differentiability of the path measure is needed.

For real s→∞, W=Ss+p+q, Δ=sqrt(W²/4−pq)>0 and
  H(s;θ)=exp[(a_s−b_s)/2]/[coshΔ+(W/(2Δ))sinhΔ].
Taylor expansion gives the logarithmic derivative-ready form
  log H(s;θ)=−τs−q+(bq)/s−bq[b+(q+1)/S]/s²+O_K(s^-3).    (2)
The error and first θ derivatives are uniform for θ in compact K. For details, Δ=W/2−d/W−d²/W³+O_K(W^-5); factor denominator into e^Δ(1+W/(2Δ))/2 times [1+((1−W/(2Δ))/(1+W/(2Δ))) e^(−2Δ)], whose log exponential correction and derivatives decay exponentially uniformly on K. Then the remaining elementary expansions give
 log H=−b_s+d/W−d/W²+O_K(W^-3),
hence (2), since b_s=τs+q, W=Ss+p+q. Expansions and differentiated errors follow Taylor for analytic square root near 1 uniformly on compact parameter neighborhoods, with W comparable to s, and differentiation of e^(−2Δ) introduces only O(s) polynomial factors. Alternatively (2) agrees exactly with the first two continuous wavefront coefficients of the direct earlier theorem. H(s)>0 on positive real s so log uses ordinary real value.

The four coefficients in (2), ordered by s,1,1/s,1/s², recover τ,q,b,S smoothly: first −τ, then −q, then bq>0, last −bq[b+(q+1)/S], solve S=(q+1)/[−last/(bq)−b]>0. Hence:
 (i) H(s;θ)=H(s;θ') for every s in any open strip-connected subinterval implies θ=θ'.
 (ii) If v∈R⁴ and D_θ H(s;θ)[v]=0 for all positive real s, then v=0. Indeed divide by H(s)>0, differentiate (2); successively compare coefficients, giving zero directional derivative of four smoothly invertible coordinates. In both (i),(ii) it suffices to know equality or derivative-zero for all ω in any nonempty open interval I⊂(0,∞) with s=iω, since analytic identity theorem on connected common right half-plane/strip applies. This distinction between global and infinitesimal identifiability will be crucial for stable finite observation.

## 3. Generic nine frequencies suffice simultaneously for all positive parameters

**Theorem.** Fix any open nonempty frequency interval I⊂(0,∞). For Lebesgue-almost every ordered 9-tuple of ω_j∈I (necessarily pairwise distinct except a null set), the map
  F(θ)=(H(iω_1;θ),...,H(iω_9;θ))∈C⁹                   (3)
is globally injective on all Θ, and its real derivative D F has rank four at every θ∈Θ. For every compact K⊂Θ there are 0<m_K≤M_K<∞ (depending on fixed frequencies and compact set) such that
  m_K|θ−θ'|≤|F(θ)−F(θ')|≤M_K|θ−θ'|, θ,θ'∈K.          (4)
Here all vector norms Euclidean, complex vector viewed in R^18. No explicit optimal frequencies, universal lower conditioning or minimal number claimed. The generic count is an application of Sontag's prior analytic experiment dimension principle; proof included to make infinite-dimensional PDE setting and derivative part transparent.

Proof of generic injectivity. Let P=(Θ×Θ)\diagonal, smooth real dimension8. Define analytic complex-valued f(θ,θ',ω)=H(iω;θ)−H(iω;θ'). For every P point the analytic function of real ω is not identically zero on I by (i). Consider any simultaneous zero
  f(P,ω_j)=0, j=1,...,9.
For each j one of real or imaginary components f_j is not identically zero as a real analytic function of ω at this parameter pair. Since the component itself vanishes, there is finite order k_j≥1 with ∂_ω^ell f_j=0 for 0≤ell<k_j and ∂_ω^{k_j}f_j≠0 there. For this choice of component and integer order at every coordinate, focus on the stratum of zeros for which those derivative vanishing/nonvanishing conditions hold. At each point of this stratum the equations G_j(P,ω_j)=∂_ω^{k_j−1} f_j(P,ω_j)=0 have nonsingular diagonal Jacobian in ω_j, with other ω coordinates absent. Implicit function theorem gives a local C¹ graph of all nine ω_j over the eight pair coordinates containing the stratum within this neighborhood. Important: nearby zeros of different multiplicity need not lie on this graph, so we cover each stratum separately. There are countably many component/order choices; for each stratum, second countability gives a countable subcover of such graph neighborhoods. Projecting these graphs to I^9 gives countably many locally Lipschitz images of subsets of R^8 in R^9, each Lebesgue-null (cover bounded coordinate patches by small cubes, dimension count). Thus the set of frequency tuples admitting any distinct indistinguishable pair is null. This proves global injectivity over the entire noncompact Θ, not just almost every coefficient vector.

For rank, use P'=Θ×S³, real dimension7, with analytic f(θ,v,ω)=D_θ H(iω;θ)[v], nonidentically zero for every point by (ii). Work in countably many smooth analytic sphere coordinate charts; the same derivative-multiplicity stratification and graph covering gives a null bad set in I^9 (already 8 frequencies would suffice for rank). Outside their union and duplicate-frequency null hyperplanes, (3) is injective and immersive everywhere.

For compact K, by continuity and full rank, inf_{θ∈K,|v|=1}|DF(θ)v|=σ_K>0. Since Θ convex, the convex hull of compact K is compact in Θ. F has bounded first and second derivatives there, giving the upper Lipschitz bound and
 |F(θ')−F(θ)−DF(θ)(θ'−θ)|≤C_K|θ'−θ|².
For |θ−θ'|≤σ_K/(2C_K) obtain lower bound σ_K/2. For separated pairs the continuous ratio |F(θ)−F(θ')|/|θ−θ'| has strictly positive minimum on compact subset by global injectivity. This proves (4). The proof remains valid for compact sets with boundary, disconnected or lower-dimensional. For any fixed compact K and compact subband, a good frequency tuple remains good on K under small perturbations: use same positive derivative and separated-pair minima on compact K and uniform derivative continuity on convex hull. Therefore some rational distinct frequencies in every open band suffice on K, though the theorem gives neither a search cost nor a quantitative optimal design rule. This rational observation is optional and no unvalidated numerical guarantee.

## 4. One bounded excitation, arbitrary unknown initial, finite-time error

Choose any good nine tuple, known nonzero real amplitudes A_j (arbitrarily small, fixed) and a known smooth compatible startup. After some fixed t_0≥0, take
  g_h(t)=0,
  g_c(t)=Σ_{j=1}^9 A_j cos(ω_j t).
Before t_0, any bounded C¹ histories compatible at t=0 with actual unknown initial traces are allowed; boundary values themselves are known prescribed inputs and may be chosen to transition from an already known boundary baseline. Not necessary to know initial interior temperatures or to restart identically. A constant common reference may be subtracted by linearity if one wants nonnegative physical temperatures; no hardware excitation instruction is implied.

By (1), for t≥t_0 the output is
  y(t)=Σ_j A_j Re[H(iω_j;θ)e^(iω_j t)] + R(t),
where |R(t)|≤C_{K,t0,g,f} e^(−δt) for θ∈K. Indeed only paths with ζ>t−t_0 can sample startup, hot nonzero history, or missing negative times; all bounded boundary amplitudes and bounded initial profile give exponential error by the same survival tail. On [0,t_0] error bounded and integrable. Thus ∫_0^∞ |R(t)|dt≤C, uniformly on K for bounded initial H¹ norm and bounded startup histories.

Define finite-time deterministic Fourier estimates
  widehat H_j(T)=(2/(A_j T))∫_0^T y(t)e^(−iω_j t)dt.
Distinct positive frequencies imply for every nonzero frequency κ among ω_l−ω_j and −ω_l−ω_j,
  |∫_0^T e^(iκt)dt|≤2/|κ|.
Thus widehat H_j(T)=H(iω_j;θ)+O(1/T), constant depending on known amplitude/frequency separations, compact parameter set and bound on initial H¹ norm/startup as above. There is no need for commensurate frequencies or infinitely many separate runs. With any fixed unknown H¹ initial state, convergence holds with finite state-dependent constant even absent a known norm bound. If a finite run y_obs=y+e has deterministic additive measurement error |e|≤ε on [0,T], the Fourier estimate vector error obeys
  |widehat F(T)−F(θ)|≤C_1/T+C_2 ε,
where C_2=2(Σ_j |A_j|^-2)^{1/2}. Other noise norms may be treated by Cauchy–Schwarz, but no stochastic model assumed.

To turn this into a well-defined model parameter estimator without assuming exact numerical optimization, fix compact K containing true θ and pick any minimizer θhat∈argmin_{η∈K}|F(η)−widehat F(T)|. Continuity and compactness ensure existence. Then triangle inequality and (4) give
  |θhat−θ|≤(2/m_K)(C_1/T+C_2 ε).
For approximate minimizer with residual at most optimum plus r, add r/m_K to bound. This is mathematical deterministic consistency, with exact-model finite-time information and initial mismatch accounted for. It gives no computational optimization complexity or field uncertainty guarantee; m_K may be extremely small for poor band/amplitudes and model discrepancy not controlled.

## 5. Optional variable-coefficient obstruction, exact separate scope

Take same PDE but fixed known positive constant velocities and spatially varying smooth positive c1(x),c2(x). Let p(x)=c1(x)/u1, q(x)=c2(x)/u2. For zero hot boundary and zero initial perturbation, the cold transfer is H_c(s)=1/E22(s), where E is spatial fundamental solution on [0,1] from
  M(x,s)=[−s/u1−p(x), p(x); −q(x), s/u2+q(x)].
Define reflected/swapped coefficients p'(x)=q(1−x), q'(x)=p(1−x), and D0=diag(1,−1). A direct entrywise check gives
 M'(x,s)=D0 M(1−x,s)^T D0^{-1} + [p(1−x)−q(1−x)] I.
The fundamental solution of A(x)=M(1−x)^T is E^T, because if Φ solves Φ'=MΦ, then Ψ(x)=Φ(1−x)^{-T} Φ(1)^T satisfies Ψ'=M(1−x)^T Ψ and Ψ(0)=I, so Ψ(1)=Φ(1)^T. The scalar addition multiplies by exp(∫_0^1(p−q)). Consequently E'=exp(∫(p−q)) D0 E^T D0^{-1}. If ∫p=∫q, E'22=E22 exactly for all s, and the single cold-to-cold transfer is unchanged. By uniqueness of Laplace transforms of finite exit-time measures, all cold-only input histories produce identical zero-initial output. For example p=q=2+x (smooth positive) versus p'=q'=3−x are unequal but same transfer. This proves a genuine spatial-profile nonidentifiability even with known velocities; it is a direct transfer-reversal/reciprocity consequence, not a novel generic inverse-scattering theorem, and **not a claim about both inlet channels or known nonzero spatial initial data**. Historic reciprocity/transfer reversal prior may exist, so include only if separately priority scoped; primary constant theorem independent of it. No time-varying velocity claim.

## 6. Boundaries of result

This companion answers the exact source-model constant-coefficient structural inverse problem under one bounded chosen cold inlet and observed cold outlet including arbitrary initial H¹ transient, substantially stronger than relying on zero initial perturbation. It does not give adaptive full-state observer with unknown time-varying parameters. It applies to the mathematical source PDE only. No assertion about real exchanger calibration, sensor resolution, commercial implementation, or optimal excitation count. No public edits or external communications by author.