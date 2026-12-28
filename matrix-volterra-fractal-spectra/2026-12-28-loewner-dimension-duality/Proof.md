# Matrix-valued reciprocal Volterra spectra on Ahlfors-regular fractals

Internally audited mathematical theorem, 28 December 2026. Priority provisional, not externally peer reviewed. Pure mathematical models only.

## 1. Source and prior boundaries

David Darrow and George Stepaniants, *A Spectral Theory of Scalar Volterra Equations*, arXiv:2503.06957v3 (8 Jan 2026), submitted to Communications of the AMS (not verified published), https://arxiv.org/html/2503.06957v3. Their §10 proposes two directions: extension to matrix-valued completely monotone kernels, and analytical interconversion formulas for measures with singular-continuous components, which their abstract theory covers but formulas (4.9)–(4.13) do not generally cover. This theorem treats both simultaneously for an explicit uniform Loewner-Ahlfors class of finite-dimensional matrix measures, without any commutativity assumption. It is not an answer for all matrix-valued and all singular-continuous inputs.

Mandatory exact scalar prior: Mahishanka Withanachchi, *Canonical Cauchy bases on Ahlfors regular sets*, arXiv:2611.39266v1 (29 Nov 2026), https://arxiv.org/html/2611.39266v1. Section 4 Eq. (4.2)/(4.5)/(4.6) proves the scalar pure atomic reciprocal expansion on every compact s-Ahlfors regular support, central gap roots, residues ≍ℓ^(2−s), upper local mass at every support point, and no mass on support by a net argument. Section 2 has porosity and gap counting; scalar lower mass and tail estimates are elementary consequences. Appendix discusses shifted Clark nodes. Do not claim any scalar result, Stieltjes/Herglotz matrix reciprocal operation, standard rank-one or finite-rank spectral transform, residue rule, or general matrix Volterra inversion as new. The proposed distinct content is a noncommuting full-matrix gap multiplicity theorem, uniform matrix residue conditioning and **Loewner lower local mass** (not just trace) in addition to upper estimates, exact exterior multiplicities for singular affine coefficients, and the source-specific fractal-to-atomic matrix application.

Further classical antecedents: Gesztesy–Tsekanovskii, *On matrix-valued Herglotz functions*, arXiv:funct-an/9712004, Math. Nachr. 218 (2000), 61–138; Liaw–Treil, JST 10 (2020), 1173–1210, DOI10.4171/JST/324 on finite-rank perturbations and matrix measures; Liaw–Martin–Treil, JFA 280 (2021), 108830, DOI10.1016/j.jfa.2020.108830 on matrix Clark measures; Hanyga arXiv1805.02471/2106.07946 on matrix-valued complete monotonicity and convolution/CBF/Stieltjes duality; Reiffenstein, arXiv2108.10746, JMAA514 (2022)126260 on higher-order interlacing of matrix meromorphic Herglotz functions. The scalar source cites Gripenberg–Londen–Staffans matrix CM theory, Aronszajn 1957, Donoghue 1965, Gesztesy–Simon strong-coupling reciprocal limits and Loy–Anderssen. Simon–Wolff 1986 Example 1 already gives pure point rank-one finite nonzero coupling for standard Cantor measure; Jakšić *Topics in Spectral Theory* §5.9 exercise 8. No novel general inversion or spectral perturbation claim.

Internal source ID/title/author search zero in both public math and science, including recent README. Literature review WRS exact source ID 2503.06957 zero, Stepaniants one unrelated, Volterra topic 27 no exact match; Cinna catalogue/history absent. Matrix topical indexed direct search no exact noncommuting Loewner-Ahlfors gap theorem found; final direct external prior gate completed without equivalent full-matrix quantitative theorem; priority provisional. All priority remains provisional.

## 2. Definitions and theorem

