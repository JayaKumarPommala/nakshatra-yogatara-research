"""Śiśumāra pair durations and Galactic signs for the two star lists."""

from coordinates import D, P, V, ang, base, erfa, f, np, pred, r, sky, work

if __name__ == "__main__":
    for ids in (base, work):
        y = sky(ids)[:28]
        i = np.array([22, 23, 24, 25, 26, 27, 28, 1, 2, 3, 4, 5, 6, 7]) - 1
        j = np.arange(20, 6, -1)

        def duration(de):
            return 30 + np.arcsin(np.tan((23 + 1 / 6) * r) * np.tan(de * r)) / r / 3

        for z1 in [ang(pred(D[:28], V[:28] * 0))[1], ang(P[:28])[1], ang(y)[1]]:
            t = duration(z1)
            print("dur", np.median(abs(t[i] - t[j])))
        g = erfa.icrs2g(
            f.loc[ids[:28]].ra.values * 15 * r, f.loc[ids[:28]].dec.values * r
        )[1]
        print(
            "gal",
            sum(g[i] > 0),
            sum(g[j] > 0),
            sum((g[i] * g[j] < 0)[4:12]),
            np.round(g[i] / r, 1),
            np.round(g[j] / r, 1),
        )
    for decl in (
        ang(pred(D, 0 * V))[1],
        ang(P)[1],
        ang(sky(base))[1],
        ang(sky(work))[1],
    ):
        t = duration(decl)
        dif = abs(t[i] - t[j])
        print(
            "all, ribs, six",
            np.round(
                [
                    np.median(dif),
                    np.median(dif[4:12]),
                    np.median(np.r_[dif[:4], dif[12:]]),
                ],
                4,
            ),
        )
