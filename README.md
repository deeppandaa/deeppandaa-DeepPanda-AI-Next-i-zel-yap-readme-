# 🐼 DeepPanda AI Next (`v2.1.0`)

**Yerel-Öncelikli (*Local-First*) Otonom Yapay Zekâ, Yazılım Mühendisliği ve Endüstriyel Otomasyon Stüdyosu**  
*506.01M Sıfırdan Sovereign Cortex · `System-One` 0-Token Olasılık Kapısı & 64-Uzman Haritası · Heterojen Çift-GPU (NVIDIA RTX + Intel iGPU 47.7 GB Havuz) · 22.72M Rüya Alt-Beyni (`12/12` `%100`) · 70 Kilitli Çekirdek Eklenti (`542` Eylem) · PID Dijital İkiz & SCADA · Biçimsel Doğrulama · CycloneDX SBOM & KVKK DLP*

[![Microsoft Store'dan İndir](https://img.shields.io/badge/Microsoft_Store-Yayında_(9ND83RZ2W84R)-0078D4?style=for-the-badge&logo=microsoft)](https://apps.microsoft.com/detail/9ND83RZ2W84R)
[![Son Beta / Deneme Sürümü](https://img.shields.io/badge/Beta_%26_30_Gün_Deneme-v2.1.0_(Windows_x64)-0284c7?style=for-the-badge&logo=windows)](https://github.com/deeppandaa/deeppandaa-DeepPanda-AI-Next-i-zel-yap-readme-/releases/tag/v2.1.0)

---

> [!IMPORTANT]
> ### 🔒 Özel (Private) Kaynak Depo, Resmî Dokümantasyon & Beta Kanalı
> **DeepPanda AI Next** projesinin kaynak kodları, sıfırdan eğitilmiş yerel sinir ağı ağırlıkları (`DeepPandaBrainCore`), ticari `VANA1` lisanslama altyapısı ve kurumsal güvenlik bileşenleri fikrî mülkiyet koruması kapsamında **özel (`Private`) ana depoda** muhafaza edilmektedir.
>
> **Bu herkese açık (`Public`) depo;** Microsoft Store kullanıcıları, geliştiriciler ve kurumlar için **ayrıntılı teknik mimari kılavuzu, erken erişim / Beta derlemeleri ve 30 günlük ücretsiz deneme merkezi** olarak sunulmaktadır.
>
> - 🛍️ **Resmî Microsoft Store Sayfası (Kararlı Sürüm):** **[`DeepPanda AI — Microsoft Store (9ND83RZ2W84R)`](https://apps.microsoft.com/detail/9ND83RZ2W84R)**
> - 🧪 **Erken Erişim Beta & 30 Günlük Deneme:** Mağaza sertifikasyon sürecini beklemeden en yeni özellikleri denemek için aşağıdaki **`v2.1.0` Kurulum Paketini (`DeepPanda-Trial-Setup.exe`)** indirebilirsiniz.
> - 🤝 **Özel Depo / İş Birliği / Kurumsal Demo Talebi:** Kaynak depo erişimi veya kurumsal entegrasyon talepleriniz için bu depoda bir **Issue** açabilir ya da doğrudan **[`@deeppandaa`](https://github.com/deeppandaa)** GitHub profili üzerinden iletişime geçebilirsiniz.
>
> *English Summary: Core source code, proprietary `506.01M` Sovereign Cortex weights, and `VANA1` cryptographic licensing tools are hosted in a private repository to protect intellectual property. This public repository serves as the official in-depth technical documentation hub, Beta release channel, and 30-day free trial showcase for **DeepPanda AI Next v2.1.0** (also available on the **[Microsoft Store — 9ND83RZ2W84R](https://apps.microsoft.com/detail/9ND83RZ2W84R)**).*

---

> [!TIP]
> ### ⬇️ Beta & 30 Günlük Ücretsiz Deneme Sürümünü İndir (Windows 10/11 x64 · `v2.1.0`)
> Herhangi bir bulut hesabı veya yönetici yetkisi (`UAC`) gerekmeden **DeepPanda AI Next `v2.1.0`** masaüstü, 10 stüdyolu Mühendislik Hub, `System-One` olasılıksal karar kapısı, Heterojen Çift-GPU (`RTX + Intel iGPU`) ve Web Studio ortamını kendi bilgisayarınızda **30 gün boyunca ücretsiz** deneyebilirsiniz:
>
> - 📦 **[`DeepPanda-Trial-Setup.exe` İndir (`18,0 MB` · Doğrudan İndirme)](https://github.com/deeppandaa/deeppandaa-DeepPanda-AI-Next-i-zel-yap-readme-/releases/download/v2.1.0/DeepPanda-Trial-Setup.exe)** · **[`SHA-256 Dosyası`](https://github.com/deeppandaa/deeppandaa-DeepPanda-AI-Next-i-zel-yap-readme-/releases/download/v2.1.0/DeepPanda-Trial-Setup.sha256)** · **[`Tüm Beta & Deneme Sürümleri (Releases)`](https://github.com/deeppandaa/deeppandaa-DeepPanda-AI-Next-i-zel-yap-readme-/releases)**
> - **SHA-256 Özeti:** `d4624f0ef82dc68e3a5d72c88c1769f40960143350edd9d121ca738166657593`
> - **Nasıl Çalışır?** Kurucu `%LOCALAPPDATA%\Programs\DeepPanda` altına kullanıcı modunda kurulur; ilk açılışta **Qt İlk Kurulum Sihirbazı** ve **30 günlük çevrimdışı deneme** otomatik başlar, süre sonunda uygulama içindeki **Lisans Merkezi** üzerinden `VANA1` anahtarınızla tam sürüme geçebilirsiniz *(derlenmiş müşteri bayt kodu içerir; kaynak kodları özel depodadır)*.

---

## ⚡ `v2.1.0` Yenilikleri — `System-One` Olasılık Kapısı, 64-Uzman Haritası & Heterojen Çift-GPU

1. **`System-One` Sıfır-Üretimli Olasılıksal Karar Kapısı & Öğrenen 64-Uzman Haritası (`v2.1.0`):** `POST /v1/systemone` ve `deeppanda_native_brain.system_one_decide` ile kod incelemesi, SCADA arızası, güvenlik bulgusu ve sürüm kapısı kararlarını **`0` token üreterek** tek ileri geçişte (`openvino:GPU.0` + PMI olasılık kalibrasyonu) değerlendirir; `%100` şema garantisiyle kesin olasılık dağılımı ($\sum p_i = 1.0$), normalize Shannon entropisi ve güven skoru döndürür. Eşzamanlı olarak `8 Katman × 8 Uzman` (`64` hücre) ateşleme haritasını öğrenerek blokları **3 katmanlı bellek hiyerarşisine** (`16 Sıcak VRAM` → `32 Ilık 47.7 GB iGPU` → `16 Soğuk NVMe`) yerleştirir, 1-katman-ileri **Router-Lookahead Ön-Okuma** isabetini izler ve 10 stüdyolu `/engineering-hub.html` üzerinde canlı SVG olarak görselleştirir.
2. **Heterojen Çift-GPU & Paylaşılan GPU Belleği Yardımcı İşlemci Motoru (`v2.0.2`):** Boşta duran Intel dahili GPU (`UHD / Iris Xe / Arc iGPU` + Windows WDDM Paylaşılan GPU Belleği) **OpenVINO `GPU.0` FP16 Native IR + `.blob` (`153 ms` hızlı yükleme) + Statik KV-Cache** ile yardımcı yapay zeka işlemcisi olarak çalışır! `22.72M` `DreamSubcortex` çıkarımı (`~185 ms`), **`768-D` RAG Vektör Arama (`intel-igpu-embed:768`)** ve **Intel QuickSync (`av1_qsv`/`hevc_qsv`/`h264_qsv`)** donanım video işleme haricî NVIDIA RTX ekran kartından **`0.0 MB` VRAM** harcar; `30B–70B` dev modeller için `CUDA0,Vulkan0` katman bölme planı ve **Intel XTU `-HX` Silikon Danışmanı** sunar.
3. **`formal_verifier` & `chaos_resilience` — Biçimsel Doğrulama ve SRE Kaos/SLO Laboratuvarı:** PLC güvenlik kilitleri, emanet ödeme ve MFA durum makinelerinde **Kripke BFS güvenlik değişmezi ispatı**, karşı-örnek (*counterexample*) izi ve **Tarjan SCC deadlock/livelock** tespiti yapar; 3 durumlu Devre Kesici (`CLOSED`/`OPEN`/`HALF_OPEN`) SVG zaman çizelgesi, Full-Jitter fırtına azaltımı ve Google SRE `1s`/`6s`/`72s` SLO hata bütçesini simüle eder.
4. **`privacy_dlp` & `sbom_compliance` — Sağlama Toplamlı KVKK/GDPR DLP, CycloneDX 1.5 SBOM & AB CRA:** **TC Kimlik No (Mod-10)**, **TR IBAN (ISO-7064 Mod-97)** ve **Kredi Kartı (Luhn)** matematiksel sağlama toplamlarıyla sıfır yanlış-pozitifli kişisel veri maskeleme, $k$-Anonimlik / $l$-Çeşitlilik analizi, **CycloneDX 1.5 SBOM**, Damerau-Levenshtein typosquatting taraması ve **AB Siber Dayanıklılık Yasası (CRA)** sertifikası üretir.
5. **`iac_shield` & `api_forge` — CIS/SLSA IaC Kalkanı ve OpenAPI 3.1 Çok Dilli SDK Forge:** `Dockerfile`, `docker-compose.yml`, Kubernetes (`Restricted PSS`) ve GitHub Actions iş akışlarında komut enjeksiyonunu denetleyip `100/100` CIS sıkılaştırılmış manifest üretir; OWASP API Top 10 sertleştirmeli **OpenAPI 3.1.0** sözleşmesi ve **Python (`httpx`) / TypeScript / C#** istemci SDK'ları sentezler.
6. **`digital_twin_sim` & `scada_studio` — Endüstriyel PID Dijital İkiz, ISO 10816-3 RUL & Canlı NAMUR NE43:** FOPDT prosesleri için **SIMC / Ziegler-Nichols** otomatik PID kazançları (SVG adım yanıtı), **ISO 10816-3** rulman (`1X`/`2X`/`BPFO`) spektral tanısı, **Kalan Faydalı Ömür (RUL)** ve 4–20 mA NAMUR NE43 canlı SCADA simülasyonu sunar.

---

## 📊 Doğrulanmış Sistem Göstergeleri (`v2.1.0`)

| Katman | Doğrulanmış Teknik Durum |
| :--- | :--- |
| **Yönetici Yerel Sinir Ağı (`sovereign_500m`)** | **506.010.880 parametre** · ByteLevel BPE (`vocab=8192`) · `28` katman · `d_model=1280` · `20Q:4KV` (5:1 GQA) · `RoPE` · `SwiGLU` · `BF16` (~`985 MB` VRAM) |
| **`System-One` & Heterojen Çift-GPU** | **`System-One` 0-Token Olasılık Kapısı (`/v1/systemone`)** · **64-Hücreli Öğrenen Uzman Atlası + Router-Lookahead** · **`22,72M` `DreamSubcortex`** (`openvino:GPU.0` FP16 `.blob`, **`0 MB` dGPU VRAM**) + `768-D` iGPU Vektör Arama + QuickSync |
| **Kilitli Eklenti & Eylem Envanteri** | **70 kilitli çekirdek eklenti (`_protected_ids`) · 542 eylem** (`PluginGateway` RBAC + kiracı izolasyonu) |
| **Masaüstü (Qt) & Web Mühendislik Hub** | **54 araç grubu · 404 etkileşimli form** · **28 Katalog kartı** · Web **`/engineering-hub.html` (10 Stüdyo)** + **`/pe-lab.html`** · **256 grup sayfalı** `ChatAgent` |
| **Endüstriyel Otomasyon & Biçimsel İspat** | Canlı **NAMUR NE43 SVG** SCADA, IEC 61131-3 PLC, **SIMC PID Dijital İkiz**, **ISO 10816-3 + RUL**, **Kripke BFS & Tarjan SCC** durum makinesi ispatı |
| **DevSecOps, Tedarik Zinciri & KVKK DLP** | **CycloneDX 1.5 SBOM**, **AB CRA**, **CIS/SLSA IaC Kalkanı**, **OpenAPI 3.1 + OWASP SDK Forge**, sağlama toplamlı **TCKN/IBAN/Luhn KVKK DLP** ve **$k$-Anonimlik** |
| **Otomatik Kalite & Güvenlik Kapıları** | **1.268+ Python/Qt testi** (`0` hata) · `diagnostics.scan` **0 hata / 0 uyarı** · Bandit **0 HIGH** · `pip-audit` **0 açık** · GitHub Actions CI **3/3 ✓** |
| **Dağıtım & Lisanslama** | **[Microsoft Store (`9ND83RZ2W84R` — Yayında!)](https://apps.microsoft.com/detail/9ND83RZ2W84R)** · **WinGet (`DeepPanda.DeepPandaAI`)** · Ed25519 oto-güncelleyici · `DeepPanda-Trial-Setup.exe` · Çevrimdışı **`VANA1`** |

---

## 🏗️ Yüksek Seviyeli Sistem Mimarisi (`v2.1.0`)

```mermaid
flowchart TD
    User["Kullanıcı (Windows 10/11)"] --> Qt["PySide6 Qt Kontrol Merkezi (404 Form · 28 Katalog · Kurulum Sihirbazı)"]
    User --> Web["Web Studio, Mühendislik Hub v2.1.0 (10 Stüdyo) ve PE Lab (127.0.0.1)"]

    Qt --> API["FastAPI Çekirdeği, /v1 OpenAI Köprüsü ve /v1/systemone (CSRF · RBAC · Kiracı İzolasyonu)"]
    Web --> API

    API --> Cortex["1. Ana GPU (NVIDIA RTX): Sovereign Cortex 506.01M (28L GQA · BF16)"]
    Cortex <-->|"System-One 0-Token Karar ve 64-Uzman Atlası"| Dream["2. Yardımcı GPU (Intel iGPU + 47.7 GB Havuz): DreamSubcortex 22.72M FP16 KV-Cache + 768D Vektör + QuickSync"]
    Cortex --> AutoEng["Otonom Mühendis ve Biçimsel Doğrulayıcı (Kripke BFS · Tarjan SCC · unittest)"]

    API --> Gateway["Kilitli PluginGateway (70 Çekirdek Eklenti · 542 Eylem)"]
    Gateway --> Industrial["SCADA NAMUR NE43, PID Dijital İkiz, ISO 10816-3 ve RUL"]
    Gateway --> DevSecOps["CycloneDX SBOM, AB CRA, CIS/SLSA IaC Kalkanı ve OpenAPI 3.1 Forge"]
    Gateway --> PrivacySRE["KVKK Checksum DLP, k-Anonimlik, SRE Kaos/SLO ve Edge GGUF Planlayıcı"]
    Gateway --> SecLab["Binary, YARA, Clean-Room, Vision-to-UI ve AI FinOps Gözlemevi"]
```

---

## 🧩 70 Kilitli Eklenti Ekosistemi (Özet Yetenek Matrisi)

| Kategori | Başlıca Modüller | Ne Sağlar? |
| :--- | :--- | :--- |
| **1. Sovereign AI, `System-One` & Çift-GPU** | `deeppanda_native_brain`, `system`, `edge_export`, `finops_observatory`, `lora_studio`, `ktransformers` | `506.01M` ana GPU çıkarımı, **`System-One` 0-token olasılık kapısı & 64-uzman haritası**, **Intel iGPU FP16 `.blob` KV-Cache (`22.72M`) + `768-D` vektör offload**, `30B–70B` hibrit katman bölme, Intel XTU danışmanı, GGUF VRAM matrisi ve FinOps ROI |
| **2. Biçimsel Doğrulama & SRE Kaos/SLO** | `formal_verifier`, `chaos_resilience`, `poc_lab`, `evaluation` | Kripke BFS güvenlik değişmezi ve karşı-örnek izi, Tarjan SCC deadlock/livelock tespiti, Python AST sözleşme denetimi, 3 durumlu Devre Kesici SVG çizelgesi ve Google SRE SLO yanma hızı |
| **3. DevSecOps, SBOM, IaC & API Forge** | `sbom_compliance`, `iac_shield`, `api_forge`, `diagnostics`, `repair_capsules` | CycloneDX 1.5 SBOM, SPDX Copyleft & typosquatting taraması, AB CRA sertifikası, CIS Docker/K8s/SLSA IaC kalkanı, OpenAPI 3.1 + OWASP SDK Forge ve `HMAC-SHA256` onarım kapsülleri |
| **4. KVKK / GDPR DLP & Siber Güvenlik** | `privacy_dlp`, `binary_analysis`, `redteam_eval` | Mod-10 TCKN, Mod-97 TR IBAN ve Luhn sağlama toplamlı kişisel veri maskeleme, $k$-Anonimlik, PE/ELF/Mach-O tersine mühendislik, YARA tarayıcısı, Clean-Room klonlama ve Red-Team testi |
| **5. Endüstriyel Otomasyon & Dijital İkiz** | `scada_studio`, `digital_twin_sim`, `arc_lan` | Canlı NAMUR NE43 4–20 mA SVG simülatörü, IEC 61131-3 / STM32 / ESP32 / Opta üretimi, SIMC/Ziegler-Nichols PID otomatik ayarlama, ISO 10816-3 rulman FFT ve RUL kestirimci bakım |
| **6. Multimodal UI, QuickSync & `.exe` Fabrikası** | `media`, `speech`, `windows_host`, `venture_factory`, `workspace`, `self_evolution` | Çevrimdışı `Vision-to-UI` (`PySide6`/`HTML5`/`Tkinter`), Intel QuickSync (`h264_qsv`) donanım video işleme, yerel `.wav` TTS, tek geçişte `--onefile` `.exe` derleme ve canlı eklenti sentezi |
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
| **Microsoft Store (Kararlı Sürüm)** | **[`DeepPanda AI — Microsoft Store'dan İndir (9ND83RZ2W84R)`](https://apps.microsoft.com/detail/9ND83RZ2W84R)** |
| **Beta & 30 Günlük Ücretsiz Deneme (`.exe`)** | **[`DeepPanda-Trial-Setup.exe` İndir (`v2.1.0` · `18,0 MB`)](https://github.com/deeppandaa/deeppandaa-DeepPanda-AI-Next-i-zel-yap-readme-/releases/download/v2.1.0/DeepPanda-Trial-Setup.exe)** · [`SHA-256`](https://github.com/deeppandaa/deeppandaa-DeepPanda-AI-Next-i-zel-yap-readme-/releases/download/v2.1.0/DeepPanda-Trial-Setup.sha256) |
| **WinGet Kurulumu** | `winget install DeepPanda.DeepPandaAI` |
| **Özel Kaynak Depo Erişimi** | İş birliği, teknik denetim veya özel bağlantı yetkisi için bu depoda **Issue** açabilir ya da **[`@deeppandaa`](https://github.com/deeppandaa)** üzerinden iletişime geçebilirsiniz. |

---

<div align="center">
  <sub>© 2026 DeepPanda AI · Tüm hakları saklıdır. Kaynak kodları ve <code>DeepPandaBrainCore</code> model ağırlıkları özel depoda korunmaktadır.</sub>
</div>