Fix m∈N, m≥1. A positive m×m matrix-valued Borel measure Λ assigns a Hermitian positive semidefinite matrix to each Borel set, is countably additive entrywise, and has finite scalar trace measure. Its support K is the support of the trace measure. Let K⊂R compact, L=min K, U=max K, D=U−L>0. Assume for some 0<d<1 and 0<c≤C<∞
 c r^d I_m ≼ Λ([x−r,x+r]) ≼ C r^d I_m
for all x∈K and 0<r≤D. Write ≼ for Loewner order, and M_j=∫ t^j dΛ(t), j=0,1,2,...; in particular M_0≻0. Let C_1≽0, C_0=C_0* be arbitrary m×m matrices, not required to commute with each other or Λ(E).

For z in the upper half-plane define
 F(z)=C_1 z+C_0+∫ (t−z)^{-1}dΛ(t),
 G(z)=−π² F(z)^{-1}.
Both are strict matrix Herglotz functions (imaginary parts positive definite), and
 G(z)=Z_1 z+Z_0+∫(t−z)^{-1}dΜ(t),
where Z_1≽0, Z_0=Z_0*, Μ is a finite compactly supported positive matrix measure, and the following hold.

**(A) All-gap atomic classification.** Μ is purely atomic and Μ(K)=0. In every bounded gap I=(a,b) of K, F has finitely many distinct real determinant zeros α_j∈I, j=1,...,q_I, with 1≤q_I≤m. If P_j is the orthogonal projection onto ker F(α_j), then r_j=rank P_j>0 and Σ_j r_j=m. At α_j, the atom is
 B_j=π² P_j [(P_j F'(α_j) P_j)|_{ran P_j}]^{-1} P_j,
where the compressed inverse is extended by zero on the orthogonal complement. There are no other internal atoms. The rank counts are also the algebraic determinant zero multiplicities; no higher-order poles of G occur.

**(B) Exact exterior multiplicities.** Let r=rank C_1, H_0=ker C_1, D_0=P_{H_0} C_0|_{H_0}, and n_±(D_0) its strictly positive/negative inertia counts on H_0. The total ranks of the atoms in (−∞,L) and (U,∞) are respectively
 r+n_−(D_0),   r+n_+(D_0).
Each distinct real zero there again yields the above residue; there are at most m distinct atoms in either outside interval. This counts ranks, not necessarily distinct pole locations.

**(C) Uniform gap mass conditioning.** There is η∈(0,1/2), independent of gap, such that all α_j lie in [a+ηℓ,b−ηℓ], where ℓ=b−a. Each residue satisfies
 c_2 ℓ^(2−d) P_j ≼ B_j ≼ C_2 ℓ^(2−d) P_j.
More strongly, for the total matrix mass in a single gap,
 c_3 ℓ^(2−d) I_m ≼ Μ(I)=Σ_j B_j ≼ C_3 ℓ^(2−d) I_m.
Constants depend on m, d, c,C, support diameter/location and C_0,C_1, not on gaps. The lower full matrix bound is nontrivial because kernels of distinct F-zeros need not be Euclidean orthogonal.

**(D) Dimension duality and truncation.** Uniformly over x∈K and sufficiently small ρ>0,
 c_4 ρ^(2−d) I_m ≼ Μ([x−ρ,x+ρ]) ≼ C_4 ρ^(2−d) I_m.
In particular every scalar spectral observation v*Μv, ||v||=1, has the same two-sided local exponent at every point of K, although the mass is atomic outside K and Μ(K)=0. This is not an assertion of almost-everywhere local dimension for the atomic measure itself.

Let N(ε) count distinct bounded-gap atoms with trace mass ≥ε. Then N(ε)≍ε^{-d/(2−d)}. If ordered by decreasing trace masses β_(j)=tr B_(j), then β_(j)≍j^{−(2−d)/d} and Σ_{j>n}β_(j)≍n^{−2(1−d)/d}. The latter is the optimal error for removing all but n internal atoms from Μ in the trace total-variation norm of a positive omitted measure, tr Μ_omitted(R); include finitely many exterior modes separately. This does not assert optimality among arbitrary signed or retuned exponential approximants.

**(E) Kernel consequence.** Write K_forward(t)=∫ e^{−t u}dΛ(u), J_gap(t)=Σ_{bounded gap α} e^{−tα}B_α for t≥0. For large t,
 K_forward(t) ≍_{L} e^{−Lt} t^{-d} I_m,
 J_gap(t) ≍_{L} e^{−Lt} t^{−(2−d)} I_m,
where ≍_L means upper and lower positive scalar multiples in Loewner order, not asymptotic ratios. The actual dual kernel is the latter plus the explicit exterior exponential matrices. If any left exterior modes exist, they may dominate and must be subtracted to isolate the gap exponent.

**(F) Affine coefficients and total mass.** If H_1=ran C_1, let A=C_1|_{H_1}, and use block indices 1,0 for H_1,H_0. On H_0 define N=(M_0)_{00}+(C_0)_{01} A^{-1}(C_0)_{10}, omitting the second term if H_1 is zero. N≻0 on nonzero H_0. Let H_Z=ker D_0⊂H_0 and P_Z its projection. Then
 Z_1=π² P_Z [(P_Z N P_Z)|_{H_Z}]^{-1}P_Z
with zero interpretation when H_Z=0. The other coefficients are explicitly recoverable by the finite matrix Laurent expansion at infinity:
 Z_0=lim_{x→+∞}[G(x)−xZ_1],
 Μ(R)=lim_{x→+∞}x[xZ_1+Z_0−G(x)].
These limits can be computed by ordinary finite block Schur expansions in powers of 1/x. In the three nondegenerate cases their explicit formulas are:
 - C_1≻0: Z_1=Z_0=0, Μ(R)=π² C_1^{-1};
 - C_1=0,C_0 invertible: Z_1=0, Z_0=−π² C_0^{-1}, Μ(R)=π² C_0^{-1} M_0 C_0^{-1};
 - C_1=C_0=0: Z_1=π² M_0^{-1}, Z_0=−π² M_0^{-1}M_1 M_0^{-1}, Μ(R)=π² M_0^{-1}(M_2−M_1 M_0^{-1}M_1)M_0^{-1}.
The final matrix is positive semidefinite by the moment Schur complement (also by the representing measure); no commutations are used.

## 3. Proof

### 3.1. Matrix Herglotz inversion and support

From the upper mass estimate extend the bound to arbitrary centers and radii by enlargement to a support point and the finite total mass as in the scalar argument. Thus Λ(B(x,ρ))≼C'ρ^d I for all x∈R,ρ>0. A dyadic shell sum for a measurable E⊂K at distance δ>0 from x yields, for p>d,
 0≼∫_E |t−x|^{−p}dΛ(t)≼ C_p δ^{d−p} I_m.
For odd powers with signs use the same upper bound for the operator norm by domination of the integrand by its absolute value in Loewner order. This is valid entrywise because Λ is positive and integrals of scalar nonnegative functions are positive. We use p=1,2,3.

For z=x+iy, y>0,
 Im F(z)=y C_1+∫ y/[(t−x)^2+y²]dΛ(t)≻0
since total M_0≻0 and integrand strictly positive on compact K. Consequently F invertible, and
 Im G(z)=π² F(z)^{-*} [Im F(z)] F(z)^{-1}≻0.
Classical finite matrix Herglotz representation follows, for example, by scalar Herglotz applied to every v*Gv and polarization. Initially it has the regularized form with positive matrix measure, constant self-adjoint, slope nonnegative, and ∫(1+t²)^{-1} tr dΜ finite.

For x away from K, F extends holomorphically across R and is Hermitian on real points. Its derivative
 F'(x)=C_1+∫ (t−x)^{-2}dΛ(t)≻0
is positive definite. Thus on a complementary interval F strictly increases in Loewner order, and every ordered eigenvalue is continuous and strictly increasing (min-max; integrate the derivative over a fixed compact subinterval). Wherever F is invertible, G extends holomorphically and Hermitian across R, so every scalar representing measure v*Μv vanishes there by Herglotz/Stieltjes inversion. Matrix measure vanishes there by polarization.

At a real F-zero α in a complementary component, fix the orthogonal splitting ran P=ker F(α) and ran Q. QF(z)Q is invertible near α on ran Q. The Schur complement on ran P is
 S(z)=P F(z)P−P F(z)Q[(QF(z)Q)|_{ran Q}]^{-1} QF(z)P
     =(z−α) [P F'(α)P]|_{ran P}+O((z−α)^2).
The compressed derivative is positive definite, and both off-blocks vanish at α. Thus determinant F is a nonzero analytic factor times (z−α)^rank P, while F^{-1} has simple pole with coefficient P[(PF'P)|_{ran P}]^{-1}P/(z−α) and all other terms bounded. This also works for P=I with no complement. Hence the representing atom of G is exactly B_α above (sign from 1/(α−z)), rank P.

For x∈K and 0<y≤D, Loewner mass lower gives
 Im F(x+iy)≽(c/2)y^{d−1} I_m.
For any unit v, ||Fv||≥|v*Fv|≥v*Im F v≥(c/2)y^{d−1}, so ||F^{-1}||≤(2/c)y^{1−d}, and ||G||≤(2π²/c)y^{1−d}. Positivity of the Herglotz representation yields
 Μ([x−y,x+y])≼2y Im G(x+iy)≼ (4π²/c)y^{2−d} I_m.        (1)
A maximal y-separated net in K has O(y^{-d}) points by disjoint balls and any fixed scalar measure v*Λv with ||v||=1 and finite total mass. Its y-balls cover K. Summing (1), trace Μ(K)≤O(m y^{2−2d})→0. This rigorously excludes every continuous or atomic component of Μ on K; no claim based solely on mutual singularity. The complementary interval analysis below shows finitely many zeros in each, with at most m per exterior interval. Thus Μ is purely atomic and compactly supported, and its Herglotz integrability implies finite total trace. Absorb the regularization constant into Z_0 to obtain the unregularized representation stated.

### 3.2. All internal and exterior roots

At left-endpoint x=a+δ of a bounded gap (a,b), δ<ℓ/2, the negative integral from [a−δ,a] is ≼−(c/2)δ^{d−1} I_m. The positive integral from t≥b is ≼ C_1' (ℓ−δ)^{d−1}I_m by the shell bound. Therefore F(x)→−∞ in Loewner order in the sense its maximum eigenvalue tends−∞, and at b− similarly the minimum tends +∞. Every ordered eigenvalue crosses zero exactly once; if several cross together the kernel dimension is the number crossing. Hence total crossing multiplicity m, and §§3.1 residue formula proves (A).

Likewise at L−, F→+∞I and at U+, F→−∞I from the endpoint mass lower bound. We determine signs at large |x|, including singular affine coefficients, using the finite-dimensional expansion
 F(x)=x C_1+C_0−M_0/x+O(x^{−2}).
Use H_1,H_0 as in (F). If H_1≠0, the 11 block is invertible for sufficiently large |x| with sign x and inverse x^{-1}A^{-1}+O(x^{-2}). Congruence by the block triangular elimination matrix preserves inertia and gives the remaining Schur complement on H_0:
 S_0(x)=D_0−x^{-1}N+O(x^{-2}).
Indeed cross blocks are (C_0)_{01},(C_0)_{10}+O(x^{-1}), and N as defined is positive definite since (M_0)_{00}≻0 and the added matrix nonnegative. If H_1=0 use the same formula with S_0=F and N=M_0. Empty blocks are simply omitted.

Now split H_0 into the orthogonal sum H_R=(ker D_0)^⊥ within H_0 and H_Z=ker D_0. The H_R block of S_0 is invertible for sufficiently large |x|, with same inertia as the invertible restriction of D_0. Its Schur complement on H_Z is −x^{-1} N_Z+O(x^{-2}), where N_Z=P_Z N|_{H_Z}≻0. The off-blocks are only O(x^{-1}), so elimination contributes O(x^{-2}); if H_R=0 just use S_0. Thus the H_Z block has sign opposite x for sufficiently large |x|, and all these large-|x| signs are strict. If H_0=0 no second split is needed. At −∞ there are precisely r+n_−(D_0) negative eigenvalues; at +∞ exactly r+n_+(D_0) positive eigenvalues. Because every ordered eigenvalue is strictly increasing on each exterior interval and right/left endpoint infinities have all signs positive/negative respectively, the root multiplicities are precisely these counts. This also shows there are no roots beyond a fixed finite radius, as used for compact support.

### 3.3. Uniform normalized residue and full-matrix gap lower bound

Let H_*=sup_{x∈[L,U]}||C_1 x+C_0|| finite. As before, for δ≤ℓ/2,
 F(a+δ)≼[H_*−(c/2)δ^{d−1}+C'_1(ℓ−δ)^{d−1}]I
 ≤ℓ^{d−1}[H_* D^{1−d}−(c/2)(δ/ℓ)^{d−1}+C'_1 2^{1−d}]I.
Since d−1<0, choose η∈(0,1/2) so the bracket is strictly negative for δ/ℓ≤η, uniformly. Mirror argument gives F(b−δ)≻0 for δ/ℓ≤η. Every crossing lies in the central interval. The same shell bounds yield
 c_5 ℓ^{d−2}I≼F'(α)≼C_5 ℓ^{d−2}I
for every α there: upper from distance≥ηℓ and p=2; lower using mass≥cℓ^d in radius ℓ about a, all distances ≤2ℓ. Compression and inverse then give the asserted individual residue bounds.

We prove the stronger full-matrix gap lower uniformly, without assuming Euclidean orthogonality among kernels at distinct poles. For any gap I set H_I(u)=ℓ^{1−d} F(a+ℓu), u∈J=[η/2,1−η/2]. It is Hermitian and smooth on J. Uniform bounds hold:
 sup_I sup_J ||H_I||, ||H_I'||, ||H_I''||<∞, and H_I'(u)≽c_6 I on J.
Indeed for k=0,1,2 the Cauchy integral differentiated k times has absolute kernel ≤k! |t−x|^{−(k+1)}, distance≥(η/2)ℓ, and the shell estimate times ℓ^{1−d+k} is O(1). Affine pieces are also uniformly bounded since ℓ≤D and a∈[L,U]; its second derivative vanishes. The positive lower derivative comes from the radius-ℓ ball at a as above and scaling. Let H'_I be derivative in u.

List all root multiplicities using m vectors total, for each distinct normalized root u_j=(α_j−a)/ℓ choose in ker H_I(u_j) a basis orthonormal in the inner product ⟨v,w⟩_{j,I}=v*H'_I(u_j)w. Such basis exists because that matrix is positive definite, with vector norms uniformly above and below positive constants. Write these vectors as columns of V_I (m×m).

For vectors v,w associated to distinct roots u,v_0 we have the exact relation
 v* [H_I(v_0)−H_I(u)]/(v_0−u) w=0,
because v*H_I(u)=0 and H_I(v_0)w=0. Within a single root, distinct chosen vectors are orthogonal in H'_I metric by construction. We claim uniformly V_I V_I*≽δ_0 I for some δ_0>0.

Suppose not. There is a sequence I_n and chosen bases with smallest singular value of V_{I_n}→0. Order roots nondecreasingly, repeating by multiplicity; arbitrary order within a root. Pass to subsequence so all m roots converge in compact [η,1−η], all m columns converge in C^m (norms bounded), and H_{I_n}→H in C^1(J) by Arzelà–Ascoli and uniform second derivative bound. In particular H'(u)≽c_6 I and each limit vector lies in the nullspace of H at its limiting root. By taking a further finite subsequence, the pattern of equal/distinct roots among these m slots is fixed along the sequence (only finitely many patterns).

Group columns with the same limiting root u*. If two such columns were in the same root along sequence, the H' metric orthogonality passes to limit. If their roots were distinct along the sequence, the displayed divided-difference relation passes to H'(u*) by C^1 convergence and roots approaching u*. Thus within each limiting group all limit columns are mutually orthogonal in positive H'(u*) metric; each has metric norm one by continuity. They are independent, even when several distinct crossing locations merge.

Let W be span of all limit columns, dimension k. By degenerating singular values, k<m. Compress H(t) orthogonally to W. Its derivative remains ≽c_6 I_W, so all k ordered eigenvalues strictly increase on J. At most k zeros counted with kernel multiplicity are possible anywhere in J; this needs only monotonicity, not signs at endpoints. For each distinct limiting root u*, all columns in its limiting group lie in ker H(u*)∩W, hence in kernel of compressed H_W(u*), and are independent within group as shown. Summing group sizes gives ≥m zero multiplicities of compressed H_W, contradiction. Thus uniform δ_0 exists. This compactness argument also covers a fixed finite family of gaps or coincident zeros; no lower frame bound is assumed.

For each root group, its chosen matrix V_j of H'_I-orthonormal columns spanning kernel obeys
 V_j V_j* = P_j [(P_j H'_I(u_j)P_j)|_{ran P_j}]^{-1} P_j.
To verify, choose Euclidean orthonormal isometry U_j onto that kernel, write V_j=U_j W_j and W_j* (U_j* H'_I U_j) W_j=I, so W_j W_j* is inverse compressed derivative. Since H'_I=ℓ^{2−d} F', we have B_j=π² ℓ^{2−d} V_j V_j*. Therefore sum_j B_j=π² ℓ^{2−d} V_I V_I*≽π²δ_0 ℓ^{2−d}I; upper by bounded total m columns norms or summed residue upper bound. This is the stated full-matrix (C).

### 3.4. Geometry and uniform local masses

We include the elementary porosity/count proof to make the matrix statement self-contained, while crediting exact scalar Withanachchi prior. Any unit vector v gives a scalar Ahlfors d-regular measure λ_v=v*Λv with the same uniform constants; fix one v for geometric arguments.

There exists h>0 such that any interval [p,q] with endpoints p,q∈K, length R=q−p>0, contains an open subinterval of length h R disjoint from K. Partition into M equal cells, consider their middle halves, separated by R/(2M). If all meet K, choose a point in each. Balls of radius R/(8M) about them are disjoint and inside B(p,2R). Total lower λ_v mass is c 8^{-d} M^{1−d} R^d, while upper ball bound is C'2^d R^d. Choose fixed M with lower coefficient larger. So one middle half misses K; its containing gap is bounded and lies inside [p,q] because endpoints are support points. This yields a gap of length≥h R with h=1/(2M).

For x∈K and sufficiently small ρ, choose fixed ξ∈(0,1/2) with C ξ^d<c 2^{-d}. Then λ_v(B(x,ρ/2))−λ_v(B(x,ξρ))>0, so a support point y satisfies ξρ<|x−y|≤ρ/2. Porosity between x,y supplies a full gap of length≥h ξρ contained in B(x,ρ). Its total matrix mass, by (C), is ≽c_3(hξρ)^(2−d) I. This gives full-matrix lower bound (D), matching (1).

A maximal ρ-separated net in K has cardinality ≍ρ^{-d}, upper by disjoint balls and lower by covering upper masses. Every net point gives a gap of length≥hξρ inside its ρ/2-ball. Any such gap can be assigned to at most a fixed number of net points: the points lie outside its interior, within ρ/2 of one of its two endpoints, and have separation≥ρ. Conversely ordered left endpoints of gaps of length≥ρ are ρ-separated, hence their number is O(ρ^{-d}). Thus the number of bounded gaps of length≥ρ is ≍ρ^{-d}. Each gap has between 1 and m distinct atoms, all with trace masses comparable to ℓ^(2−d) by (C)'s individual rank estimate (rank between 1 and m). This gives N(ε)≍ε^{-d/(2−d)}. Ordering and summing by integral comparison give the claimed exponents; removing largest trace masses minimizes positive omitted trace mass among choices of n original atoms.

### 3.5. Affine constants and long-time matrix kernels

The Herglotz representation with compact Μ ensures expansion
 G(z)=Z_1 z+Z_0−Μ(R)/z+O(z^{-2}).
For all complex sufficiently large |z|, F(z)=zC_1+C_0−M_0/z−M_1/z²−M_2/z³+..., a convergent Laurent series from compact support. Eliminate H_1 and then H_R as in §3.2, now analytically in w=1/z near 0. Their inverses are respectively O(w), O(1). The final Schur complement on H_Z is −w N_Z+O(w²), inverse −w^{-1}N_Z^{-1}+O(1), since N_Z positive. The H_Z–H_R off-blocks of the first complement are O(w), and elimination effects coupling H_Z with H_1 involve the O(w) 11 inverse. Therefore only the H_Z compressed inverse contributes the order w^{-1} term of F^{-1}, and its coefficient is −P_Z N_Z^{-1} P_Z. This proves Z_1 and the Laurent limit formulas. In empty-block cases the same block argument simply omits the corresponding inverse.

For C_1 invertible, directly G=−π² C_1^{-1}/z+...; for C_1=0 and C_0 invertible, G=−π²C_0^{-1}−π² C_0^{-1}M_0 C_0^{-1}/z+.... For C_1=C_0=0,
 F(z)=−z^{-1}(M_0+M_1/z+M_2/z²+...).
The noncommuting inverse expansion gives
 G(z)=π² z M_0^{-1}−π² M_0^{-1}M_1M_0^{-1}
 +π²[M_0^{-1}M_1M_0^{-1}M_1M_0^{-1}−M_0^{-1}M_2M_0^{-1}]/z+...,
as asserted. No commutativity. The moment block matrix [[M_0,M_1],[M_1,M_2]]≽0 because its quadratic form is ∫(u+tv)*dΛ(t)(u+tv)≥0, so final mass formula nonnegative as also ensured by representation.

For any positive matrix measure Θ supported in [L,U] with Θ([L,L+ρ])≍_L ρ^γ I for small ρ, γ>0, Laplace transform ≍_L e^{-Lt}t^{-γ}I follows by integrating the scalar layer-cake identity entrywise (or testing each unit vector):
 e^{Lt}∫ e^{-t y}dΘ(y)=t∫_0∞ e^{-tρ} Θ([L,L+ρ])dρ.
Upper by small-scale γ bound and exponentially small large-ρ contribution; lower by Θ([L,L+1/t]) and e^{-1}. Apply forward Θ=Λ with γ=d and Θ=Μ_gap with γ=2−d by (D), using L∈K and excluding finitely many exterior atom locations at positive distance from L. This proves (E). The theorem concerns matrix kernels as mathematical functions only; no physical-device implementation.

## 4. Exact Volterra relation in source normalization

The source's scalar (4.8) uses Q_R[λ]=−i/π ∫(t−z)^{-1}dλ(t) and relation (Q_R[λ]−i(c_0+c_1 z)/π)(Q_R[μ]−i(ζ_0+ζ_1 z)/π)=1. Our matrix F G=G F=−π² I is exactly the same analytic interconversion with matrices, in this particular class; both products hold because we use the ordinary matrix inverse pointwise. No assumption about pairwise commuting coefficients across different z or t.

For the generalized CM column-vector convolution model y(t)=C_1 x'(t)−C_0 x(t)−∫_0^t K_forward(t−s)x(s)ds, zero initial condition C_1 x(0)=0 and transforms existing in a common right half-plane, the Laplace transform satisfies Y(s)=−F(−s)X(s), since ∫(s+t)^{-1}dΛ(t) is the kernel transform. For real sufficiently large s (or complex by continuation) F(−s) invertible outside its finitely many exterior poles. Hence
 π² X(s)=G(−s)Y(s)=[−s Z_1+Z_0+∫(s+t)^{-1}dΜ(t)]Y(s).
Thus for C^1 y with y(0)=0 and exponential order, causal classical inverse when x exists is
 π² x(t)=−Z_1 y'(t)+Z_0 y(t)+∫_0^t J(t−s)y(s)ds,
where J(t)=∫e^{−tu}dΜ(u) contains all gap and exterior modes. For general y(0), the same formula holds for causal distributions with the derivative including the boundary delta; no claim of compatibility/existence for arbitrary y in every singular affine case. For nonzero initial condition the transform identity is π² X=G(−s)(Y+C_1 x(0)), and any distributional boundary terms emerge from this identity; not needed for theorem. No false reordering of matrix multiplications.

For the Fourier kernel J_F(t)=∫e^{-itu}dΜ(u), truncating by trace masses has uniform operator-norm error at most the positive omitted trace mass for real t. For Laplace kernel on compact time intervals, same estimate times uniformly bounded e^{-tu} on compact spectral support. This is a direct upper bound; exact optimal deleted mass is statement (D), not a claim of optimal operator-norm approximation after retuning poles.

## 5. Noncommuting example (not just direct sums of scalar systems)

Take ν the usual equal-weight middle-thirds Cantor probability measure on [0,1] (Ahlfors d=log2/log3 by strong separation). Let σ_z=diag(1,−1), σ_x=[[0,1],[1,0]], and for 0<ε<1/2 set
 dΛ(t)=[I_2+ε(t σ_z+t² σ_x)]dν(t).
All density eigenvalues lie between 1−ε√2>0 and 1+ε√2, so Λ satisfies the Loewner-Ahlfors condition with rescaled constants. For two disjoint sufficiently small neighborhoods of distinct positive support points a,b, the ratios ∫t² dν/∫ t dν lie in their respective separated intervals, hence the traceless parts of the two matrix masses have nonparallel coefficients in σ_z,σ_x. Their commutator is nonzero because [σ_z,σ_x]≠0. Thus no common fixed unitary diagonalizes all Λ(E), and the result genuinely handles noncommuting matrix measures. Arbitrary positive semidefinite C_1 and Hermitian C_0 can be independently chosen.

## 6. Audit focus

- Exact prior scope: Withanachchi is exact scalar; matrix Herglotz, matrix Clark and CM inversion classical; novel candidate only the finite noncommuting uniform-Ahlfors quantitative theorem including Loewner lower.
- Herglotz sign, matrix Poisson mass estimate, support mass zero and compactness.
- Gap roots counted with strictly monotone eigenvalues, algebraic determinant orders, residue inverse compressed on kernel only.
- Singular C_1/C_0 exterior inertia via two Schur complements, zero-dimensional cases.
- Uniform frame lower compactness in matrix dimension m: normalized C² bounds; root mergers maintain weighted orthogonality; span-compression contradiction. This is load-bearing for full Loewner mass lower, not just trace.
- Uniform local porosity and counting, trace mass optimal omitted tail only, all-variable vector Loewner asymptotic after excluding exterior modes.
- Source Eq4.8 signs and order of noncommuting factors; zero-initial classical transform, generalized causal distributions only as explicitly stated.
- No priority claim outside direct screened scope, no physical-device performance claims, no general assertion for arbitrary matrix-valued singular-continuous inputs without uniform full-rank Loewner regularity.
