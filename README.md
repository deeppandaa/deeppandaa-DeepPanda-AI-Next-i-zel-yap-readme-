# 🐼 DeepPanda AI Next (`v2.0.1`)

**Yerel-Öncelikli (*Local-First*) Otonom Yapay Zekâ, Yazılım Mühendisliği ve Endüstriyel Otomasyon Stüdyosu**  
*506.01M Sıfırdan Sovereign Cortex · 22.72M 2-Deneme Rüya Alt-Beyni (`12/12` `%100`) · 70 Kilitli Çekirdek Eklenti (`534` Eylem) · PID Dijital İkiz & SCADA · Biçimsel Doğrulama · CycloneDX SBOM & KVKK DLP*

---

> [!IMPORTANT]
> ### 🔒 Özel (Private) Kaynak Depo & Erişim Bilgilendirmesi
> **DeepPanda AI Next** projesinin kaynak kodları, sıfırdan eğitilmiş yerel sinir ağı ağırlıkları (`DeepPandaBrainCore`), ticari `VANA1` lisanslama altyapısı ve kurumsal güvenlik bileşenleri fikrî mülkiyet koruması kapsamında **özel (`Private`) ana depoda** muhafaza edilmektedir.
>
> **Bu herkese açık (`Public`) depo;** projenin güncel mimarisini, güvenlik sınırlarını, doğrulanmış modül envanterini ve sürüm yeteneklerini incelemek isteyen geliştiriciler, kurumlar ve iş ortakları için **resmî tanıtım ve 30 günlük deneme vitrini** olarak sunulmaktadır.
>
> - **Özel Depo / İş Birliği / Kurumsal Demo Talebi:** Kaynak depo erişimi, özel bağlantı daveti veya teknik değerlendirme talepleriniz için bu depoda bir **Issue** açabilir ya da doğrudan **[`@deeppandaa`](https://github.com/deeppandaa)** GitHub profili üzerinden iletişime geçebilirsiniz.
> - **Son Kullanıcı Dağıtımı:** Uygulama **Microsoft Store (`Store ID: 9ND83RZ2W84R`)**, **Windows Paket Yöneticisi (`WinGet`)** ve aşağıdaki **30 Günlük Ücretsiz Deneme Kurucusu (`DeepPanda-Trial-Setup.exe`)** üzerinden sunulmaktadır.
>
> *English Summary: Core source code, proprietary `506.01M` Sovereign Cortex weights, and `VANA1` cryptographic licensing tools are hosted in a private repository to protect intellectual property. This public repository serves as the official architectural overview and 30-day free trial showcase for **DeepPanda AI Next v2.0.1** (70 Locked Core Plugins · 534 Actions · 22.72M 2-Strike DreamSubcortex). For authorized repository access, partnership, or enterprise demo inquiries, please open an Issue here or reach out via [`@deeppandaa`](https://github.com/deeppandaa).*

---

> [!TIP]
> ### ⬇️ 30 Günlük Ücretsiz Deneme Sürümünü İndir (Windows 10/11 x64 · `v2.0.1`)
> Herhangi bir bulut hesabı veya yönetici yetkisi (`UAC`) gerekmeden **DeepPanda AI Next `v2.0.1`** masaüstü, Mühendislik Hub ve Web Studio ortamını kendi bilgisayarınızda **30 gün boyunca ücretsiz** deneyebilirsiniz:
>
> - 📦 **[`DeepPanda-Trial-Setup.exe` İndir (`17,9 MB` · Doğrudan İndirme)](https://github.com/deeppandaa/deeppandaa-DeepPanda-AI-Next-i-zel-yap-readme-/releases/download/v2.0.1/DeepPanda-Trial-Setup.exe)** · **[`SHA-256 Dosyası`](https://github.com/deeppandaa/deeppandaa-DeepPanda-AI-Next-i-zel-yap-readme-/releases/download/v2.0.1/DeepPanda-Trial-Setup.sha256)** · **[`Sürüm Sayfası (Releases)`](https://github.com/deeppandaa/deeppandaa-DeepPanda-AI-Next-i-zel-yap-readme-/releases/tag/v2.0.1)**
> - **SHA-256 Özeti:** `9317a4fdb51dc40b383d1444042baa54584b4b211e5742637ff0105c6f7a9026`
> - **Nasıl Çalışır?** Kurucu `%LOCALAPPDATA%\Programs\DeepPanda` altına kullanıcı modunda kurulur; ilk açılışta **Qt İlk Kurulum Sihirbazı** ve **30 günlük çevrimdışı deneme** otomatik başlar, süre sonunda uygulama içindeki **Lisans Merkezi** üzerinden `VANA1` anahtarınızla tam sürüme geçebilirsiniz *(derlenmiş müşteri bayt kodu içerir; kaynak kodları özel depodadır)*.

---

## 🚀 `v2.0.0` Büyük Sürüm Öne Çıkanları (`70` Kilitli Çekirdek Eklenti)

1. **`formal_verifier` & `chaos_resilience` — Biçimsel Doğrulama ve SRE Kaos/SLO Laboratuvarı:** PLC güvenlik kilitleri, emanet ödeme ve MFA durum makinelerinde **Kripke BFS güvenlik değişmezi ispatı**, karşı-örnek (*counterexample*) izi ve **Tarjan SCC deadlock/livelock** tespiti yapar; 3 durumlu Devre Kesici (`CLOSED`/`OPEN`/`HALF_OPEN`) SVG zaman çizelgesi, Full-Jitter fırtına azaltımı ve Google SRE `1s`/`6s`/`72s` SLO hata bütçesini simüle eder.
2. **`privacy_dlp` & `sbom_compliance` — Sağlama Toplamlı KVKK/GDPR DLP, CycloneDX 1.5 SBOM & AB CRA:** **TC Kimlik No (Mod-10)**, **TR IBAN (ISO-7064 Mod-97)** ve **Kredi Kartı (Luhn)** matematiksel sağlama toplamlarıyla sıfır yanlış-pozitifli kişisel veri maskeleme, $k$-Anonimlik / $l$-Çeşitlilik analizi, **CycloneDX 1.5 SBOM**, Damerau-Levenshtein typosquatting taraması ve **AB Siber Dayanıklılık Yasası (CRA)** sertifikası üretir.
3. **`iac_shield` & `api_forge` — CIS/SLSA IaC Kalkanı ve OpenAPI 3.1 Çok Dilli SDK Forge:** `Dockerfile`, `docker-compose.yml`, Kubernetes (`Restricted PSS`) ve GitHub Actions iş akışlarında komut enjeksiyonunu denetleyip `100/100` CIS sıkılaştırılmış manifest üretir; OWASP API Top 10 sertleştirmeli **OpenAPI 3.1.0** sözleşmesi ve **Python (`httpx`) / TypeScript / C#** istemci SDK'ları sentezler.
4. **`digital_twin_sim` & `scada_studio` — Endüstriyel PID Dijital İkiz, ISO 10816-3 RUL & Canlı NAMUR NE43:** FOPDT prosesleri için **SIMC / Ziegler-Nichols** otomatik PID kazançları (SVG adım yanıtı), **ISO 10816-3** rulman (`1X`/`2X`/`BPFO`) spektral tanısı, **Kalan Faydalı Ömür (RUL)** ve 4–20 mA NAMUR NE43 canlı SCADA simülasyonu sunar.
5. **`edge_export`, `finops_observatory` & Otonom Mühendis:** 5 farklı donanım (`RTX 4060 8GB`, `RTX 4090`, `Jetson Orin Nano`, `Apple M3`, `CPU AVX2`) için GQA KV-Cache + GGUF VRAM matrisi, Yerel GPU elektriği vs Bulut API USD FinOps ROI hesabı, çevrimdışı `Vision-to-UI` (`PySide6`/`HTML5`/`Tkinter`) ve `unittest` Traceback tabanlı kendi kendini onaran otonom mühendis içerir.

---

## 📊 Doğrulanmış Sistem Göstergeleri (`v2.0.0`)

| Katman | Doğrulanmış Teknik Durum |
| :--- | :--- |
| **Yönetici Yerel Sinir Ağı (`sovereign_500m`)** | **506.010.880 parametre** · ByteLevel BPE (`vocab=8192`) · `28` katman · `d_model=1280` · `20Q:4KV` (5:1 GQA) · `RoPE` · `SwiGLU` · `BF16` (~`985 MB` VRAM) |
| **İzole Rüya Alt-Beyni & Otonom Mühendis** | **`22,72M` `sovereign_pro` (`8` katmanlı) `DreamSubcortex`** (2-deneme hata eskalasyonuyla eksiklere özel GPU eğitimi, **`12/12` `%100` insan sınavı**) + `unittest` Traceback tabanlı otonom mühendis |
| **Kilitli Eklenti & Eylem Envanteri** | **70 kilitli çekirdek eklenti (`_protected_ids`) · 534 eylem** (`PluginGateway` RBAC + kiracı izolasyonu) |
| **Masaüstü (Qt) & Web Mühendislik Hub** | **54 araç grubu · 404 etkileşimli form** · **28 Katalog kartı** · Web **`/engineering-hub.html` (8 Stüdyo)** + **`/pe-lab.html`** · **256 grup sayfalı** `ChatAgent` |
| **Endüstriyel Otomasyon & Biçimsel İspat** | Canlı **NAMUR NE43 SVG** SCADA, IEC 61131-3 PLC, **SIMC PID Dijital İkiz**, **ISO 10816-3 + RUL**, **Kripke BFS & Tarjan SCC** durum makinesi ispatı |
| **DevSecOps, Tedarik Zinciri & KVKK DLP** | **CycloneDX 1.5 SBOM**, **AB CRA**, **CIS/SLSA IaC Kalkanı**, **OpenAPI 3.1 + OWASP SDK Forge**, sağlama toplamlı **TCKN/IBAN/Luhn KVKK DLP** ve **$k$-Anonimlik** |
| **Otomatik Kalite & Güvenlik Kapıları** | **910+ Python/Qt testi** (`0` hata) · `diagnostics.scan` **0 hata / 0 uyarı** · Bandit **0 HIGH** · `pip-audit` **0 açık** · GitHub Actions CI **3/3 ✓** |
| **Dağıtım & Lisanslama** | **Microsoft Store (`.msix` — `9ND83RZ2W84R`)** · **WinGet (`DeepPanda.DeepPandaAI`)** · Ed25519 oto-güncelleyici · `DeepPanda-Trial-Setup.exe` · Çevrimdışı **`VANA1`** lisanslama |

---

## 🏗️ Yüksek Seviyeli Sistem Mimarisi (`v2.0.0`)

```mermaid
flowchart TD
    User["Kullanıcı (Windows 10/11)"] --> Qt["PySide6 Qt Kontrol Merkezi (403 Form · 28 Katalog · Kurulum Sihirbazı)"]
    User --> Web["Web Studio, Mühendislik Hub v2.0 ve PE Lab (127.0.0.1 Loopback)"]

    Qt --> API["FastAPI Çekirdeği ve /v1 OpenAI Köprüsü (CSRF · RBAC · Kiracı İzolasyonu)"]
    Web --> API

    API --> Cortex["DeepPanda Sovereign Cortex 506.01M (28L GQA · RoPE · SwiGLU · BF16)"]
    Cortex <-->|"5-Görev Sorgu ve Öğretmenlik"| Dream["İzole DreamSubcortex 13.77M (Boşta Uyku Konsolidasyonu)"]
    Cortex --> AutoEng["Otonom Mühendis ve Biçimsel Doğrulayıcı (Kripke BFS · Tarjan SCC · unittest)"]

    API --> Gateway["Kilitli PluginGateway (70 Çekirdek Eklenti · 533 Eylem)"]
    Gateway --> Industrial["SCADA NAMUR NE43, PID Dijital İkiz, ISO 10816-3 ve RUL"]
    Gateway --> DevSecOps["CycloneDX SBOM, AB CRA, CIS/SLSA IaC Kalkanı ve OpenAPI 3.1 Forge"]
    Gateway --> PrivacySRE["KVKK Checksum DLP, k-Anonimlik, SRE Kaos/SLO ve Edge GGUF Planlayıcı"]
    Gateway --> SecLab["Binary, YARA, Clean-Room, Vision-to-UI ve AI FinOps Gözlemevi"]
```

---

## 🧩 70 Kilitli Eklenti Ekosistemi (Özet Yetenek Matrisi)

| Kategori | Başlıca Modüller | Ne Sağlar? |
| :--- | :--- | :--- |
| **1. Sovereign AI, Edge GGUF & FinOps** | `deeppanda_native_brain`, `edge_export`, `finops_observatory`, `lora_studio`, `ktransformers` | `506.01M` yerel GPU çıkarımı, `13.77M` rüya konsolidasyonu, kendi kendini onaran mühendis, 5 donanımlı GGUF KV-Cache VRAM matrisi + Modelfile, Yerel/Bulut FinOps ROI ve QLoRA stüdyosu |
| **2. Biçimsel Doğrulama & SRE Kaos/SLO** | `formal_verifier`, `chaos_resilience`, `poc_lab`, `evaluation` | Kripke BFS güvenlik değişmezi ve karşı-örnek izi, Tarjan SCC deadlock/livelock tespiti, Python AST sözleşme denetimi, 3 durumlu Devre Kesici SVG çizelgesi ve Google SRE SLO yanma hızı |
| **3. DevSecOps, SBOM, IaC & API Forge** | `sbom_compliance`, `iac_shield`, `api_forge`, `diagnostics`, `repair_capsules` | CycloneDX 1.5 SBOM, SPDX Copyleft & typosquatting taraması, AB CRA sertifikası, CIS Docker/K8s/SLSA IaC kalkanı, OpenAPI 3.1 + OWASP SDK Forge ve `HMAC-SHA256` onarım kapsülleri |
| **4. KVKK / GDPR DLP & Siber Güvenlik** | `privacy_dlp`, `binary_analysis`, `redteam_eval` | Mod-10 TCKN, Mod-97 TR IBAN ve Luhn sağlama toplamlı kişisel veri maskeleme, $k$-Anonimlik, PE/ELF/Mach-O tersine mühendislik, YARA tarayıcısı, Clean-Room klonlama ve Red-Team testi |
| **5. Endüstriyel Otomasyon & Dijital İkiz** | `scada_studio`, `digital_twin_sim`, `arc_lan` | Canlı NAMUR NE43 4–20 mA SVG simülatörü, IEC 61131-3 / STM32 / ESP32 / Opta üretimi, SIMC/Ziegler-Nichols PID otomatik ayarlama, ISO 10816-3 rulman FFT ve RUL kestirimci bakım |
| **6. Multimodal UI, Ses & `.exe` Fabrikası** | `media`, `speech`, `windows_host`, `venture_factory`, `workspace`, `self_evolution` | Çevrimdışı `Vision-to-UI` (`PySide6`/`HTML5`/`Tkinter`), yerel SAPI/Piper `.wav` TTS, çok dosyalı proje + tek geçişte `--onefile` `.exe` derleme ve canlı eklenti sentezi |
| **7. Hibrit Konsey, Bellek & Ticari Altyapı** | `multi_agent`, `agentic_core`, `memory`, `windows_watchdog`, `licensing`, `saas_platform`, `updater` | 5 aşamalı hibrit konsey, Qdrant (`768d`) bellek, süreç onaran Watchdog, Ed25519 oto-güncelleyici, çevrimdışı `VANA1` lisanslama, JWT SaaS ve e-ticaret otomasyonu |

---

## 🛡️ Güvenlik ve Gizlilik İlkeleri

- **Varsayılan `%100` Yerel Sınır (`127.0.0.1`):** API, Web Studio, Mühendislik Hub ve veritabanı servisleri yalnızca yerel geri döngü (*loopback*) arayüzünde açılır; açık bulut onayı verilmedikçe hiçbir dosya veya araç bağlamı dış ağa çıkmaz ve bulut öncesi `privacy_dlp` ile maskelenebilir.
- **Zorunlu İnsan Onayı (*Human-in-the-Loop*):** Dosya yazma, silme, komut yürütme, paket kurma, rapor/SBOM dışa aktarma, güncelleme sahneleme ve haricî MCP çağrılarının tamamı **SHA-256 özetli diff önizlemesi ve tek kullanımlık kullanıcı onayı** gerektirir; hiçbir model kendi kendine onay veremez.
- **Kilitli Çekirdek ve Konteyner Sıkılaştırması:** `70` çekirdek eklenti çalışma zamanında ezilemez (`422`); Docker profilinde servisler `non-root` (`10001:10001`), salt-okunur kök dosya sistemi (`read_only: true`), `cap_drop: [ALL]` ve `no-new-privileges` ilkeleriyle çalışır.
- **Şifreli Yedekleme:** Yerel çalışma verileri çevrimiçi SQLite WAL kopyası + `PBKDF2-HMAC-SHA256` (`600.000` iterasyon) + `AES-256-GCM` ile `.dpbak` arşivleri halinde yedeklenir.

---

## 📬 Erişim, Dağıtım ve İletişim

| Kanal | Bilgi |
| :--- | :--- |
| **30 Günlük Ücretsiz Deneme (`.exe`)** | **[`DeepPanda-Trial-Setup.exe` İndir (`v2.0.1` · `17,9 MB`)](https://github.com/deeppandaa/deeppandaa-DeepPanda-AI-Next-i-zel-yap-readme-/releases/download/v2.0.1/DeepPanda-Trial-Setup.exe)** · [`SHA-256`](https://github.com/deeppandaa/deeppandaa-DeepPanda-AI-Next-i-zel-yap-readme-/releases/download/v2.0.1/DeepPanda-Trial-Setup.sha256) |
| **Microsoft Store** | `DeepPanda AI` (`Store ID: 9ND83RZ2W84R`) |
| **WinGet Kurulumu** | `winget install DeepPanda.DeepPandaAI` |
| **Özel Kaynak Depo Erişimi** | İş birliği, teknik denetim veya özel bağlantı yetkisi için bu depoda **Issue** açabilir ya da **[`@deeppandaa`](https://github.com/deeppandaa)** üzerinden iletişime geçebilirsiniz. |

---

<div align="center">
  <sub>© 2026 DeepPanda AI · Tüm hakları saklıdır. Kaynak kodları ve <code>DeepPandaBrainCore</code> model ağırlıkları özel depoda korunmaktadır.</sub>
</div>
