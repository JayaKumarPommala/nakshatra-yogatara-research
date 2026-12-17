# 7. Testing corrections, alternatives and uncertainty

Can one adjustment fix the largest mismatches? A simple separation test sets a limit before any fitting begins.

![Ārdrā and Mūla have a 12.19° separation discrepancy](../docs/assets/residuals.svg)

### 7.1 Geometry that no orientation can repair

A common rotation preserves the great-circle separation of each pair. For historical directions $p_i,p_j$ and catalogue directions $s_i,s_j$, define $g=|d(p_i,p_j)-d(s_i,s_j)|$. By the triangle inequality any rotated fit must have $E_i+E_j\ge g$, so at least one error is ≥ g/2.

| Pair | SS separation | Stellar separation | Absolute difference | Minimum error for at least one |
|---|---:|---:|---:|---:|
| Ārdrā and Mūla, Betelgeuse and Shaula | 162.103° | 149.911° | 12.191° | 6.096° |
| Uttara Phalgunī and Pūrva Bhādrapadā, 93 Leo and Scheat | 145.221° | 130.552° | **14.669°** | **7.335°** |

The first is the maximum over the 378 pairs of B. The second is the maximum over W. These are deterministic bounds conditioned on the input choices. They do not say which text, observation or identification caused the gap. Choosing the largest pair is appropriate for an incompatibility bound, but it is not a significance test.

### 7.2 Rigid transformations and latitude floors

For the rigid test fit an orientation-preserving orthogonal matrix by singular-value decomposition, minimizing squared chord distances. Report angular RMS after the fit. For leave-one-out (LOO) prediction fit the other stars and rotate the omitted direction. The latitude floor permits even more freedom by matching each individual ecliptic longitude exactly while holding latitude fixed.

| Set | Raw | Fit to same rows | LOO rotation | Latitude floor at common 24° | Raw at 23.63° |
|---|---:|---:|---:|---:|---:|
| B, 28 | 3.157 | 3.044 | 3.224 | 2.451 | 3.118 |
| W, 28 | 3.767 | 3.602 | 3.829 | 3.063 | 3.719 |
| B, 32 | 3.655 | 3.466 | 3.635 | 2.673 | 3.618 |
| W, 32 | 4.130 | 3.905 | 4.109 | 3.178 | 4.084 |

The fitted orientation helps in sample. Prediction worsens for both 28-star lists. Small gains on the 32-star lists do not remove the deterministic pair conflicts. Earlier polar elevation and azimuth sweeps addressed common axis errors. Nonconcentric rings, irregular scales, sight-hole offsets, ring flexure, observer-dependent reading bias and systematic time-dependent errors remain untested.

**Why previous numbers differed.** Using the historical ecliptic for SS and the mean J499 ecliptic for the catalogue (obliquity approximately 23.63267°) gives the previously quoted B floor of **2.402°**, and W gives 3.017°. For the same convention one may rotate observed equatorial vectors into the 24° frame through the obliquity difference. This recovers B RMS 3.117°, Betelgeuse 7.626°, Vega approximately (266.895°, +61.846°) and Rotanev D∗ ≈ 290.006°. It explains most of the difference from earlier results. Appendix A uses the direct equatorial convention consistently. Mixing frame conventions within a row would imply spurious precision.

### 7.3 Bīja and sign tests

The LOO experiment predicts each omitted V using the other rows. For the additive model estimate mean (V∗ − V). For scale use the zero-intercept least-squares coefficient Σ(V V∗)/Σ(V²). For magnitude use mean (|V∗| − |V|) times the original sign, leaving zero unchanged. Every prediction is evaluated on the sphere using unchanged D.

| Set | No adjustment | Additive | Multiplicative | Magnitude |
|---|---:|---:|---:|---:|
| B, 28 | 3.157 | 3.119 | 3.225 | 3.137 |
| W, 28 | 3.767 | 3.865 | 3.760 | 3.569 |
| B, 32 | 3.655 | 3.632 | 3.711 | 3.708 |
| W, 32 | 4.130 | 4.211 | 4.257 | 4.113 |

