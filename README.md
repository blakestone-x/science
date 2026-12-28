# Science research drafts

Proposed analytical results and reproducible checks in mathematical physics, by Blake Stone.

Each project asks one concrete question about what a measurement can or cannot reveal, or
what a physical design can or cannot achieve, and answers it for a stated model. Every
project ships its manuscripts, editable sources and the scripts that check its numbers.

## Status of everything here

Read this before citing anything.

- **AI-assisted.** The arguments, manuscripts and checks were developed with AI research agents.
- **Not peer reviewed.** No result has been reviewed by an outside specialist or submitted to a journal.
- **No machine-checked proofs.** There is no Lean or other formal verification in this repository.
- **Models, not experiments.** Results concern the stated mathematical models. Nothing here is a laboratory or observational claim.
- **Priority is provisional.** Literature searches were done, but an earlier result may exist.

A passing script confirms the arithmetic it tests. It does not prove a theorem about every case.

## Projects

| Project | Question | Start with |
|---|---|---|
| [Noncommuting matrix fractal Volterra spectra](matrix-volterra-fractal-spectra/2026-12-28-loewner-dimension-duality/README.md) | Exact atomic gap multiplicities and matrix residues, Loewner local dimension duality, sharp trace truncation and general affine exterior counts. | [Proof](matrix-volterra-fractal-spectra/2026-12-28-loewner-dimension-duality/Proof.md) |
| [Confluent Kelvin atlas: Stieltjes passivity](confluent-kelvin-passivity/2026-12-28-tricomi-stieltjes-domain/README.md) | Complete off-Bessel Stieltjes certificate throughout the proposed window and broader sufficient a>0,b≤a+2; explicit failure outside. | [Proof](confluent-kelvin-passivity/2026-12-28-tricomi-stieltjes-domain/Proof.md) |
| [Frequent weak resetting: stationary rare deviations](weak-simultaneous-resetting/2026-12-28-exact-stationary-large-deviations/README.md) | Exact log-variance large-deviation rate, strict tail comparison against diffusion approximation, and three population-size regimes. | [Proof](weak-simultaneous-resetting/2026-12-28-exact-stationary-large-deviations/Proof.md) |
| [Fractional stochastic delay identification](fractional-delay-identification/2026-12-28-allH-covariance-and-exact-law/README.md) | Exact all-H covariance expansion and identifiability of an exponentially stable compact signed delay measure from the full stationary law; ideal model only. | [Proof](fractional-delay-identification/2026-12-28-allH-covariance-and-exact-law/Proof.md) |
| [Consolidated quantum transport manuscript](quantum-wasserstein/2026-12-28-consolidated-arbitrary-spectrum-transport/README.md) | Finite-spectrum boundary for strict power lifts; arbitrary-spectrum quadratic representation and exact state-separation criteria. | [10-page PDF](quantum-wasserstein/2026-12-28-consolidated-arbitrary-spectrum-transport/manuscript.pdf) |
| [Quantum finite-lift obstruction](quantum-wasserstein/2026-12-28-strict-exponent-finite-lift-obstruction/README.md) | For all strict finite exponent increases, exact finite cost lift iff finite spectrum; infinite necessity distinct, finite spectrum prior. | [Proof](quantum-wasserstein/2026-12-28-strict-exponent-finite-lift-obstruction/Proof.md) |
| [Quantum metric nondegeneracy](quantum-wasserstein/2026-12-28-exact-metric-criterion/README.md) | Exact pure-state separation criterion for countable bounded quadratic, and spectral-distribution criterion for arbitrary unbounded subquadratic finite moments. | [Proofs](quantum-wasserstein/2026-12-28-exact-metric-criterion/README.md) |
| [Quantum corrected transport with arbitrary spectra](quantum-wasserstein/2026-12-28-arbitrary-spectra-subquadratic/README.md) | Finite p-moments and any selfadjoint spectra, p≤2: corrected cost nonnegative, square-root pseudometric. Earlier finite-spectrum C14 solved elsewhere. | [Proof](quantum-wasserstein/2026-12-28-arbitrary-spectra-subquadratic/Proof.md) |
| [Local Steklov spectral rigidity](exterior-interior-steklov/2026-12-28-local-disk-rigidity/README.md) | Can a smooth domain near a disk have matching interior/exterior Steklov spectra? No, unless it is a disk, with quantitative zeta gap. Global problem open. | [Proof](exterior-interior-steklov/2026-12-28-local-disk-rigidity/Proof.md) |
| [Adaptive equilibrium spectrum](underdamped-free-diffusion-bounds/2026-12-28-adaptive-equilibrium-spectrum/README.md) | Static covariance yields a scalar and singular-matrix lower spectral envelope for odd observables. Prior n=1 and all higher odd disproofs credited; no new conjecture resolution claim. | [Proof](underdamped-free-diffusion-bounds/2026-12-28-adaptive-equilibrium-spectrum/Proof.md) |
| [Local-time reset rare extremes](local-time-resetting/2026-12-28-rare-depletion-extremes/README.md) | How do correlated continuing-position reset legs reach a rare local-time limit? Principal spectral rate, exponential clock, Gumbel and marked PPP; earlier exact crossing credited. | [Proof](local-time-resetting/2026-12-28-rare-depletion-extremes/Proof.md) |
| [Free-diffusion uncertainty bounds](underdamped-free-diffusion-bounds/2026-12-28-higher-odd-orders/README.md) | Does the conjectured underdamped one-dimensional free bound hold at every odd velocity order? He disproved order 11; Titov independently covered every higher odd order before this work. Our independent derivation, including the low-temperature sharp limit, is also covered by Titov's prior amplitude scaling; no new result claim. Order 1 remains open. | [Homogeneous proof](underdamped-free-diffusion-bounds/2026-12-28-higher-odd-orders/Homogeneous.md) · [Priority and audits](underdamped-free-diffusion-bounds/2026-12-28-higher-odd-orders/Priority.md) |
| [Black-hole optics](black-hole-optics/README.md) | Can a distant observer recover a horizon's area from every classical light pulse sent in and every field that returns? Proposed answer for static spherical systems with transparent gravitating matter: no. | [40-page paper](black-hole-optics/v1/What-light-cannot-tell-us.pdf) |
| [Counterflow heat-exchanger identification](heat-exchanger-identification/README.md) | Can both velocities and both heat-transfer coefficients be inferred from one controlled inlet perturbation and one outlet trace? Yes for the ideal constant-coefficient PDE after first transit, and with a suitable multisine even with unknown initial profile. No equipment test yet. | [Wavefront proof](heat-exchanger-identification/2026-12-28-wavefront/README.md) · [Unknown initial and synthetic stress](heat-exchanger-identification/2026-12-28-nine-frequencies/README.md) |
| [Active Brownian rare-event reconstruction](active-brownian-reweighting/README.md) | When does an unbiased rare-event reweighting identity nevertheless give infinite-variance estimates? Exact spectral moment threshold, Pareto tails, and truncation/estimator limits. | [Proposed proofs and independent audits](active-brownian-reweighting/2026-12-28-moment-and-tail-phase/README.md) |
| [Hidden heat](hidden-heat/README.md) | How much can boundary readings say about the hottest point inside a conducting body? Includes designs where better conduction raises the peak. | [Illustrated overview](hidden-heat/finite-designs/overview/Heat-and-hot-spots.pdf) |
| [Periodic chains](periodic-chains/README.md) | Can a periodic chain of springs and masses be reconstructed from its vibration spectrum alone? | [Unmarked chains paper](periodic-chains/unmarked/Unmarked-chains.pdf) |
| [Quantum transport](quantum-transport/README.md) | What limits the power, efficiency and heat leakage of ideal thermoelectric engines, and what can be seen from outside the device? | [One-page brief](quantum-transport/2026-12-20-steady-emulation/Brief.pdf) |
| [Time-dependent heat](time-dependent-heat/README.md) | Can a two-dimensional flow between plates carry heat as well as a three-dimensional one at the same power budget? Proposed answer: yes, up to constant factors. | [Seven-page proof](time-dependent-heat/moving-squares.pdf) |
| [Computational time](computational-time/README.md) | Which interiors can be identified from eigenvalue curves, single tones and low-frequency scattering, and which cannot? | [Release 10](computational-time/v10/README.md) |
| [Compress physics](compress-physics/README.md) | How short is the shortest program that reproduces a table of measured quantities? Current record: 2,549 nuclear masses in 20,197 bits. This one is computational evidence, with no theorem. | [Checkpoint](compress-physics/CHECKPOINT-2026-12-17.md) |

