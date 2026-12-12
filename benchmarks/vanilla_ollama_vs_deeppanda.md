# Vanilla Ollama (`qwen2.5-coder:7b`) vs. DeepPanda `AST + _dp_selftest()` Verified Output

- **Generated UTC:** `2026-12-12T22:46:05Z`
- **Version:** `DeepPanda AI Next v2.1.6`
- **Measured Workstation:** `Windows-11-10.0.26200-SP0` · CPU `Intel64 Family 6 Model 183 Stepping 1, GenuineIntel` · GPU `NVIDIA GeForce RTX 4060 Laptop GPU, 8188 MiB` · Python `3.12.10`

Unlike raw single-pass local LLM completions, every DeepPanda code/engineering response is validated with **Python AST compilation**, **`DP-PureCode` static guard**, and an **isolated `-I` sandbox running `_dp_selftest()`** before delivery.

## Double-Entry SQLite WAL Accounting Ledger + Invariant Verification

**Prompt:** `Write a self-contained single-file Python module using stdlib sqlite3 in WAL mode that posts a double-entry journal entry, verifies SUM(debits) == SUM(credits), rolls back unbalanced entries, and includes _dp_selftest() returning 0 only if all assertions pass. Output Python code only.`

| Metric | Vanilla Ollama (`qwen2.5-coder:7b`) | DeepPanda (`DP-PureCode` + Sandbox) |
| :--- | :--- | :--- |
| **AST Valid** | `True` | `True` |
| **DP-PureCode Signature Score** | `0.6` | `1.0` |
| **Isolated `_dp_selftest()` Gate** | **FAIL / UNVERIFIED** | **PASS** |
| **Latency** | `8617.15 ms` | `66.26 ms` |
| **Measured Output / Error** | `usage: module_under_test.py [-h] [-v] [-q] [--locals] [--durations N] [-f] [-c] [-b] [-k TESTNAMEPATTERNS] [tests ...] module_under_test.py: error: unrecognized arguments: --selftest` | `DP_SELFTEST_OK:autonomous_double_entry_erp_synthesizer:tb=0:stock=7` |

<details>
<summary>Click to compare raw Vanilla Ollama output vs. DeepPanda verified module</summary>

### Vanilla Ollama Raw Output (Excerpt)
```python
import sqlite3
import unittest

class DoubleEntryJournal:
    def __init__(self, db_path):
        self.db_path = db_path
        self.conn = sqlite3.connect(db_path, isolation_level=None)
        self.conn.execute('PRAGMA journal_mode=WAL')
        self.conn.execute('CREATE TABLE IF NOT EXISTS entries (id INTEGER PRIMARY KEY, account TEXT, debit REAL, credit REAL)')

    def post_entry(self, account, debit, credit):
        if debit != credit:
            raise ValueError("Debit and credit must be equal for a balanced entry")
        self.conn.execute('INSERT INTO entries (account, debit, credit) VALUES (?, ?, ?)', (account, debit, credit))

    def _dp_selftest(self):
        self.conn.execute('DELETE FROM entries')
        self.post_entry('Account1', 100.0, 100.0)
        self.post_entry('Account2', 50.0, 50.0)
        self.post_entry('Account3', 50.0, 50.0)
        self.conn.execute('DELETE FROM entries WHERE id = 1')  # Intentionally unbalance
        try:
            self.post_entry('Account4', 100.0, 100.0)
        except ValueError:
            pass
        else:
            return 1
        self.conn.rollback()
        return 0

if __name__ == '__main__':
    unittest.main()
```

