# Stationary fractional delay processes: full rough-regime covariance and exact delay identifiability

Independently internally audited mathematical candidate, 28 December 2026. No external priority claim.

## Source and literature scope

Guinea Juliá and Roux, *Stationary solution for a fractional stochastic delay differential equations with multiple delays*, arXiv:2609.07524v1 (7 Sep 2026), https://arxiv.org/html/2609.07524v1 ; final journal DOI 10.1016/j.chaos.2026.119574, online Nov 28 2026. Eq. (1) is the affine real scalar delay SDE with fBM and finite delay atoms. Eq. (4) defines the causal fundamental solution. The source obtains exponentially decaying resolvent under its delay-independent condition, proves stationarity and uniqueness, and Proposition 6 (Eq. 39) with Corollary 2 establishes the H>1/2 power-law covariance. Proposition 7 (Eqs. 50–51) already provides the all-H finite discrete-delay spectrum, with its κ/(2π) normalization. The discrete case of (B.1) below is therefore prior; Section 6 explicitly leaves distributed delays and statistical estimation as future study. Its formula for finite-time covariance uses integration by parts (Eq. 6). The final abstract likewise restricts the long-lag statement to H>1/2.

Mandatory classical prior: Cheridito–Kawaguchi–Maejima (2003), fractional OU processes (no delay); Amblard/Coeurjolly et al., wavelet analysis of multivariate fBM, DOI 10.1051/ps/2012011 (vanishing-moment Taylor mechanism). Source itself cites Hale–Verduyn Lunel deterministic delay theory. Mandatory related prior: Gushchin and Küchler, Stochastic Processes and their Applications 88 (2000), 195–211, *On stationary solutions of delay differential equations driven by a Lévy process* (arbitrary finite signed delay measure stationarity); Reiß, *Minimax rates for nonparametric estimation of the drift functional in affine stochastic delay equations*, https://d-nb.info/120681005X/34 (Brownian distributed L² density and minimax estimation imply subcase identifiability); adaptive estimation 2004 includes endpoint atoms plus density; Küchler–Sørensen, Bernoulli 2013 DOI 10.3150/11-BEJ411 (model-specific discrete-observation identifiability); Tsai, CARFIMA, Bernoulli 2009 DOI 10.3150/08-BEJ143 (all-H rational-polynomial spectral model). No first general Brownian/density identification claim. Stable causal spectral factor uniqueness is classical; our scope is its exact application to fractional delay transfer functions, not claiming a new general spectral factor theorem.

Provisional direct literature gate: WRS exact 2609.07524 zero and topical four unrelated, LeftToSolve exact absent, Physics Commons exact absent, Hexagon fractional delay zero, delay identifiability keywords no exact match, published final source verified. Further primary searches found the conventional priors above but no exact theorem matching simultaneous unknown H, σ and arbitrary compact signed delay law, or the explicit finite-delay sine-Cesàro inversion. No claim of solving an unrestricted named open problem; exact completion of source's long-lag regime plus a constructive inverse-law theorem.

## Model and assumptions

Let η be any finite real signed Borel measure supported on [0,T] for finite T≥0. Its mass at 0 is the instantaneous drift coefficient. In the source setting η=bδ_0+Σ_{j=1}^N c_jδ_{τ_j}, with distinct strictly positive delays and nonzero delayed coefficients (zero coefficients are unidentifiable and should be omitted). Assume the causal fundamental solution R(t)=0 for t<0, R(0)=1, locally absolutely continuous on [0,∞), satisfies a.e.

R'(t)=∫_{[0,T]} R(t-s) η(ds),   t>0,

and obeys |R(t)|≤C e^{-κt} for t≥0, with κ>0. (For the discrete source, these assumptions follow from its stability hypothesis; general signed measure treated conditional on exponential stability.) Then also |R'(t)|≤C e^{κT}||η||_TV e^{-κt} a.e., since the causal extension vanishes for negative arguments. Write

D(z)=z−∫ e^{-zs}η(ds).

For Re z≥0, integration by parts and Fubini give

