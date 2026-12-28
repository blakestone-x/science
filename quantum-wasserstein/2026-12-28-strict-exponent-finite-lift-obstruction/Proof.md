# Exact finite quantum cost lift for strictly larger exponent exists iff the observable has finite spectrum
Unified preferred theorem, 2026-12-28 22:14 UTC. Three independent mathematical audits passed; precise priority provisional. Primary source Bunth–Pitrik–Titkos–Virosztek arXiv2501.08066v3 Conj9 expressly finite-spectrum observables; already solved exactly by TrueTuring PR30875 Nov15, anonymous Zenodo DOI10.5281/zenodo.24261889 Nov15, Ma–Zhang DOI10.5281/zenodo.24768016 Dec3, Karahuseyinoglu Dec17/kimihiro64 Lean. Current OQP C14 https://open-quantum-problems.vercel.app/p/C14 states prior and only vaguely notes finite representations can fail for arbitrary spectra (line69). Anonymous source release https://evidencepress.org/releases/quantum-transport-cost-cones/ next project4 explicitly asks extending inclusions/sign to unbounded observables finite moments. This result gives complete negative boundary of naive exact finite-sum inclusion beyond finite spectrum for *all strict exponent increases*. Finite-spectrum sufficiency is exact C14 prior, not new. Separate countable quadratic lift yields positive corrected-cost extension under finite moments. Mandatory metric geometry prior: Le Donne–Rajala–Walsberg arXiv1609.03377v1 *Isometric embeddings of snowflakes into finite-dimensional Banach spaces* https://arxiv.org/abs/1609.03377 Theorem1.1 (2016), classical Schoenberg strict negative type, Mendel–Naor snowflake and Ball compression. No new scalar metric-geometry claim. Earlier q=2 note contains optional structural commutator proof; here much shorter general spectral-localization proof (prior lane key simplification).

## Theorem (all strict p<q)
Let H nonzero separable complex Hilbert space, A arbitrary selfadjoint (bounded/unbounded, pure point/continuous/mixed). For r>0 define positive operator K_r(A)=|A⊗I^T−I⊗A^T|^r via commuting joint spectral functional calculus: function |x−y|^r on tensor spectral measures. Fix 0<p<q<∞. There exist finitely many arbitrary selfadjoint B_1,...,B_k on H (allow unbounded or noncommuting) with
K_p(A) = Σ_{j=1}^k K_q(B_j)
as exact equality of positive quadratic forms (domain of left equals intersection of right form domains, values equal) **if and only if A has finite spectrum**. More quantitatively, number of distinct spectral points of A is uniformly bounded by a number depending only on p/q and k when q≥1, via Le Donne–Rajala–Walsberg Thm1.1; when 0<q≤1 a bound 2^(2^k) suffices via elementary monotone subsequence. For q=2 and 0<p<2 sharp rank ≤k+1 by strict negative-type Euclidean rank (known finite-rank shadow, proof below). Equality p=q always trivial and specifically excluded. No q=∞ (source definition asymptotic norm different). This theorem works for unbounded A even if exact form identity only assumed, and no B_j boundedness/commutation/finite spectrum assumption.

## 1. Spectral-localization reduction to finite scalar configurations
Suppose form equality holds. Let λ_1<...<λ_N be any finite list of distinct real spectral points of A. For each sufficiently small ε>0 choose unit u_i^ε in nonzero A spectral projection E_A((λ_i−ε,λ_i+ε))H. Such projections nonzero since λ_i in spectrum; disjoint intervals if small enough. No eigenvectors, finite rank, or convergence of vectors needed.

For any i,l product u_i⊗bar u_l lies in form domain K_p(A), with bounded scalar product spectral support; LHS form value
C_{il}^ε=∫∫ |x−y|^p dμ_{A,u_i}(x)dμ_{A,u_l}(y)
has diagonal ≤(2ε)^p and C_{il}^ε→|λ_i−λ_l|^p by continuity on shrinking bounded rectangles. Form equality implies product vector lies in every right form domain, and
C_{il}^ε=Σ_{j=1}^k E|X_{ij}^ε−Y_{lj}^ε|^q,
where X_{ij} has the probability spectral law of B_j in u_i, Y_{lj} independent with law of B_j in u_l. These are auxiliary independent real random variables, just scalar product spectral theorem; no common joint law across j needed. In particular diagonal gives every iid pair difference E|X_{ij}−X'_{ij}|^q≤(2ε)^p. Hence each law has finite q-th absolute moment (take y in a bounded set with positive law, integrate |x|^q≤2^{max(q−1,0)}(|x−y|^q+|y|^q)). This handles all unbounded B_j directly from assumed form equality.

