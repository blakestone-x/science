# Adaptive static-to-frequency spectral lower envelope for odd equilibrium observables

The frequency-domain theorem below is a scoped generalization of Qian–Yu's previous time-domain parity/Cauchy argument and Dechant's matrix response and spectral constraints (see Priority.md). Existing Fischer–Chun–Seifert n=1 weak-drive consequences and short-time slope already prior; higher-order disproof and sharp limit already Titov. We assert only the potentially distinct adaptive scalar and matrix all-frequency static bound, not a new source conjecture solution. Initially work with smooth odd observables having polynomial-growth derivatives, or smooth compact velocity support; see L² extension below.

## Theorems
For kinetic Langevin on torus of arbitrary fixed dimension with smooth potential U, isotropic temperature T>0, unit mass, scalar friction γ>0, dX=Vdt, dV=−∇U dt−γ Vdt+√(2γT)dW, Gibbs π∝e^{−H/T}. Let b(x,v) be any real smooth scalar observable with polynomial-growth derivatives odd in v, not necessarily current-linear. Let D_b=lim_{t→∞}Var(∫_0^t b(Z_s)ds)/(2t), existing. Then equilibrium two-sided PSD satisfies for all real frequencies ω,
 S_b(ω)≥2D_b γ²/(γ²+ω²).
Consequently for any real square-integrable compact time window a(s) (including rectangular time window),
 Var(∫ a(s)b(Z_s)ds) ≥ D_b γ∫∫ a(s)a(u)e^{−γ|s−u|}dsdu.
In particular Var(Y_b(t))≥2D_b[t−(1−e^−γt)/γ].
This is sharp for free diffusion velocity, and for a general odd observable it gives a universal lower envelope fixed by zero-frequency diffusion. Oscillatory spectra allowed; this is only lower bound, not monotonicity or above-zero-frequency upper bound. Matrix version for any finite odd observable family follows scalar linear combinations, and matrix Loewner PSD comparison.

Apply d=1 with fixed constant drive f, σ=f〈v〉_f/T, observe any odd b with nonzero D_{v,b}. By exact stationary linear response and equilibrium GP discussed in prior packets,
 lim_{f→0} Q_b(t)≥ 2 (D_v D_b/D_{v,b}²)[1−(1−e^−γt)/(γt)] ≥ 2[1−(1−e^−γt)/(γt)].
For source n=1 b=w(x)v, with nonzero spatial mean w, D_b=(mean w)²D_v, D_{v,b}=(mean w)D_v, so prefactor is exactly1 and this recovers the prior weak-response Eq33 for all t>0, all γ,T>0, all smooth periodic U and arbitrary smooth w (at f→0). For mean-zero w, b is exact time derivative of periodic bounded function and stationary mean is exactly0 for every f, so Q as ratio undefined, no assertion. For conventional mass m, use rescaled velocity or replace friction rate γ by γ/m in all expressions. No finite nonzero driving force theorem or global Eq33 resolution is claimed.

## Analytic framework and resolvent Dirichlet identity
H=v²/2+U, generator L=A+γ B where A=v·∇x−∇U·∇v skew in L²(π), B=TΔ_v−v·∇v self-adjoint negative. Define Dirichlet seminorm ||h||_B²=T Eπ|∇v h|², extending sesquilinearly. Complex Hilbert inner product 〈f,g〉=∫ conjugate(f)g dπ (linear second). Momentum flip Θf(x,v)=f(x,−v) is unitary, ΘAΘ=−A, ΘBΘ=B so L*=ΘLΘ.

Known hypocoercive exponential L² convergence of centered semigroup (Joubaud–Pavliotis–Stoltz 2014 arXiv1403.1883v2 on periodic smooth potential, especially equilibrium at fixed γ,T; see resolvent estimates §5 and Prop7 zero frequency; standard periodic Langevin spectral gap) gives resolvent R_ω=(iω−L)^−1 on centered L² for all real ω and integral R_ω b=∫_0∞ e^−iωs P_s b ds. For rigorous energy identities, truncate at finite s_max. Each truncated φ_R is smooth polynomial growth in (x,v) for fixed R: smooth coefficients with bounded derivatives except linear drift, differentiable stochastic flow with finite moment bounds; same argument as stationary Poisson Prop7. It satisfies (iω−L)φ_R=b−e^−iωR P_R b by semigroup differentiation. Exponential L² decay yields convergence in L² and graph norm to φ_ω. On smooth approximants integration by parts gives Re〈φ_R,−Lφ_R〉=γ||φ_R||_B²; apply to differences to see gradients Cauchy and pass to limit. Integration against smooth polynomial-growth tests h admissible via graph convergence, including energy identity
 Re〈b,φ_ω〉=γ||φ_ω||_B².
