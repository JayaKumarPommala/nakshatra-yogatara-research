# 5. Numerical methods

How do two numbers in an old table become a point in the sky? This chapter defines the geometry and the inverse calculation.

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

---

[Previous](04-five-cases.md) · [Reading guide](../README.md) · [Next](06-instrument.md)
