# Stieltjes passivity of all proposed confluent Kelvin memory laws, and a larger parameter domain

Internally audited mathematical candidate, 28 December 2026; priority provisional and no external peer review.

## Source and exact scope

Ivano Colombaro and Marc Tudela-Pi, *The confluent Kelvin atlas: embedding passive Bessel media into Tricomi memory laws*, arXiv:2612.40800v1 (24 Dec 2026), https://arxiv.org/html/2612.40800v1, published Integral Transforms and Special Functions 1–13 (2026), DOI 10.1080/10652469.2026.2746503 (prior lane verified publisher record). Eq. (3.2) defines

H_{a,b}(s)=2 U(a,b,z)/U(a−1,b−2,z),   z=2√(τs),   τ>0,

with principal square root on s∈C\(-∞,0]. Prop 3.2 emphasizes parameter window a>1/2, 1<b<min(3,2a+1); the low-frequency exponent is (1−b)/2, high-frequency −1/2. The Bessel line b=2a is known Stieltjes (source Prop2.2/Remark3.5). Remark3.5 explicitly states off-trajectory Stieltjes passivity not established; §6 likewise calls for direct certificate. We prove the Stieltjes property throughout the full stated anomalous window and a larger half-plane a>0, b≤a+2. We do not claim a maximal domain outside this half-plane; explicit positive-real-axis well-defined counterexample there shows no unconditional all-parameter extension.

