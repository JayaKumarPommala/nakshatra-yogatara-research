# Reproduce the sky reconstruction

Run commands from the repository root. Python 3.12 was used for the recorded results.

~~~sh
python -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python python/test_atlas.py -v
~~~

On Windows PowerShell activate with `.venv\Scripts\Activate.ps1` instead. The tests use the bundled sample. No account, telescope or remote ephemeris is needed.

## Experiments

Each command runs independently. Degrees are used for printed angles. Internally `r` converts degrees to radians. Lists use zero-based indices, while station numbers in the report start at 1. Where both candidate sets appear the comparison list B comes first and working list W second. [See the three substitutions](../research/03-catalogue.md).

| Command | What to look for |
|---|---|
| `python python/coordinates.py` | Forward and inverse coordinates, phase and rotation fits. The largest separation conflict is 12.191° in B and 14.669° in W. |
| `python python/visibility.py` | Maximum shared altitude of Revatī and Citrā, then Meissa setting minus Vega rising and the opposite case, in sidereal minutes. |
| `python python/jya.py` | Interpolated jyā and inverse checks. The maximum direction change is about 0.0263°. |
| `python python/sensitivity.py` | Leave-one-out adjustments, 128 assignments, then 36 scenarios with seed 499628. Each mc row gives probability, maximum tilt, then median RMS for 10′, 30′, 1° and 2° steps. |
| `python python/relays.py` | Counts of ordered transfers. At 20° minimum altitude, B gives 632, 694, 753 and 756 pairs at the four delay limits. This is the slowest test. |
| `python python/pairs.py` | Above-horizon durations and Galactic latitude signs. Read the medians as all 14, eight ribs, six named. |
| `python python/checks.py` | Full inverse readings, alternate frames, orientation checks, eight epochs, optimised D and Wilson intervals. |
| `python python/test_atlas.py -v` | Checks the tables, round trips, visibility, pair separations, site data and network counts. |

## Rebuild from the full star catalogue

Two commands need the [HYG v4.1 CSV](https://raw.githubusercontent.com/astronexus/HYG-Database/main/hyg/CURRENT/hygdata_v41.csv). Download it as `hyg.csv` in the repository root. Both commands validate its SHA-256 before reading it.

~~~text
d9f69fd86bbf90a4e4d52b4c5c53eacfa6dfc0bfdef85bfd94f095e0bebe4ebd
~~~

~~~sh
python python/catalogue_search.py hyg.csv
python python/build_atlas.py hyg.csv
python python/test_atlas.py -v
~~~

The first command compares 1,287 stars through magnitude 4.8 with 8,870 through magnitude 6.5. The second rewrites only `docs/assets/stars.js`, which includes the group membership examples and the J499 sky field. The included data are sufficient to open the website without rebuilding.

[Source and replication limits](../research/C-sources.md) · [Reading guide](../README.md)
