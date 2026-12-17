"""Same-night relay geometry. Array axes are relay, delay, source and target."""

from coordinates import ang, base, cos, np, pred, r, sin, sky, work, wrap


def network(ids, cut=10):
    latitude = (23 + 1 / 6) * r
    a, b = ang(sky(ids[:28]))

    def half(h, dec):
        return (
            np.arccos(
                np.clip(
                    (sin(h * r) - sin(latitude) * sin(dec * r))
                    / (cos(latitude) * cos(dec * r)),
                    -1,
                    1,
                )
            )
            / r
        )

    H = half(cut, b)
    sol = np.arange(360.0)
    sa, sb = ang(pred(sol, np.zeros_like(sol)))
    dark = 180 - half(-18, sb)
    mid = sa + 180
    # Express continuous visibility in a single unwrapped night.
    x = wrap(a[None, :] - mid[:, None])[:, :, None] + np.array([-360, 0, 360])
    lo = np.maximum(-dark[:, None, None], x - H[None, :, None])
    hi = np.minimum(dark[:, None, None], x + H[None, :, None])

    # For every relay k, take intersections with each other star.
    rr = []
    for k in range(28):
        ls = []
        us = []
        for j in range(3):
            l = np.maximum(lo, lo[:, k, None, j, None])
            u = np.minimum(hi, hi[:, k, None, j, None])
            for h in range(3):
                if np.any(l[:, :, h] <= u[:, :, h]):
                    ls.append(l[:, :, h])
                    us.append(u[:, :, h])
        times = np.full((28, 28), np.inf)
        for l1, u1 in zip(ls, us):
            for l2, u2 in zip(ls, us):
                lower = np.maximum(6, l2[:, None, :] - u1[:, :, None])
                upper = u2[:, None, :] - l1[:, :, None]
                ok = (lower <= upper) & (l1 <= u1)[:, :, None] & (l2 <= u2)[:, None, :]
                times = np.minimum(times, np.min(np.where(ok, lower, np.inf), axis=0))
        times[k, :] = np.inf
        times[:, k] = np.inf
        np.fill_diagonal(times, np.inf)
        rr.append([times <= limit for limit in [30, 60, 120, 360]])
    return np.array(rr)


if __name__ == "__main__":
    for ids in (base, work):
        for cutoff in (5, 10, 15, 20):
            q = network(ids, cutoff)
            print(cutoff, q.any(0).sum((1, 2)))
            if cutoff == 20:
                print(q.sum((2, 3)))