In particular D_b=〈b,φ0〉=γ||φ0||_B² where φ0=R_0 b real, by Poisson martingale formula in earlier packets. Exponential decay ensures covariance integrable, hence PSD continuous and PSD(ω)=2 Re〈b,φ_ω〉 by Wiener–Khinchin; sign of Fourier irrelevant for real stationary autocovariance.

## Main odd-parity estimate (the proof)
Write φ0=h+g, h odd and g even via Θ. −Lφ0=b odd, so even part gives A h=−γ B g. Parity orthogonality also in Dirichlet seminorm (derivatives of even and odd flip parities), so ||φ0||_B²=||h||_B²+||g||_B². 〈b,h〉=〈b,φ0〉=D_b.

For odd h every conditional Gaussian velocity mean zero. Let ψ=(−B)^−1 h fiberwise in v (conditional centered OU inverse), real odd. Expansion in conditional orthonormal Hermite basis with eigenvalues of −B positive integers j≥1 shows ψ well-defined in L² and Dirichlet space, with ||ψ||_B²=∫∑|h_j(x)|²/j≤∫∑ j |h_j(x)|²=||h||_B². Since h smooth polynomial-growth in standard Prop7, the latter finite; weak integration by parts with ψ is legitimate by L²/Dirichlet conditions. For zero-frequency source:
 (−iω−L*)h=−iω h+A h−γ B h
              =−iω(−B)ψ−γ B g−γ B h
              =(−B)(γφ0−iωψ).
For φ_ω complex, adjoint formula under stated inner product gives
 〈b,h〉=〈(iω−L)φ_ω,h〉=〈φ_ω,(−iω−L*)h〉.
Thus D_b=〈φ_ω,(−B)(γφ0−iωψ)〉=T〈∇vφ_ω, ∇v(γφ0−iωψ)〉. Complex Cauchy and reality φ0,ψ (cross term pure imaginary in square norm) yield
 D_b²≤||φ_ω||_B²(γ²||φ0||_B²+ω²||ψ||_B²)
 ≤||φ_ω||_B²(γ²+ω²)||φ0||_B²
 =||φ_ω||_B²(γ²+ω²)D_b/γ.
If D_b=0 claim trivial due PSD nonnegative; else divide and obtain Re〈b,φ_ω〉=γ||φ_ω||²≥D_bγ²/(γ²+ω²). This is stronger than generic frequency-response bound as it uses zero-frequency D_b and equilibrium odd parity, not derivative response evaluated at ω. No invertibility of full velocity diffusion on all phase space assumed.

## Integration, response, equality, physical interpretation
Fourier convention S(ω)=∫_R e^−iωs Cov(b(Z_s),b(Z_0))ds. For real a∈L² with compact time support, Var∫ab=(2π)^−1∫S(ω)|â(ω)|²dω (stationarity, Fubini or spectral theorem). The lower Lorentzian is the Fourier transform of kernel γD_b e^−γ|s|, giving claimed window result; rectangular integral 2D_b∫_0^t γ (t−s)e^−γs ds=2D_b[t−(1−e^−γt)/γ]. 
For fixed T,γ,t, source linear response formula as derived in homogeneous counterexample packet: equilibrium Poisson solution test via stationarity yields 〈b〉_f/f→D_{vb}/T, 〈v〉_f/f→D_v/T, equilibrium parity gives Onsager symmetry, stationary finite-time variance convergence as f→0 via π_f/π L² convergence and coupling/moment bounds. Thus lim Q=D_v Var_eq(Y)/(t D_vb²). Cauchy D_v D_b≥D_vb². For b=w(x)v, write b=c v+A G, with G'(x)=w−c, c=spatial mean w. Since B G=0, A G=L G, so Φ_b=cΦ_v−G+constant gives ∇vΦ_b=c∇vΦ_v; hence exact D_b=c²D_v and D_vb=cD_v. D_v>0 for smooth bounded periodic U via above-barrier invariant h test from earlier packet. Exact free v case S_b(ω)=2(T/γ)γ²/(γ²+ω²), so every window equality. No global force claim; in nonequilibrium π_f no momentum flip and Gaussian conditional OU structure, both essential parts break.


## Sharper observable-adaptive spectral envelope (prior lane suggested retaining this exact constant)
Do not drop the first Cauchy bound. With h=odd part of φ0, ψ=(-B)^−1h, define r_b=γ||ψ||_B²/D_b∈(0,1] for D_b>0 (positive since h nonzero, D_b=〈b,h〉). Then the proof gives the strictly stronger
 S_b(ω) ≥ 2D_b/[1+r_b(ω/γ)²].
