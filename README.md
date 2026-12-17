# Nakṣatra Atlas

**[Explore the live 3D Nakṣatra Atlas](https://pommala08.github.io/nakshatra-yogatara-research/)** · [Alternate site](https://nakshatra-yogatara-atlas.givingjuniper1.chatgpt.site)

**Which star represents each of the 28 lunar mansions?** A *nakṣatra* can name a whole group. Its *yogatārā* is the particular star selected to represent it. This project compares the descriptions in Sanskrit texts with the positions of stars in a reconstruction of the sky around 499 CE.

**[Download the interactive atlas](https://github.com/pommala08/nakshatra-yogatara-research/archive/refs/heads/main.zip)** · [Browse the 28 stars](research/03-catalogue.md) · [Run the Python experiments](python/README.md)

For offline use, extract the ZIP and open **`docs/index.html`** in a browser.

Drag the sphere, select a gold point and open **View star group**. Turn on **Show historical positions** to compare each candidate with the text.

## Start with the twins

<p><img src="docs/assets/twins.svg" alt="At J499, Pollux is east and south of Castor" width="390"></p>

For Punarvasu, the Sūrya Siddhānta calls for the eastern member. That points to **Pollux**. Its position is 0.36° from the reconstruction, compared with 4.98° for Castor. For other groups the directional rule and the closest match disagree. [See five worked examples](research/04-five-cases.md).

## Choose a path

| Question | Read |
|---|---|
| What do the texts actually say? | [Evidence](research/01-evidence.md) · [Shapes and selection rules](research/02-groups.md) |
| How was the sky measured? | [Coordinates and jyā](research/05-coordinates.md) · [Observing sphere](research/06-instrument.md) |
| What survives testing? | [Corrections and uncertainty](research/07-statistics.md) · [Transit and horizon tests](research/09-historical-tests.md) |
| How do the two halves of Śiśumāra fit? | [14 pairs and observation networks](research/08-shishumara.md) |
| Where are the numbers? | [32 readings](research/A-readings.md) · [28 relay scores](research/B-relays.md) · [CSV files](data/) |
| How can I check the sources? | [Bibliography and audit limits](research/C-sources.md) · [Appendix D](research/D-government.md) |

The catalogue includes Abhijit. Four additional stars serve as checks. The working identifications remain provisional, and the results do not establish a universal correction or a fixed zodiac origin.

[Website source](docs/) · [Data provenance and licence](data/README.md)

GitHub Pages serves the [`gh-pages` branch](https://github.com/pommala08/nakshatra-yogatara-research/tree/gh-pages). Push website changes to `docs/` on `main`. The [publishing workflow](.github/workflows/publish-pages.yml) mirrors that folder to the root of `gh-pages`, keeps `.nojekyll`, and ensures a Pages build is scheduled. Files removed from `docs/` are removed from the published site. Edit the source on `main` to avoid losing changes on the next sync.

[View publishing runs or retry a deployment](https://github.com/pommala08/nakshatra-yogatara-research/actions/workflows/publish-pages.yml) using **Run workflow** on `main`. The alternate site is hosted separately.
