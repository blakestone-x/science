# Counterexample to the 2020 free-diffusion bound for every higher odd velocity order
Primary problem Fischer–Chun–Seifert, Free diffusion bounds the precision of currents in underdamped dynamics, PRE102 (2020) 012120 DOI10.1103/PhysRevE.102.012120, arXiv:1912.01469v1 https://arxiv.org/pdf/1912.01469 §IV A Eqs(31)–(33), p6, §VI p9 explicitly arbitrary spatial weight and fixed odd velocity order; source Eq12 defines Q=Var(Y)/E(Y)^2 σt, Eq28 free cubic formula tends 22/9. Signed spatial weights are not excluded in statement; no velocity-dependent force, magnetic field, multidimensional dynamics or mixed velocity orders used below. Strong direct current prior: Van Vu–Vo–Bao–Saito arXiv:2608.20013v2 https://arxiv.org/pdf/2608.20013 p5 Eq21 discussion explicitly notes their nonlinear velocity-only free diffusion counterexample lies outside this 2020 fixed-odd-order conjecture. Pietzonka PRL128 130606 (2022) pendulum clocks also known general underdamped TUR violation, not this one-dimensional constant-order linear-response setting. Dechant arXiv2202.10696 other bounds credited. Targeted searches exact source ID and Fischer–Chun–Seifert FDB counterexample fixed order/sign-changing weights, WRS-domain and Physics Commons domain found no exact match; direct registry checks documented in Priority.md. No first general underdamped TUR violation claim. Hairer–Pavliotis arXiv0707.2352 small-friction diffusion asymptotics known; we need only an elementary lower bound using Hamiltonian invariant test. Joubaud–Pavliotis–Stoltz arXiv1403.1883v2 DOI10.1007/s10955-014-1118-4 Prop3 and Prop7 supply rigorous linear response and smooth polynomial-growth Poisson solutions, which are indispensable standard prior here.

## Mandatory priority correction — 28 December 2026