Thus effective rate γ_b=γ/√r_b≥γ, and all-window lower bound integrates S to kernel γ_b D_b exp(−γ_b|s−u|); rectangular gives 2D_b[t−(1−e^−γ_b t)/γ_b]. No claim n1 source novelty: Qian–Yu Dec22 direct proof https://raw.githubusercontent.com/QingyunQian/OpenProblemHunter/24bc9340e2ef84f1819690bbad2bfe3cbc2969c1/problems/PC-090596-kinetic-uncertainty/README.md lines23–63 uses exact odd-even Poisson and Dirichlet Cauchy time-window predecessor and obtains strict margin plus stronger actual finite-drive t≤c/f²; #5428 all weights. Our all-frequency arbitrary odd-observable and observable-adaptive Lorentzian statement remains distinct as far as prior lane checked. Stronger statement is purely spectral; time-domain n1 consequence prior. Higher-order counterexamples and sharp inf and first-order ballistic slope all prior (see final mandatory editorial).

## Functional-domain strengthening: finite-time truncated zero-frequency test
To remove any need to assume parity projections separately preserve generator domain, perform the test with φ0^R=∫_0^R P_s b ds and its odd/even parts h_R,g_R. Finite R functions smooth polynomial-growth by differentiable stochastic flows (fixed R) as above; −L φ0^R=b−P_R b. Even-part equation now reads A h_R+γ B g_R=(P_R b)_even. Let ψ_R=(−B)^−1 h_R fiberwise. Then
 (−iω−L*)h_R=(−B)(γφ0^R−iωψ_R)+(P_R b)_even.
The graph-norm L² approximation of φ_ω by truncated resolvents permits adjoint testing against smooth h_R and form integration (all polynomial/Gaussian). Thus
 〈b,h_R〉=T〈∇vφ_ω,∇v(γφ0^R−iωψ_R)〉+〈φ_ω,(P_R b)_even〉.
The final error is bounded ||φ_ω||₂ ||P_R b||₂→0. φ0^R→φ0 in graph norm by exponential L² decay, hence also in Dirichlet norm by energy identity on differences. Momentum parity projection is an orthogonal contraction for both L² and Dirichlet norms, so h_R→h and g_R→g in both, and OU inverse contraction ||ψ_R−ψ||_B≤||h_R−h||_B. Pass R→∞ to recover the claimed identity with no unverified operator-domain intersection or A h defined separately. This also justifies strictness using distribution even equation A h+γ B g=0, with h linear v and g x-only in equality case; its distribution coefficients then force h constant αv and U'α=0. Cf. independent analysis lane domain concern.

## Strong multivariate spectral estimate
Let b=(b1,…,bk) be finite real family of odd observables. D symmetric zero-frequency covariance matrix (half integrated covariance), h_i odd part of zero-resolvent φ_i. Define symmetric positive semidefinite A0 with (A0)_ij=〈h_i,(−B)^−1h_j〉. Then γA0⪯D (because each ψ_i conditional gap, parity). At equilibrium cross correlations C_ij(t)=〈b_i,P_t b_j〉 are symmetric in i,j by momentum reversal (both odd), so their cross-PSD matrix S(ω)=2 Re〈b_i,R_ω b_j〉 is real symmetric. For real z (observable b_z) and independent real y (test h_y), repeat same finite-truncated adjoint test by linearity, and Cauchy gives
 (y^T D z)^2 ≤ (z^T S(ω) z / (2γ)) [γ y^T D y + ω² y^T A0 y].
Indeed cross term of γφ_y−iωψ_y drops for same real test y. Optimize over y using quadratic form Cauchy or pseudoinverse (kernel of D+(ω²/γ)A0 contained in kernel D). Thus
 S(ω) ⪰ 2D [D+(ω²/γ)A0]^† D ⪰ 2 D γ²/(γ²+ω²).
Last follows γ A0⪯ D, restrict to range D, inverse monotonicity there. This adaptive matrix form is stronger than per-b scalar envelope alone and is a complete real-matrix Loewner statement; because S real symmetric it also holds complex z via real/imag decomposition. No claim cross spectra real in nonequilibrium. Must maintain Qian–Yu odd/even Cauchy time-domain precursor and no first n1 corollary novelty. Full prior editorial records exact registry duplication of negative and all other n1 time-domain results.



## L² extension
Prove finite truncated-flow identities first for smooth odd compact velocity support. Approximate arbitrary odd L² b by these (odd symmetrization), using bounded centered R_ω and ||R_ω δb||_B²≤||δb||₂||R_ωδb||₂/γ. Momentum flip contracts L² and Dirichlet norms and conditional OU inverse contracts Dirichlet. Hence D,S,A₀ and scalar bounds converge. For matrices, pass the unoptimized cross-test quadratic inequality then optimize on range D, so no continuity assumption on pseudoinverses. Divisions for r_b only for D_b>0; D_b=0 scalar bound trivial. This gives the arbitrary odd L² result without smoothness assumptions on b itself.