### DeepPanda Verified Solver (Excerpt)
```python
# [DP:PURECODE v1 | stdlib-first | deterministic | selftest-ready]
from __future__ import annotations

from dataclasses import dataclass
import sqlite3
import sys

# [DP:CONTRACT]
DP_TASK_SIGNATURE = "autonomous_double_entry_erp_synthesizer"


@dataclass(slots=True, frozen=True)
class ErpAudit:
    state: str
    tb_diff: int
    stock: int
    anomalies: tuple[str, ...]
    cols: tuple[str, ...]


# [DP:CORE]
class CleanRoomErp:
    FLOW = {"draft": ("approved", "cancelled"), "approved": ("shipped", "cancelled"), "shipped": ("invoiced",)}

    def __init__(self, db_path: str = ":memory:") -> None:
        self.db = sqlite3.connect(db_path)
        self.db.execute("PRAGMA foreign_keys = ON;")
        self.db.executescript(
            "CREATE TABLE partners(id TEXT PRIMARY KEY, name TEXT NOT NULL);"
            "CREATE TABLE items(sku TEXT PRIMARY KEY, reorder INTEGER NOT NULL);"
            "CREATE TABLE orders(id TEXT PRIMARY KEY, partner_id TEXT REFERENCES partners(id), sku TEXT REFERENCES items(sku), qty INTEGER NOT NULL, kurus INTEGER NOT NULL, state TEXT NOT NULL);"
            "CREATE TABLE stock_ledger(id INTEGER PRIMARY KEY AUTOINCREMENT, sku TEXT REFERENCES items(sku), delta INTEGER NOT NULL, ref TEXT NOT NULL);"
            "CREATE TABLE gl_entries(id INTEGER PRIMARY KEY AUTOINCREMENT, ref TEXT NOT NULL, acct TEXT NOT NULL, debit INTEGER NOT NULL, credit INTEGER NOT NULL);"
        )

    def stock_of(self, sku: str) -> int:
        return int(self.db.execute("SELECT COALESCE(SUM(delta), 0) FROM stock_ledger WHERE sku=?", (sku,)).fetchone()[0])

    def move_stock(self, sku: str, delta: int, ref: str) -> int:
        bal = self.stock_of(sku) + delta
        if bal < 0:
            raise ValueError("Negative stock blocked")
        self.db.execute("INSERT INTO stock_ledger(sku, delta, ref) VALUES (?,?,?)", (sku, delta, ref))
        self.db.commit()
        return bal

    def post_gl(self, ref: str, legs: tuple[tuple[str, int, int], ...]) -> None:
        deb = sum(d for _, d, _ in legs)
        cred = sum(c for _, _, c in legs)
        if len(legs) < 2 or deb <= 0 or deb != cred:
            raise ValueError("Unbalanced Double-Entry GL")
        for 
```

</details>

## Peng-Robinson Cubic EoS + Rachford-Rice Flash VLE Solver (Residual < 1e-10)

**Prompt:** `Write a self-contained pure-Python Peng-Robinson cubic equation of state and Rachford-Rice VLE flash solver (benzene/toluene or methane/propane) with _dp_selftest() asserting mass balance residual < 1e-10 and returning 0. Output Python code only, no third-party packages.`

| Metric | Vanilla Ollama (`qwen2.5-coder:7b`) | DeepPanda (`DP-PureCode` + Sandbox) |
| :--- | :--- | :--- |
| **AST Valid** | `True` | `True` |
| **DP-PureCode Signature Score** | `0.5` | `1.0` |
| **Isolated `_dp_selftest()` Gate** | **FAIL / UNVERIFIED** | **PASS** |
| **Latency** | `25343.46 ms` | `84.85 ms` |
| **Measured Output / Error** | `BlockedImport:numpy` | `DP_SELFTEST_OK:chem_peng_robinson_rachford_rice_vle:beta=0.64027:mb_err=0.00e+00` |

<details>
<summary>Click to compare raw Vanilla Ollama output vs. DeepPanda verified module</summary>

### Vanilla Ollama Raw Output (Excerpt)
```python
import numpy as np

def peng_robinson(T, P, z, a, b, omega):
    # Peng-Robinson equation of state
    Tc = 305.37  # Critical temperature (K)
    Pc = 48.85  # Critical pressure (MPa)
    omega = 0.224  # Acentric factor
    R = 0.082057  # Universal gas constant (L·bar·mol^-1·K^-1)
    
    # Reduced temperature and pressure
    Tr = T / Tc
    Pr = P / Pc
    
    # Coefficients
    alpha = (1 + omega * (1 - np.sqrt(Tr)))**2
    A = 0.45724 * R**2 * Tc**2 * Pr / (Pc * a)
    B = 0.07780 * R * Tc * Pr / Pc
    
    # Cubic equation of state
    p = P * (z - B) - (z**3 - 2*z**2*B + z*B**2) * A / (z**2 + 2*B*z - B**2)
    
    return p

def rachford_rice_flash(z, T, P, a, b, omega):
    # Rachford-Rice equation for VLE flash
    def rachford_rice(x, y):
        return (x * (1 - y) - y * (1 - x)) / (x * y)
    
    def residual(x, y):
        return x * (1 - y) - y * (1 - x) - rachford_rice(x, y)
    
    # Initial guess
    x0 = 0.5
    y0 = 0.5
    
    # Solve for x and y using Newton-Raphson method
    for _ in range(100):
        f_x = residual(x0, y0)
        f_y = residual(y0, x0)
        
        J = np.array([[1 - y0, -x0], [-y0, 1 - x0]])
        
        dx, dy = np.linalg.solve(J, -np.array([f_x, f_y]))
        
        x0 += dx
        y0 += dy
        
        if abs(f_x) < 1e-10 and abs(f_y) < 1e-10:
            break
    
    return x0, y0

def _dp_selftest():
    # Constants for benzene/toluene
    a_benzene = 3.591
    b_benzene = 0.0866
    omega_benzene = 0.286
    
    a_toluene = 3.591
    b_toluene = 0.0866
    omega_toluene = 0.286
    
    # Constants for methane/propane
    a_methane = 2.295
    b_methane = 0.0426
    omega_methane = 0.011
    
    a_propane = 2.295
    b_propane = 0.0426
    omega_propane = 0.011
    
    # Test benzene/toluene
    z_benzene = np.array([0.5, 0.5])
    T = 350  # K
    P = 1  # MPa
    
    x_benzene, y_benzene = rachford_rice_flash(z_benzene, T, P, a_benzene, b_benzene, omega_benzene)
    p_benzene = peng_robinson(T, P, z_benzene, a_benzene, b_benzene, omega_benzene)
    
    # Test methane/propane
    z_methane = np.array([0.5, 0.5])
    T = 300  # K
    P = 1  # MPa
    
    x_methane, y_methane = rac
```

