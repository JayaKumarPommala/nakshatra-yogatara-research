# The 28 Nakṣatras and Their Yogatārās

**Stellar groups, yogatārās and the limits of coordinate agreement**  
Research synthesis · 17 December 2026 · Working reconstruction for historical astronomy

## Executive findings

**All 28 nakṣatras have a modern working reference. Several have more than one defensible candidate.** A nakṣatra is a named lunar mansion or stellar group. A yogatārā is the particular star selected to represent it in an astronomical procedure. A longitude division supplies a third kind of information. Confusing the three turns a disagreement about how to select one star into an apparent change in the sky.

The strongest identification among the five contested comparisons is **Punarvasu → Pollux**. Within the adopted group, direction, brightness and the transmitted position converge. The easternmost of the six proposed stars of Āśleṣā is **ζ Hydrae**. The northern rule selects **93 Leonis** and **Scheat** for Uttara Phalgunī and Pūrva Bhādrapadā, respectively. Their historical coordinates fit **Denebola** and **Markab** much better. Uttara Bhādrapadā favours **Alpheratz** among the two members of the eastern side of the Great Square, with a substantial residual.

Three results set limits on the interpretation.

1. **The catalogue contains incompatible separations under the adopted identifications.** The Ārdrā–Mūla gap is 12.19°. With the two northern choices above, Uttara Phalgunī–Pūrva Bhādrapadā produces an even larger gap of 14.67°. No rigid reorientation of the instrument can erase either.
2. **A relay can solve a visibility problem.** At Ujjain in the J499 reconstruction, the highest altitude that ζ Piscium and Spica can both reach at the same instant is just 0.579°. In a model allowing one intermediate reference and the full dark interval, all 756 ordered pairs become reachable somewhere in the year. That establishes feasibility only.
3. **The 14 + 14 Śiśumāra arrangement survives intact as a textual structure.** The tests did not establish a unique observational network, a Galactic equator encoded by the figure, an exact Meṣādi, or a universal correction.

### How to read this report