### q≥1
Define m_{ij}=E X_{ij}, finite since q≥1. Jensen conditional on X_{ij} gives
E|X_{ij}−m_{ij}|^q ≤ E|X_{ij}−X'_{ij}|^q ≤(2ε)^p.
For pair i,l, Minkowski and reverse triangle inequality in classical L^q imply
| (E|X_{ij}−Y_{lj}|^q)^{1/q} − |m_{ij}−m_{lj}| | ≤ (E|X_{ij}−m_{ij}|^q)^{1/q} + (E|Y_{lj}−m_{lj}|^q)^{1/q} ≤2(2ε)^{p/q}.
Here q=1 valid; no use q<1. Each cost component root is uniformly bounded as ε→0 since nonnegative sum C_{il} bounded, hence differences of their q powers tend to zero. Thus Σ_j|m_{ij}−m_{lj}|^q→|λ_i−λ_l|^p.

### 0<q≤1 (independent elementary solution, not covered by Banach theorem)
No first moment assumed. By averaging y under iid law choose real anchor a_{ij}^ε with E|X_{ij}−a_{ij}|^q≤ E|X_{ij}−X'_{ij}|^q+ε (if average zero any suitable almost-sure anchor; always choose point with value≤mean+ε). Thus anchored q-moment tends0. Scalar inequality for 0<q≤1:
||x−y|^q−|a−b|^q|≤|(x−y)−(a−b)|^q≤|x−a|^q+|y−b|^q.
First step follows |u+v|^q≤|u|^q+|v|^q applied both directions. Hence
|E|X_{ij}−Y_{lj}|^q−|a_{ij}−a_{lj}|^q|≤E|X_{ij}−a_{ij}|^q+E|Y_{lj}−a_{lj}|^q→0.
Therefore Σ_j|a_{ij}−a_{lj}|^q→|λ_i−λ_l|^p. This proof also works q=1, though redundant.

In either case let b_i^ε∈R^k be vector of means or anchors. Translate by b_1^ε so base vector zero. Since pair q-power sums to base converge finite, each coordinate difference bounded, even if individual means/anchors diverge as ε→0. Choose ε_n↓0 and common convergent subsequence of finitely many centered vectors, limits b_i∈R^k. Obtain **exact finite scalar representation**
|λ_i−λ_l|^p = Σ_{j=1}^k |b_{ij}−b_{lj}|^q for every i,l.     (*)
This is the sole quantum-to-metric step and works for arbitrary unbounded A, B_j (form domain handled by product spectral integrals). No need normal maps, commutation, continuum measure selection, or eigenvectors.

## 2. Infinite spectra impossible for q≥1 by classical normed snowflake obstruction
For q≥1, (*) says map λ_i↦b_i realizes the α=p/q∈(0,1) snowflake of ordinary line metric on N distinct points isometrically into k-dimensional normed space ℓ_q^k:
||b_i−b_l||_q=|λ_i−λ_l|^α.
Le Donne–Rajala–Walsberg arXiv1609.03377v1 Theorem1.1 explicitly states: for α∈(0,1) and integer k, there is universal cardinality bound N(k,α) for any α-snowflaked metric space admitting isometric embedding in k-dimensional normed vector space. Thus if A spectrum infinite choose more than bound many distinct spectral points, contradiction. Even existence of arbitrarily many spectral points impossible. No claim new metric theorem; this is exact quantum spectral-form reduction to classical obstruction. q=1 valid normed ℓ_1 and α=p.

For q=2 sharpen to N≤k+1 using strictly negative type of |x−y|^p (0<p<2). For any real c_i sum0, cosine Hilbert feature identity k_j(x)=cos(tx+θ)−cosθ gives Σ c_i c_l|λ_i−λ_l|^p=−2||Σ c_i F(λ_i)||², strictly negative unless c=0 (if feature sum zero, Σ c_i e^{itλ_i}=0 all t by continuity and positive phase measure, Vandermonde derivatives at0 force c=0). Thus any Euclidean realization b_i affinely independent; finite rank n−1 sufficiency classical and anonymous prior Prop10.1. Detailed separate q2 note.

