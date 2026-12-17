"""Joint altitude of Revatī and Citrā, then opposite-horizon timing in sidereal minutes."""

from coordinates import (
    P,
    ang,
    cos,
    inv,
    np,
    r,
    rot,
    sep,
    sin,
    sky,
    work,
    wrap,
)
from scipy.optimize import minimize_scalar

Y = sky(work)
a, b = ang(Y)
phi = 23 + 1 / 6


def alt(lst, a, b, phi):
    return (
        np.arcsin(
            sin(phi * r) * sin(b * r) + cos(phi * r) * cos(b * r) * cos((lst - a) * r)
        )
        / r
    )


def joint(i, j, phi=phi):
    def fn(t):
        return -min(alt(t, a[i], b[i], phi), alt(t, a[j], b[j], phi))

    t = np.arange(3600) / 10
    best = t[np.argmin([fn(x) for x in t])]
    return -minimize_scalar(
        fn, bounds=(best - 0.2, best + 0.2), method="bounded", options={"xatol": 1e-9}
    ).fun


if __name__ == "__main__":
    print("joint", [(lat, joint(27, 13, lat)) for lat in [0, 20, phi, 25.32, 30]])
    print("deltaD", inv(Y)[0][[21, 23]], inv(Y)[1][[21, 23]])
    print("pair", sep(P[11], P[25]), sep(Y[11], Y[25]), "corr", rot("z", -0.7289890091))
    print("phase", a[27], b[27], ang(P)[0][27], ang(P)[1][27])
    for lat in [phi, 25.32]:
        for t in [499, 628, 1000, 1650, 2000]:
            g, h = ang(sky([91262, 26207], t))
            H = np.arccos(-np.tan(lat * r) * np.tan(h * r)) / r
            print(
                lat,
                t,
                4 * wrap(g[1] + H[1] - g[0] + H[0]),
                4 * wrap(g[1] - H[1] - g[0] - H[0]),
            )
