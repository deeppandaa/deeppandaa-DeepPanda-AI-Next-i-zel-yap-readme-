# 🐼 DeepPanda AI Next (`v1.9.0`)

**Yerel-Öncelikli (*Local-First*) Otonom Yapay Zekâ, Yazılım Mühendisliği ve Endüstriyel Otomasyon Stüdyosu**  
*506.01M Sıfırdan Sovereign Cortex · 65 Kilitli Eklenti (`508` Eylem) · PID Dijital İkiz & SCADA NAMUR NE43 · CycloneDX SBOM & AB CRA · OpenAPI 3.1 Forge · AI FinOps*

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
> *English Summary: Core source code, proprietary `506.01M` Sovereign Cortex weights, and `VANA1` cryptographic licensing tools are hosted in a private repository to protect intellectual property. This public repository serves as the official architectural overview and 30-day free trial showcase for **DeepPanda AI Next v1.9.0**. For authorized repository access, partnership, or enterprise demo inquiries, please open an Issue here or reach out via [`@deeppandaa`](https://github.com/deeppandaa).*

---

> [!TIP]
> ### ⬇️ 30 Günlük Ücretsiz Deneme Sürümünü İndir (Windows 10/11 x64 · `v1.9.0`)
> Herhangi bir bulut hesabı veya yönetici yetkisi (`UAC`) gerekmeden **DeepPanda AI Next `v1.9.0`** masaüstü, Mühendislik Hub ve Web Studio ortamını kendi bilgisayarınızda **30 gün boyunca ücretsiz** deneyebilirsiniz:
>
> - 📦 **[`DeepPanda-Trial-Setup.exe` İndir (`17,9 MB` · Doğrudan İndirme)](https://github.com/deeppandaa/deeppandaa-DeepPanda-AI-Next-i-zel-yap-readme-/releases/download/v1.9.0/DeepPanda-Trial-Setup.exe)** · **[`SHA-256 Dosyası`](https://github.com/deeppandaa/deeppandaa-DeepPanda-AI-Next-i-zel-yap-readme-/releases/download/v1.9.0/DeepPanda-Trial-Setup.sha256)** · **[`Sürüm Sayfası (Releases)`](https://github.com/deeppandaa/deeppandaa-DeepPanda-AI-Next-i-zel-yap-readme-/releases/tag/v1.9.0)**
> - **SHA-256 Özeti:** `5ed677be96aa417f10987a5413ebbef94ee5b170aac05c0010775e0094a40c72`
> - **Nasıl Çalışır?** Kurucu `%LOCALAPPDATA%\Programs\DeepPanda` altına kullanıcı modunda kurulur; ilk açılışta **Qt İlk Kurulum Sihirbazı** ve **30 günlük çevrimdışı deneme** otomatik başlar, süre sonunda uygulama içindeki **Lisans Merkezi** üzerinden `VANA1` anahtarınızla tam sürüme geçebilirsiniz *(derlenmiş müşteri bayt kodu içerir; kaynak kodları özel depodadır)*.

---

## 🚀 `v1.9.0` & `v1.8.0` Yeni Nesil Mühendislik Eklentileri

1. **`sbom_compliance` — CycloneDX 1.5 SBOM, Tedarik Zinciri & AB CRA / KVKK Stüdyosu (`v1.9.0`):** Bağımlılık manifestlerinden (`requirements.txt`, `pyproject.toml`, `package.json`) deterministik **CycloneDX `1.5` SBOM** üretir; SPDX Copyleft (`AGPL`/`GPL`) bulaşma riskini, Damerau-Levenshtein 1-harf/yer-değiştirme **typosquatting** saldırılarını, kötücül `postinstall` kancalarını ve yüksek entropili sırları tarayarak SHA-256 mühürlü **AB Siber Dayanıklılık Yasası (CRA) & KVKK** uyumluluk sertifikası oluşturur.
2. **`api_forge` — OpenAPI 3.1 Tasarım, OWASP API Top 10 Denetçi & Çok Dilli SDK Üretici (`v1.9.0`):** RFC 9457 `ProblemDetails` zarflı **OpenAPI `3.1.0`** sözleşmeleri sentezler, **OWASP API Security Top 10 (2023)** zafiyetlerine (`BOLA`, kimliksiz mutasyon, sınırsız sayfalama, `additionalProperties` sızıntısı) karşı puanlar ve sözdizimi doğrulanmış **Python (`httpx`)**, **TypeScript (`fetch`)** ve **C# (`HttpClient`)** istemci SDK'ları + `unittest` sözleşme testleri üretir.
3. **`digital_twin_sim` — Endüstriyel FOPDT PID Dijital İkiz, ISO 10816-3 Titreşim & Kestirimci Bakım RUL (`v1.9.0`):** Termal fırın, santrifüj pompa ve hidrolik pres sistemleri için **SIMC / Ziegler-Nichols / Cohen-Coon** otomatik PID kazançları ve satır içi **SVG Adım Yanıtı** grafiği üretir; **ISO 10816-3 (`Zone A..D`)** titreşim/rulman (`1X`, `2X`, `BPFO`) spektral tanısı ve `%90` güven aralıklı **Kalan Faydalı Ömür (RUL)** hesabı sunar.
4. **`finops_observatory` — AI FinOps, Enerji/Karbon ROI & Kod Koruyucu Bağlam Sıkıştırıcı (`v1.9.0`):** Yerel GPU elektriği (`kWh` / `kgCO2`) ile Bulut API (`Claude Sonnet 4.6`, `GPT-4.1`, `Gemini 2.5`, `DeepSeek-V3`, `Groq`) aylık USD maliyetini SVG grafikle karşılaştırır; kod bloklarına dokunmadan tekrarlayan RAG paragraflarını tekilleştirip token bütçesini optimize eder.
5. **Kendi Kendini Onaran Otonom Mühendis, Vision-to-UI & Canlı SCADA NAMUR NE43 (`v1.8.0`):** Python `Traceback` tabanlı çok dosyalı otonom proje onarımı (`engineer_project`), çevrimdışı ekran görüntüsünden `PySide6` / `HTML5` / `Tkinter` üretimi (`vision_to_ui`), yerel SAPI/Piper `.wav` ses köprüsü, canlı 4–20 mA NAMUR NE43 SVG simülatörü ve Ed25519 imzalı oto-güncelleyici dahildir.

---

## 📊 Doğrulanmış Sistem Göstergeleri (`v1.9.0`)

| Katman | Doğrulanmış Teknik Durum |
| :--- | :--- |
| **Yönetici Yerel Sinir Ağı (`sovereign_500m`)** | **506.010.880 parametre** · ByteLevel BPE (`vocab=8192`) · `28` katman · `d_model=1280` · `20Q:4KV` (5:1 GQA) · `RoPE` · `SwiGLU` · `BF16` (~`985 MB` VRAM) |
| **İzole Rüya Alt-Beyni & Otonom Mühendis** | **13,77M parametre** `DreamSubcortex` + `unittest` Traceback tabanlı kendi kendini onaran çok dosyalı mühendis (`SyntaxError` / `ZeroDivisionError` / `NameError` / `ImportError`) |
| **Kilitli Eklenti & Eylem Envanteri** | **65 kilitli çekirdek eklenti (`_protected_ids`) · 508 eylem** (`PluginGateway` RBAC + kiracı izolasyonu) |
| **Masaüstü (Qt) & Web Mühendislik Hub** | **49 araç grubu · 378 etkileşimli form** · **23 Katalog kartı** · Web **`/engineering-hub.html`** + **`/pe-lab.html`** · **256 grup sayfalı** `ChatAgent` |
| **Endüstriyel Otomasyon & Kestirimci Bakım** | Canlı **NAMUR NE43 4–20 mA SVG** SCADA simülatörü, IEC 61131-3 PLC, **SIMC/Z-N PID Dijital İkiz**, **ISO 10816-3** rulman FFT ve **RUL** ömür tahmini |
| **Tedarik Zinciri & API Güvenliği** | **CycloneDX 1.5 SBOM**, SPDX Copyleft & Damerau-Levenshtein typosquatting taraması, **AB CRA / KVKK** sertifikası, **OpenAPI 3.1 + OWASP Top 10 + SDK Forge** |
| **Otomatik Kalite & Güvenlik Kapıları** | **908 Python/Qt testi** (`0` hata) · `diagnostics.scan` **0 hata / 0 uyarı** · Bandit **0 HIGH** · `pip-audit` **0 açık** · GitHub Actions CI **3/3 ✓** |
| **Dağıtım & Lisanslama** | **Microsoft Store (`.msix` — `9ND83RZ2W84R`)** · **WinGet (`DeepPanda.DeepPandaAI`)** · Ed25519 oto-güncelleyici · `DeepPanda-Trial-Setup.exe` · Çevrimdışı **`VANA1`** lisanslama |

---

## 🏗️ Yüksek Seviyeli Sistem Mimarisi

```mermaid
flowchart TD
    User["Kullanıcı (Windows 10/11)"] --> Qt["PySide6 Qt Kontrol Merkezi (378 Form · 23 Katalog · İlk Kurulum Sihirbazı)"]
    User --> Web["Web Studio, Mühendislik Hub ve PE Lab (127.0.0.1 Loopback)"]

    Qt --> API["FastAPI Çekirdeği ve /v1 OpenAI Köprüsü (CSRF · RBAC · Kiracı İzolasyonu)"]
    Web --> API

    API --> Cortex["DeepPanda Sovereign Cortex 506.01M (28L GQA · RoPE · SwiGLU · BF16)"]
    Cortex <-->|"5-Görev Sorgu ve Öğretmenlik"| Dream["İzole DreamSubcortex 13.77M (Boşta Uyku Konsolidasyonu)"]
    Cortex --> AutoEng["Otonom Mühendis (AST Guard · unittest · Traceback Self-Heal)"]

    API --> Gateway["Kilitli PluginGateway (65 Çekirdek Eklenti · 508 Eylem)"]
    Gateway --> Industrial["SCADA NAMUR NE43, PID Dijital İkiz, ISO 10816-3 ve RUL"]
    Gateway --> DevSecOps["CycloneDX 1.5 SBOM, AB CRA/KVKK, OpenAPI 3.1 ve OWASP SDK Forge"]
    Gateway --> Multimodal["Vision-to-UI Studio, Yerel Ses Köprüsü ve AI FinOps Gözlemevi"]
    Gateway --> SecLab["Binary, YARA, Clean-Room ve Ed25519 İmzalı Oto-Güncelleyici"]
```

---

## 🧩 65 Kilitli Eklenti Ekosistemi (Özet Yetenek Matrisi)

| Kategori | Başlıca Modüller | Ne Sağlar? |
| :--- | :--- | :--- |
| **1. Sıfırdan Sovereign AI & Otonom Mühendis** | `deeppanda_native_brain`, `lora_studio`, `ktransformers`, `finops_observatory` | `506.01M` yerel GPU çıkarımı, `13.77M` rüya konsolidasyonu, kendi kendini onaran çok dosyalı mühendis, QLoRA stüdyosu, Yerel/Bulut enerji & USD FinOps ROI hesabı ve RAG bağlam sıkıştırma |
| **2. Tedarik Zinciri, Uyumluluk & API Forge** | `sbom_compliance`, `api_forge`, `diagnostics`, `repair_capsules` | CycloneDX 1.5 SBOM, SPDX Copyleft & typosquatting taraması, AB CRA / KVKK sertifikası, OpenAPI 3.1 + OWASP API Top 10 denetimi, Python/TS/C# SDK üretimi ve `HMAC-SHA256` onarım kapsülleri |
| **3. Endüstriyel Otomasyon & Dijital İkiz** | `scada_studio`, `digital_twin_sim`, `arc_lan` | Canlı NAMUR NE43 4–20 mA SVG simülatörü, IEC 61131-3 / STM32 / ESP32 / Opta üretimi, SIMC/Ziegler-Nichols PID otomatik ayarlama, ISO 10816-3 rulman analizi ve RUL kestirimci bakım |
| **4. Multimodal Görsel UI & Ses Köprüsü** | `media`, `speech`, `ocr`, `assets`, `documents` | Çevrimdışı ekran görüntüsünden çalışır `PySide6` / `HTML5` / `Tkinter` üretimi (`vision_to_ui`), Piper/Windows SAPI `.wav` TTS, Türkçe sesli komut yönlendirme ve zengin PDF/medya önizleme |
| **5. Otonom Yazılım & `.exe` Fabrikası** | `windows_host`, `venture_factory`, `workspace`, `self_evolution`, `tasks` | Çok dosyalı Python projesi, izole sanal ortam, `unittest` doğrulaması, tek geçişte `--onefile` `.exe` derleme (`deliver_path` + Masaüstü), canlı eklenti sentezi ve geri alınabilir diff yazma |
| **6. Ortak Hibrit Konsey & Siber Güvenlik** | `multi_agent`, `agentic_core`, `agent_harness`, `binary_analysis`, `redteam_eval` | 5 aşamalı hibrit konsey (`Claude` + `GPT` + `Gemini` + `Ollama`), PE/ELF/Mach-O tersine mühendislik, YARA tehdit taraması, Clean-Room klonlama ve 9 senaryolu Prompt Red-Team testi |
| **7. Bellek, Bağışıklık & Ticari Altyapı** | `memory`, `windows_watchdog`, `licensing`, `saas_platform`, `shopify_cj`, `shopier`, `updater` | Qdrant (`768d`) anlamsal bellek, çöken süreçleri onaran Watchdog, Ed25519 imzalı oto-güncelleyici, çevrimdışı `VANA1` lisanslama, çok kiracılı JWT SaaS ve marj korumalı e-ticaret otomasyonu |

---

## 🛡️ Güvenlik ve Gizlilik İlkeleri

- **Varsayılan `%100` Yerel Sınır (`127.0.0.1`):** API, Web Studio, Mühendislik Hub ve veritabanı servisleri yalnızca yerel geri döngü (*loopback*) arayüzünde açılır; açık bulut onayı verilmedikçe hiçbir dosya veya araç bağlamı dış ağa çıkmaz.
- **Zorunlu İnsan Onayı (*Human-in-the-Loop*):** Dosya yazma, silme, komut yürütme, paket kurma, rapor/SBOM dışa aktarma, güncelleme sahneleme ve haricî MCP çağrılarının tamamı **SHA-256 özetli diff önizlemesi ve tek kullanımlık kullanıcı onayı** gerektirir; hiçbir model kendi kendine onay veremez.
- **Kilitli Çekirdek ve Konteyner Sıkılaştırması:** `65` çekirdek eklenti çalışma zamanında ezilemez (`422`); Docker profilinde servisler `non-root` (`10001:10001`), salt-okunur kök dosya sistemi (`read_only: true`), `cap_drop: [ALL]` ve `no-new-privileges` ilkeleriyle çalışır.
- **Şifreli Yedekleme:** Yerel çalışma verileri çevrimiçi SQLite WAL kopyası + `PBKDF2-HMAC-SHA256` (`600.000` iterasyon) + `AES-256-GCM` ile `.dpbak` arşivleri halinde yedeklenir.

---

## 📬 Erişim, Dağıtım ve İletişim

| Kanal | Bilgi |
| :--- | :--- |
| **30 Günlük Ücretsiz Deneme (`.exe`)** | **[`DeepPanda-Trial-Setup.exe` İndir (`v1.9.0` · `17,9 MB`)](https://github.com/deeppandaa/deeppandaa-DeepPanda-AI-Next-i-zel-yap-readme-/releases/download/v1.9.0/DeepPanda-Trial-Setup.exe)** · [`SHA-256`](https://github.com/deeppandaa/deeppandaa-DeepPanda-AI-Next-i-zel-yap-readme-/releases/download/v1.9.0/DeepPanda-Trial-Setup.sha256) |
| **Microsoft Store** | `DeepPanda AI` (`Store ID: 9ND83RZ2W84R`) |
| **WinGet Kurulumu** | `winget install DeepPanda.DeepPandaAI` |
| **Özel Kaynak Depo Erişimi** | İş birliği, teknik denetim veya özel bağlantı yetkisi için bu depoda **Issue** açabilir ya da **[`@deeppandaa`](https://github.com/deeppandaa)** üzerinden iletişime geçebilirsiniz. |

---

<div align="center">
  <sub>© 2026 DeepPanda AI · Tüm hakları saklıdır. Kaynak kodları ve <code>DeepPandaBrainCore</code> model ağırlıkları özel depoda korunmaktadır.</sub>
</div>