| Section | What it contains |
|---|---|
| [1. Evidence and method](#evidence) | Textual hierarchy, terminology and decision rules |
| [2. Stellar groups](#groups) | Counts, shapes, competing reconstructions and all 28 directional tests |
| [3. Working catalogue](#catalogue) | Sanskrit names, modern designations, HIP identifiers, historical inputs and separation errors |
| [4. Five contested entries](#five) | Reconstructed member geometry, rejected alternatives and comparative readings |
| [5. Numerical methods](#math) | Forward and inverse coordinates, jyā interpolation and uncertainty |
| [6. Instrument](#instrument) | Golayantra, calibration, visibility, timings and error models |
| [7. Statistical tests](#statistics) | Rotations, correction tests, candidate substitutions and sensitivity grid |
| [8. Śiśumāra](#sisumara) | Pairings, durations, network experiments, controls and the Milky Way |
| [9. Other historical tests](#historical) | Lagna, rise and set geometry, and unresolved identifications |
| [Appendix A](#a) | All 32 vectors, inverse coordinates, simulated readings and errors |
| [Appendix B](#b) | All 28 intermediate references and network results |
| [Appendix C](#c) | Sources, inputs, reproducible calculation code and audit limits |
| [Appendix D](#d) | Documentary comparison, publication history and the 27-sector timing check |

**Evidence labels.** *Text* describes what a witness actually states. *Reconstruction* links the description to modern stars. *Recomputed* identifies results calculated afresh for this report. *Earlier run* preserves the recorded outcome of a previous experiment for which the full executable setup or original output was unavailable. *Hypothesis* is an interpretation open to testing. Display precision describes the arithmetic. It does not give the precision of an ancient observation.

<a id="evidence"></a>
## 1. Evidence and method

### 1.1 What the sources can establish

| Witness | Evidence used | Limit on interpretation |
|---|---|---|
| Taittirīya tradition, especially Brāhmaṇa 3.1 | Aditi and Punarvasū, serpents and Āśreṣā, Aryaman and Bhaga with the Phalgunīs, Aja Ekapāda and Ahirbudhnya with the Proṣṭhapadās | Associations and number language alone do not assign a modern catalogue number. The order of the Phalgunī deities varies by tradition. |
| Atharvaveda Pariśiṣṭa 1.2.1 | Explicit counts, including six Āśleṣās, four Phalgunīs and four Proṣṭhapadās | This is an ancillary text. Its counts cannot automatically be dated to the oldest hymns. Counts for a combined group need a separate argument for partitioning. |
| Parāśaratantra 14, especially 14.9, 14.11–12 and 14.26–27 | Relative positions and descriptions of afflictions of individual members | An ordered list of members can specify which is first without making that member the yogatārā. Modern identifications in editorial brackets belong to the editor. |
| Sūrya Siddhānta, chapter 8 | Verses 1–9 supply the station data, 10–12 include four comparison stars and the sphere check, 16–19 give member-selection rules | The group catalogue needed to apply the rules is incomplete within these verses. The strata and transmission of the chapter remain research questions. |
| Āryabhaṭīya | J499 comparison epoch, angular and time units, 24 sine intervals, spherical astronomy | I found no complete, independently identified set of 28 equivalents in Āryabhaṭa's surviving text. Bhāskara I's positions belong to his own works. |
| Brahmagupta, Brāhmasphuṭasiddhānta (BS) and Khaṇḍakhādyaka (KK) | Independent textual witnesses for comparison. KK I.9.3 uses visible brightness, I.9.4–6 gives longitudes and I.9.8–13 gives offsets | Shared numbers can reflect inheritance. An agreement between two texts is not proof of two independent observations. |
| Bhāgavata Purāṇa 5.23.5–6 | A 28-member arrangement, six named pairs and two ordered sets of eight ribs | Its figure has a different membership from the polar figures distinguished in §8.1. |
| Later commentaries and scholarship | Group shapes, historical alternatives, actual observing procedures, manuscript and catalogue comparisons | A proposed modern equivalent can remain uncertain even when its Sanskrit name is secure. |

The comparative search also considered Purāṇic parallels and possible Upaniṣadic evidence. No separately verified Upaniṣadic passage in the material examined uniquely chooses between these five candidate pairs. This is a limit of the search, not a statement about every recension.

### 1.2 Procedure used to avoid circular identification

1. Record the group name, grammatical number, count, figure, sequence and directional statements. Preserve variants.
2. Reconstruct plausible members using their **relative** placement. Keep alternative groups when the count or shape permits them.
3. Apply the relevant selection rule before opening the numerical comparison. For east use increasing right ascension within a locally unwrapped group. For north use greater declination. Check if a change of epoch changes the order. Ancient use of another frame remains possible.
4. Separately ask which member would be chosen by brightness. Magnitudes increase towards fainter stars. A present-day integrated magnitude is an imperfect surrogate for ancient naked-eye appearance, especially for variables and close multiples.
5. Compute the angular separation to the historical position and reverse-calculate the coordinates each adopted member would require. Test alternative frames and observe which conclusions survive.
6. Keep a separate record for every text. A star can be the best representative for one procedure and a poor match for another. Never move a group boundary just to win a coordinate comparison.

**HIP** is the Hipparcos catalogue identifier. For instance Pollux, β Geminorum and HIP 37826 refer to the same catalogue target. HYG supplies modern data indexed by HIP for this analysis. A catalogue source can represent a component or unresolved system. HIP 677 is a stellar identifier, not an ancient sequence number.

<a id="groups"></a>
## 2. Group reconstruction and the selection rules

In the Burgess–Whitney reading of SS 8.16, use the northern member of each Phalgunī, Bhādrapadā and Āṣāḍhā, and of Viśākhā, Aśvinī and Mṛgaśīrṣa. Verse 17 describes a particular northwestern member of Hasta and the western member of Śraviṣṭhā. Verse 18 gives middle and southern selections. Verse 19 assigns the eastern member to Rohiṇī, Punarvasu, Mūla and Āśleṣā. The prominent or large member is the fallback. Sanskrit editions and translations vary on some names and on Śraviṣṭhā. The five cases in §4 do not depend on those variants. See [S1–S6](#sources).

**Reading the counts.** The first figure represents the Atharvaveda appendix, splitting combined counts 4 and 8 as 2 + 2 and 4 + 4 for display. Other attested counts appear after the slash. Greek letters are Bayer designations within the abbreviated constellation. The groups are a synthesis of the comparative count table, Burgess–Whitney and later reconstructions. A selected proxy in a modern study does not by itself settle the SS rule.

| ID | Group | Count and figure | Representative members or arrangement | Rule and caveat |
|---|---|---|---|---|
| 1 | Aśvinī | 2 / 3, horse head or neck | β and γ Ari, sometimes α Ari | Northern. Adding α changes the comparison. |
| 2 | Bharaṇī | 3, triangular figure | 35, 39, 41 Ari | Southern. Retain 35 and test 41 separately. |
| 3 | Kṛttikā | 6, blade or cluster | Pleiades, including 17, 19, 20, 23, 27 and η Tau in one reconstruction | Southern. Count, inclusion and visibility affect the result. |
| 4 | Rohiṇī | 1 / 5, cart | Aldebaran with γ, δ¹, ε, θ² Tau in the Hyades field | Eastern, strong visual anchor. |
| 5 | Mṛgaśīrṣa | 3, deer head | Compact λ, φ¹, φ² Ori or broader Orion triangle | Northern. Reconstruct the head separately from the belt. |
| 6 | Ārdrā | 1, arm or red point | α Ori or γ Gem in different traditions | Prominent member. Meridian evidence differs by source. |
| 7 | Punarvasu | 2 / 5, pair or balance | α and β Gem | Eastern in the twin-head pair. |
| 8 | Puṣya | 1 / 3, small lid | δ Cnc alone or with γ and θ Cnc | Middle in the triplet. |
| 9 | Āśleṣā | 6 / 5 / 1, serpent hood or flag | δ, ε, ζ, η, ρ, σ Hya | Eastern. The chosen five-star subset matters. |
| 10 | Maghā | 6 / 5 / 7, enclosure | α, γ, ε, ζ, η, μ Leo around the Sickle | Southern, Regulus. |
| 11 | Pūrva Phalgunī | 2, western bed supports | δ, θ Leo | Northern, δ Leo. |
| 12 | Uttara Phalgunī | 2, eastern bed supports | 93 and β Leo | Northern, 93 Leo. Brightness favours β. |
| 13 | Hasta | 5, hand | α, β, γ, δ, ε Crv | Special western and northern ordering. Compare δ and γ. |
| 14 | Citrā | 1, flower or bright point | α Vir | Prominent, Spica. |
| 15 | Svātī | 1, wedge | α Boo | Prominent, Arcturus. Large angular distance from the lunar path is possible. |
| 16 | Viśākhā | 2 / 5, divided figure | α¹ and α² Lib in one reading. Other catalogues use ι¹ or another Libra representative. | Northern. The working ι¹ identification remains particularly sensitive to group choice. |
| 17 | Anurādhā | 4 / 5, necklace | β¹, δ, π, ω¹ Sco | Middle. An even count makes the ordering important. |
| 18 | Jyeṣṭhā | 1 / 3, tusk or central light | α Sco flanked by σ and τ Sco in a common triplet | Middle, Antares. Other proposed triplets exist. |
| 19 | Mūla | 7 / 6 / 2 / 1, root or tail | Scorpius tail, including λ, υ, κ, ι and neighbouring stars | Eastern. A different extent changes the result. |
| 20 | Pūrvāṣāḍhā | 4, elephant step | γ, δ, ε, λ Sgr in one reconstruction | Northern. δ is the catalogue candidate, λ a competing choice. |
| 21 | Uttarāṣāḍhā | 4, lion seat | ζ, σ, τ, φ Sgr | Northern. Check σ against τ. |
| 22 | Abhijit | 1 / 3, Lyra figure | α Lyr and, in a small triangle, ε and ζ Lyr | Prominence favours Vega in the adopted reading. Group variants remain. |
| 23 | Śravaṇa | 3, ear or barley grain | β, α, γ Aql | Middle, Altair. |
| 24 | Dhaniṣṭhā or Śraviṣṭhā | 5 / 4, cage or diamond | α, β, γ, δ Del, sometimes an extension | Western in the chosen translation. Compare β and α. |
| 25 | Śatabhiṣaj | 1 / 100, field or bouquet | λ Aqr as proxy for the field | Prominent. A literal hundred-member list was not established. |
| 26 | Pūrva Bhādrapadā | 2, western supports | α and β Peg | Northern, β Peg. Alternative pairing tested in §4. |
| 27 | Uttara Bhādrapadā | 2, eastern supports | γ Peg and α And in the Great Square | Northern, α And. A γ and λ Peg alternative appears in the comparative literature. |
| 28 | Revatī | 1 / 32, boat | ζ Psc, with a wider Pisces chain in other accounts | Southern. Exact zero-point status is unresolved. |

The table records every station, including cases where a text gives only one member or a large symbolic count. It does not claim that every group has been recovered down to its last faint component.

<a id="catalogue"></a>
## 3. Working catalogue of 28 stations and four additional stars

**Set W** implements the five group-first choices in §4. The remaining rows preserve working candidates from the investigation. **Set B** is a documented comparison baseline with just three substitutions in W, namely ε Hya (HIP 43109) for ID 9, β Leo (57632) for ID 12 and α Peg (113963) for ID 26. It reconstructs a useful earlier candidate set. Earlier analyses also explored other lists. Neither set serves as a ground truth.

**Grades** describe the identification rather than the instrumental precision. H means strong support within the working tradition, P plausible, L leading with an important unresolved alternative, D disputed or a material rule–coordinate conflict. These are editorial judgments, not posterior probabilities. The star names are modern cross-references.

**All angles in degrees.** D is SS Dhruvaka, V signed Vikṣepa, positive north. Gap is the J499 angular distance between the computed historical direction and the working candidate, before phase calibration. Repeating decimals in the inputs stand for 67°20′, 266°40′ and 359°50′. The computation used the full fractions. ID 22 is inserted after Uttarāṣāḍhā. IDs 29–32 are comparison objects outside the 28. See [Appendix A](#a) for the corresponding vector and reading of every row.

| ID | Nakṣatra or additional star | Working candidate | HIP | Grade | SS D | SS V | Gap |
|---|---|---|---|---|---|---|---|
| 1 | Aśvinī | β Ari · Sheratan | 8903 | P | 8 | 10 | 1.31 |
| 2 | Bharaṇī | 35 Ari | 12719 | P | 20 | 12 | 1.41 |
| 3 | Kṛttikā | η Tau · Alcyone | 17702 | P | 37.5 | 5 | 1.05 |
| 4 | Rohiṇī | α Tau · Aldebaran | 21421 | H | 49.5 | -5 | 1.28 |
| 5 | Mṛgaśīrṣa | λ Ori · Meissa | 26207 | D | 63 | -10 | 4.44 |
| 6 | Ārdrā | α Ori · Betelgeuse | 27989 | D | 67.333 | -9 | 7.94 |
| 7 | Punarvasu | β Gem · Pollux | 37826 | H | 93 | 6 | 0.36 |
| 8 | Puṣya | δ Cnc · Asellus Australis | 42911 | P | 106 | 0 | 1.84 |
| 9 | Āśleṣā | ζ Hya | 43813 | D | 109 | -7 | 5.85 |
| 10 | Maghā | α Leo · Regulus | 49669 | H | 129 | 0 | 0.12 |
| 11 | Pūrva Phalgunī | δ Leo · Zosma | 54872 | P | 144 | 12 | 2.80 |
| 12 | Uttara Phalgunī | 93 Leo | 57565 | D | 155 | 13 | 5.46 |
| 13 | Hasta | δ Crv · Algorab | 60965 | P | 170 | -11 | 2.66 |
| 14 | Citrā | α Vir · Spica | 65474 | H | 180 | -2 | 2.16 |
| 15 | Svātī | α Boo · Arcturus | 69673 | H | 198 | 37 | 2.25 |
| 16 | Viśākhā | ι¹ Lib | 74392 | P | 204 | -1.5 | 5.56 |
| 17 | Anurādhā | δ Sco · Dschubba | 78401 | P | 224 | -3 | 3.48 |
| 18 | Jyeṣṭhā | α Sco · Antares | 80763 | H | 229 | -4 | 1.26 |
| 19 | Mūla | λ Sco · Shaula | 85927 | D | 241 | -9 | 4.53 |
| 20 | Pūrvāṣāḍhā | δ Sgr · Kaus Media | 89931 | P | 254 | -5.5 | 1.09 |
| 21 | Uttarāṣāḍhā | σ Sgr · Nunki | 92855 | P | 260 | -5 | 2.38 |
| 22 | Abhijit | α Lyr · Vega | 91262 | L | 266.667 | 60 | 2.21 |
| 23 | Śravaṇa | α Aql · Altair | 97649 | H | 280 | 30 | 1.62 |
| 24 | Dhaniṣṭhā | β Del · Rotanev | 101769 | D | 290 | 36 | 3.16 |
| 25 | Śatabhiṣaj | λ Aqr | 112961 | P | 320 | -0.5 | 0.90 |
| 26 | Pūrva Bhādrapadā | β Peg · Scheat | 113881 | D | 326 | 24 | 9.49 |
| 27 | Uttara Bhādrapadā | α And · Alpheratz | 677 | L | 337 | 26 | 5.89 |
| 28 | Revatī | ζ Psc | 5737 | P | 359.833 | 0 | 0.93 |
| 29 | Agastya | α Car · Canopus | 30438 | H | 90 | -80 | 3.80 |
| 30 | Mṛgavyādha | α CMa · Sirius | 32349 | H | 80 | -40 | 5.48 |
| 31 | Hutabhuj | β Tau · Elnath | 25428 | P | 52 | 8 | 8.01 |
| 32 | Brahmahṛdaya | α Aur · Capella | 24608 | P | 52 | 30 | 6.31 |

SS 8.1–9 gives the first 28 positions through a mixture of portion offsets and special cases. The final four follow 8.10–12. For the transcription, the verbal verses take precedence over faulty OCR cells that can lose a zero, a half degree or a digit. For example, Abhijit has V = +60°, Aśvinī +10°, Śatabhiṣaj −0°30′ and Revatī D = 359°50′. Chapter 8 also discusses additional objects later. The 32 rows define this experiment's scope.

<a id="five"></a>
## 4. Five contested entries

### 4.1 Independent witnesses

Coordinates are given as (D, V) in degrees. The BS column comes from the comparative edition, tables VIII–IX, and the KK column from the translated I.9 list. The separate brightness criterion belongs to KK. Comparative editions can disagree with older summaries. In particular an older commentary reports a different KK value for Āśleṣā. The list translated by Bina Chatterjee gives −7° and is the reading used here. [S4–S8](#sources)

| Group | SS | BS comparative | KK | Directional choice in W |
|---|---|---|---|---|
| Punarvasu | 93, +6 | 93, +6 | 93, +6 | β Gem |
| Āśleṣā | 109, −7 | 108, −7 | 108, −7 | ζ Hya |
| Uttara Phalgunī | 155, +13 | 155, +13 | 155, +13 | 93 Leo |
| Pūrva Bhādrapadā | 326, +24 | 326, +24 | 326, +24 | β Peg |
| Uttara Bhādrapadā | 337, +26 | 337, +26 | 337, +26 | α And |

### 4.2 What the sky test measures

For each candidate, α and δ are mean equatorial coordinates at J499. D∗ and V∗ are the values required by the adopted inverse transformation. The last column uses the SS position for that group. Magnitudes are modern catalogue values. **The offsets belong to the chosen identification. They are not measured scribal errors.**

| ID | Candidate | HIP | Mag | α | δ | D∗ | V∗ | Gap |
|---|---|---|---|---|---|---|---|---|
| 7 | Pollux | 37826 | 1.16 | 92.95 | +30.18 | 92.69 | +6.20 | 0.36 |
| 7 | Castor | 36850 | 1.58 | 89.30 | +33.62 | 89.36 | +9.62 | 4.98 |
| 9 | Acubens | 44066 | 4.26 | 113.67 | +16.56 | 111.83 | -5.63 | 3.05 |
| 9 | δ Hya | 42313 | 4.14 | 109.27 | +9.80 | 107.72 | -13.00 | 5.97 |
| 9 | σ Hya | 42402 | 4.45 | 109.83 | +7.49 | 108.23 | -15.23 | 8.16 |
| 9 | η Hya | 42799 | 4.30 | 110.94 | +7.68 | 109.27 | -14.89 | 7.94 |
| 9 | ε Hya | 43109 | 3.38 | 111.53 | +10.82 | 109.82 | -11.68 | 4.88 |
| 9 | ρ Hya | 43234 | 4.35 | 111.93 | +10.28 | 110.20 | -12.16 | 5.48 |
| 9 | ζ Hya | 43813 | 3.11 | 113.70 | +10.58 | 111.86 | -11.60 | 5.85 |
| 12 | Denebola | 57632 | 2.14 | 157.69 | +22.77 | 155.82 | +13.18 | 0.72 |
| 12 | 93 Leo | 57565 | 4.50 | 157.04 | +28.35 | 155.12 | +18.50 | 5.46 |
| 26 | Markab | 113963 | 2.49 | 327.65 | +7.55 | 325.26 | +20.95 | 3.38 |
| 26 | Scheat | 113881 | 2.44 | 328.15 | +20.34 | 325.78 | +33.57 | 9.49 |
| 27 | Algenib | 1067 | 2.83 | 344.31 | +6.89 | 342.90 | +13.76 | 11.32 |
| 27 | Alpheratz | 677 | 2.07 | 343.35 | +20.88 | 341.88 | +28.15 | 5.89 |

### 4.3 Punarvasu

The dual form and Aditi association support a pair. The Gemini head stars form a conspicuous pair. Pollux is 3.65° farther east in right ascension and brighter than Castor. Its 0.36° residual compares with 4.98° for Castor. Within this reconstruction the eastward ordering, KK brightness criterion and coordinate fit agree. **Adopt Pollux.** A broader group in another tradition would require a fresh application of the rule.

### 4.4 Āśleṣā

The Atharvaveda appendix explicitly has *ṣaḍ āśleṣāḥ*. Parāśaratantra 14.9 enumerates six members from a northern member and discusses clockwise succession. That passage establishes a group ordering, while SS 8.19 asks for the eastern star. The two instructions answer different questions.

| Six-member reconstruction, west to east | HIP | α at J499 | δ at J499 | Magnitude |
|---|---:|---:|---:|---:|
| δ Hya | 42313 | 109.27 | +9.80 | 4.14 |
| σ Hya | 42402 | 109.83 | +7.49 | 4.45 |
| η Hya | 42799 | 110.94 | +7.68 | 4.30 |
| ε Hya | 43109 | 111.53 | +10.82 | 3.38 |
| ρ Hya | 43234 | 111.93 | +10.28 | 4.35 |
| ζ Hya | 43813 | 113.70 | +10.58 | 3.11 |

ζ Hya leads ρ by 1.77° in α and is the brightest of the six by modern magnitude. Mukherji explicitly identifies ζ using direction. The Burgess discussion identifies ε by prominence in a five-star group. The reading with δ, ε, η, ρ and σ would give ρ if one selected the eastern member literally. The similar glyphs for ρ and ζ merit checking in scanned editions. **Which five stars were included matters more than the number five alone.** The six-star option avoids that deletion. Other proposals include η Hya and Acubens in Cancer. Acubens is closer to the SS coordinate but has no demonstrated membership in this Hydra figure.

**Decision.** Use ζ Hya as the six-star rule candidate. Keep ε Hya as a historical alternative and α Cnc as a coordinate comparison. The inverse requires V∗ ≈ −11.60° for ζ, compared with −7° in the adopted texts. The membership evidence does not remove this mismatch.

### 4.5 Uttara Phalgunī

The four-star test is more informative than looking at Denebola alone. At J499 the northern line is Zosma (147.87°, +28.32°) to 93 Leo (157.04°, +28.35°). The southern line is Chertan (148.33°, +23.22°) to Denebola (157.69°, +22.77°). The two declination differences are approximately **0.03°** and **0.45°**. The western and eastern supports span 5.12° and 5.62°. These are descriptive geometric checks on a proposed figure, without a probability of chance occurrence.

Mukherji's printed Virgo companion, read as υ Vir, stands about 40.74° from Denebola. A conjectural ν Vir reading gives 8.08°. The conjecture lacks independent manuscript authority. Neither gives the balanced four-member Leo quadrilateral as directly as the standard grouping. The Burgess commentary itself recognises the northern–southern difficulty.

**Decision.** The northern member is **93 Leo**, by 5.58° of declination. **Denebola** is the strong numerical and brightness candidate. Its V∗ = +13.18° matches the catalogue closely. The 93 Leo solution gives D∗ = 155.12°, yet V∗ = +18.50°. A close longitude alone would conceal this distinction.

### 4.6 Pūrva and Uttara Bhādrapadā

The two Proṣṭhapadā pairs can be read together. Parāśaratantra 14.26 describes a northern and a southern member for the former. The traditional Great Square provides a concrete four-star hypothesis.

| Side | Northern member at J499 | Southern member at J499 | Separation |
|---|---|---|---:|
| Western, earlier | Scheat (328.15°, +20.34°) | Markab (327.65°, +7.55°) | 12.81° |
| Eastern, later | Alpheratz (343.35°, +20.88°) | Algenib (344.31°, +6.89°) | 14.02° |

The two rows of the square differ by approximately 0.54° and 0.66° in declination. Markab and ζ Peg (Homam), a possible alternative discussed by Burgess, have separation 7.18° and differ by nearly 6° in right ascension. This would allow Markab to be northern in a different pair. Adopting it only because it improves the fit would make the membership test circular. Another modern reconstruction uses γ and λ Peg in the latter group. The Great Square is the explicit choice tested here.

**Decision for Pūrva.** Select **Scheat** under SS 8.16. The 9.49° residual is the worst among the 28 in W. Retain **Markab** for the historical coordinate reading. The small modern brightness difference, approximately 0.05 magnitude, is inadequate to decide historical priority.

**Decision for Uttara.** **Alpheratz** is farther north, brighter and closer in the joint coordinate test than Algenib. Even its 5.89° residual is large. The earlier suggestion that two members' coordinates became mixed is a hypothesis about transmission, not a demonstrated emendation.

### 4.7 Epoch, membership and catalogue controls

**Recomputed eight-epoch test.** The approximate epochs 1500, 1000 and 500 BCE, the turn of the era, and 499, 628, 1000 and 2026 CE consistently selected ζ Hya, 93 Leo and β Peg under these groups. The ζ–ρ eastward margin ranged about 1.74°–1.77°. The 93 Leo–Denebola northward margin ranged 5.36°–5.65° and Scheat–Markab 12.53°–12.88°. This is a sensitivity test. It does not date a Vedic observation.

**Recomputed catalogue control.** Among 1,287 catalogue entries through magnitude 4.8, the closest to these three SS directions were α Cnc, β Leo and α Peg. Extending to magnitude 6.5 (8,870 entries) produced HIP 43121, 57606 and 114081 at 0.85°, 0.66° and 0.22°. Search a denser catalogue and a superficially attractive positional match becomes much easier to find. None of the three faint replacements was accepted on that basis.

**Recomputed longitude-only optimization.** Keeping each V fixed and minimizing separation over its individual D within 35° of the source value gave floors of 4.54° for ζ Hya, 5.04° for 93 Leo and 8.94° for Scheat. This optimization changes both α and the ecliptic contribution to δ. It differs from a pure ecliptic rotation, considered in §7.

<a id="math"></a>
## 5. Numerical methods

### 5.1 Frames and historical assumptions

| Parameter | Adopted treatment | Consequence |
|---|---|---|
| J499.0 | Julian epoch 499 in the modern precession calculation | A benchmark inspired by Āryabhaṭa's chronology, not an observation date established for SS |
| Obliquity | 24° in the SS transformation. Modern equator of date for stellar directions. Also tested 23.63° and a matched-ecliptic alternative | Especially important when comparing inverse coordinates across reports |
| Meṣādi | D = 0 provisionally aligned with the equinox of the comparison frame | No permanent zodiac origin inferred |
| Ujjain | 23°10′ N for altitude and time tests | Does not enter geocentric angular separations |
| Catalogue | HYG v4.1, J2000 positions, proper motions, distance and radial velocity | Rectilinear propagation is an approximation for unresolved binaries and very long intervals |
| Precession | ERFA long-term equator and frame bias, applied after space motion | No annual aberration, nutation, horizon refraction or atmospheric extinction in the coordinate fits |

For unit vector **u**, tangent unit vectors **e** towards increasing α and **n** towards increasing δ, catalogue motions in mas/year and distance in pc, the propagated vector is proportional to

$$
\mathbf u+(t-2000)\left[\frac{\pi(\mu_{\alpha*}\mathbf e+\mu_\delta\mathbf n)}{180(3.6\times10^6)}
+1.022712165\times10^{-6}\frac{v_r}{d_{\rm pc}}\mathbf u\right].
$$

The code renormalizes and applies the long-term precession matrix. The proper-motion field in right ascension includes the cosine of declination. Input missing motions are treated as zero.

### 5.2 Polar longitude and offset

The model treats D as the ecliptic intersection of a declination circle. V measures a signed offset along that circle from the ecliptic point's declination. This is why directly subtracting modern ecliptic longitude and latitude from D and V is unsuitable.

$$
\alpha=\operatorname{atan2}(\cos\epsilon\sin D,\cos D),\qquad
\delta=\arcsin(\sin\epsilon\sin D)+V.
$$

$$
\mathbf p=(\cos\delta\cos\alpha,\cos\delta\sin\alpha,\sin\delta).
$$

For a catalogue direction **s**, use

$$
E=\operatorname{atan2}(\|\mathbf p\times\mathbf s\|,\mathbf p\cdot\mathbf s),\qquad
\mathrm{RMS}=\sqrt{\sum_i E_i^2/n}.
$$

Each row receives equal weight. The inverse is

$$
D^*=\operatorname{atan2}(\sin\alpha/\cos\epsilon,\cos\alpha)\pmod {360^\circ},
\qquad V^*=\delta-\arcsin(\sin\epsilon\sin D^*).
$$

Use ΔD = wrap(D∗ − D) in [−180°, 180°) and ΔV = V∗ − V. **Recomputed** maximum round-trip separation is $4.75\times10^{-13}$ degrees or less for W. The earlier implementation reported $3.31\times10^{-14}$ degrees. Both are numerical consistency checks only.

### 5.3 Historical jyā calculation

For the Āryabhaṭa-style test the quarter circle has 24 intervals of 3°45′. At radius 3438 the adopted accumulated ordinates, starting at zero, are

~~~text
0 225 449 671 890 1105 1315 1520 1719 1910 2093 2267 2431
2585 2728 2859 2978 3084 3177 3256 3321 3372 3409 3431 3438
~~~

Fold to the quarter circle, extend with the sine sign and interpolate linearly. Let J be the unnormalized function and R the radius. Use the angle of the pair (R J(90°−D), J(90°−ε) J(D)) for α. Invert J on the signed principal branch for the declination term with ordinate J(ε) J(D)/R. Replacing every ordinate and R by the same multiple cancels in ideal arithmetic. Re-rounding the table introduces a separate error.

**Piecewise inverse.** For a given α, form

$$
F(D)=J(90^\circ-\epsilon)J(D)\cos\alpha
      -R J(90^\circ-D)\sin\alpha .
$$

1. Normalize α into [0°, 360°). Select its 90° quadrant, resolving exact cardinal directions directly.
2. Inspect the 24 intervals in the quadrant on the common 3.75° grid. Choose an exact knot once, otherwise the first interval with opposite signs at its ends. Require the dot product with the desired direction to be positive to exclude the antipodal ray.
3. Both terms are affine on this interval. The root is exactly $D=a-F(a)(b-a)/(F(b)-F(a))$ for the interpolated model. Reject a zero denominator unless a knot has already solved the equation.
4. Invert the signed monotone quarter-table for the declination contribution, subtract it from the observed δ and wrap only the longitude.

**Recomputed.** Relative to continuous sine, the maximum direction change over 32 targets was 0.0263°, RMS 0.0158°. The W fit changed from 4.1300° to 4.1290°. Inverting the 32 tabular directions recovered D and V to within $6\times10^{-14}$ degrees. This checks interpolation and inversion against one another. The earlier Brahmagupta-jyā and radius comparisons also found no multi-degree remedy. Their exact table recension and integer rounding sequence were not retained, so no new precision claim is assigned to that earlier result.

<a id="instrument"></a>
## 6. Reconstructing the observation

### 6.1 What the observer would do

SS 8.12 directs a check with a constructed sphere. The more detailed instructions come from commentary discussed by Burgess and Whitney, pp. 357–359. A workable reconstruction has the following sequence.

1. Level the horizon ring. Align the polar axis to the celestial pole. At Ujjain its elevation is about 23°10′.
2. Fix the equatorial and ecliptic rings with the adopted obliquity. Suspend a graduated movable declination ring through both poles, the *vedha-valaya*.
3. Sight the adopted Revatī star along the central line of sight. Set the daily phase so its declination circle corresponds to the adopted Revatī longitude mark.
4. Move the sighting ring until it crosses a target. Of the two antipodal ecliptic intersections choose the one on the correct half of the ring. Read D there and measure the signed arc to the star for V.
5. For delayed observations transfer the phase by elapsed sidereal time or recalibrate on a visible intermediate reference. Propagation by a clock is a reconstructed extension. The four-ring geometry alone does not demonstrate its use on a particular night.

This is a way to obtain new readings. The verse supplies no universal correction constant. The commentary's directional wording around the Pisces endpoint and the catalogue value must be kept distinct. The present implementation explicitly uses D = 359°50′, ten arcminutes short of 360° in the increasing-longitude convention.

### 6.2 Calibration matrix and residual definition

For the Revatī catalogue direction, α = 359.118753° and δ = −0.649353°. The historical model gives α = 359.847742° and δ = −0.067789°. Rotate the **historical** directions about the equatorial pole by $z=\operatorname{wrap}(\alpha_{\rm star}-\alpha_{\rm SS})=-0.728989°$. For column vectors,

$$
R_z=\begin{bmatrix}
0.99991906&0.01272292&0\\
-0.01272292&0.99991906&0\\
0&0&1
\end{bmatrix}.
$$

Ring gap is the angle between $R_z\mathbf p$ and $\mathbf s$. Simulated ring readings are obtained by applying the inverse coordinate equations to $R_z^T\mathbf s$. The Python code stores vectors as rows, so it right-multiplies the stellar array by $R_z$. The phase fit removes the RA difference by construction. **The −0.581564° declination difference remains in the results.** Absorbing it into a tilt would introduce another convention.

| Comparison, RMS in degrees | B | W |
|---|---:|---:|
| 27 stations excluding Revatī, equinox alignment | 3.210 | 3.832 |
| Same 27, Revatī phase | 3.420 | 4.023 |
| All 28, equinox alignment | 3.157 | 3.767 |
| All 28, Revatī phase | 3.360 | 3.952 |
| All 32, equinox alignment | 3.655 | 4.130 |
| All 32, Revatī phase | 3.893 | 4.352 |

For all 32 W objects a further phase of +1° in the row-vector reading convention gives 4.073°, while −1° gives 4.796°. Four sidereal minutes correspond to one degree. The effect mainly shifts the effective longitude origin and cannot change pairwise distances. It provides no evidence for a historically prescribed delay. The lower equinox-aligned RMS also cannot establish the original Meṣādi.

### 6.3 Can the observer sight Revatī and Citrā simultaneously?

For local sidereal angle θ and site latitude φ, evaluate

$$
\sin h=\sin\phi\sin\delta+\cos\phi\cos\delta\cos(\theta-\alpha).
$$

Maximize the smaller of the two altitudes over one full rotation. A 0.1° scan locates the peak, then a bounded scalar search refines it. The resulting common altitude is a geometric upper bound even before imposing darkness.

| Latitude | Best simultaneous minimum altitude of ζ Psc and Spica |
|---|---:|
| Equator | 1.405° |
| 20° N | 0.700° |
| 23°10′ N | **0.579°** |
| 25.32° N | 0.495° |
| 30° N | 0.311° |

These numbers use the two propagated equatorial directions. A common shift of RA simply relabels θ and leaves the maximum unchanged. The historical obliquity does not enter this direct two-star test. Epoch, latitude, choice of stars and actual horizon do matter. Near-horizon refraction may lift the apparent image, while extinction, haze and terrain can make a faint star like ζ Psc, magnitude about 5.2, hard to observe. A sighting is demanding under this model. A historical impossibility has not been demonstrated.

<a id="statistics"></a>
## 7. Testing corrections, alternatives and uncertainty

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

<a id="sisumara"></a>
## 8. Śiśumāra, elapsed time and reference transfer

### 8.1 Preserve the textual arrangement

Three configurations must remain distinct. The Vedic polar Śiśumāra studied in the literature is a 14-star figure. Dhruvamatsya is a 12-star polar-fish tradition. The following two-sided list is the **Bhāgavata Purāṇa 5.23.5–6** arrangement of 28 nakṣatras within a larger figure. The SS positions supply a coordinate experiment. The 14 + 14 verse is not attributed to SS. [S9–S11](#sources)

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

Equivalently $l_1+6^\circ\le u_2$ and $l_2\le u_1+\Theta$ for Θ ≥ 6°. One must check both bounds. The full-dark column leaves only the remaining length of that same dark interval as the upper limit. A pair counts once if any night and any eligible relay work. Direction matters, hence 28 × 27 = 756 ordered pairs. [Appendix B](#b) gives the individual scores.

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

<a id="historical"></a>
## 9. Other historical tests

### 9.1 A different observable from Brahmatulya Udāharaṇam

Shylaja and Shubha (2024) discuss a seventeenth-century table of the ascendant when stars cross the meridian, including Abhijit. At upper transit the local sidereal angle equals the target's RA. Intersect the observer's horizon with the ecliptic and choose the eastern intersection for lagna. A difference of ascendants removes a common additive longitude origin but leaves sensitivity to latitude, epoch, obliquity, transit convention and the stars used.

| Earlier comparison with Mṛgaśīrṣa | Betelgeuse | Alhena |
|---|---:|---:|
| SS angular gap at J499, earlier matched-frame comparison | 7.63° | 12.45° |
| Direct equatorial convention in this report | 7.94° | 12.38° |
| Reconstructed transit-lagna interval around 1650 CE | 4.59° | 13.92° |
| Absolute deviation from the reported 11° manuscript interval | 6.41° | 2.92° |

A separate reported interval of 3° instead favours Betelgeuse. The sequence 64°, 62°, 80° for Śatabhiṣaj and the two Bhādrapadās deserves a manuscript check. A decreasing entry could reflect a variant, an editorial error or the actual transit ordering. The observation site and the origin of the table also require verification. If derived from an older catalogue, the lagna entries do not supply independent observations. We have a study of the manuscripts, not a direct collation of both original witnesses. **Retain the possibility of source-specific Ārdrā identifications.**

### 9.2 Abhijit and Mṛgaśīrṣa on opposite horizons

For a level geometric horizon, the rising and setting sidereal angles are α − H₀ and α + H₀. The following sign convention reports **Meissa setting minus Vega rising**, wrapped to the nearer event, in minutes of sidereal time. The calculation does not require the horizon events to occur during darkness.

| Epoch | Ujjain 23°10′ N | Varanasi model 25.32° N |
|---|---:|---:|
| J499 | −0.95 | +9.17 |
| J628 | +2.10 | +12.27 |
| J1000 | +11.04 | +21.35 |
| J1650 | +27.05 | +37.64 |
| J2000 | +35.84 | +46.59 |

The earlier Varanasi example was +9.08 minutes under a slightly different latitude convention. The earlier use of the historical coordinates gave a discrepancy of order ten minutes. The opposite choice of rising and setting is different by hours. A statement about east and west need not specify a simultaneous crossing. The small Ujjain difference therefore neither dates the text nor uniquely identifies Vega.

**Abhijit caution.** SS gives 266°40′ and +60°. The earlier BS comparison quoted 267° without independent confirmation of the accompanying latitude. KK gives 265° and +62°. Do not manufacture a single historical 267°/+62° pair from these readings. The inverse Vega estimate rounding to nearby integers is a consistency observation. Likewise the near match of the 290° Dhaniṣṭhā longitude depends on the adopted frame and Rotanev. Sualocin gives about 2.07° rather than 3.16° joint residual in the direct comparison, although Rotanev has a stronger western-member argument in the adopted group.

### 9.3 Working identification decisions

- Preserve a separate identity for the group, its possible members, the rule selected for a source, the catalogue position and a computed interval. Keep HIP as an external cross-reference.
- Preserve Abhijit and the full Śiśumāra structure in the 28-member historical model. Do not force 28 equal sectors or remove a star in order to reconcile a different count.
- Keep the B and W alternatives. Retain measurements, textual variants and assumptions alongside the chosen display name. A new candidate changes all residuals involving it.
- No universal bīja, fixed ayanāṃśa or permanent Meṣādi is adopted. The most discriminating missing evidence would be an independent member list with explicit orientation, a critically checked historical coordinate reading, or a calibrated observational table established to be independent.

---

<a id="a"></a>
## Appendix A. Complete numerical record

Use the ID in §3 to join the name, HIP, raw D and V, grade and uncalibrated gap. Here x points along the adopted equinox, y along RA 90° and z to the north pole. The SS vector is dimensionless. All other numerical columns are degrees. D∗ and V∗ are the values required for W. ΔD and ΔV are candidate minus source. Ring D, Ring V and Ring gap follow the Revatī phase convention in §6. Rounding the displayed vectors before inversion will not reproduce the last digits.

| ID | SS unit vector (x, y, z) | D∗ | V∗ | ΔD | ΔV | Ring D | Ring V | Ring gap |
|---|---|---|---|---|---|---|---|---|
| 1 | 0.96547, 0.12396, 0.22912 | 9.432 | +9.122 | +1.432 | -0.878 | 10.226 | +8.803 | 2.012 |
| 2 | 0.89171, 0.29650, 0.34196 | 21.505 | +11.928 | +1.505 | -0.072 | 22.285 | +11.631 | 2.064 |
| 3 | 0.77266, 0.54163, 0.33111 | 37.825 | +3.885 | +0.325 | -1.115 | 38.572 | +3.638 | 1.412 |
| 4 | 0.66539, 0.71171, 0.22523 | 50.508 | -6.080 | +1.008 | -1.080 | 51.226 | -6.274 | 1.886 |
| 5 | 0.47775, 0.85657, 0.19506 | 65.392 | -14.134 | +2.392 | -4.134 | 66.080 | -14.258 | 4.881 |
| 6 | 0.40504, 0.88600, 0.22570 | 70.356 | -16.760 | +3.023 | -7.760 | 71.036 | -16.859 | 8.258 |
| 7 | -0.04962, 0.86491, 0.49947 | 92.691 | +6.204 | -0.309 | +0.204 | 93.357 | +6.220 | 0.399 |
| 8 | -0.27564, 0.87816, 0.39098 | 107.761 | -0.333 | +1.761 | -0.333 | 108.439 | -0.240 | 2.484 |
| 9 | -0.33967, 0.90119, 0.26921 | 111.855 | -11.595 | +2.855 | -4.595 | 112.540 | -11.482 | 6.236 |
| 10 | -0.62932, 0.70996, 0.31609 | 129.060 | +0.124 | +0.060 | +0.124 | 129.779 | +0.320 | 0.757 |
| 11 | -0.74992, 0.49775, 0.43573 | 145.494 | +15.003 | +1.494 | +3.003 | 146.250 | +15.265 | 3.156 |
| 12 | -0.84750, 0.36103, 0.38909 | 155.117 | +18.498 | +0.117 | +5.498 | 155.893 | +18.790 | 5.507 |
| 13 | -0.98002, 0.15786, -0.12100 | 167.384 | -13.215 | -2.616 | -2.215 | 168.176 | -12.899 | 2.031 |
| 14 | -0.99939, 0.00000, -0.03490 | 182.113 | -2.115 | +2.113 | -0.115 | 182.911 | -1.790 | 2.830 |
| 15 | -0.83206, -0.24698, 0.49666 | 198.302 | +34.882 | +0.302 | -2.118 | 199.087 | +35.187 | 2.405 |
| 16 | -0.90922, -0.36981, -0.19119 | 209.552 | -1.599 | +5.552 | -0.099 | 210.317 | -1.324 | 6.227 |
| 17 | -0.70727, -0.62395, -0.33236 | 221.165 | -1.633 | -2.835 | +1.367 | 221.905 | -1.399 | 2.990 |
| 18 | -0.63970, -0.67227, -0.37261 | 227.659 | -4.276 | -1.341 | -0.276 | 228.384 | -4.069 | 0.586 |
| 19 | -0.44997, -0.74159, -0.49756 | 240.801 | -13.564 | -0.199 | -4.564 | 241.498 | -13.417 | 4.543 |
| 20 | -0.26315, -0.83836, -0.47740 | 252.902 | -5.962 | -1.098 | -0.462 | 253.579 | -5.876 | 0.513 |
| 21 | -0.16637, -0.86196, -0.47889 | 261.289 | -2.878 | +1.289 | +2.122 | 261.958 | -2.835 | 2.773 |
| 22 | -0.05145, -0.80694, 0.58839 | 266.879 | +62.213 | +0.212 | +2.213 | 267.545 | +62.227 | 2.336 |
| 23 | 0.18834, -0.97578, 0.11124 | 278.529 | +29.793 | -1.471 | -0.207 | 279.198 | +29.747 | 0.922 |
| 24 | 0.35985, -0.90320, 0.23395 | 290.029 | +32.837 | +0.029 | -3.163 | 290.711 | +32.733 | 3.245 |
| 25 | 0.76420, -0.58581, -0.26986 | 320.699 | -0.112 | +0.699 | +0.388 | 321.445 | -0.356 | 1.495 |
| 26 | 0.83612, -0.51521, 0.18830 | 325.779 | +33.567 | -0.221 | +9.567 | 326.536 | +33.304 | 9.503 |
| 27 | 0.89230, -0.34601, 0.28996 | 341.876 | +28.151 | +4.876 | +2.151 | 342.662 | +27.844 | 6.413 |
| 28 | 1.00000, -0.00266, -0.00118 | 359.035 | -0.257 | -0.798 | -0.257 | 359.833 | -0.582 | 0.582 |
| 29 | 0.00000, 0.55919, -0.82904 | 87.925 | -76.421 | -2.075 | +3.579 | 88.592 | -76.430 | 3.674 |
| 30 | 0.18182, 0.94199, -0.28212 | 85.189 | -39.666 | +5.189 | +0.334 | 85.856 | -39.689 | 6.172 |
| 31 | 0.58068, 0.67898, 0.44922 | 60.607 | +5.055 | +8.607 | -2.945 | 61.304 | +4.908 | 8.660 |
| 32 | 0.42902, 0.50165, 0.75119 | 54.935 | +23.294 | +2.935 | -6.706 | 55.644 | +23.120 | 6.497 |

The four additional objects are controls for catalogue methodology. They do not extend the 28-nakṣatra sequence or create four additional lunar sectors.

<a id="b"></a>
## Appendix B. Scores for all 28 relay candidates

Each entry counts distinct ordered source–target pairs with the named station as the sole relay, at 20° minimum stellar altitude. At most 27 × 26 = 702 distinct pairs are eligible for a fixed relay. Full means the same uninterrupted dark interval. W 5, W 10 and W 20 are maximum delays in nāḍīs. A pair reachable through multiple references appears in several rows. Use the union, never a sum, to compute the annual network count in §8.

| ID | Reference | B full | W 5 | W 10 | W 20 | W full |
|---|---|---|---|---|---|---|
| 1 | Aśvinī | 305 | 270 | 285 | 302 | 305 |
| 2 | Bharaṇī | 295 | 269 | 281 | 294 | 295 |
| 3 | Kṛttikā | 296 | 271 | 284 | 296 | 296 |
| 4 | Rohiṇī | 344 | 303 | 322 | 340 | 344 |
| 5 | Mṛgaśīrṣa | 297 | 272 | 287 | 297 | 297 |
| 6 | Ārdrā | 297 | 272 | 287 | 297 | 297 |
| 7 | Punarvasu | 344 | 301 | 322 | 340 | 344 |
| 8 | Puṣya | 344 | 301 | 321 | 341 | 344 |
| 9 | Āśleṣā | 315 | 292 | 312 | 332 | 335 |
| 10 | Maghā | 364 | 312 | 332 | 358 | 364 |
| 11 | Pūrva Phalgunī | 419 | 362 | 381 | 414 | 419 |
| 12 | Uttara Phalgunī | 410 | 353 | 372 | 405 | 410 |
| 13 | Hasta | 358 | 321 | 337 | 358 | 358 |
| 14 | Citrā | 329 | 301 | 314 | 329 | 329 |
| 15 | Svātī | 408 | 357 | 378 | 404 | 408 |
| 16 | Viśākhā | 311 | 288 | 302 | 311 | 311 |
| 17 | Anurādhā | 331 | 308 | 322 | 331 | 331 |
| 18 | Jyeṣṭhā | 322 | 299 | 313 | 322 | 322 |
| 19 | Mūla | 251 | 243 | 251 | 251 | 251 |
| 20 | Pūrvāṣāḍhā | 284 | 266 | 279 | 284 | 284 |
| 21 | Uttarāṣāḍhā | 299 | 281 | 293 | 299 | 299 |
| 22 | Abhijit | 402 | 366 | 393 | 421 | 421 |
| 23 | Śravaṇa | 355 | 318 | 340 | 355 | 355 |
| 24 | Dhaniṣṭhā | 409 | 356 | 382 | 409 | 409 |
| 25 | Śatabhiṣaj | 310 | 277 | 292 | 310 | 310 |
| 26 | Pūrva Bhādrapadā | 368 | 317 | 337 | 363 | 368 |
| 27 | Uttara Bhādrapadā | 385 | 328 | 350 | 380 | 385 |
| 28 | Revatī | 266 | 244 | 256 | 266 | 266 |

**Result.** In B, Pūrva Phalgunī leads this particular full-night metric with 419. In W, Abhijit reaches 421 and Pūrva Phalgunī 419. The ranking can change when three group choices change. Lyra is a useful region in this calculation, but these counts alone cannot distinguish Vega from other favourable reference stars or prove historical intention.

<a id="c"></a>
## Appendix C. Evidence, reproducibility and audit limits

<a id="sources"></a>
### C1. Sources for the historical and astronomical reconstruction

Numbers in square brackets identify the source groups below. Public scans and transcriptions may contain OCR errors. Use the chapter or printed page to verify a reading. The ancient authors supplied Sanskrit terminology. All Greek-letter assignments, HIP cross-references and error estimates are later interpretations or calculations.

- **S1.** [Taittirīya Brāhmaṇa 3.1, Sanskrit transcription](https://sa.wikisource.org/wiki/%E0%A4%A4%E0%A5%88%E0%A4%A4%E0%A5%8D%E0%A4%A4%E0%A4%BF%E0%A4%B0%E0%A5%80%E0%A4%AF%E0%A4%AC%E0%A5%8D%E0%A4%B0%E0%A4%BE%E0%A4%B9%E0%A5%8D%E0%A4%AE%E0%A4%A3%E0%A4%AE%E0%A5%8D_%28%E0%A4%B5%E0%A4%BF%E0%A4%B8%E0%A5%8D%E0%A4%B5%E0%A4%B0%E0%A4%AA%E0%A4%BE%E0%A4%A0%E0%A4%83%29/%E0%A4%95%E0%A4%BE%E0%A4%A3%E0%A5%8D%E0%A4%A1%E0%A4%83_%E0%A5%A9/%E0%A4%AA%E0%A5%8D%E0%A4%B0%E0%A4%AA%E0%A4%BE%E0%A4%A0%E0%A4%95%E0%A4%83_%E0%A5%A6%E0%A5%A7), especially 3.1.1–2. See the serpent, Phalgunī and Proṣṭhapadā passages. The fourfold language is interpreted together with explicit count lists.
- **S2.** [Atharvaveda Pariśiṣṭa](https://sa.wikisource.org/wiki/%E0%A4%85%E0%A4%A5%E0%A4%B0%E0%A5%8D%E0%A4%B5%E0%A4%B5%E0%A5%87%E0%A4%A6%E0%A4%AA%E0%A4%B0%E0%A4%BF%E0%A4%B6%E0%A4%BF%E0%A4%B7%E0%A5%8D%E0%A4%9F%E0%A4%AE%E0%A5%8D), 1.2.1, with the surrounding name and deity lists. Compare counts with the younger and older layers separately.
- **S3.** [Parāśaratantra, Sanskrit and editorial discussion](https://vishvasa.github.io/jyotiSham/observation/history/hindu/parAshara-tantram/), chapter 14.9, 14.11–12, 14.26–27. The digital transcription has gaps, especially at 14.12. [CAHC comparative table of pre-Siddhāntic groups](https://cahc.jainuniversity.ac.in/assets/talks/2023-12-05-iks-cahc/3_1_pre-siddhantic-astronomy.pdf) supplies a control on counts, shape variants and proxy stars. A proxy is chosen for a specific calculation.
- **S4.** Ebenezer Burgess, with notes associated with W. D. Whitney, [Translation of the Sûrya-Siddhânta, Journal of the American Oriental Society 6 (1860)](https://upload.wikimedia.org/wikipedia/commons/a/a3/Journal_Of_The_American_Oriental_Society_Vol._6_%28IA_in.ernet.dli.2015.55129%29.pdf). Chapter VIII, especially pp. 319–322, 331–334, 345–349, 357–362. See the table, star-by-star notes, commentary on the sphere and the doubts about the relative-position rules.
- **S5.** Kalinath Mukherji, [Popular Hindu Astronomy, Tārāmaṇḍalas and Nakshatras](https://www.rarebooksocietyofindia.org/book_archive/196174216674_10154227977481675.pdf), first published in 1905, consulted in an edition with N. C. Lahiri's foreword. See the comparative table on p. xiv and printed pp. 154 and 159. The author and the comparative column take different positions on Āśleṣā.
- **S6.** [Āryabhaṭīya, Kālakriyāpāda](https://sa.wikisource.org/wiki/%E0%A4%86%E0%A4%B0%E0%A5%8D%E0%A4%AF%E0%A4%AD%E0%A4%9F%E0%A5%80%E0%A4%AF%E0%A4%AE%E0%A5%8D/%E0%A4%AA%E0%A4%BE%E0%A4%A6%E0%A4%83_%E0%A5%A9), especially verse 10, and [Golapāda](https://sa.wikisource.org/wiki/%E0%A4%86%E0%A4%B0%E0%A5%8D%E0%A4%AF%E0%A4%AD%E0%A4%9F%E0%A5%80%E0%A4%AF%E0%A4%AE%E0%A5%8D/%E0%A4%AA%E0%A4%BE%E0%A4%A6%E0%A4%83_%E0%A5%AA). [Numerical table of Āryabhaṭa-style sines](https://ancientindianwisdom.com/wp-content/uploads/2015/10/A1.-Article-Alok-Kumar-2.compressed.pdf#page=15), table 1. The 3°45′ interval gives a second knot at 7°30′ regardless of scan artifacts.
- **S7.** [Brāhmasphuṭasiddhānta, vol. I, introductory comparative tables VIII and IX](https://www.wisdomlib.org/uploads/ocr/essays/brahmasphutasiddhanta/introduction.pdf), printed pp. 316–318. Grouped column headings require caution where authorities diverge.
- **S8.** [Indian Astronomy, a Source Book, KK I.9.3–6](https://www.wisdomlib.org/hinduism/book/indian-astronomy-a-source-book/ocr/1621529/155) and [chapter 12, Stars and Asterisms](https://www.wisdomlib.org/hinduism/book/indian-astronomy-a-source-book/d/doc1621552.html), including I.9.8–13. Compare the original wording and the translation. Also see the [2019 Indian Journal of History of Science study of sidereal systems](https://cahc.jainuniversity.ac.in/assets/ijhs/Vol54_3_2019__Art03.pdf), especially tables 1, 2 and 6.
- **S9.** Bhāgavata Purāṇa [5.23.5](https://vedabase.io/en/library/sb/5/23/5/) and [5.23.6](https://vedabase.io/en/library/sb/5/23/6/), Sanskrit, transliteration and translation. The text distinguishes the spine, abdomen, named pairs and ribs.
- **S10.** R. N. Iyengar, [Dhruva the Ancient Indian Pole Star, Fixity, Rotation and Movement](https://www.researchgate.net/profile/Rn-Iyengar/publication/262558760_DHRUVA_THE_ANCIENT_INDIAN_POLE_STAR_FIXITY_ROTATION_AND_MOVEMENT/links/02e7e537f651f294da000000/DHRUVA-THE-ANCIENT-INDIAN-POLE-STAR-FIXITY-ROTATION-AND-MOVEMENT.pdf?origin=publication_detail), IJHS 46.1 (2011), 23–39. Treat the author's stellar interpretation separately from the verses.
- **S11.** S. R. Sarma, *The Dhruvabhrama-yantra* study, discussion of Dhruvamatsya, Polaris and Kochab. The hosted scan is listed in Appendix D with other institutional links.
- **S12.** B. S. Shylaja and B. S. Shubha, [A Unique Application of the Observation of Stars in Indian Astronomical Texts](https://www.sciengine.com/doi/pdf/E6CC20723C9B4DCFA1570E2B3D33A32C), Journal of Astronomical History and Heritage 27(3), 595–604 (2024). The printed manuscript comparison is the source of the transit-lagna lead.
- **S13.** [HYG database field definitions](https://github.com/astronexus/HYG-Database/blob/main/hyg/README.md), [catalogue input](https://raw.githubusercontent.com/astronexus/HYG-Database/main/hyg/CURRENT/hygdata_v41.csv), [ERFA long-term precession code](https://github.com/liberfa/erfa/blob/master/src/ltpb.c). The derived catalogue crosswalk uses HYG v4.1 by David Nash/Astronexus, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). HYG-derived tabular adaptations are provided under that licence.

### C2. Reproduction instructions

The following blocks are embedded to keep this a single Markdown file. Use Python 3.12 with NumPy 2.3.5, pandas 2.2.3, SciPy 1.17.0 and pyerfa 2.0.1.5 or compatible versions. The inputs are decimal degrees except when explicitly multiplied by r. Download the HYG v4.1 CSV in S13 and name the input **hyg.csv**. The observed SHA-256 was

~~~text
d9f69fd86bbf90a4e4d52b4c5c53eacfa6dfc0bfdef85bfd94f095e0bebe4ebd
~~~

The first block defines the common variables. Run the following blocks in order in the same Python session. The code regenerates the main numerical comparisons and prints unrounded results. Textual identifications, inferred evidence grades, earlier tests with unavailable parameters and archival readings remain editorial research.

#### C2.1 Stellar propagation, coordinates and fit diagnostics

~~~python
import numpy as np, pandas as pd, erfa
from scipy.optimize import minimize_scalar
from scipy.stats import binomtest
from scipy.spatial.transform import Rotation
from itertools import product
r=np.pi/180
sin,cos=np.sin,np.cos
f=pd.read_csv('hyg.csv',low_memory=False).dropna(subset=['hip']).set_index('hip')
base=[8903,12719,17702,21421,26207,27989,37826,42911,43109,49669,54872,57632,60965,65474,69673,74392,78401,80763,85927,89931,92855,91262,97649,101769,112961,113963,677,5737,30438,32349,25428,24608]
work=base.copy()
work[8],work[11],work[25]=43813,57565,113881
D=np.array([8,20,37.5,49.5,63,67+1/3,93,106,109,129,144,155,170,180,198,204,224,229,241,254,260,266+2/3,280,290,320,326,337,360-1/6,90,80,52,52])
V=np.array([10,12,5,-5,-10,-9,6,0,-7,0,12,13,-11,-2,37,-1.5,-3,-4,-9,-5.5,-5,60,30,36,-.5,24,26,0,-80,-40,8,30])
def norm(x):return x/np.linalg.norm(x,axis=-1,keepdims=True)
def sph(a,b):return np.stack([cos(a)*cos(b),sin(a)*cos(b),sin(b)],-1)
def sky(ids,t=499):
    h=f.loc[ids,['ra','dec','pmra','pmdec','rv','dist']].fillna(0)
    a,b=h.ra.values*15*r,h.dec.values*r
    u=sph(a,b)
    v=(sph(a+np.pi/2,np.zeros_like(b))*h.pmra.values[:,None]+sph(a,b+np.pi/2)*h.pmdec.values[:,None])*r/3.6e6+u*h.rv.values[:,None]*1.022712165e-6/h.dist.values[:,None]
    return norm(u+(t-2000)*v)@erfa.ltpb(t).T
def pred(d,v,e=24):
    return sph(np.arctan2(cos(e*r)*sin(d*r),cos(d*r)),np.arcsin(sin(e*r)*sin(d*r))+v*r)
def ang(x):return np.arctan2(x[...,1],x[...,0])/r%360,np.arcsin(x[...,2])/r
def inv(x,e=24):
    a,b=ang(x)
    d=np.arctan2(sin(a*r)/cos(e*r),cos(a*r))/r%360
    return d,b-np.arcsin(sin(e*r)*sin(d*r))/r
def wrap(a):return (a+180)%360-180
def sep(x,y):return np.arctan2(np.linalg.norm(np.cross(x,y),axis=-1),(x*y).sum(-1))/r
def rms(x):return np.sqrt(np.mean(x*x,axis=-1))
def rot(axis,a):return Rotation.from_euler(axis,a,degrees=True).as_matrix()
P=pred(D,V)
def fit(x,y):
    u,s,v=np.linalg.svd(x.T@y)
    return u@np.diag([1,1,np.linalg.det(u@v)])@v
def audit(ids):
    Y=sky(ids)
    d,v=inv(Y)
    a,b=ang(Y)
    e=sep(P,Y)
    z=wrap(a[27]-ang(P)[0][27])
    obs=Y@rot('z',z)
    dd,vv=inv(obs)
    for m in (28,32):
        x,y=P[:m],Y[:m]
        fitout=[sep(x[i]@fit(np.delete(x,i,0),np.delete(y,i,0)),y[i])for i in range(m)]
        bl=ang(x@rot('x',24))[1]-ang(y@rot('x',24))[1]
        print(m,'raw,phase,rot,loo,lat,eps',np.round([rms(e[:m]),rms(sep(x,obs[:m])),rms(sep(x@fit(x,y),y)),rms(np.array(fitout)),rms(bl),rms(sep(pred(D[:m],V[:m],23.63),y))],5))
    q=abs(v[:28])-abs(V[:28]); k=np.count_nonzero(q>0)
    print('max roundtrip',max(sep(pred(d,v),Y)),'sign',k,binomtest(k,28).pvalue,'z',z, 'refDec',b[27]-ang(P)[1][27], '27',rms(e[:27]),rms(sep(P[:27],obs[:27])))
    i,j=np.triu_indices(28,1);q=np.abs(sep(Y[i],Y[j])-sep(P[i],P[j]));l=q.argmax()
    print('max',i[l]+1,j[l]+1,q[l],sep(P[5],P[18]),sep(Y[5],Y[18]))
    return Y,d,v,e,z,dd,vv,sep(P,obs)
if __name__=='__main__':
    for ids in (base,work):
        y,d,v,e,z,dd,vv,err=audit(ids)
        print(np.round(e,2));print('top5',np.argsort(e[:28])[-5:]+1)
        print('extra',abs(v[-4:])-abs(V[-4:]))
~~~

#### C2.2 Visibility, horizon events, correction tests and sensitivity grid

~~~python
Y=sky(work)
a,b=ang(Y)
phi=23+1/6
def alt(lst,a,b,phi):
    return np.arcsin(sin(phi*r)*sin(b*r)+cos(phi*r)*cos(b*r)*cos((lst-a)*r))/r
def joint(i,j,phi=phi):
    def fn(t): return -min(alt(t,a[i],b[i],phi),alt(t,a[j],b[j],phi))
    t=np.arange(3600)/10
    best=t[np.argmin([fn(x) for x in t])]
    return -minimize_scalar(fn,bounds=(best-.2,best+.2),method='bounded',options={'xatol':1e-9}).fun
print('joint',[(lat,joint(27,13,lat))for lat in [0,20,phi,25.32,30]])
print('deltaD',inv(Y)[0][[21,23]],inv(Y)[1][[21,23]])
print('pair',sep(P[11],P[25]),sep(Y[11],Y[25]),'corr',rot('z',-.7289890091))
print('phase',a[27],b[27],ang(P)[0][27],ang(P)[1][27])
for lat in [phi,25.32]:
 for t in [499,628,1000,1650,2000]:
    g,h=ang(sky([91262,26207],t))
    H=np.arccos(-np.tan(lat*r)*np.tan(h*r))/r
    print(lat,t,4*wrap(g[1]+H[1]-g[0]+H[0]),4*wrap(g[1]-H[1]-g[0]-H[0]))
print('cycle',np.round(17416/np.array([491400,120026,91738])*100,4))
for ids in (base,work):
 x=sky(ids)
 d,v=inv(x)
 for k in [28,32]:
    def score(i,m):
        mask=np.arange(k)!=i
        A=V[:k][mask];B=v[:k][mask]
        if m==0:return V[i]
        if m==1:return V[i]+(B-A).mean()
        if m==2:return V[i]*(A@B)/(A@A)
        if m==3:return V[i]+np.sign(V[i])*np.mean(np.abs(B)-np.abs(A))
    print(k,[round(float(rms(sep(pred(D[:k],np.array([score(i,m)for i in range(k)])),x[:k]))),4)for m in range(4)])
    print('sign nonzero',sum(abs(v[:k])>abs(V[:k])),((np.sort((v[:k]-V[:k])**2)[-5:]).sum()/sum((v[:k]-V[:k])**2)))
# Exact 2**7 switch space. Independent common alignment error and quantization of the readings.
other=work.copy()
for j,id in [(4,25930),(5,31681),(8,43109),(18,85696),(21,93194),(23,101958),(26,1067)]:other[j]=id
print(f.loc[other].bf.values)
altset=sky(other)
ii=np.flatnonzero(np.array(work)!=other)
M=np.array(list(product([False,True],repeat=7)))
allx=np.repeat(Y[None,:,:],128,axis=0)
allx[:,ii,:]=np.where(M[:,:,None],altset[None,ii,:],Y[None,ii,:])
print('128range',rms(sep(P,allx)).min(),rms(sep(P,allx)).max())
rng=np.random.default_rng(499628)
N=4096
q=rng.random((N,7))
ax=norm(rng.normal(size=(N,3)))
am=rng.uniform(0,1,N)
for prob in (.5,.8,1.):
 for lim in (.25,.5,1.):
    sel=(q>prob)@(1<<np.arange(6,-1,-1))
    R=Rotation.from_rotvec(ax*(am*lim*r)[:,None]).as_matrix()
    obs=allx[sel]@R.transpose(0,2,1)
    di,vi=inv(obs)
    vals=[]
    for step in [1/6,.5,1.,2.]:
        est=pred(np.rint(di/step)*step,np.rint(vi/step)*step)
        vals.append(round(float(np.median(rms(sep(est,P)))),3))
    print('mc',prob,lim,*vals)
~~~

#### C2.3 Same-night relay enumeration

~~~python
def network(ids,cut=10):
    latitude=(23+1/6)*r
    a,b=ang(sky(ids[:28]))
    def half(h,dec):return np.arccos(np.clip((sin(h*r)-sin(latitude)*sin(dec*r))/(cos(latitude)*cos(dec*r)),-1,1))/r
    H=half(cut,b)
    sol=np.arange(360.)
    sa,sb=ang(pred(sol,np.zeros_like(sol)))
    dark=180-half(-18,sb)
    mid=sa+180
    # Express continuous visibility in a single unwrapped night.
    x=wrap(a[None,:]-mid[:,None])[:,:,None]+np.array([-360,0,360])
    lo=np.maximum(-dark[:,None,None],x-H[None,:,None])
    hi=np.minimum(dark[:,None,None],x+H[None,:,None])

    # For every relay k, take intersections with each other star.
    rr=[]
    for k in range(28):
        ls=[];us=[]
        for j in range(3):
            l=np.maximum(lo,lo[:,k,None,j,None]);u=np.minimum(hi,hi[:,k,None,j,None])
            for h in range(3):
                if np.any(l[:,:,h]<=u[:,:,h]):ls.append(l[:,:,h]);us.append(u[:,:,h])
        times=np.full((28,28),np.inf)
        for l1,u1 in zip(ls,us):
            for l2,u2 in zip(ls,us):
                lower=np.maximum(6,l2[:,None,:]-u1[:,:,None])
                upper=u2[:,None,:]-l1[:,:,None]
                ok=(lower<=upper)&(l1<=u1)[:,:,None]&(l2<=u2)[:,None,:]
                times=np.minimum(times,np.min(np.where(ok,lower,np.inf),axis=0))
        times[k,:]=np.inf;times[:,k]=np.inf;np.fill_diagonal(times,np.inf)
        rr.append([times<=limit for limit in [30,60,120,360]])
    return np.array(rr)
for ids in (base,work):
    for cutoff in (5,10,15,20):
        q=network(ids,cutoff)
        print(cutoff, q.any(0).sum((1,2)))
        if cutoff==20: print(q.sum((2,3)))
~~~

#### C2.4 Inverse readings, jyā check, durations and Galactic signs

~~~python
Y,d,v,e,z,dd,vv,err=audit(work)
print(np.column_stack((P,d,v,wrap(d-D),v-V,dd,vv,err)))
for ids in (base,work):
 y=sky(ids)[:28]
 i=np.array([22,23,24,25,26,27,28,1,2,3,4,5,6,7])-1;j=np.arange(20,6,-1)
 def duration(de):
    return 30+np.arcsin(np.tan((23+1/6)*r)*np.tan(de*r))/r/3
 for z1 in [ang(pred(D[:28],V[:28]*0))[1],ang(P[:28])[1],ang(y)[1]]:
    t=duration(z1);print('dur',np.median(abs(t[i]-t[j])))
 g=erfa.icrs2g(f.loc[ids[:28]].ra.values*15*r,f.loc[ids[:28]].dec.values*r)[1]
 print('gal',sum(g[i]>0),sum(g[j]>0),sum((g[i]*g[j]<0)[4:12]),np.round(g[i]/r,1),np.round(g[j]/r,1))
J=np.array([0,225,449,671,890,1105,1315,1520,1719,1910,2093,2267,2431,2585,2728,2859,2978,3084,3177,3256,3321,3372,3409,3431,3438])
grid=np.arange(25)*3.75
def jya(a):
 x=wrap(a)
 return np.sign(x)*np.interp(90-np.abs(90-np.abs(x)),grid,J)/3438
aa=np.arctan2(jya(66)*jya(D),jya(90-D))
bb=np.sign(jya(D))*np.interp(jya(24)*np.abs(jya(D)),J/3438,grid)*r+V*r
jy=sph(aa,bb)
print('jya',sep(P,jy).max(),rms(sep(P,jy)),rms(sep(jy,Y)))
print('refalt',np.round(ang(Y)[1][[13,27]],3))

eps=erfa.obl06(*erfa.epj2jd(499))/r
for ids in [base,work]:
 y=sky(ids)@rot('x',eps-24)
 d,v=inv(y)
 q=abs(v[:28])-abs(V[:28])
 print('old',d[[21,23]],v[[21,23]],'ardra',sep(P,y)[5],sum(q>0),rms(sep(P[:28],y[:28])),np.argsort(np.abs(q))[-5:]+1)
 print('q',np.round(q,2),'sign',sum(q>0),sum(np.sort(q*q)[-5:])/sum(q*q))
 print('other',abs(v[28:])-abs(V[28:]))
 print('beta',np.round(ang(y@rot('x',24))[1][[8,11,25]],3))
# Durations, sensitivity, alternative frame, catalogue density and choice of D
for decl in (ang(pred(D,0*V))[1],ang(P)[1],ang(sky(base))[1],ang(sky(work))[1]):
    t=duration(decl)
    dif=abs(t[i]-t[j])
    print('all, ribs, six',np.round([np.median(dif),np.median(dif[4:12]),np.median(np.r_[dif[:4],dif[12:]])],4))
for ids in (base,work):
    x=sky(ids)
    print('matched floor',rms((ang(P@rot('x',24))[1]-ang(x@rot('x',eps))[1])[:28]))
    shift=wrap(ang(x)[0][27]-ang(P)[0][27])
    print('phase trial',[(h,rms(sep(P,x@rot("z",shift+h)))) for h in [-1,0,1]])
for t in [-1499,-999,-499,1,499,628,1000,2026]:
    ra,dec=ang(sky([43813,43234,57565,57632,113881,113963],t))
    print('direction margins',t,np.round([ra[0]-ra[1],dec[2]-dec[3],dec[4]-dec[5]],4))
for lim in [4.8,6.5]:
    ids=f.index[f.mag<=lim].astype(int)
    X=sky(ids)
    for k in [8,11,25]:
        gaps=sep(X,P[k])
        print('search',lim,len(ids),k+1,ids[gaps.argmin()],gaps.min())
for k in [8,11,25]:
    g=minimize_scalar(lambda d:sep(pred(d,V[k]),Y[k]),bounds=(D[k]-35,D[k]+35),method='bounded')
    print('D only',k+1,g.x,g.fun)
for count in (11,340,1000):
    print('Wilson',count,binomtest(count,1000).proportion_ci(.95,method='wilson'))
# Invert the linearly interpolated jyā using the common grid.
def invert_table(x):
    alpha,delta=ang(x)
    out=[]
    for ra,dec in zip(alpha,delta):
        knots=90*np.floor(ra/90)+grid
        A=jya(66)*jya(knots)
        B=jya(90-knots)
        F=A*cos(ra*r)-B*sin(ra*r)
        root=None
        for k in range(24):
            if abs(F[k])<1e-14:
                root=knots[k]
            elif abs(F[k+1])<1e-14:
                root=knots[k+1]
            elif F[k]*F[k+1]<0:
                root=knots[k]-3.75*F[k]/(F[k+1]-F[k])
            if root is not None:break
        assert root is not None
        assert jya(66)*jya(root)*sin(ra*r)+jya(90-root)*cos(ra*r)>0
        arg=jya(24)*jya(root)
        out.append([root%360,dec-np.sign(arg)*np.interp(abs(arg),J/3438,grid)])
    return np.array(out).T
dj,vj=invert_table(jy)
print('table inversion D, V',max(abs(wrap(dj-D))),max(abs(vj-V)))
~~~

### C3. What has and has not been reproduced

| Status | Coverage |
|---|---|
| Recomputed during preparation | HYG propagation, eight-epoch direction tests, two catalogue searches, three individual D optimizations, B/W fits, all 32 vectors and readings, inverse residuals, pairwise extrema, rotation LOO, reference phase, joint altitude, comparison of obliquities, jyā interpolation, V correction cross-validation, 128 alternative lists, 36 scenario medians, duration differences, Galactic signs, rise/set timing, every relay and four altitude cutoffs and statistical arithmetic |
| Earlier run retained with qualifications | Manuscript lagna simulation, clock and instrument variations not specified in the rerun, original random-sky/permutation/enumeration controls, optical-band discussion, archival and daily timing work below |
| Still unverified | Original date and observing site for each catalogue, independence of source traditions, complete critical manuscript readings, every star in the larger groups, a universal coordinate convention, non-rigid instrument errors and a unique visual Milky Way boundary for the Śiśumāra test |

The results support two separate operations. One can implement and test a stated selection procedure. Establishing that this was the actual selection of an ancient observer also requires independent historical evidence.

---

<a id="d"></a>
## Appendix D. Indian government records and the Rāṣṭrīya Pañcāṅga

**Documentary finding.** Five principal-star names differ between the 1955 report and the contemporary list. The evidence establishes two different published selections. It does not establish that the annual publication adopted the entire 1955 list and then replaced five stars, let alone that it did so repeatedly. The date and reasons for any such decision remain unknown. This appendix is independent of the identification grades in §3.

### D1. What the two tables actually say

The Calendar Reform Committee, chaired by Meghnad Saha, was constituted in November 1952. Consult the CSIR [Report of the Calendar Reform Committee, 1955](https://dspace.gipe.ac.in/xmlui/bitstream/handle/10973/39692/GIPE-043972.pdf), printed p. 184, table 5, GIPE-043972. [Repository record](https://dspace.gipe.ac.in/xmlui/handle/10973/39692) provides a second route if the PDF host challenges automated access. The positions in the table refer to 1956. Its division comparison uses the convention that Spica occupies 180°. This document precedes the annual publication.

The India Meteorological Department (IMD), Positional Astronomy Centre (PAC), [describes the series](https://packolkata.imd.gov.in/rp.php) as beginning in Śaka 1879, 1957–58. The national calendar was introduced on 22 March 1957. The other endpoint is the [principal-star table for Śaka 1948](https://packolkata.imd.gov.in/panchang/en/nakshatra_division), dated 10 Āṣāḍha, also in the [2026–27 English edition](https://packolkata.imd.gov.in/download/EnglishRP2627.zip), PDF p. 174. The first table contains tropical coordinates and a separate position within a division. The second gives nirayaṇa positions. Compare names directly, and compare positions only in the appropriate reference system.

| Annual list no. | Nakṣatra | 1955 table 5 | 2026–27 principal star | Published nirayaṇa longitude | Equal division | In division? |
|---:|---|---|---|---:|---|---|
| 7 | Punarvasu | β Gem, Pollux | α Gem, Castor | 86°22′49.18″ | 80°–93°20′ | Yes |
| 9 | Āśleṣā | α Cnc, Acubens | ε Hya | 112°13′34.74″ | 106°40′–120° | Yes, row requires checking |
| 12 | Uttara Phalgunī | β Leo, Denebola | 93 Leo | 145°06′53.80″ | 146°40′–160° | No, 1°33′06.20″ before |
| 25 | Pūrva Bhādrapadā | α Peg, Markab | β Peg, Scheat | 335°30′52.95″ | 320°–333°20′ | No, 2°10′52.95″ beyond |
| 26 | Uttara Bhādrapadā | γ Peg, Algenib | α And, Alpheratz | 350°26′52.54″ | 333°20′–346°40′ | No, 3°46′52.54″ beyond |

The 27-entry indices 25 and 26 correspond to 26 and 27 in the 28-entry reconstruction with Abhijit inserted. The earlier report also discusses Castor and Pollux together as members of Punarvasu. Naming a pair and choosing one member for a table are different acts.

The earlier table's positions within the corresponding divisions are 9°22′, 3°07′, 1°06′, 9°38′ and 11°58′ in the order shown. All five fall within 13°20′. Its seven outliers were Ārdrā, Svātī, Jyeṣṭhā, Pūrvāṣāḍhā, Uttarāṣāḍhā, Śravaṇa and Dhaniṣṭhā. **A policy of moving stars inside their divisions cannot explain the five differences.** Nor can precession change Pollux into Castor. It changes a star's coordinates relative to an evolving reference frame.

The modern selections for the last three rows agree with the working group choices in §4. That agreement cannot be counted as independent ancient testimony. The relative-position rules could explain a preference for northern stars in these groups. No located administrative record says this was the reason.

**Āśleṣā data-quality check.** The 2026 online row prints latitude −23°26′06.35″ for ε Hydrae. Propagating HIP 43109 and rotating to the mean ecliptic gives approximately −11.10°. Its expected longitude near July 2026 is about 108.48° using an ayanāṃśa near 24°13′46″. This also places it in the designated sector. Compare the approximately 108°29′ value in the comparative literature and the star identifications in S5 and S8. Subtracting an ayanāṃśa cannot repair a latitude discrepancy. Retain the printed figures as published and flag the row. The evidence does not distinguish a transcription error, mistaken row association or another cause.

### D2. How far back the choice can be traced

The following chronology preserves the earlier edition-by-edition search. The contemporary online star table and 27-part definition were checked again during compilation. Older scans are archival leads with the verification scope indicated, and PDF page numbers can differ from printed pagination. Missing evidence is recorded explicitly.

| Edition / Śaka year | Evidence and locator | What follows |
|---|---|---|
| 1957–58 and 1958–59 / 1879–80 | Series start confirmed. No legible corresponding principal-star table secured in this investigation | Original annual choices unknown |
| 1959–60 / 1881 | [English scan](https://archive.org/details/jXQw_rashtriya-panchang-1959-the-director-general-of-observatories), PDF pp. 9, 15, 18 | Sections examined do not establish the five identifications |
| 1961–62 / 1883 | [Sanskrit edition](https://archive.org/details/in.ernet.dli.2015.326786) | No conclusive star-by-star comparison recovered |
| 1984–85 / 1906 | [Bengali edition](https://archive.org/details/in.ernet.dli.2015.339978) | Same limitation |
| 1992–93 / 1914 | [English edition](https://archive.org/details/ijpk-rashtriya-panchang-saka-era-1914-1992-1993-ad-engl), p. xviii | Nakṣatra names alone do not identify the stars |
| 1993–94 through 2015–16 | No continuous verified series for this comparison | No inference from gaps |
| 2016–17 / 1938 | [Contents and scan lead](https://www.scribd.com/doc/316205032/Panchang-2016) | Table title located, entries insufficiently legible to settle the question |
| 2017–18 / 1939 | [Sanskrit edition](https://archive.org/download/rAShTriya-panchAnga-archive/Sanskrit_RP_1939SE.pdf#page=188), p. 171, PDF p. 188 | Earliest positive five-name match in the earlier review. The preface date of 28 September 2016 is not an approval date |
| 2018–19 through 2022–23 / 1940–44 | [English scans](https://archive.org/details/rashtriya-panchang), PDF pp. 173, 177, 176, 175, 179 respectively | Same five choices in the editions reviewed |
| 2023–24 through 2026–27 / 1945–48 | [IMD edition downloads](https://packolkata.imd.gov.in/rashtriya-panchang-english.php), PDF pp. 174, 174, 178, 174 respectively | Same five choices through the current comparison |

Thus the recorded run of matching annual editions covers **ten editions from 2017–18 through 2026–27 inclusive**. A first verified appearance gives a latest possible date for the list being in use. It cannot date the list's origin. The oldest edition, any intervening year, and the first date of inclusion of a Western-name column are distinct historical questions.

### D3. Committee and circular search

The search considered recommendations on calendar reform, later calendar standardisation, publications and annual reports of the Centre, and notices of standing committee meetings. It distinguished records discussing the annual calendar or ayanāṃśa from records prescribing named principal stars.

| Record | Relevance and limit |
|---|---|
| 1955 committee report, table 5 | Establishes the earlier comparison set. No later five-star substitution follows from that table |
| Peer Review Committee formed May 2002 and report of October 2002 | The review of uniform nirayaṇa solar-calendar practice is discussed in *Uniform All India Nirayana Solar Calendar*, Indian Journal of History of Science 39.4 (2004), 519–534. Acceptance of solar-calendar recommendations does not identify a five-star decision |
| IMD [2009 annual report](https://metnet.imd.gov.in/docs/imdnews/ANNUAL_REPORT2009English.pdf), [January–March 2010 bulletin](https://metnet.imd.gov.in/docs/imdnews/3Jan-March20101English.pdf) and [2015 annual report](https://metnet.imd.gov.in/docs/imdnews/ar2015.pdf) | Administrative leads for meetings of 19–20 March 2009, 15 March 2010 and 9 September 2015. A meeting notice does not establish the motion, vote or implementing order |
| Annual printed list and online table | Establish which stars the editions name. Neither gives the reasoning for each selection |

No located circular, resolution or minutes explicitly ordered all five replacements, individually or together. An earlier master list, a dated editorial instruction, paired consecutive editions showing a transition or a committee minute naming both the old and new stars would materially change this finding. No external enquiry was sent.

### D4. Why the daily nakṣatra can differ from the principal star

The [official explanatory notes](https://packolkata.imd.gov.in/panchang/en/explanation) define the daily nakṣatra by the Moon's progress through 27 equal nirayaṇa sectors. If λ is the Moon's nirayaṇa longitude normalised to $[0,360^\circ)$, the one-based sector number and its next boundary are

$$
w=\frac{360^\circ}{27}=13^\circ20'=800',\qquad
n=1+\left\lfloor\frac{\lambda}{w}\right\rfloor,\qquad
\lambda_{\rm end}=nw.
$$

Use the next sector at the exact boundary and wrap 360° to 0°. The printed time is the ending instant of the named sector. The value at sunrise and the transition later that day are distinct. There is no separate Abhijit sector in this calculation. One can retain Abhijit in a stellar catalogue without altering the daily formula.

**Worked example.** At 145°06′53.80″ the Moon is still in sector 11. It enters sector 12 at 146°40′. It can have the same longitude as the listed 93 Leonis before Uttara Phalgunī begins. A longitudinal coincidence need not be a close apparent encounter because the Moon and star can have very different latitudes.

### D5. Independent implementation of the boundary rule using published lunar positions

The earlier timing check used [daily longitudes](https://packolkata.imd.gov.in/panchang/en/longitude_sun) and the 2026–27 English edition, PDF p. 154 and calendar pp. 49–51. It used samples at 05:29 IST and the six days $d-2$ through $d+3$ for an event on date d. Unwrap the longitudes continuously through 360°, use the matching branch of the requested boundary and solve the six-point Lagrange interpolant for time t in days from the central sample.

$$
L(t)=\sum_{i=-2}^{3}\lambda_{d+i}
\prod_{\substack{j=-2\\j\ne i}}^3\frac{t-j}{i-j}.
$$

Bracket the root in the relevant local day and compare with the printed minute. A time beyond 24:00 belongs to the next civil date. The final column subtracts the published time treated as hh:mm:00.

| July 2026 | Ending nakṣatra | Boundary | Printed IST | Interpolated IST | Difference |
|---|---|---:|---:|---:|---:|
| 6 | Pūrva Bhādrapadā | 333°20′ | 16:08 | 16:08:02 | +2 s |
| 7 | Uttara Bhādrapadā | 346°40′ | 16:24 | 16:24:39 | +39 s |
| 14 | Punarvasu | 93°20′ | 24:10 | 24:10:05 | +5 s |
| 16 | Āśleṣā | 120° | 19:53 | 19:52:39 | −21 s |
| 19 | Uttara Phalgunī | 160° | 18:12 | 18:12:21 | +21 s |

All five discrepancies are below one minute. These are internal consistency checks using the same publication's rounded ephemeris. They cannot independently validate the underlying lunar theory, stellar identifications or a historical zero point. The calculation uses no principal-star coordinates.

### D6. Additional institutional source copies

- [Sūrya Siddhānta and Sanskrit commentary](https://www.sanskrit.nic.in/DigitalBook/S/suryasiddhanta.pdf#page=129), digital edition for the chapter VIII comparison.
- [S. R. Sarma, study of the polar instrument](https://sanskrit.nic.in/SVimarsha/V6/c20.pdf#page=5), supplementary copy for the distinction between celestial figures in §8.1.

**Conclusion of the documentary comparison.** The publications answer which modern stars appear in their respective tables and how the daily lunar sector is calculated. The available record gives no secure administrative date or motive for switching the five identifications. The original yogatārās remain a question for the textual and observational evidence in §§2–9.
