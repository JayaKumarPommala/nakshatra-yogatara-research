# 8. Śiśumāra, elapsed time and reference transfer

Follow the two sides of the figure. Compare the textual pairings with seasonal and stellar durations, then test how observations could be transferred.

![Fourteen rows, each connecting one star on each side. Gold indicates the six named pairs. Blue indicates the eight ribs.](../docs/assets/pairs.svg)

### 8.1 Preserve the textual arrangement

Three configurations must remain distinct. The Vedic polar Śiśumāra studied in the literature is a 14-star figure. Dhruvamatsya is a 12-star polar-fish tradition. The following two-sided list is the **Bhāgavata Purāṇa 5.23.5–6** arrangement of 28 nakṣatras within a larger figure. The SS positions supply a coordinate experiment. The 14 + 14 verse is not attributed to SS. [S9–S11](C-sources.md)

The right arc runs from Abhijit to Punarvasu and the left from Puṣya to Uttarāṣāḍhā. Read opposing sides in reverse order. Six pairs have individual anatomical descriptions. For the other eight the table implements the prescribed reversal as paired rows. The serial rib numbers are modern indexing aids.

| Right | Left | Location | Basis |
|---|---|---|---|
| Abhijit | Uttarāṣāḍhā | Nostrils | Named |
| Śravaṇa | Pūrvāṣāḍhā | Eyes | Named |
| Dhaniṣṭhā | Mūla | Ears | Named |
| Śatabhiṣaj | Jyeṣṭhā | Shoulders | Named |
| Pūrva Bhādrapadā | Anurādhā | Rib 8 | Reversed sequence |
| Uttara Bhādrapadā | Viśākhā | Rib 7 | Reversed sequence |
| Revatī | Svātī | Rib 6 | Reversed sequence |
| Aśvinī | Citrā | Rib 5 | Reversed sequence |
| Bharaṇī | Hasta | Rib 4 | Reversed sequence |
| Kṛttikā | Uttara Phalgunī | Rib 3 | Reversed sequence |
| Rohiṇī | Pūrva Phalgunī | Rib 2 | Reversed sequence |
| Mṛgaśīrṣa | Maghā | Rib 1 | Reversed sequence |
| Ārdrā | Āśleṣā | Rear feet | Named |
| Punarvasu | Puṣya | Hips or loins | Named |

### 8.2 Krānti, cara and ahorātra

*Krānti* is declination. *Ahorātra* is a full day and night. With 60 nāḍīs per rotation, one nāḍī is 6° of rotation or about 24 minutes. The following *cara* convention uses the signed ascensional difference in degrees, not its sine or a value already converted to time.

$$
C=\arcsin(\tan\phi\tan\delta),\qquad H_0=90^\circ+C,\qquad
T_{\rm above}=\frac{2H_0}{6^\circ}=30+\frac{C}{3^\circ}\quad\text{nāḍīs}.
$$

The complementary duration is 60 − T. The expression is for a point object at a geometric zero horizon with an ordinary rise and set. Circumpolar and never-rising cases require separate treatment. For solar seasons at D set V to zero. For stellar visibility include V or use the candidate declination. A stellar rotation and a mean solar day differ slightly in SI duration.

**Recomputed median absolute pair differences at Ujjain, in nāḍīs**

| Declination used | All 14 | Eight ribs | Six named |
|---|---:|---:|---:|
| Hypothetical Sun at SS D | 0.443 | 0.536 | **0.133** |
| SS star with V included | 3.098 | 3.098 | **3.333** |
| Catalogue B at J499 | 3.144 | 3.144 | 3.410 |
| Catalogue W at J499 | 3.455 | 3.455 | 3.410 |

This locates the earlier **3.2 minutes versus 80 minutes** contrast precisely. It is the six named pairs in the first two rows. It concerns the seasonal Sun versus the predicted stars, not darkness-limited observability of the stars themselves. The proximity of the named pairs to the solstitial regions can create considerable seasonal similarity.