Magnitude adjustment improves the W station-only fit. The gain largely disappears with the four additional stars. In the direct convention their required changes in |V| are −3.58°, −0.33°, −2.95° and −6.71° in ID order. Four objects cannot disprove every systematic error. They are an important check on a claim that all magnitudes should increase.

**Statistical correction.** With 19 increases and 9 decreases, the two-sided exact binomial probability under independent fair signs is $2\sum_{i=0}^{9}\binom{28}{i}/2^{28}=0.08716$. The earlier figure of approximately 0.230 was incorrect for those counts. W gives 19/9 in the direct convention. B gives 18/10, p = 0.18493. Under the matched-ecliptic alternative B gives 19/9 and W gives 20/8. These choices were explored after inspection. Stars share text, selection rules and frames, so the independent-sign null is only a diagnostic.

The earlier five-large-offset observation and its roughly 68% share of squared V differences were post hoc. Taking the five largest absolute ΔV in each current 28-row list gives 73.2% for B and 77.4% for W. Their membership changes. An unusually large fraction chosen after sorting cannot establish a correction law.

### 7.4 Candidate and instrument sensitivity

A new explicitly specified seven-switch experiment makes the ambiguity calculation repeatable. The alternatives are challenges to the working hypothesis, not equally credible historical identifications. The earlier switch list was incompletely recorded, so equivalence to that test is unknown.

| ID | W | Alternative | Alternative HIP |
|---|---|---|---:|
| 5 | Meissa | δ Ori, Mintaka, a belt-based comparison | 25930 |
| 6 | Betelgeuse | γ Gem, Alhena | 31681 |
| 9 | ζ Hya | ε Hya | 43109 |
| 19 | Shaula | υ Sco, Lesath | 85696 |
| 22 | Vega | γ Lyr, Sulafat | 93194 |
| 24 | Rotanev | α Del, Sualocin | 101958 |
| 27 | Alpheratz | γ Peg, Algenib | 1067 |

All $2^7=128$ combinations were enumerated without instrument noise. The 32-row RMS range was **4.069°–5.430°**. IDs 12 and 26 are held fixed in this test. The B/W comparison supplies a separate test of those choices.

For the 36-cell grid use NumPy default_rng(499628), 4,096 draws per cell and common random numbers. Draw seven independent uniforms for each trial. Choose the alternative when its uniform exceeds the W probability. Draw a normalized three-component standard-normal axis and an independent uniform angle from zero to the stated maximum. The isotropic axis supplies either sign. Use one rigid orientation per trial, invert each observed vector, round D and V to the nearest grid point with ties to even, project back and compare to the 32 SS vectors. There is no Revatī phase correction in this experiment.

| W probability per switch | Maximum tilt | 10′ grid | 30′ grid | 1° grid | 2° grid |
|---|---:|---:|---:|---:|---:|
| 50% | 0.25° | 4.805 | 4.795 | 4.870 | 4.803 |
| 50% | 0.50° | 4.808 | 4.805 | 4.857 | 4.809 |
| 50% | 1.00° | 4.818 | 4.817 | 4.857 | 4.833 |
| 80% | 0.25° | 4.266 | 4.270 | 4.368 | 4.320 |
| 80% | 0.50° | 4.290 | 4.304 | 4.360 | 4.413 |
| 80% | 1.00° | 4.352 | 4.359 | 4.365 | 4.425 |
| 100% | 0.25° | 4.131 | 4.119 | 4.222 | 4.222 |
| 100% | 0.50° | 4.131 | 4.125 | 4.197 | 4.216 |
| 100% | 1.00° | 4.139 | 4.137 | 4.197 | 4.227 |

Each cell is a **median angular RMS in degrees**. The 4.119°–4.870° span is a scenario range. No historical probability distribution for errors or memberships has been established. The candidate assumption moves the medians more than the tested small tilts. The test makes no statement about arbitrary instrument damage or an unknown construction method.

---

[Previous](06-instrument.md) · [Reading guide](../README.md) · [Next](08-shishumara.md)