[Physics Commons PC-006890](https://openrsi.foundation/openrsi-physics/commons/p/PC-006890/) records Denis Titov #2507, submitted 17 December and accepted on that platform 18 December, independently covering the original fixed odd monomial question. The earlier work gives a signed cubic cosine-weight example in U=cos x at unit temperature, homogeneous cubic in U=2 cos x, and homogeneous v^{2k+1} in U=6k cos x for every k≥2, with weak-drive then low-friction estimates and strict finite positive friction/drive examples. This predates both broad counterexample claims here. The signed and homogeneous results are therefore **independent rediscoveries of the conjecture-level answer**, not novel resolutions or the first all-orders extension. He WRS-P004036-v1 (7 December) also previously refuted n=11. The specific low-temperature barrier localization argument in a fixed cosine potential and uncertainty ratio tending to 2 for each higher odd order may be a distinct refinement, but its exact priority remains provisional. No novelty claim for the broad theorem or the signed cubic mechanism. Platform acceptance does not establish conventional peer review.

## Theorem and exact example
For every fixed odd velocity order k=2r+1≥3, there exists a smooth nonconstant periodic potential U, smooth fixed spatial weight w (signed), and unit mass and bath temperature, such that the source FDB Eq32 fails for sufficiently small finite friction γ>0, sufficiently large finite observation time t, and sufficiently small nonzero constant driving force f. In fact
 lim_{γ↓0} lim_{t→∞} lim_{f→0} Q_k^{U,f,γ}(t;w)=2,
 whereas lim_{γ t→∞} Q_k^{free,0,γ}(t;1)>2 for every k≥3.
For cubic current an explicit example is U(x)=cos x, w(x)=−cos x on ring of perimeter2π. The source right-hand asymptote is 22/9. The counterexample is to Eq32 as written; it does NOT settle the important velocity-linear Eq33, the homogeneous or nonnegative-only subclass, the ordinary long-time TUR Q≥2, nor general velocity-dependent currents already known to violate other TURs.

## Standard analytic framework and quantity to compare
Use dX=V dt, dV=[−U'(X)−γ V+f]dt+√(2γ)dW, X modulo 2π, m=k_B T=1, invariant π_f; π=π_0 with density Z^-1 exp(−H), H=v²/2+U(x). Generator L_f=A+γS+f∂_v, A=v∂_x−U'∂_v skew-adjoint in L²(π), S=∂_v²−v∂_v symmetric nonpositive, ∥g∥_S²=〈|∂_v g|²〉π. Smooth periodic bounded force, fixed γ>0, known hypoellipticity and hypocoercivity; use Joubaud–Pavliotis–Stoltz Prop1/3/7 (arXiv1403.1883, Eq2 includes constant driving as time-periodic special case; autonomous stationary law independent time) to obtain unique π_f, π_f/π→1 in L²(π) as f→0 and Poisson solutions −L_f Φ_b^f=b−π_f b for every smooth polynomial-growth b, with smooth polynomial-growth derivatives. Time-independent forcing and b allow autonomous solution by uniqueness/time translations. For f=0 and mean-zero b define Φ_b=Φ_b^0, Dirichlet coefficient D_b=〈b,Φ_b〉=γ∥Φ_b∥_S². Integration by parts justified by polynomial growth and Gaussian tails, or smooth cutoffs. Itô gives ∫_0^t b(Z_s)ds=Φ_b(Z_0)−Φ_b(Z_t)+√(2γ)∫∂_vΦ_b dW. Hence variance/(2t)→D_b for stationary π; boundary L² bounded and Cauchy cross O(√t). Polarize to D_{bc}=γ〈∂_vΦ_b ∂_vΦ_c〉=(1/2)(〈b,Φ_c〉+〈c,Φ_b〉). This defines a positive semidefinite symmetric bilinear form. For odd b,c in v, momentum flip Θ conjugates L=A+γS to L^* and acts as −1 on b,c, so 〈b,Φ_c〉=〈c,Φ_b〉=D_{bc}. All odd current equilibrium means zero.

Stationary response for arbitrary odd b is immediate using equilibrium Poisson solution as test under π_f:
 0=〈L_f Φ_b〉π_f=−〈b〉π_f+f〈∂_vΦ_b〉π_f,
 so 〈b〉π_f/f→〈∂_vΦ_b〉π=〈v,Φ_b〉π=D_{v,b}. Stationarity identity justified by Itô and polynomial growth, all moments under π_f finite (Prop2, or explicit OU convolution with uniformly bounded drift other than friction). L² density convergence gives response since derivative polynomial in L²π. In particular stationary drift u_f/f→D_v. Entropy rate for this isothermal model σ_f=f u_f (conservative potential contributes zero mean energy change), matching original Eq8. For each fixed t, stationary finite-time second moments of Y_b=∫b converge to equilibrium as f→0: π_f/π L² convergence and synchronous SDE coupling on finite intervals with bounded force derivative, coefficient difference constant f; polynomial observables controlled by uniform moments. Hence for D_{v,b}≠0,
 lim_{f→0} Q_b(t)= D_v Var_π(Y_b)/(t D_{v,b}²),
 and then lim_{t→∞} lim_{f→0} Q_b(t)=2 D_v D_b/D_{v,b}². No interchange of γ, observation time, and force limits is needed. This expression ≥2 by covariance PSD, consistent with ordinary linear-response TUR.

## Two elementary estimates, no small-friction homogenization theorem needed
1. For every smooth polynomial-growth g, Hamiltonian coboundary r0=Ag has equilibrium mean zero and
 D_{Ag}≤4γ ∥g∥_S².
 Indeed let ζ=Φ_{−γSg}; −L ζ=−γSg. Since −L(−g+πg)=Ag+γSg, Φ_{Ag}=−g+πg+ζ. Taking ζ inner product with its equation, γ∥ζ∥_S²=−γ〈ζ,Sg〉=γ〈∂_vζ,∂_vg〉≤γ∥ζ∥_S∥g∥_S. Thus ∥ζ∥_S≤∥g∥_S; triangle gives bound. All functions and solutions admissible per cited Prop7.
2. For any smooth energy test h(x,v)=sign(v) φ(H(x,v)) with nonnegative nonzero φ∈C_c∞ supported strictly above max U, Ah=0 and h smooth compact in v (near v=0 it vanishes). Let K=〈v,h〉²/∥h∥_S²>0, finite and independent of γ (φ' not identically zero). With Φ_v Poisson,
 〈v,h〉=〈−LΦ_v,h〉=γ〈∂_vΦ_v,∂_vh〉
 since Ah=0. Cauchy gives D_v=γ∥Φ_v∥²_S≥K/γ. All γ>0. This recovers lower small-friction order by elementary test, not claimed first asymptotics.

## Construct every fixed higher odd-order current as displacement plus Hamiltonian coboundary
For any smooth nonconstant periodic U and r≥1, choose a degree-r polynomial P_r orthogonal to all polynomials in U of degrees0,…,r−1 under normalized uniform spatial measure (NOT Boltzmann). Existence by Gram-Schmidt: law of nonconstant continuous U has infinite support, polynomial Gram matrices positive definite. Take P_r monic, and w(x)=P_r(U(x)). Then spatial averages ̄(w U^j)=0 for j<r, while ̄(w U^r)=̄(w²)>0. Define
 c=2^r (−1)^r ̄(w U^r)≠0,
 F(x,E)=∫_0^x [2^r w(s)(E−U(s))^r−c] ds.
For every E integrand has spatial integral zero because all coefficients of E^j for j≥1 vanish by orthogonality. Hence F periodic smooth in x and polynomial in E. Let g(x,v)=F(x,H(x,v)); Ag=v ∂_x F|E since AH=0, so
 b(x,v)=w(x)v^(2r+1)=c v+Ag.
In particular choose U=cos x, r=1, w=−cos x, then c=1 and g=−sin x v²−(1/2)sin(2x) (up to an x-independent polynomial in H): direct A g=−cos x v³−v. Unit cubic b=−cos x v³=v+Ag. ∥g∥_S²=4 〈sin²x v²〉≤4. Sign reversal of all b irrelevant to Q; one may equally use w=cos x.

Put ε=D_{Ag}/(c²D_v)≤4∥g∥_S²γ²/(c²K). Covariance PSD gives |D_{v,Ag}|≤√(D_vD_{Ag}), so |D_{v,b}|≥|c|D_v(1−√ε)>0 for small γ. Algebra:
 D_v D_b−D_{v,b}²=D_v D_{Ag}−D_{v,Ag}²≥0,
 hence
 2≤2D_vD_b/D_{v,b}²≤2[1+ ε/(1−√ε)²] →2.
For cosine cubic, ε≤16γ²/K; take any γ with γ≤√K/40, then ε≤1/100 and upper2[1+1/81]=164/81<22/9. This gives explicit friction criterion in terms of absolutely convergent one-dimensional energy test integrals (can make elementary numeric bound below). 

## Free comparison and strict finite witness
Free equilibrium V OU with unit variance, generator γ S. Probabilists' Hermite H_j orthogonal, norm²=j!, S H_j=−jH_j. Expand v^(2r+1)=∑_{j odd≤2r+1} α_j H_j(v), α_1>0, α_{2r+1}=1. Thus D_v=1/γ, D_b=(1/γ)∑α_j² j!/j, and D_{v,b}=α_1/γ. The long-time equilibrium-linear-response uncertainty product equals
 Q_free,∞=2∑α_j² j!/j / α_1²>2 for r≥1.
For r=1, v³=H_3+3H_1, ratio 2(9+6/3)/9=22/9, matches Eq28. Choose γ>0 fixed small so limiting potential current Q∞ lies strictly below free limiting coefficient (e.g. cubic bound above). Next choose finite t large such that both equilibrium-linear-response finite-t products are within one third of this strict gap of their limiting values. Finally choose sufficiently small nonzero |f| by preceding fixed-t convergence; source right side is free f→0 exactly. This yields actual finite parameter violation of 2020 Eq32, not solely comparison at a singular limit. Positivity of D_{vb} magnitude ensures denominators nonzero for these f. Source free-diffusion bound order k=1 remains unresolved.

## Possible explicit friction numerical bound (optional)
For U=cos x choose smooth nonnegative φ supported in (3/2,11/2), φ=1 on [3,4], |φ'|≤2 (smooth trapezoid via convolution of piecewise linear wider plateau). Then h as above; ∥h∥_S²≤4 E[v²]=4. Integrate v>0 substitution E=H, with max U=1: 〈v,h〉=(4π/Z) ∫ φ(E)e^-E dE≥(4π/Z)(e^-3−e^-4), Z≤2πe√(2π). Thus K≥[(e^-3−e^-4)/(e√(2π))]²>0. So for cubic take γ≤(e^-3−e^-4)/(40e√(2π)) without any unknown diffusion constant. No explicit observation time/f bound claimed, existence is rigorous.

## Remaining checks
Independent adversarial audits passed. Verify signed weight scope directly at Eq31–32 (no positivity in paper). Source homogeneous and positive examples not contradicted by this particular mechanism. General prior search may have related Hamiltonian averaging theory but an earlier exact n=11 fixed-order counterexample is credited in Priority.md. No external contact or experimental feasibility claim.

[Priority comparison](Priority.md): He WRS-P004036-v1 already refuted at n=11 homogeneous, so no first claim. See Homogeneous.md for the stronger w=1 result at all higher odd orders.