zRhat(z)−1=∫_0∞e^{-zt}R'(t)dt = Rhat(z)∫e^{-zs}η(ds),

where Rhat(z)=∫_0∞e^{-zt}R(t)dt. Hence Rhat(z)D(z)=1; D has no zeros on the closed right halfplane. Along the real positive axis D(x)>0 for sufficiently large x and it never vanishes, so D(0)>0. Particularly M_R=∫ R(t)dt=1/D(0)>0 even if R takes both signs.

Let B^H be two-sided centered fBM with H∈(0,1) and E|B_t−B_s|²=|t−s|^{2H}, σ>0. Set μ=δ_0+R'(u)du on [0,∞). Its signed total mass is zero, with exponentially decaying total variation tail and finite absolute moments of every order. Define centered process

X_t=σ∫ B^H_{t-u} μ(du)=σ∫(B^H_{t-u}−B^H_t) μ(du)

as a Bochner L² integral. The difference form makes the integrability immediate from ||B_{t-u}−B_t||_2=u^H; alternatively |t-u|^H growth is integrable. This equals the stationary stochastic convolution σ∫_{−∞}^t R(t−s)dB_s^H by finite interval integration by parts and L² boundary estimate |R(L)| ||B_{t-L}||_2→0. This is the source's stationary centered solution. The candidate affine law is Y_t=m+X_t with m=a/D(0). For general measure the same convolution solves the integrated affine equation in L². In detail let Q(t)=∫_0∞R(u)B^H_{t-u}du, or equivalently ∫_{−∞}^t R(t-v)B^H_v dv. For s<t, integrating the locally absolutely continuous kernel and accounting for its jump from zero to R(0)=1 gives Q(t)−Q(s)=∫_s^t [B^H_r+∫_0∞R'(u)B^H_{r-u}du]dr=σ^{-1}∫_s^t X_r dr. The Fubini interchange is valid in L² by the exponential R and R' bounds, polynomial ||B_v||_2=|v|^H, and compact outer time interval. The same bounds and the delay equation give ∫_0∞R'(u)B^H_{t-u}du=∫η(dv)Q(t−v). Consequently X_t−X_s=σ(B^H_t−B^H_s)+∫η(dv)∫_s^t X_{r−v}dr. Adding m=a/D(0) gives Y_t−Y_s=σ(B^H_t−B^H_s)+∫_s^t[a+∫η(dv)Y_{r−v}]dr because a+mη([0,T])=0. The inverse theorem below concerns this canonical law; it does not assert existence outside the stated exp stable setting.

## Theorem A — full all-H covariance expansion

Define M_j=∫u^j μ(du) (M_0=0), and for integer k≥0 define A_k=∫∫(v−u)^k μ(du)μ(dv). Then A_0=0, all odd A_k=0 by swapping u,v, and for j≥1 integration by parts gives M_j=−j∫u^{j−1}R(u)du. For all h≥0 the stationary covariance is

C(h)=−σ²/2 ∫∫ |h+v−u|^{2H} μ(du)μ(dv).     (A.1)

Indeed, covariance of fBM is 1/2(|t|^{2H}+|s|^{2H}−|s−t|^{2H}), the first two terms cancel because μ mass zero, and Fubini justified by exponential tail and polynomial growth. Stationarity follows because Gaussian finite-dimensional laws are shift-invariant from this formula.

For every integer M≥1, as h→∞,

C(h)=−σ²/2 Σ_{r=1}^M binom(2H,2r) A_{2r} h^{2H−2r}
       + O(h^{2H−2M−2}).                         (A.2)

Here generalized binomial coefficient and all constants depend on fixed H, μ, M. Proof: on |v−u|≤h/2, Taylor expand (1+(v−u)/h)^{2H} through degree 2M+1. Derivatives through 2M+2 bounded on [1/2,3/2], so remainder bounded C_M h^{2H−2M−2}|v−u|^{2M+2}. Integrate against |μ|⊗|μ|. On complement |v−u|>h/2, at least one of u,v>h/2; for original absolute kernel and each polynomial term, exponential tails times polynomial moments give O(e^{-c h}) after shrinking c>0. Thus full integrals can replace central truncated ones. Odd coefficients vanish and A_0=0. This argument does not differentiate the singular kernel across its zero; H<1/2 requires no singular-kernel interpretation.

