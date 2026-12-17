# Data dictionary

Join on **ID** to follow the same station across the tables. IDs 1–28 include Abhijit as 22. IDs 29–32 are additional comparison stars. **HIP** identifies a Hipparcos catalogue entry. Use HIP to find the stellar position, not the order of a station.

| Table | Fields and conventions |
|---|---|
| [stars.csv](stars.csv) | Working candidate, HIP number, evidence grade, transmitted D and signed V, then uncalibrated gap in degrees. H is strong support, P plausible, L leading, D disputed. |
| [groups.csv](groups.csv) | Counts, alternate counts, shapes, proposed members and selection cautions. A slash separates alternatives. |
| [readings.csv](readings.csv) | Historical unit vector, required D and V, candidate minus source offsets and simulated readings after Revatī phase calibration. Angles in degrees. |
| [relays.csv](relays.csv) | Distinct ordered pairs connected by each station at a 20° minimum altitude. Delays are in nāḍīs. Full means within a single dark interval. |
| [hip-sample.csv](hip-sample.csv) | J2000 right ascension in hours and declination in degrees, proper motions in mas/year, radial speed in km/s, distance in parsecs, apparent magnitude and Bayer/Flamsteed designation. |

The tables round angles for readability. [coordinates.py](../python/coordinates.py) retains the fractional inputs. See the [mathematical model](../research/05-coordinates.md).

## Stellar data attribution

David Nash / Astronexus, [HYG database v4.1](https://github.com/astronexus/HYG-Database), [field descriptions](https://github.com/astronexus/HYG-Database/blob/main/hyg/README.md). The HIP subset, derived catalogue tables, J499 positions, star chart data and related adaptations are distributed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Changes include selecting columns and stars, propagating positions, rounding, and adding historical cross-references and model comparisons.

[Reading guide](../README.md)