### 8.3 Testing every station as an intermediate reference

**Recomputed design.** For each of 360 solar longitudes spaced by 1°, treat the Sun as stationary during one representative night. Use the 24° solar model, a Sun below −18°, the J499 stellar directions and a common geometric stellar altitude cutoff. A first sighting requires source and relay together. A second requires relay and target together. All three objects are distinct. Both observations occur in the **same** astronomical-dark interval for that solar longitude.

Place midnight at the solar right ascension plus 180°. Express time as an increasing sidereal angle relative to that midnight. Intersect each star's visible arc, including copies translated by −360°, 0° and +360°, with the single continuous dark interval. This handles a crossing of civil midnight without joining different nights. For each connected component use the criterion below. The test requires the relay at both endpoints. It does not demand uninterrupted tracking between them.

For first and second windows $[l_1,u_1]$ and $[l_2,u_2]$, an ordered transfer with delay between 6° and Θ exists if both windows are nonempty and

$$
\max(6^\circ,l_2-u_1)\ \le\ \min(\Theta,u_2-l_1).
$$

Equivalently $l_1+6^\circ\le u_2$ and $l_2\le u_1+\Theta$ for Θ ≥ 6°. One must check both bounds. The full-dark column leaves only the remaining length of that same dark interval as the upper limit. A pair counts once if any night and any eligible relay work. Direction matters, hence 28 × 27 = 756 ordered pairs. [Appendix B](B-relays.md) gives the individual scores.

| Stars above | Candidate set | 5 nāḍīs | 10 nāḍīs | 20 nāḍīs | Full dark interval |
|---|---|---:|---:|---:|---:|
| 5° | B | 745 | 756 | 756 | 756 |
| 5° | W | 745 | 756 | 756 | 756 |
| 10° | B | 716 | 751 | 756 | 756 |
| 10° | W | 715 | 751 | 756 | 756 |
| 15° | B | 674 | 722 | 756 | 756 |
| 15° | W | 676 | 723 | 756 | 756 |
| 20° | B | 632 | 694 | 753 | 756 |
| 20° | W | 632 | 696 | 752 | 756 |

The B row at 20° recovers the previously quoted 632, 753 and 756. The W row differs by one pair at 20 nāḍīs. Complete annual coverage says little about the convenience of an observation on a chosen night. Weather, sky brightness, optical detection, timekeeping drift and the cost of switching references are absent.

### 8.4 Controls and what the earlier probabilities mean

This register preserves the earlier statistical work separately from the fresh interval calculations. A **proxy** for the quality of a reference may count reachable pairs, usable nights, overlapping window lengths or other quantities. These objectives need not give the same ranking. The earlier claim that the Lyra candidate ranked first across all 384 configurations cannot be generalized to the distinct-pair score in Appendix B.

