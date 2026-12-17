"""Piecewise-linear jyā and its inverse on the 3.75 degree grid."""

from coordinates import D, P, V, ang, cos, np, r, rms, sep, sin, sky, sph, work, wrap

Y = sky(work)
J = np.array(
    [
        0,
        225,
        449,
        671,
        890,
        1105,
        1315,
        1520,
        1719,
        1910,
        2093,
        2267,
        2431,
        2585,
        2728,
        2859,
        2978,
        3084,
        3177,
        3256,
        3321,
        3372,
        3409,
        3431,
        3438,
    ]
)
grid = np.arange(25) * 3.75


def jya(a):
    x = wrap(a)
    return np.sign(x) * np.interp(90 - np.abs(90 - np.abs(x)), grid, J) / 3438


# Invert the linearly interpolated jyā using the common grid.
def invert_table(x):
    alpha, delta = ang(x)
    out = []
    for ra, dec in zip(alpha, delta):
        knots = 90 * np.floor(ra / 90) + grid
        A = jya(66) * jya(knots)
        B = jya(90 - knots)
        F = A * cos(ra * r) - B * sin(ra * r)
        root = None
        for k in range(24):
            if abs(F[k]) < 1e-14:
                root = knots[k]
            elif abs(F[k + 1]) < 1e-14:
                root = knots[k + 1]
            elif F[k] * F[k + 1] < 0:
                root = knots[k] - 3.75 * F[k] / (F[k + 1] - F[k])
            if root is not None:
                break
        assert root is not None
        assert jya(66) * jya(root) * sin(ra * r) + jya(90 - root) * cos(ra * r) > 0
        arg = jya(24) * jya(root)
        out.append(
            [root % 360, dec - np.sign(arg) * np.interp(abs(arg), J / 3438, grid)]
        )
    return np.array(out).T


def tabulated_positions():
    aa = np.arctan2(jya(66) * jya(D), jya(90 - D))
    bb = (
        np.sign(jya(D)) * np.interp(jya(24) * np.abs(jya(D)), J / 3438, grid) * r
        + V * r
    )
    return sph(aa, bb)


if __name__ == "__main__":
    jy = tabulated_positions()
    print("jya", sep(P, jy).max(), rms(sep(P, jy)), rms(sep(jy, Y)))
    print("refalt", np.round(ang(Y)[1][[13, 27]], 3))

    dj, vj = invert_table(jy)
    print("table inversion D, V", max(abs(wrap(dj - D))), max(abs(vj - V)))
