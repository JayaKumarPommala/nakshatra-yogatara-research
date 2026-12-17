"""Regression checks for the published catalogue, geometry and relay enumeration."""

import csv
import json
import unittest

import numpy as np
from coordinates import DATA, D, P, V, ang, base, inv, pred, rms, sep, sky, work
from jya import invert_table, tabulated_positions
from relays import network
from visibility import joint


class AtlasChecks(unittest.TestCase):
    def test_rows(self):
        with (DATA / "stars.csv").open(encoding="utf8") as fp:
            rows = list(csv.reader(fp))[1:]
        self.assertEqual(len(rows), 32)
        measured = sep(P, sky(work))
        for i, row in enumerate(rows):
            self.assertEqual(int(row[3]), work[i])
            self.assertAlmostEqual(measured[i], float(row[7]), delta=0.0051)
            self.assertAlmostEqual(D[i], float(row[5]), delta=0.00051)
            self.assertAlmostEqual(V[i], float(row[6]), places=6)

    def test_angles(self):
        y = sky(work)
        self.assertLess(max(sep(pred(*inv(y)), y)), 1e-9)
        self.assertAlmostEqual(rms(sep(P, y)), 4.12999, places=4)
        self.assertAlmostEqual(float(joint(27, 13)), 0.578745, places=5)
        for i, j, expected in [(5, 18, 12.19136), (11, 25, 14.66905)]:
            gap = abs(sep(y[i], y[j]) - sep(P[i], P[j]))
            self.assertAlmostEqual(gap, expected, places=4)

    def test_jya(self):
        d, v = invert_table(tabulated_positions())
        np.testing.assert_allclose(d, D, atol=1e-9, rtol=0)
        np.testing.assert_allclose(v, V, atol=1e-9, rtol=0)

    def test_site(self):
        raw = (DATA.parent / "docs/assets/stars.js").read_text(encoding="utf8")
        stations = json.loads(
            raw.split("const stations = ")[1].split(";\nconst skyField")[0]
        )
        self.assertEqual(len(stations), 28)
        a, b = ang(sky(work))
        for j, item in enumerate(stations):
            self.assertEqual(item["hip"], work[j])
            self.assertIn(work[j], [p[3] for p in item["points"]])
            self.assertAlmostEqual(a[j], item["ra"], delta=0.00006)
            self.assertAlmostEqual(b[j], item["dec"], delta=0.00006)

    def test_network(self):
        for ids, counts in [(base, [632, 694, 753, 756]), (work, [632, 696, 752, 756])]:
            q = network(ids, 20)
            self.assertEqual(q.any(0).sum((1, 2)).tolist(), counts)
            self.assertFalse(np.any(q[:, :-1] & ~q[:, 1:]))


if __name__ == "__main__":
    unittest.main()
