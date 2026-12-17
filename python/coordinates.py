"""Forward, inverse, phase calibration and rotation cross-validation for B and W."""

from pathlib import Path

import erfa
import numpy as np
import pandas as pd
from scipy.spatial.transform import Rotation
from scipy.stats import binomtest

r = np.pi / 180
sin, cos = np.sin, np.cos

DATA = Path(__file__).resolve().parents[1] / "data"
f = pd.read_csv(DATA / "hip-sample.csv", index_col="hip")
base = [
    8903,
    12719,
    17702,
    21421,
    26207,
    27989,
    37826,
    42911,
    43109,
    49669,
    54872,
    57632,
    60965,
    65474,
    69673,
    74392,
    78401,
    80763,
    85927,
    89931,
    92855,
    91262,
    97649,
    101769,
    112961,
    113963,
    677,
    5737,
    30438,
    32349,
    25428,
    24608,
]
work = base.copy()
work[8], work[11], work[25] = 43813, 57565, 113881
D = np.array(
    [
        8,
        20,
        37.5,
        49.5,
        63,
        67 + 1 / 3,
        93,
        106,
        109,
        129,
        144,
        155,
        170,
        180,
        198,
        204,
        224,
        229,
        241,
        254,
        260,
        266 + 2 / 3,
        280,
        290,
        320,
        326,
        337,
        360 - 1 / 6,
        90,
        80,
        52,
        52,
    ]
)
V = np.array(
    [
        10,
        12,
        5,
        -5,
        -10,
        -9,
        6,
        0,
        -7,
        0,
        12,
        13,
        -11,
        -2,
        37,
        -1.5,
        -3,
        -4,
        -9,
        -5.5,
        -5,
        60,
        30,
        36,
        -0.5,
        24,
        26,
        0,
        -80,
        -40,
        8,
        30,
    ]
)


def norm(x):
    return x / np.linalg.norm(x, axis=-1, keepdims=True)


def sph(a, b):
    return np.stack([cos(a) * cos(b), sin(a) * cos(b), sin(b)], -1)


def sky(ids, t=499, catalogue=f):
    """Propagate HIP entries from J2000 to the mean equator at Julian epoch t."""
    h = catalogue.loc[ids, ["ra", "dec", "pmra", "pmdec", "rv", "dist"]].fillna(0)
    a, b = h.ra.values * 15 * r, h.dec.values * r
    u = sph(a, b)
    v = (
        sph(a + np.pi / 2, np.zeros_like(b)) * h.pmra.values[:, None]
        + sph(a, b + np.pi / 2) * h.pmdec.values[:, None]
    ) * r / 3.6e6 + u * h.rv.values[:, None] * 1.022712165e-6 / h.dist.values[:, None]
    return norm(u + (t - 2000) * v) @ erfa.ltpb(t).T


def pred(d, v, e=24):
    """Convert historical D and V (degrees) to equatorial unit vectors."""
    return sph(
        np.arctan2(cos(e * r) * sin(d * r), cos(d * r)),
        np.arcsin(sin(e * r) * sin(d * r)) + v * r,
    )


def ang(x):
    return np.arctan2(x[..., 1], x[..., 0]) / r % 360, np.arcsin(x[..., 2]) / r


def inv(x, e=24):
    """Recover required D and V (degrees) for proposed directions."""
    a, b = ang(x)
    d = np.arctan2(sin(a * r) / cos(e * r), cos(a * r)) / r % 360
    return d, b - np.arcsin(sin(e * r) * sin(d * r)) / r


def wrap(a):
    return (a + 180) % 360 - 180


def sep(x, y):
    return np.arctan2(np.linalg.norm(np.cross(x, y), axis=-1), (x * y).sum(-1)) / r


def rms(x):
    return np.sqrt(np.mean(x * x, axis=-1))


def rot(axis, a):
    return Rotation.from_euler(axis, a, degrees=True).as_matrix()


P = pred(D, V)


def fit(x, y):
    u, s, v = np.linalg.svd(x.T @ y)
    return u @ np.diag([1, 1, np.linalg.det(u @ v)]) @ v


def audit(ids):
    Y = sky(ids)
    d, v = inv(Y)
    a, b = ang(Y)
    e = sep(P, Y)
    z = wrap(a[27] - ang(P)[0][27])
    obs = Y @ rot("z", z)
    dd, vv = inv(obs)
    for m in (28, 32):
        x, y = P[:m], Y[:m]
        fitout = [
            sep(x[i] @ fit(np.delete(x, i, 0), np.delete(y, i, 0)), y[i])
            for i in range(m)
        ]
        bl = ang(x @ rot("x", 24))[1] - ang(y @ rot("x", 24))[1]
        print(
            m,
            "raw,phase,rot,loo,lat,eps",
            np.round(
                [
                    rms(e[:m]),
                    rms(sep(x, obs[:m])),
                    rms(sep(x @ fit(x, y), y)),
                    rms(np.array(fitout)),
                    rms(bl),
                    rms(sep(pred(D[:m], V[:m], 23.63), y)),
                ],
                5,
            ),
        )
    q = abs(v[:28]) - abs(V[:28])
    k = np.count_nonzero(q > 0)
    print(
        "max roundtrip",
        max(sep(pred(d, v), Y)),
        "sign",
        k,
        binomtest(k, 28).pvalue,
        "z",
        z,
        "refDec",
        b[27] - ang(P)[1][27],
        "27",
        rms(e[:27]),
        rms(sep(P[:27], obs[:27])),
    )
    i, j = np.triu_indices(28, 1)
    q = np.abs(sep(Y[i], Y[j]) - sep(P[i], P[j]))
    l = q.argmax()
    print("max", i[l] + 1, j[l] + 1, q[l], sep(P[5], P[18]), sep(Y[5], Y[18]))
    return Y, d, v, e, z, dd, vv, sep(P, obs)


if __name__ == "__main__":
    for ids in (base, work):
        y, d, v, e, z, dd, vv, err = audit(ids)
        print(np.round(e, 2))
        print("top5", np.argsort(e[:28])[-5:] + 1)
        print("extra", abs(v[-4:]) - abs(V[-4:]))
