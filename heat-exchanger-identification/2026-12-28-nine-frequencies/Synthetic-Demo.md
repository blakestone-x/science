# Synthetic exact-model counter-flow heat-exchanger parameter recovery demo

This is a reproducible DOUBLE-PRECISION synthetic numerical check of the exact transfer map in the 18,284B finite-wavefront and 16,761B generic-frequency mathematical companions, not a proof of those theorems, not plant measurements or hardware validation. No physical units or design recommendation. No external files or communication.

Scripts:
* TransferRecovery-SeededSyntheticSmoke.js (3905B)
* NoiseAndLeakage-SeededSyntheticStress.js (5029B)
* ToneGramProjection-SyntheticCheck.js (4368B)
Run with Node.js; each independent script uses seeded integer LCG seed 20261229 and Box–Muller normal samples, no third-party packages. Floating point arithmetic and finite differences only, not interval arithmetic or certified global optimization. The scripts were independently replayed with Node.js; exact output files accompany the source. Trials use exact analytical formula for complex transfer H(iω) evaluated numerically, no space/time PDE discretization.

Truth (u1,u2,c1,c2)=(1.3,0.9,0.7,1.1) in abstract dimensionless source-model units. Parameters constrained to [0.25,4]^4 and optimized in logarithms by damped Gauss–Newton with central finite-difference columns (step 10^-5 in log coordinates), multistart, simple box projection, residual norm. Smoke 24 starts, stress 8 starts. This is a demonstration of inverse conditioning, not a robust production solver. No optimizer guarantee or certification that the specific nine frequencies are globally good on this box; theorem only generic.

Wide example ω=(0.19,0.37,0.73,1.19,1.91,2.83,3.97,5.23,6.81).
Narrow example ω=(1,1.025,1.05,1.075,1.1,1.125,1.15,1.175,1.2).
Approximate singular values of real 18×4 jacobian in log coordinates at truth:
  wide [0.0152510,0.128614,1.04792,3.64765], ratio 239.17.
  narrow [0.000429862,0.00913949,0.773285,2.00694], ratio 4668.79.
Thus narrow band can be mathematically identifiable yet very ill-conditioned. Noise-free best residual ~3.55e-16 wide, 2.18e-16 narrow; largest relative parameter error 8.9e-15 wide and 1.0e-13 narrow. This is exact-model smoke only, not global uniqueness certification.

## Explicit noise stress

Independent Gaussian noise was added to every real/imag transfer coordinate with standard deviation fraction δ times the maximum absolute real or imaginary coordinate of the truth. This is an arbitrary synthetic measurement model, not calibrated physical sensor noise. Each row uses 20 realizations and 8 starts; report median/p90 (18th of 20)/max of maximum relative error over four fitted coefficients. Decimal results:

δ | wide median | wide p90 | wide max | narrow median | narrow p90 | narrow max
1e-5 | 0.00008134 | 0.00033176 | 0.00044956 | 0.00420272 | 0.00822139 | 0.01015059
1e-4 | 0.00165337 | 0.00343004 | 0.00401670 | 0.05771333 | 0.11672080 | 0.17013758
1e-3 | 0.00950550 | 0.02730381 | 0.03276948 | 0.52966688 | 4.12507637 | 4.53995427
1e-2 | 0.11170919 | 0.19846647 | 0.48926859 | 0.64285714 | 4.71428571 | 4.71428571

For illustration, 0.1% transfer-coordinate noise yielded median ~0.95% largest coefficient error with the broad example, but ~53% in narrow example; 1% noise can lead to very substantial errors even broad. This is only one chosen truth and finite trial sample; neither numbers nor bands are engineering recommendations. It highlights why exact identifiability is not sufficient for practical calibration, and why uncertain estimates must be rejected rather than overstated.

## Finite-window spectral leakage and exact linear projection repair

The synthetic steady periodic/quasiperiodic output (no startup unknown-state transient simulated) is
  y(t)=Σ_j Re(H(iω_j) e^(iω_j t)).
All amplitudes here 1 for convenient normalization; rescale as desired. The naive coefficient 2/T∫_0^T y(t)e^(−iω_jt) dt was evaluated analytically using [(e^(iκT)−1)/(iκT)], avoiding sampled quadrature. Finite-window cross-tone bias is real even with no noise.

Band,T | maximum complex coefficient absolute error | maximum relative recovered parameter error (12 starts)
wide,50 | 0.11926378 | 0.47092623
wide,500 | 0.01080919 | 0.08414651
wide,5000 | 0.00108674 | 0.01931954
narrow,50 | 0.90942926 | 4.71428571
narrow,500 | 0.01603357 | 2.07692308
narrow,5000 | 0.00762889 | 2.07692308

The exact known-basis least-squares projection removes this deterministic leakage rather than relying on very long naive averaging. Set real basis functions b_{2j−1}=cos ω_j t, b_{2j}=−sin ω_j t, coefficient vector v_{2j−1}=A_j Re H_j, v_{2j}=A_j Im H_j. For observation on [0,T] define G_{kl}=T^-1∫ b_k b_l and w_k=T^-1∫ b_k y_obs. G is positive definite for every T>0 because distinct positive frequency cosine/sine functions are linearly independent on any interval (analytic continuation and complex exponentials). As T→∞, G→I/2 with entrywise O(1/T), hence λ_min≥1/4 for all sufficiently large T for fixed frequencies. Solve G vhat=w and divide by known nonzero A_j. For exact noiseless steady response w=G v, so recovers coefficients even for finite noncommensurate windows in exact arithmetic. For source theorem's actual startup/unknown initial, write y=b·v+R with ∫_0∞|R|<∞. If measurement additive sup-error≤ε, each RHS error ≤||R||_1/T+ε. Thus with eventual Gram conditioning, error bound C/T+Cε exactly as naive averaging theorem but with deterministic cross-tone leakage entirely removed. This simple known-basis linear least-squares fact is classical, not a new algorithm claim. One may also shift window past t0 and initial transient, with same reasoning.

Third numerical script evaluates exact G entries from trig identities, computes RHS from analytically known steady coefficients (so checks arithmetic and conditioning, not empirical data collection), solves linear system:
wide T50,500,5000 largest coefficient errors 2.22e-16,2.22e-16,1.11e-16.
narrow T50,500,5000 largest coefficient errors 1.695e-4,2.22e-16,1.11e-16.
The narrow short window already loses precision in Gram solve, an important warning that analytic positivity is not numerical conditioning. Real sensor samples, unknown delay, unmodeled exchanger thermal mass, nonstationary flow, fitting method, calibration of noise, and validation of actual PDE must be handled before practical application. None were tested here. The demonstration does not simulate unknown-initial transient, despite the independent theorem proving it decays in the exact model; distinguish proof from numerical scope. No hardware claims.

**Independent replay:** all three scripts exit 0 with Node.js. The known-basis Gram projection values, finite-window leakage and error magnitudes reproduce the recorded results. These checks are entirely synthetic and do not constitute a hardware validation.
