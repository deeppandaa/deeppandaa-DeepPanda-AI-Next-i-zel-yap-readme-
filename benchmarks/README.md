# DeepPanda AI Next `v2.1.6` — Reproducible Raw Benchmark Logs & Proofs

- **Measured UTC:** `2026-12-12T22:46:05Z`
- **Hardware:** `Windows-11-10.0.26200-SP0` · `NVIDIA GeForce RTX 4060 Laptop GPU, 8188 MiB` · Python `3.12.10`
- **PhD Engineering Curriculum Solvers (`phd_engineering_curriculum.py`):** **`17/17` passed** isolated `-I` sandbox `_dp_selftest()`
- **11-Domain Enterprise Polymath Engines (`enterprise_polymath_curriculum.py`):** **`11/11` passed** isolated `-I` sandbox `_dp_selftest()`

## Files in This Folder
- [`vanilla_ollama_vs_deeppanda.md`](vanilla_ollama_vs_deeppanda.md) — Live side-by-side comparison of raw `qwen2.5-coder:7b` vs. DeepPanda `AST + _dp_selftest()` on this workstation ([JSON](vanilla_ollama_vs_deeppanda.json)).
- [`phd_solvers_raw.json`](phd_solvers_raw.json) — Verbatim prompts, timings (`ms`), AST signature scores, and `_dp_selftest()` stdout for every doctoral engineering solver.
- [`enterprise_domains_raw.json`](enterprise_domains_raw.json) — Verbatim prompts, timings (`ms`), AST scores, and stdout across all 11 enterprise engineering domains.

## PhD Engineering Solvers — Live Sandbox Results

| Solver ID | Discipline | AST | Signature | Sandbox `_dp_selftest()` | Time (ms) | Measured Stdout |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- |
| `math_supg_convection_diffusion_fem` | math_eng | `True` | `1.0` | **PASS** | `61.97` | `DP_SELFTEST_OK:math_supg_convection_diffusion_fem:Pe=50.0:err=7.105e-17` |
| `math_preconditioned_cg_krylov` | math_eng | `True` | `1.0` | **PASS** | `86.29` | `DP_SELFTEST_OK:math_preconditioned_cg_krylov:iters=16:res=4.26e-14` |
| `math_kkt_primal_dual_qp` | math_eng | `True` | `1.0` | **PASS** | `60.73` | `DP_SELFTEST_OK:math_kkt_primal_dual_qp:gap=3.65e-12:stat=2.22e-16` |
| `math_ito_kalman_joseph_filter` | math_eng | `True` | `1.0` | **PASS** | `61.46` | `DP_SELFTEST_OK:math_ito_kalman_joseph_filter:det=7.802e-05` |
| `chem_peng_robinson_rachford_rice_vle` | chem_eng | `True` | `1.0` | **PASS** | `62.7` | `DP_SELFTEST_OK:chem_peng_robinson_rachford_rice_vle:beta=0.64027:mb_err=0.00e+00` |
| `chem_stiff_robertson_implicit_kinetics` | chem_eng | `True` | `1.0` | **PASS** | `62.54` | `DP_SELFTEST_OK:chem_stiff_robertson_implicit_kinetics:steps=138:cons_err=2.22e-16` |
| `chem_exothermic_cstr_bifurcation_runaway` | chem_eng | `True` | `1.0` | **PASS** | `62.32` | `DP_SELFTEST_OK:chem_exothermic_cstr_bifurcation_runaway:T_saddle=352.31K:det=-2.806` |
| `chem_thiele_porous_catalyst_pellet` | chem_eng | `True` | `1.0` | **PASS** | `62.29` | `DP_SELFTEST_OK:chem_thiele_porous_catalyst_pellet:eta10=0.27001:err=6.25e-06` |
| `elec_spice_mna_damped_newton_diode` | elec_eng | `True` | `1.0` | **PASS** | `64.05` | `DP_SELFTEST_OK:elec_spice_mna_damped_newton_diode:iters=10:kcl=7.98e-13A` |
| `elec_rf_sparam_smith_l_matching` | elec_eng | `True` | `1.0` | **PASS** | `65.25` | `DP_SELFTEST_OK:elec_rf_sparam_smith_l_matching:K=1.588:gamma=1.59e-16` |
| `elec_opamp_bode_lead_compensation_buck` | elec_eng | `True` | `1.0` | **PASS** | `64.82` | `DP_SELFTEST_OK:elec_opamp_bode_lead_compensation_buck:PM=24.9->86.8deg` |
| `mech_cauchy_von_mises_ntu_thermo` | mech_eng | `True` | `1.0` | **PASS** | `61.2` | `DP_SELFTEST_OK:mech_cauchy_von_mises_ntu_thermo:vm=173.93MPa:eps=0.6667` |
| `ctrl_euler_lagrange_lqr_riccati` | ctrl_eng | `True` | `1.0` | **PASS** | `69.55` | `DP_SELFTEST_OK:ctrl_euler_lagrange_lqr_riccati:rho=0.8496:lyap=1.42e-13` |
| `civil_seismic_modal_newmark_dynamics` | civil_eng | `True` | `1.0` | **PASS** | `68.78` | `DP_SELFTEST_OK:civil_seismic_modal_newmark_dynamics:f1=3.28Hz:E_drift=1.33e-14` |
| `mat_fick_diffusion_griffith_fracture` | mat_eng | `True` | `1.0` | **PASS** | `71.22` | `DP_SELFTEST_OK:mat_fick_diffusion_griffith_fracture:err=8.90e-05:ac=3.79mm` |
| `power_newton_raphson_ac_loadflow` | power_eng | `True` | `1.0` | **PASS** | `60.78` | `DP_SELFTEST_OK:power_newton_raphson_ac_loadflow:iters=5:mis=4.22e-15` |
| `cs_erlang_queue_realtime_kripke` | cs_eng | `True` | `1.0` | **PASS** | `56.82` | `DP_SELFTEST_OK:cs_erlang_queue_realtime_kripke:U=0.942:EDF_miss=0` |