Mandatory classical priors: Tricomi integral/derivative/Kummer ODE (DLMF §13.4, 13.3, 13.2); Stieltjes/Pick sector characterization and complete Bernstein functions (Schilling–Song–Vondracek, *Bernstein Functions*, 2nd ed., 2012); Bondesson HCM probability density ⇒ generalized gamma convolution (GGC), with Thorin representation making negative logarithmic Laplace derivative Stieltjes (*Generalized Gamma Convolutions and Related Classes of Distributions and Densities*, Lecture Notes in Statistics 76, 1992; also Bondesson *Generalized Gamma convolutions and complete monotonicity*, https://link.springer.com/content/pdf/10.1007/BF01277981.pdf (abstract explicitly proves HCM density inclusion in GGC), and Ismail–Kelker 1979 SIAM J. Math. Anal., DOI 10.1137/0510083 special-function/Stieltjes analysis; Mao–Tian arXiv:2611.24348v1 complete monotonicity of Laplace transform ratios, §3, especially Cor3.4 with positive denominator first index ≤1 and both second indices <1; that is CM in z for certain ratios, not the full Stieltjes square-root-composed Kelvin ratio nor the negative-A sector (not asserted new). Its references explicitly confirm Ismail–Kelker's classical Tricomi log-derivative/Stieltjes-transform method). In particular, Baricz–Ismail, arXiv:1110.4699, Eq. (3.6), https://arxiv.org/abs/1110.4699, explicitly records the Ismail–Kelker 1979 p. 885 Stieltjes representation of U(A+1,B+1,z)/U(A,B,z) for A>0 and B<1 (with c=A−B+1>0): its density is t^(−B)e^(−t)/[Γ(A+1)Γ(c)|U(A,B,t e^{iπ})|²]. Thus the ratio mechanism on that positive-A, B<1 classical subdomain is not a new special-function theorem. The proof below gives a tilted HCM derivation that also covers B≥1 with c≥0, the gamma expectation sector argument for negative A, and the transfer to the full square-root-composed Kelvin ratio. These are mathematical input, not asserted new. Related earlier Colombaro et al. *A canonical two-scale Sonine fractional calculus induced by the Tricomi function*, DOI 10.1007/s13540-026-00556-z, concerns differently parameterized U kernels and auxiliary ratios; source explicitly distinguishes them from its open Eq3.2. No physical bench, implementation, actual passive device claim.

Direct internal source gate: GitHub code search exact 2612.40800/title/authors zero both math and science; main README blobs math fa173104, science 96a779aa exact terms absent. Literature review direct WRS exact ID/topic and Physics Commons exact ID/Tricomi topic zero; Cinna's Tricomi determinant work is distinct. Published DOI and classical ratio references checked. No first priority claim.

## Definitions

A Stieltjes function f admits representation
f(s)=a0/s+b0+∫_{(0,∞)}(s+t)^{-1} μ(dt)
with a0,b0≥0, μ positive and ∫(1+t)^{-1} μ(dt)<∞.
Equivalently it is holomorphic on slit plane C\(-∞,0], nonnegative on (0,∞), and for Im s>0 has Im f(s)≤0 (standard analytic characterization; reflection follows from real positive axis). Every nonzero Stieltjes function satisfies arg f(s)∈[−arg s,0] on upper slit plane, since each kernel and nonnegative constant lies in that convex closed sector. If f(0+) finite, its representation implies a0=0 and f(0+)−f(z)=∫ z/[t(z+t)] μ(dt), a complete Bernstein function (CBF), and [f(0+)−f(z)]/z=∫[t(z+t)]^{-1} μ(dt) is Stieltjes as function of z. A Stieltjes function composed with principal √s remains Stieltjes by analytic criterion/sector. The class closed under finite pointwise limits on (0,∞); use standard representation compactness on compactified [0,∞] via weighted measures (1+t)^{-1} μ(dt), including a0 at 0 and b0 at infinity. A pointwise limit finite at s=1 implies uniform total weighted mass, so weak compactness and kernel (1+t)/(s+t) continuous on compactification identify limit. This also supplies analytic extension of the positive-real limit.

## Main theorem

For every a>0, b≤a+2, τ>0, H_{a,b} is Stieltjes. On the stated open source window this is a global Stieltjes passivity certificate, not just positive values or a numerical imaginary-axis check.

Proof.

Put A=a−1>−1, B=b−2, c=A−B+1=a−b+2≥0 and F(z)=U(A,B,z). First consider c>0 and A≠0. The contiguous derivative formula and Kummer ODE give
F'(z)=−A U(A+1,B+1,z),
F''(z)=A(A+1)U(A+2,B+2,z),
zF''+(B−z)F'−AF=0.

The identity
U(A+1,B+2,z)=(F''−F')/A
follows by the Tricomi integral when A>0:
F''−F'=Γ(A)^{-1}∫ e^{−zt}t^{A−1}(1+t)^{-c}(t²+t)dt
=A U(A+1,B+2,z).
For A∈(−1,0) the same identity follows by analytic continuation in A (keeping B fixed locally or c fixed, since all U functions analytic parameters; alternatively derive by standard contiguous relation), or directly from derivative formula F' and the identity U(A+1,B+2,z)=U(A+1,B+1,z)+(A+1)U(A+2,B+2,z) by positive-first-parameter Laplace integrals with factor 1+t. This latter direct identity holds for all A>−1, and using F' and F'' gives precisely (F''−F')/A. Thus without parameter continuation,
H_{a,b}(s)=(2/z)[1−(B/A)F'(z)/F(z)]
           =(2/z)[1+B R(z)],                          (1)
where R(z)=−F'(z)/(A F(z)).

We prove R is Stieltjes as a function of z for A>−1,A≠0,c>0.

### Case A>0: HCM and GGC

For positive x, the tilted function F(x+u)/F(x) (u>0) is Laplace transform of probability density proportional to
e^{−x t} t^{A−1}(1+t)^{−c},  t>0
by Tricomi integral. It is HCM: for fixed h>0 product of density at hv,h/v equals positive constant times
exp[−xh(v+v^{-1})] [1+h²+h(v+v^{-1})]^{-c},
a completely monotone function of w=v+v^{-1} because product of nonnegative completely monotone exponential and negative power of positive affine function. Thus by classical Bondesson theorem the probability law is GGC. Its Laplace transform admits Thorin representation
exp[-d_x u−∫ log(1+u/t) ν_x(dt)]
with d_x≥0 and ν_x positive satisfying standard Thorin integrability; in particular its negative logarithmic derivative
−F'(x+u)/F(x+u)=d_x+∫(u+t)^{-1} ν_x(dt)
is Stieltjes as function of u (derivation under integral for u>0 justified by Thorin integrability).

Divide by A>0. As x↓0, for every u>0 the values tend to R(u) which is finite and positive by original Tricomi integral. Closure of Stieltjes class under finite pointwise limits proves R is Stieltjes. On desired complex right half-plane Re z>0, F(z) is nonzero as follows: choose 0<x<Re z; shifted GGC Laplace transform is exponential of finite analytic integral on Re(u)>0, hence nonzero at u=z−x. Its analytic form agrees with actual F(x+u)/F(x) there by identity theorem. Therefore the Stieltjes extension of R from positive axis agrees with actual log derivative on Re z>0, sufficient for principal square-root domain.

This proof also works when B≥1 (unshifted F(0) infinite) because the exponential tilt makes a genuine HCM density for every x>0.

### Case −1<A<0: elementary gamma sectors

Let G denote a unit-rate Gamma random variable of positive shape c. The classical gamma-shift integral identity is
U(A,B,z)=E[(z+G)^{−A}],                  c=A−B+1>0,          (2)
principal powers on slit plane. For A>0, (2) follows from Laplace integral and Gamma mixing of (1+t)^−c. For all A with Re A>−1 it extends by analyticity of the parameter A along B=A+1−c, or alternatively the right side solves Kummer ODE by integration by parts against Gamma density and has defining algebraic asymptotic z^{-A}; standard Tricomi identity. A fully direct check for real A<0 uses derivative: derivative of RHS equals −A E[(z+G)^{−A−1}]=−A U(A+1,B+1,z), since A+1>0 and its c unchanged. Both RHS and F have same derivative on positive real, so differ by constant; as z→∞, F(z)=z^{-A}(1+O(z^{-1})) by standard U asymptotic, RHS=z^{-A}+O(z^{-A-1}) by mean-value bound as −A∈(0,1), E G finite. Both deviations tend zero, so constant is zero. Identity theorem extends to slit plane, as gamma integral locally analytic there by dominated convergence (G≥0 and z away from negative real cut).

Write q=−A∈(0,1). For upper-halfplane z with φ=arg z∈(0,π), each z+t for t≥0 has argument in [0,φ]. Its q power lies in [0,qφ]; its (q−1) power lies in [−(1−q)φ,0]. Integrals of these vectors retain respective sectors by convexity of sectors with width <π. The denominator F(z)=E[(z+G)^q] is nonzero, since after rotation by −qφ/2 every integrand has strictly positive real part. Numerator in R:
R(z)=E[(z+G)^{q−1}]/E[(z+G)^q] 
has argument in [−φ,0]. It is positive real for z>0 and holomorphic on slit plane. Hence R is Stieltjes. This covers a<1 in the source without any positivity assumption on a−1.

### Complete passivity proof from (1)

If B≥0, take any s in upper halfplane, z=2√τs with argument φ=(arg s)/2∈(0,π/2). By Stieltjes property R(z) has argument in [−φ,0]. Therefore 1+B R(z) is in the same convex sector, is nonzero, and H(s)=(2/z)(1+B R(z)) has argument in [−2φ,−φ]⊂[−arg s,0]. So Im H(s)≤0, H positive for s>0, analytic on slit plane (right-halfplane z, F nonzero as above). Stieltjes criterion proves claim. This uses geometry of square-root composition; unrestricted product of Stieltjes functions would not be valid.

If B<0, let x↓0 along positive axis. F(0)=Γ(1−B)/Γ(c) is finite positive. The numerator of R is U(A+1,B+1,0)=Γ(−B)/Γ(c) finite positive, as A+1>0, B+1<1 (standard U boundary formula, or direct Gamma integrals). Thus
R(0+)=Γ(−B)/Γ(1−B)=−1/B.
Equation (1) becomes
H(s)=2(−B)[R(0+)−R(z)]/z.
The difference quotient is Stieltjes in z by the representation at beginning, and composition with z=2√τs stays Stieltjes. All signs explicit; cancellation essential for B<0.

If A=0 (a=1) and c>0 (B<1), use a_k↓1 with a_k>1, same b and τ, hence c_k>0 and already proved H_{a_k,b} Stieltjes. For s>0 denominator U(0,B,z)=1, and U continuous in parameters, so finite real limit H_{1,b}(s)=2U(1,b,z)>0. Closure proves Stieltjes. Actual H_{1,b} holomorphic on slit since denominator one. Same conclusion via continuity and analytic identity, no singular division by A.

Finally c=0, i.e. B=A+1 or b=a+2, gives F(z)=U(A,A+1,z)=z^{−A}. For A≠0 (1) then yields
H(s)=2/z+2B/z²=1/√(τs)+a/(2τs).
At A=0 either continuity or U(1,3,z)=z^{-1}+z^{-2} yields same. Both s^{-1/2} and positive multiple of s^{-1} are Stieltjes, proving boundary case.

Thus every a>0,b≤a+2 is covered. In proposed source parameter window:
- a≥1 and b<3 imply b<a+2 (except boundary not in open window);
- 1/2<a<1 and b<2a+1 imply b<a+2 because 2a+1<a+2.
Therefore full intended off-trajectory regime is certified.

## Explicit failure outside the sufficient domain

No claim of a maximal global domain. For a=2,b=5, A=1,B=3,c=−1, z=2√τs. Tricomi integral for F(z)=U(1,3,z) yields F=z^{-1}+z^{-2} (integrand (1+t)^1); numerator U(2,5,z)=∫ e^{−zt}t(1+t)^2 dt=z^{-2}+4z^{-3}+6z^{-4} (Γ(2)=1). Thus
H(s)=2(z²+4z+6)/[z²(z+1)].
Equivalently 2/z+6/z²+6/[z²(z+1)].
At s=−x+i0, z=i y with y=2√τx>0, denominator nonzero, and
Im H(−x+i0) = −2/y+6/[y(1+y²)]
             = [4−2y²]/[y(1+y²)] >0 for 0<y<√2.
By continuity of formula from upper side this violates Pick sign inside upper halfplane nearby. Therefore H_{2,5} not Stieltjes, despite positive real-axis U ratio and source high/low power-law discussion for b>3. This counterexample lies outside stated main anomalous window but within the full larger asymptotic range a>1,b>1 of its Proposition3.6; it illustrates why unrestricted claims would fail. No physical violation asserted beyond mathematical Stieltjes criterion.

## Optional explicit relaxation spectrum in terms of R

For c>0, A≠0 let R(z)=r0/z+r∞+∫(z+t)^{-1} μ(dt), positive measure, as above. In B≥0 case each product 1/[√s(√s+t)] after positive rescaling is Stieltjes by sector. In fact boundary inversion at u>0 with z=i y gives 
−(1/π) Im H(−u+i0)=2/(π y)[1+B Re R(i y)],
where Re R(i y)=r∞+∫ t/(t²+y²) μ(dt)≥0. This yields explicit nonnegative continuum density on the cut; any 1/s atom can be read from low-frequency asymptotic. For B<0, R(0) finite gives 1+B Re R(i y)=(−B)∫ y²/[t(t²+y²)] μ(dt)≥0 (constants cancel). Same formula and sign. The analytic Stieltjes proof already establishes no off-cut poles, so no purely numerical boundary inference. For c=0, explicit s^{-1/2} density plus atom as above. If one wants detailed inversion, continuity of boundary values for every u>0 follows because z=i y lies within analytic slit domain for R, and original U relation holds by continuation from Re z>0; gamma/HCM steps ensure representation. Stieltjes inversion then supplies the continuum density on each compact subset u>0, no singular distribution there. This optional formula expresses certificate using a positive Thorin/gamma-derived measure; it does not require computing μ in closed form.

## Audit checklist

- Exact source Eq3.2, Remark3.5/§6 and intended window; no first Bessel or Tricomi ratio claims.
- Kummer relation signs, positive/negative A cases, gamma-shift parameter c=a−b+2.
- Primary classical HCM⇒GGC/Thorin log derivative and Stieltjes closure; nonzero actual U in complex right halfplane.
- For A<0 q∈(0,1) sector ratio; A=0 continuity; c=0 explicit.
- B<0 boundary ratio and constant cancellation; B≥0 sector after square root (not invalid product closure).
- Failure a2,b5 exact rational numerator denominator and imaginary sign.
- Optional spectral density formula and 1/s atom distinction.
- Scope proves Stieltjes property on sufficient domain covering all intended source regime. Does not prove maximal global passive parameter classification or full Gauss-hypergeometric extension, no physical empirical/device claims.