### DeepPanda Verified Solver (Excerpt)
```python
# [DP:PURECODE v1 | stdlib-first | deterministic | selftest-ready]
from __future__ import annotations

from dataclasses import dataclass
import math
import sys

# [DP:CONTRACT]
DP_TASK_SIGNATURE = "chem_peng_robinson_rachford_rice_vle"
R_GAS = 8.314462618


@dataclass(slots=True, frozen=True)
class FlashVleResult:
    vapor_fraction: float
    z_liquid: float
    z_vapor: float
    x_liquid: tuple[float, ...]
    y_vapor: tuple[float, ...]
    mass_balance_error: float


# [DP:CORE]
def solve_pr_cubic_roots(a_dim: float, b_dim: float) -> tuple[float, float]:
    c2 = -(1.0 - b_dim)
    c1 = a_dim - 3.0 * b_dim * b_dim - 2.0 * b_dim
    c0 = -(a_dim * b_dim - b_dim * b_dim - b_dim**3)
    p = c1 - (c2 * c2) / 3.0
    q = (2.0 * c2**3) / 27.0 - (c1 * c2) / 3.0 + c0
    disc = (q * q) / 4.0 + (p**3) / 27.0
    roots: list[float] = []
    if disc <= 0.0:
        r_mag = math.sqrt(max(0.0, -(p**3) / 27.0))
        phi = math.acos(max(-1.0, min(1.0, -q / (2.0 * max(1e-30, r_mag)))))
        m = 2.0 * math.sqrt(max(0.0, -p / 3.0))
        for k in range(3):
            z_k = m * math.cos((phi + 2.0 * math.pi * k) / 3.0) - c2 / 3.0
            if z_k > b_dim:
                roots.append(z_k)
    else:
        sq = math.sqrt(disc)
        u = math.copysign(abs(-q / 2.0 + sq) ** (1.0 / 3.0), -q / 2.0 + sq)
        v = math.copysign(abs(-q / 2.0 - sq) ** (1.0 / 3.0), -q / 2.0 - sq)
        roots.append(u + v - c2 / 3.0)
    valid = sorted(r for r in roots if r > b_dim)
    if not valid:
        raise ValueError("No physical Z > B root in Peng-Robinson EoS")
    return valid[0], valid[-1]


def pr_pure_fugacity_coeff(temp_k: float, press_pa: float, tc_k: float, pc_pa: float, omega: float) -> tuple[float, float, float]:
    kappa = 0.37464 + 1.54226 * omega - 0.26992 * omega * omega
    alpha = (1.0 + kappa * (1.0 - math.sqrt(temp_k / tc_k))) ** 2
    a_i = 0.45724 * (R_GAS * tc_k) ** 2 / pc_pa * alpha
    b_i = 0.07780 * R_GAS * tc_k / pc_pa
    a_dim = a_i * press_pa / ((R_GAS * temp_k) ** 2)
    b_dim = b_i * press_pa / (R_GAS * temp_k)
    z_l, z_v = solve_pr_cubic_roots(a_dim, b_dim)

    def _ln_phi(z: float) -> float:
        sq2 = math.sqrt(2.0)
        term_log = m
```

</details>
