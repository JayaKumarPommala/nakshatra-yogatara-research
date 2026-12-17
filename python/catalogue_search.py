"""Search the complete external catalogue at two brightness limits."""

import hashlib
import sys
from pathlib import Path

import pandas as pd
from coordinates import P, sep, sky


def search(path):
    if (
        hashlib.sha256(path.read_bytes()).hexdigest()
        != "d9f69fd86bbf90a4e4d52b4c5c53eacfa6dfc0bfdef85bfd94f095e0bebe4ebd"
    ):
        raise ValueError("Expected HYG v4.1. See python/README.md for the checksum.")
    f = pd.read_csv(path, low_memory=False).dropna(subset=["hip"]).set_index("hip")
    for lim in [4.8, 6.5]:
        ids = f.index[f.mag <= lim].astype(int)
        X = sky(ids, catalogue=f)
        for k in [8, 11, 25]:
            gaps = sep(X, P[k])
            print("search", lim, len(ids), k + 1, ids[gaps.argmin()], gaps.min())


if __name__ == "__main__":
    search(Path(sys.argv[1] if len(sys.argv) > 1 else "hyg.csv"))