In particular A_2=−2M_1²=−2/D(0)², giving, for H≠1/2,

C(h)~ σ² H(2H−1)D(0)^{-2} h^{2H−2}.          (A.3)

For H>1/2 this agrees with source Proposition 6 / Corollary 2 and classical fOU. For H<1/2 the covariance is eventually strictly negative, integrable at infinity, with precise nonzero rough-regime amplitude. The next term is order h^{2H−4}; full expansion above. In Brownian case H=1/2, every displayed Taylor coefficient vanishes, and C(h)=σ²∫_0∞R(u)R(u+h)du=O(e^{-κ h}) by Itô isometry. No nonzero power-law amplitude is claimed at H=1/2.

## Theorem B — exact stable fractional delay-law identifiability

Within above class (unknown finite T allowed), the full stationary Gaussian law uniquely determines H, σ, η and intercept a in the canonical affine solution. For a finite atomic positive-delay measure it determines exactly the list of nonzero coefficients and delays, independent of ordering; zero coefficients not part of model identity. This is an ideal infinite-information identifiability result, not finite-sample estimation, experimental validation, or a physical device claim.

Proof.

1. Spectral density. Let κ_H>0 uniquely normalize the harmonizable fBM covariance, namely 
κ_H^{-1}=∫_R |e^{ix}−1|² |x|^{-1−2H} dx.
This integral finite and positive for H∈(0,1) (near zero exponent 1−2H>−1, at infinity −1−2H<−1). In familiar normalization κ_H=Γ(2H+1)sin(πH)/(2π), though explicit Gamma identity not needed. By polarization and scaling,
E[B_t^H B_s^H]= κ_H∫ (e^{itω}−1)(e^{-isω}−1)|ω|^{-1−2H}dω.
Integral is real by symmetry, gives correct variance and increments, so equivalent Gaussian representation. Bochner L² integration against μ and this covariance representation justify applying the isometric map from the closed linear Gaussian span to weighted L² of ω. Indeed ∫||e^{i(t-u)ω}−1||_{L²(weight)} |μ|(du)<∞. The μ mass zero cancels the constant, yielding Fourier multiplier μhat(ω)=∫e^{-iωu}μ(du).

By integration by parts μhat(ω)=1+∫e^{-iωu}R'(u)du
= iω Rhat(iω)=iω/D(iω).
Consequently, using convention C(h)=∫_R e^{ihω}f(ω)dω,

f(ω)=σ² κ_H |ω|^{1−2H}/|D(iω)|²,    ω≠0.          (B.1)

Equation (B.1) in the finite discrete case is precisely the source's Proposition 7 and is included for self-containment. For general compact signed delay measures it follows from the assumed exp stable resolvent above. It is positive and continuous on R\{0}; near zero behaves const·|ω|^{1−2H} (integrable), at infinity const·|ω|^{-1−2H} (integrable). All formulae use σ>0; otherwise H and η trivially not identifiable. The stationary law determines spectral measure by Fourier uniqueness and hence uniquely this continuous density away from 0.

2. Read H, σ from high frequencies. Since |D(iω)−iω|≤||η||, as ω→+∞ |D(iω)|/ω→1. Thus

H= −(1+lim_{ω→∞}log f(ω)/log ω)/2,
σ²= κ_H^{-1} lim_{ω→∞} ω^{1+2H} f(ω).

Both limits exist; optional fixed physical time units are assumed. Identical laws therefore have identical H and σ. From (B.1) they then have identical |D(iω)| for every ω≠0 and, by continuity, ω=0.