## 11 Enterprise Domains — Live Sandbox Results

| Domain ID | Unit | AST | Signature | Sandbox `_dp_selftest()` | Time (ms) | Measured Stdout |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- |
| `python_backend` | `ent_01_python_fastapi_cicd` | `True` | `1.0` | **PASS** | `75.55` | `DP_SELFTEST_OK:ent_01_python_fastapi_cicd:replay=True` |
| `dotnet_mssql` | `ent_02_dotnet_ef_tsql` | `True` | `1.0` | **PASS** | `58.17` | `DP_SELFTEST_OK:ent_02_dotnet_ef_tsql:rows=9:rv=2` |
| `db_vector_memory` | `ent_03_db_qdrant_redis_mapping` | `True` | `1.0` | **PASS** | `59.19` | `DP_SELFTEST_OK:ent_03_db_qdrant_redis_mapping:top=doc_exact_sku` |
| `dwh_bi_quality` | `ent_04_dwh_lakehouse_bi_dq` | `True` | `1.0` | **PASS** | `61.98` | `DP_SELFTEST_OK:ent_04_dwh_lakehouse_bi_dq:scd_rows=2:dq=0.5` |
| `ai_llm_rag_agents` | `ent_05_ai_sovereign_rag_system_one` | `True` | `1.0` | **PASS** | `64.44` | `DP_SELFTEST_OK:ent_05_ai_sovereign_rag_system_one:H=0.245239:ground=1.0` |
| `mlops_governance` | `ent_06_mlops_drift_governance` | `True` | `1.0` | **PASS** | `77.65` | `DP_SELFTEST_OK:ent_06_mlops_drift_governance:psi_ok=0.00069:psi_drift=1.163908` |
| `desktop_web_ui` | `ent_07_pyside6_nextjs_bilingual_ui` | `True` | `1.0` | **PASS** | `67.99` | `DP_SELFTEST_OK:ent_07_pyside6_nextjs_bilingual_ui:Sovereign-506M ready.` |
| `security_compliance` | `ent_08_security_vana1_kvkk_sbom` | `True` | `1.0` | **PASS** | `109.38` | `DP_SELFTEST_OK:ent_08_security_vana1_kvkk_sbom:chain_tip=ebba43c859e1` |
| `packaging_devops_cloud` | `ent_09_packaging_store_docker_cloud` | `True` | `1.0` | **PASS** | `66.95` | `DP_SELFTEST_OK:ent_09_packaging_store_docker_cloud:ver=2.1.4.0` |
| `industrial_field_ops` | `ent_10_industrial_scada_tig_atm` | `True` | `1.0` | **PASS** | `63.5` | `DP_SELFTEST_OK:ent_10_industrial_scada_tig_atm:OEE=0.894:Cpk=2.55:ATM_diff=0` |
| `erp_ba_product` | `ent_11_erp_sap_cbap_utm` | `True` | `1.0` | **PASS** | `59.84` | `DP_SELFTEST_OK:ent_11_erp_sap_cbap_utm:ROP=123:RTM=1.0:ROAS=4.74` |
