# Stronger free-diffusion bound counterexample: homogeneous weight w=1, every higher odd order
Supersedes concern about signed spatial weights in earlier 10341-byte Hamiltonian-coboundary paper. Same exact source Fischer–Chun–Seifert PRE102 (2020) 012120, arXiv1912.01469 §IV Eq31–32, Fig2 explicitly simulated homogeneous cubic Y3(t;1); original source right side Eq28 tends22/9. Here the weight is identically one, smooth cosine potential and genuinely positive bath temperature and friction, sufficiently small nonzero constant force, finite time. All fixed odd k≥3 fail. Does not touch linear velocity (k=1/Eq33), does not violate ordinary Q≥2 in equilibrium-linear response, and does not claim hardware demonstration. Prior and analytic dependencies same as earlier packet, in particular Joubaud–Pavliotis–Stoltz 2014 arXiv1403.1883 Prop3/7, Hairer–Pavliotis 2008 explicit small-friction diffusion for displacement, and Van Vu et al. 2026 arXiv2608.20013 explicitly outside fixed-order FDB. Titov's earlier all-order and cubic result and He's n=11 are credited in Priority.md.

## Mandatory priority correction — 28 December 2026

**Further exact-source comparison:** [Titov's immutable complete proof, Eq. 6, Eq. 8 and lines 178–193](https://raw.githubusercontent.com/DTitovAI/physics-commons-research/72ac10a95635fc5f08cf38cb0bad3555a4f13e16/pc-6890-odd-current/proof.md) proves weak-drive, weak-friction, then cosine amplitude B→∞ for every fixed higher odd order, normalized ratio→1 (Fischer–Chun–Seifert Q→2). Nondimensionalization identifies the fixed cosine/low-temperature limit here with that regime. Thus the sharp limit itself is also prior, not a novel refinement. We preserve these independent mathematical derivations as such. The explicit orthogonal-polynomial all-order signed-weight variant is an alternative construction, without a priority claim.

[Physics Commons PC-006890](https://openrsi.foundation/openrsi-physics/commons/p/PC-006890/) records Denis Titov #2507, submitted 17 December and accepted on that platform 18 December, independently covering the original fixed odd monomial question. The earlier work gives a signed cubic cosine-weight example in U=cos x at unit temperature, homogeneous cubic in U=2 cos x, and homogeneous v^{2k+1} in U=6k cos x for every k≥2, with weak-drive then low-friction estimates and strict finite positive friction/drive examples. This predates both broad counterexample claims here. The signed and homogeneous results are therefore **independent rediscoveries of the conjecture-level answer**, not novel resolutions or the first all-orders extension. He WRS-P004036-v1 (7 December) also previously refuted n=11. The sharp limit Q→2 is also covered by Titov after rescaling (see below). No novelty claim for the broad theorem or the signed cubic mechanism. Platform acceptance does not establish conventional peer review.

## Model and theorem
Let x lie on circle of length 2π, U(x)=cos x (max M=1, min m0=−1, barrier Δ=M−m0=2). Unit mass and k_B. For bath temperature T∈(0,1] and friction γ>0,
 dx=vdt, dv=(−U'(x)−γv+f)dt+√(2γT)dW.
Use observation duration t, separate from T. For any fixed r≥1, b=v^(2r+1). Define Q_b as original Eq12, σ=f〈v〉_f/T. Then there exist positive finite T,γ,t and f≠0 with Q_b strictly below the original equilibrium free-diffusion bound of same velocity order at same γ,T,t and w=1. More precisely
 lim_{T↓0} limsup_{γ↓0} lim_{t→∞} lim_{f→0} Q_b(t;T,γ,f)=2,
 with liminf also2 (for T sufficiently small and γ sufficiently small so denominator nonzero).
The comparison free limit is independent T,γ and strictly >2, equal22/9 for r=1.

## Framework with temperature
At equilibrium π_T=Z_T^-1 exp(−H/T), H=v²/2+U. Generator L=A+γ S_T, A=v∂x−U'∂v skew, S_T=T∂v²−v∂v self-adjoint negative, define Dirichlet norm ||g||_S²=T Eπ[(∂vg)²]. For mean-zero smooth polynomial-growth b let Φ_b solve −LΦ_b=b, D_b=γ||Φ_b||_S²=〈b,Φ_b〉, D_bc symmetric polarization as previous packet (variance/(2t), cross covariance/(2t)). Momentum reversal gives odd b,c response symmetry D_bc=〈b,Φ_c〉=〈c,Φ_b〉. Stationary response from equilibrium Poisson identity 〈b〉_{π_f}=f〈∂vΦ_b〉_{π_f}, divide and converge as f→0 by L² density convergence from cited Prop3, obtaining limit 〈∂vΦ_b〉π=D_{vb}/T by Gaussian integration by parts. Thus f→0 entropy σ=f〈v〉/T=f² D_v/T²+o(f²). For finite t, π_f→π gives variance convergence by same coupling/moment argument, so 
 lim_{t→∞}lim_{f→0}Q_b=2D_v D_b / D_{vb}².
Each fixed T,γ uses standard rigorous Poisson solutions Prop7 of same primary source; no uniformity of those estimates in T,γ required.

Three generic estimates:
(i) For Hamiltonian coboundary Ag, D_Ag≤4γ||g||_S² as previous proof, valid any T.
(ii) For smooth polynomial-growth q odd in v, conditional v-mean zero gives D_q≤||q||_{L²(π)}²/γ: write D_q=〈q,Φ_q−E[Φ_q|x]〉≤||q||₂ ||Φ_q−E_v Φ_q||₂≤||q||₂ ||Φ_q||_S by variance-T Gaussian Poincaré. Since D_q=γ||Φ_q||_S², rearrange, including zero case.
(iii) For odd energy test h=sign(v)φ(H) smooth supported above barrier, Ah=0 and D_v≥〈v,h〉²/(γ||h||_S²) by Hamiltonian skew and Dirichlet Cauchy, as previous proof.

## Exact decomposition of the homogeneous current
Let c(E)=2^r mean_x (E−U(x))^r, real polynomial, and c*=c(M)>0 since M−U≥0 nonzero on open set. Define periodic smooth G(x,E)=∫_0^x (2^r(E−U(s))^r−c(E))ds, polynomial in E. Put g1(x,v)=G(x,H). Since AH=0,
 b=c(H)v+Ag1.
For T small, choose nonnegative C∞ bump η_T on circle supported |x|≤√T around maximum x=0 (coordinate modulo2π), normalized spatial mean1, amplitude≤C/√T by scaling fixed compact bump. Let W_T periodic smooth primitive of 1−η_T. Decompose
 b−c*v=A g_T+q_T,
 g_T=g1+(c(H)−c*)W_T(x),
 q_T=(c(H)−c*)η_T(x)v.
Exact identity: A[(c(H)−c*)W_T]=(c(H)−c*)(1−η_T)v. Each fixed T g_T,q_T smooth polynomial growth (η derivatives may grow as T↓0 but no need uniform). q_T odd, Ag_T odd because g_T even.

## Barrier localization bound
Cosine potential has quadratic bounds near maximum and minimum; normalized position and velocity independent under π_T. For all small T>0,
 C1 √T e^(−m0/T) ≤ Z_x(T)=∫_0^{2π} e^(−U(x)/T) dx ≤ C2 √T e^(−m0/T).
Proof: global U(x)−m0 comparable to squared geodesic distance to x=π (1−cos y between 2y²/π² and y²/2 for |y|≤π). Thus gaussian integral bounds, restricting near min for lower. Hence total Z_T=√(2πT) Z_x between positive constants times T e^(−m0/T). On support η_T, M−U(x)≤T/2, and support width≤2√T. Consequently
 E_{π_T,x}[η_T²]≤C T^-1 × (√T e^(−M/T)e^(1/2))/(√T e^(−m0/T)) ≤ C T^-1 e^(−Δ/T).
Polynomial c of degree r gives pointwise |c(H)−c*|≤C|H−M|(1+|H−M|^{r−1}) ≤ C(T+v²)(1+|v|^{2r−2}) on support (adjust constant for r=1,T≤1).
Under v∼N(0,T), Gaussian moment scaling implies E[(T+v²)² (1+|v|^{2r−2})² v²]≤C_r T³. Therefore
 ||q_T||²_{L²(π_T)} ≤ C T² e^(−Δ/T),
 and D_qT≤ (C/γ) T² e^(−Δ/T).
All constants independent γ,T small.

## Lower bound on the displacement diffusivity, matching barrier scale
Choose fixed smooth φ≥0 nonzero supported compact in (1,2), and h_T=sign(v) φ((H−M)/T). It is smooth at v=0 (vanishes there since H≤M), compact in v, Ah=0. Compute by positive/negative velocity substitution E=H, dE=v dv for v>0,
 〈v,h_T〉 = (4π/Z_T) T exp(−M/T) ∫ φ(s)e^−s ds ≥ c e^(−Δ/T)
by upper bound Z_T≤C T exp(−m0/T). Its Dirichlet norm
 ||h_T||_S² = T^-1 Eπ[v² φ'((H−M)/T)^2].
In numerator integral, transform v²dv=v dE for v>0; on support E∈[M+T,M+2T], v bounded above by fixed constant √(2(Δ+2)), and all x allowed. Thus Eπ[v² φ'^2] ≤ C T exp(−M/T)/Z_T≤C e^(−Δ/T), using lower bound Z_T. Hence ||h_T||_S²≤C T^-1 e^(−Δ/T), so lower (iii) gives
 D_v ≥ c T e^(−Δ/T)/γ.
This uses only elementary integrals, no uniform small-friction expansion or energy graph convergence.

## Ratio and finite counterexamples
By Dirichlet inequality (i) and covariance seminorm triangle:
 D_{b−c*v}≤2D_{Ag_T}+2D_qT≤8γ||g_T||_S² + C T² e^(−Δ/T)/γ.
Divide by c*² D_v to obtain
 ε(T,γ):=D_{b−c*v}/(c*² D_v)≤C T+C(T)γ²,
 C(T)=finite for each T>0.
First choose positive T small, then positive γ small; ε arbitrarily near0. This order does not assert uniformity in friction at temperature zero. For ε<1, D_vb≥c*D_v(1−√ε)>0. Same precise covariance algebra as signed-weight packet shows
 2≤2D_vD_b/D_vb²≤2[1+ε/(1−√ε)²].
Thus long-time linear response uncertainty arbitrarily close to2, with uniform lower2. Free OU v=√T Z and Hermite expansion of odd power in Z shows long-time linear response limit Q_free,k=2∑_{j odd}α_j² j!/j / α_1²>2 for every k≥3, independent T (details earlier paper; cubic 22/9). Choose T,γ fixed positive for strict limit gap; t large finite preserve gap in both finite-time free and equilibrium-response potential; f small nonzero at fixed t ensures actual Q below free bound. This is exactly original fixed velocity order and homogeneous weight. No claim of explicit numeric t,f or temperature-friction threshold; existence rigorous.

## Scope and review
This stronger proof avoids all possible objections about allowing negative weights. The original conjecture covers all n=1,3,5,… and homogeneous weight example included. A single cubic counterexample disproves it; we disprove every higher-order branch. The source paper's k=1 (work/displacement), not higher powers, is most practical and remains unresolved; no claims arbitrary temperature/friction or nonlinear driving, just existence. Earlier strong prior Van Vu et al. 2026 addresses mixed velocity orders and explicitly excludes their examples from original conjecture; our homogeneous fixed-order example directly answers it. Independent cold audits passed; priority comparison in Priority.md.

[Priority comparison](Priority.md): He already disproved the general conjecture at order 11; this proves all higher odd orders including cubic in a different regime. Pietzonka 2022 and Van Vu 2026 are contextual prior.
