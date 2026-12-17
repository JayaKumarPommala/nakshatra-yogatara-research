# 6. Reconstructing the observation

Imagine standing in Ujjain with a graduated sphere. Follow a sighting, then check whether two reference stars can be seen together.

![Revatī and Citrā close to the horizon at the best possible common altitude](../docs/assets/sighting.svg)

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

---

[Previous](05-coordinates.md) · [Reading guide](../README.md) · [Next](07-statistics.md)
