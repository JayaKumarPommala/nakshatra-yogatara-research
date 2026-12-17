"""All readings, alternate frames, epoch margins, longitude optimization and Wilson intervals."""

from coordinates import (
    D,
    P,
    V,
    ang,
    audit,
    base,
    erfa,
    inv,
    np,
    pred,
    r,
    rms,
    rot,
    sep,
    sky,
    work,
    wrap,
)
from scipy.optimize import minimize_scalar
from scipy.stats import binomtest

if __name__ == "__main__":
    Y, d, v, e, z, dd, vv, err = audit(work)
    print(np.column_stack((P, d, v, wrap(d - D), v - V, dd, vv, err)))
    eps = erfa.obl06(*erfa.epj2jd(499)) / r
    for ids in [base, work]:
        y = sky(ids) @ rot("x", eps - 24)
        d, v = inv(y)
        q = abs(v[:28]) - abs(V[:28])
        print(
            "old",
            d[[21, 23]],
            v[[21, 23]],
            "ardra",
            sep(P, y)[5],
            sum(q > 0),
            rms(sep(P[:28], y[:28])),
            np.argsort(np.abs(q))[-5:] + 1,
        )
        print(
            "q",
            np.round(q, 2),
            "sign",
            sum(q > 0),
            sum(np.sort(q * q)[-5:]) / sum(q * q),
        )
        print("other", abs(v[28:]) - abs(V[28:]))
        print("beta", np.round(ang(y @ rot("x", 24))[1][[8, 11, 25]], 3))
    for ids in (base, work):
        x = sky(ids)
        print(
            "matched floor",
            rms((ang(P @ rot("x", 24))[1] - ang(x @ rot("x", eps))[1])[:28]),
        )
        shift = wrap(ang(x)[0][27] - ang(P)[0][27])
        print(
            "phase trial",
            [(h, rms(sep(P, x @ rot("z", shift + h)))) for h in [-1, 0, 1]],
        )
    for t in [-1499, -999, -499, 1, 499, 628, 1000, 2026]:
        ra, dec = ang(sky([43813, 43234, 57565, 57632, 113881, 113963], t))
        print(
            "direction margins",
            t,
            np.round([ra[0] - ra[1], dec[2] - dec[3], dec[4] - dec[5]], 4),
        )
    for k in [8, 11, 25]:
        g = minimize_scalar(
            lambda d: sep(pred(d, V[k]), Y[k]),
            bounds=(D[k] - 35, D[k] + 35),
            method="bounded",
        )
        print("D only", k + 1, g.x, g.fun)
    for count in (11, 340, 1000):
        print(
            "Wilson", count, binomtest(count, 1000).proportion_ci(0.95, method="wilson")
        )
