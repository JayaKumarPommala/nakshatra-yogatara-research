"""Leave-one-out V adjustments, 128 candidate subsets and the 36-case instrument grid."""

from itertools import product

from coordinates import (
    D,
    P,
    V,
    base,
    f,
    inv,
    norm,
    np,
    pred,
    r,
    rms,
    sep,
    sky,
    work,
)
from scipy.spatial.transform import Rotation

Y = sky(work)

if __name__ == "__main__":
    print("cycle", np.round(17416 / np.array([491400, 120026, 91738]) * 100, 4))
    for ids in (base, work):
        x = sky(ids)
        d, v = inv(x)
        for k in [28, 32]:

            def score(i, m):
                mask = np.arange(k) != i
                A = V[:k][mask]
                B = v[:k][mask]
                if m == 0:
                    return V[i]
                if m == 1:
                    return V[i] + (B - A).mean()
                if m == 2:
                    return V[i] * (A @ B) / (A @ A)
                if m == 3:
                    return V[i] + np.sign(V[i]) * np.mean(np.abs(B) - np.abs(A))

            print(
                k,
                [
                    round(
                        float(
                            rms(
                                sep(
                                    pred(
                                        D[:k], np.array([score(i, m) for i in range(k)])
                                    ),
                                    x[:k],
                                )
                            )
                        ),
                        4,
                    )
                    for m in range(4)
                ],
            )
            print(
                "sign nonzero",
                sum(abs(v[:k]) > abs(V[:k])),
                (
                    (np.sort((v[:k] - V[:k]) ** 2)[-5:]).sum()
                    / sum((v[:k] - V[:k]) ** 2)
                ),
            )
    # Exact 2**7 switch space. Independent common alignment error and quantization of the readings.
    other = work.copy()
    for j, id in [
        (4, 25930),
        (5, 31681),
        (8, 43109),
        (18, 85696),
        (21, 93194),
        (23, 101958),
        (26, 1067),
    ]:
        other[j] = id
    print(f.loc[other].bf.values)
    altset = sky(other)
    ii = np.flatnonzero(np.array(work) != other)
    M = np.array(list(product([False, True], repeat=7)))
    allx = np.repeat(Y[None, :, :], 128, axis=0)
    allx[:, ii, :] = np.where(M[:, :, None], altset[None, ii, :], Y[None, ii, :])
    print("128range", rms(sep(P, allx)).min(), rms(sep(P, allx)).max())
    rng = np.random.default_rng(499628)
    N = 4096
    q = rng.random((N, 7))
    ax = norm(rng.normal(size=(N, 3)))
    am = rng.uniform(0, 1, N)
    for prob in (0.5, 0.8, 1.0):
        for lim in (0.25, 0.5, 1.0):
            sel = (q > prob) @ (1 << np.arange(6, -1, -1))
            R = Rotation.from_rotvec(ax * (am * lim * r)[:, None]).as_matrix()
            obs = allx[sel] @ R.transpose(0, 2, 1)
            di, vi = inv(obs)
            vals = []
            for step in [1 / 6, 0.5, 1.0, 2.0]:
                est = pred(np.rint(di / step) * step, np.rint(vi / step) * step)
                vals.append(round(float(np.median(rms(sep(est, P)))), 3))
            print("mc", prob, lim, *vals)