[Observable data and hidden structure](observability-20261227/README.md) is a cross-project
reading guide from 27 December 2026 that links the heat and vibration work with two
related results in the mathematics repository.

## How a project is laid out

- `README.md` states the question, the claimed result and its scope.
- `CHECKPOINT-*.md` records what was checked on that date, what failed and what is still open.
- `*.pdf` with matching `*.tex` are the manuscripts.
- `*.py` scripts and their recorded `*.txt` outputs are the checks.
- Dated folders such as `2026-12-27-observability/` are follow-ups. Later ones supersede earlier ones where they say so.

## Running the checks

The checks are plain Python scripts. Run one from its own folder and compare the output
with the recorded text file next to it:

```sh
cd observability-20261227
python3 verify.py
```

Many scripts need `numpy`, `scipy` or `mpmath` (`pip install numpy scipy mpmath`).

## History

This repository was split out of [blakestone-x/math](https://github.com/blakestone-x/math)
on 27 December 2026 with its commit history intact. Links that pin a `blakestone-x/math`
commit still resolve to the snapshot they were written against.

## Feedback

Corrections, counterexamples and pointers to earlier work are welcome as
[issues](https://github.com/blakestone-x/science/issues). A found error will be recorded
in the affected project.

## License and citation

Apache-2.0, see [LICENSE](LICENSE). To cite a result, cite the individual manuscript and
the exact commit, together with the original sources that manuscript credits.