| Question | Earlier test and result | Interpretation and audit status |
|---|---|---|
| Is full connectivity rare? | Among 1,000 simulated skies per reported control, the earlier record quotes 11, 340 and 1,000 successful networks. Preserving RA bands reproduced complete coverage in 1,000/1,000. | The first two precise generator definitions are missing. The comparison is descriptive. Matching sky geometry is essential. |
| How uncertain are those Monte Carlo fractions? | Recomputed 95% Wilson intervals for 11/1,000, 340/1,000 and 1,000/1,000 are 0.62–1.96%, 31.13–36.99% and 99.62–100%. | These measure simulation sampling uncertainty conditional on the generator, not historical plausibility. |
| Is Abhijit exceptional after choosing the best reference? | Earlier maximum-statistic probabilities about 0.68 for a single reference and 0.94 for the best pair comparison involving Abhijit and Punarvasu. | No evidence of exceptional rank after search. Both tested Lyra candidates benefit from the region. The original scoring function is not fully recoverable. |
| Does matching visibility change the pair comparison? | 2 of 18 visibility-comparable pairs equalled or exceeded the reference pair. | Small comparison set selected after inspection. Do not interpret 2/18 as a calibrated p-value. |
| Does the pairing look unusual under arbitrary matching? | Some unrestricted exact matching tails were of order 10⁻¹⁰. | Combinatorial descriptions only. Random pairs destroy the existing cyclic and seasonal structure. |
| What happens when solstice distance is retained? | Earlier 15° and 20° matching bands weakened the all-14 result. A 30° band produced smaller adjusted probabilities for solar and darkness symmetry. The six explicit pairs were unexceptional in all three. | Band choice was exploratory. The broadest band cannot be selected after inspection as confirmation. Original cell-level probabilities are unavailable. |
| Are the named six special among fourteen? | An exact comparison scans all 3,003 choices of six from fourteen. The selected six occupy distinctive seasonal positions. | The matched controls indicate that solstitial proximity explains much of this. |
| Does the seasonal zero determine the division? | An earlier fixed-arrangement adjusted probability was about 0.035 for six solar pairs. Searching all fourteen divisions gave equally good outcomes in 20.38% of rotations. | Known division and selected best division answer different questions. |
| Is a four-star circuit special? | Earlier equal-or-better count 17,416. Four starting points reproduce one directed circuit. The comparison also recorded 35/650 endpoint combinations. | Denominators below matter. The endpoint result lacks a recovered independent null. |
| Does candidate substitution resolve the pattern? | Earlier seven binary choices gave 128 configurations, and three epochs gave 384. At J499 the all-14 pattern was reported as more sensitive to epoch than to those substitutions. | The original candidate file, epochs, seeds and objective definitions are incomplete. The fresh enumeration in §7 answers the coordinate question only. |

**Four-star denominator audit.** The same numerator gives 3.54% of 491,400 arrangements, 14.51% of 120,026 with both directions feasible and 18.98% of 91,738 with nonzero half-year-aligned overlap. The last two condition on an opportunity to exhibit the effect. These are fractions of enumerated arrangements. They do not establish an observing tradition.

**Multiple comparisons.** The original notes mention a permutation minimum-p correction over 18 related statistics. The exact membership of that family, treatment of tied values, cross-epoch dependence, common permutations, mixing of enumerated and simulated tests, and use of a step-down procedure were not preserved. There is insufficient evidence to call it a verified Westfall–Young implementation. Historical adjusted results above remain exploratory. An auditable rerun would define the whole family first, preserve dependence with shared draws, recompute the selected maximum for each draw, rank outcomes consistently, and report raw and adjusted tails separately. Use $(b+1)/(B+1)$ for sampled tails and exact counts for complete enumeration. Separate 5° RA-band and declination-only controls were proposed. No reliable recovered result exists for those two additions.

### 8.5 The visible Milky Way and the Galactic plane

Bhāgavata 5.23.5 places the celestial Ganges on the abdomen of the figure. Associating its two flanks with opposite signs of Galactic latitude is an extra interpretation. Galactic latitude b is the angular coordinate relative to a conventional plane. Dust lanes, varying width and surface brightness affect where an observer perceives the Milky Way.

**Recomputed geometry.** Using the ICRS-to-Galactic transformation on catalogue directions, B and W both place 2 positive and 12 negative members on the right arc, and 11 positive and 3 negative on the left. All eight rib pairs have opposite signs. This is a J2000 catalogue sign test. A change of coordinate epoch alone cannot change the physical plane if both the plane and vectors are rotated consistently. Stellar proper motion can change individual positions.

**Earlier orientation controls.** Approximately 42.17% of comparison plane orientations performed at least as well for the overall separation and 36.79% for the rib test. Their exact orientation sampling and scoring code did not survive. These outcomes weaken claims of uniqueness. They do not measure a dark-adapted observer's perceived midline. A discussion of a brightness-map approach did not establish a validated visible-band result. An independent optical test would need a declared photometric threshold, treatment of split lanes, latitude-dependent extinction, a rule for stars inside the band and controls using the same procedure.

---

[Previous](07-statistics.md) · [Reading guide](../README.md) · [Next](09-historical-tests.md)