3. Exact delay measure recovery by elementary minimum-phase uniqueness. For two candidate exponentially stable compactly supported real signed delay measures, D_i entire and nonzero on Re z≥0. Ratio G(z)=D_1(z)/D_2(z) and its reciprocal holomorphic on open right halfplane and continuous on the closed. Both have modulus one along imaginary axis. Uniformly as |z|→∞ in Re z≥0, D_i(z)=z+O(1) because |e^{-zs}|≤1 there, so G(z)→1 and 1/G(z)→1. On any right halfdisk radius L, maximum modulus bounds |G(z)| by max(1,sup semicircular boundary |G|), hence by 1+o(1) as L→∞ for fixed interior z. Applying the same to 1/G gives |G|≥1. An analytic function of constant modulus on connected open domain is constant, and high-frequency limit makes G≡1. Therefore D_1=D_2 everywhere by analytic continuation (or equality on imaginary axis alone suffices). Finite signed compactly supported measures with same Fourier transform coincide by standard uniqueness; alternatively all derivatives at z=0 agree, and polynomial density on compact union support implies equality. Accordingly η_1=η_2. This does not assume positivity of η, monotone R, finite atom count, or no distributed part.

4. Intercept. Mean m of stationary Y is a∫R=a/D(0); the recovered η determines D(0), hence a=mD(0).

This proves Theorem B. A direct consequence of (B.1) for 0<H<1/2 and Theorem A's absolute integrability is ∫_R C(h)dh=2π f(0)=0 (Fourier inversion, f continuous at 0 with value zero). Thus positive C(0) must be compensated by negative correlations. This is fractional antipersistence and does not identify any finite-sample estimator.

## Theorem C — explicit finite-delay inversion formulas

Suppose η=bδ_0+Σ_{j=1}^N c_jδ_{τ_j}, N unknown finite, τ_j>0 distinct, each c_j≠0. Recover H and σ as above. Define for ω>0

G(ω)= (σ²κ_H ω^{1−2H}/f(ω) − ω²)/(2ω).

By expansion of D(iω)=−b−Σ c_j cos(ωτ_j)+i(ω+Σ c_j sin(ωτ_j)),

G(ω)=Σ c_j sin(ωτ_j)+E(ω),
|E(ω)|≤||η||²/(2ω).

For each fixed candidate τ>0 define the Cesàro sine coefficient

c(τ)=lim_{L→∞} 2/L ∫_1^L G(ω) sin(ωτ) dω.

Error integral is O(log L/L). Using product-to-sum, the limiting coefficient of each term equals c_j if τ=τ_j and zero otherwise (positive frequencies, distinct). Thus the nonzero support of c(τ) is precisely the unknown finite delay list, and these formulas recover every sign and magnitude, even though |D(iω)| alone appears to lose phase. The remaining b is obtained from
D(0)=lim_{ω↓0}(σ²κ_H ω^{1−2H}/f(ω))^{1/2}>0,
b=−D(0)−Σ c_j,
and a=mD(0).

The constructive formula uses the complete spectrum and limits, not numerical robustness. Stability is essential to fixing the sign at zero and to the general uniqueness theorem.

## Audit checklist

- Verify source's literal only-H>1/2 long memory scope (Prop6/Cor2; Prop7 discrete spectrum already prior), latest published source, and classical fOU/wavelet and delay identifiability prior.
- Fourier convention normalization via integral; no implicit fractional noise derivative for rough H.
- Signed μ cancellation M0=0, M1=−1/D0; correct coefficient and sign, Brownian boundary.
- Taylor tail rigorous using u or v>h/2; no absolute convergence issue near |h+v−u|=0 (power positive).
- D no closed-right-halfplane zeros via causal resolvent transform, not arbitrary stable-looking parameter conditions; sign D(0)>0 by real continuation.
- Spectral factor max principle on halfdisks both reciprocal functions, ratio uniform→1; finite compact signed measures uniqueness.
- Sine extraction lower limit 1 avoids zero singularity; b recovery sign; intercept mean; zero delays coefficient collapse.
- Scope: theorem on canonical stationary exponentially stable affine fractional delay law; no universal stability criterion, finite-data estimation, or empirical/physical claim.
