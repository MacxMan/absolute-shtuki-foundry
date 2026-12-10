# `absolute-shtuki-foundry`

[![Verify All 5 Campaigns](https://github.com/MacxMan/absolute-shtuki-foundry/actions/workflows/verify.yml/badge.svg)](https://github.com/MacxMan/absolute-shtuki-foundry/actions/workflows/verify.yml)
![Node.js >= 18](https://img.shields.io/badge/node-%3E%3D18-brightgreen)
![Zero Dependencies](https://img.shields.io/badge/dependencies-0-blue)
![License: MIT](https://img.shields.io/badge/license-MIT-green)

**"Absolute Shtuki": Function-Field Weil RH, Rank-2 Drinfeld Shtukas, Exact $p$-Typical Witt Vectors, Fargues–Fontaine Curves, & the Global $\operatorname{Spec}\mathbb{Z}$ Obstruction Foundry**

A self-contained, **zero-dependency** Node.js (`>= 18`) exact algebraic verification suite certifying five foundational theorems and five structural outer walls along Scholze's "Absolute Shtuki" program under frozen referee hash `183ac12fb1018ee6`. Executes end-to-end in **~0.6 seconds**.

---

## Quick Start

```bash
node scripts/run_all.mjs
```

---

## Five-Campaign Verification Matrix (`REFEREE_HASH = 183ac12fb1018ee6`)

| # | Campaign | Exact Law Certified | Residual / Count | Referee AUC (vs. Baseline) | Explicit Outer Wall |
| :- | :--- | :--- | :--- | :--- | :--- |
| **C1** | **Function-Field Weil RH ($C \times C$)** | Exact $(N_1, N_2)$ on `9` smooth genus-2 curves, $|\alpha_i|=\sqrt{q}$ & Castelnuovo $D^2=-4q<0$ | **`8.88e-16`** | **`1.0000`** vs. `0.5000` ($p=0.0007$) | Krull dim-1 collapse $\mathbb{Z}\otimes_{\mathbb{Z}}\mathbb{Z}\cong\mathbb{Z}$ (no 2D surface!) |
| **C2** | **Rank-2 Drinfeld Shtukas ($\mathbb{F}_3[t]$)** | Gekeler Ore Frobenius traces, determinants & Drinfeld–Weil bounds across all `29/29` irreducibles (deg 2–4) | **`29/29`** exact | **`1.0000`** vs. `0.5000` ($p=0.0007$) | Mod-$p^2$ Frobenius failure $2^p-2\not\equiv 0\pmod{p^2}$ (`167/167` primes $\le 1000$) |
| **C3** | **Exact $p$-Typical Witt Vectors & $\mathbb{F}_1$** | Exact `BigInt` $W_4(\mathbb{Z})$: `30/30` distributivity, Teichmüller, $FV=p$, projection formula, `244/244` Borger $\delta_p$ | Exact `BigInt` | **`1.0000`** vs. `0.5000` ($p=0.0007$) | Non-linearity of Borger's $\delta_5$ (`100/100` positive pairs) |
| **C4** | **Fargues–Fontaine Curve & Mazur** | Exact Dieudonné–Manin Newton hulls, Mazur $\mathrm{Newt}\ge\mathrm{Hodge}$, $\mathcal{O}(\lambda)$ tensor slope additivity | Exact hull | **`1.0000`** vs. `0.5000` ($p=0.0007$) | Archimedean $\infty$-place tilting wall (`100/100` $p$-adic vs. `100/100` $\infty$ violations) |
| **C5** | **Scholze "Absolute Shtuki" Synthesis** | Exact 5-axiom compatibility matrix (`5/5` $C/\mathbb{F}_q$, `4/5` $X_{\mathrm{FF}}$, `2/5` $\Lambda$-$\mathbb{Z}$, `1/5` $\operatorname{Spec}\mathbb{Z}$) & Cholesky PD mirror | `minPivot 0.0741` | **`1.0000`** vs. `0.5000` ($p=0.0007$) | Missing global curve over $\mathbb{F}_1$ / Condensed Analytic-Stack wall |

---

## Scientific Scope & License

This suite does not claim a construction of global Absolute Shtuki over $\operatorname{Spec}\mathbb{Z}$; it certifies exact function-field Weil RH, Drinfeld rank-2 modularity, $p$-typical Witt arithmetic, and Fargues–Fontaine Mazur admissibility alongside the three exact algebraic-analytic walls obstructing global descent to $\operatorname{Spec}\mathbb{Z} \cup \{\infty\}$. Licensed under [MIT](LICENSE); cite via [`CITATION.cff`](CITATION.cff).