## 3. Infinite spectra impossible for 0<q≤1 (elementary reverse Minkowski)
For a sequence b_1,...,b_N in R^k ordered by increasing λ, iterated Erdős–Szekeres monotone subsequence theorem yields a subsequence of length3 which is coordinatewise weakly monotone, with monotonicity direction allowed to differ by coordinate, whenever N≥2^(2^k)+1. Explanation: any real sequence of length (r−1)^2+1 has a nondecreasing or nonincreasing subsequence of length r (standard increasing/decreasing theorem, ties handled by weak monotonicity). Set f(r)=(r−1)^2+1, iterate k times starting target r=3, giving f^k(3)=2^(2^k)+1. Earlier coordinate monotonicity preserved under further subsequences. This is finite cardinality bound, no diagonal infinite construction.

Take three indices i<l<m of that subsequence. Set h=λ_l−λ_i>0, t=λ_m−λ_l>0. Define nonnegative vectors u_j=|b_{lj}−b_{ij}|, v_j=|b_{mj}−b_{lj}|; coordinatewise monotonicity implies |b_{mj}−b_{ij}|=u_j+v_j. For q∈(0,1], nonnegative vectors satisfy reverse Minkowski
(Σ(u_j+v_j)^q)^{1/q} ≥ (Σu_j^q)^{1/q}+(Σv_j^q)^{1/q}.
Proof: if A0=(Σu^q)^(1/q), B0=(Σv^q)^(1/q) both positive, apply concavity of t^q coordinatewise to (u+v)/(A0+B0)=(A0/(A0+B0))(u/A0)+(B0/(A0+B0))(v/B0), sum yields ≥1 after powering; if one zero immediate. For q=1 equality. By (*) this gives
(h+t)^{p/q}≥h^{p/q}+t^{p/q}.
But α=p/q∈(0,1), h,t>0 ⇒ strict opposite by strict concavity/subadditivity of t^α. Contradiction. Thus N≤2^(2^k), hence infinite spectra impossible for q<1 too. We do not cite normed Banach theorem in nonnormed q<1 regime; proof fully elementary.

## 4. Finite-spectrum converse (known C14)
If A has n finite spectrum (n=1 gives zero cost, represent by one zero observable if needed), use exact C14 prior scalar positive integral representation for p<q:
|x−y|^p=κ^{-1}∫_0∞∫_0^{2π}|cos(tx+θ)−cos(ty+θ)|^q t^{-1−p} dθ/(2π)dt,
κ=2^q [(1/(2π))∫|sin θ|^q dθ] [∫_0∞ |sin(s/2)|^q s^{-1−p}ds]>0 (direct cosine difference and substitution, converges p<q). For finite list of eigenvalues, normalize finite pair-cost vectors by sum and use actual convex hull barycenter/Carathéodory to finite conic combination exactly (≤n(n−1)/2). Lift coefficients via B=f(A) finite spectrum; exact operator hence form equality. This proof already TrueTuring/anonymous/others, fully credit. Thus exact iff proven, with novel part necessity beyond finite spectrum. Source p=q excluded trivially identity, ∞ definition asymptotic operator norm excluded.

## 5. Priority and implication
The exact finite-spectrum source C14 already solved. This theorem addresses anonymous EvidencePress explicit next project of unbounded inclusions: **naive literal exact finite-sum lift for any strict exponent increase cannot extend to any infinite-spectrum observable**, even bounded and even allowing arbitrary unbounded noncommuting candidates. The correct countable quadratic lift for p<2 (separate companion) still establishes corrected-cost sign/sqrt triangle for arbitrary spectra finite moments. Prior metric theorem is classical, and source OQP vague 'can fail' assertion is acknowledged; direct searches so far no exact all-exponent iff/operator localization theorem. Latest v3 source finite-spectrum Lemma7 assumes eigenvectors; not used. No first-priority certainty; direct final source and registry comparison found no exact all-exponent necessity, three cold checks passed.
