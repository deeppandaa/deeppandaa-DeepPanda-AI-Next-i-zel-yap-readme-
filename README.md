# 🐼 DeepPanda AI Next (`v1.8.0`)

**Yerel-Öncelikli (*Local-First*) Otonom Yapay Zekâ, Yazılım Mühendisliği ve Endüstriyel Otomasyon Stüdyosu**  
*506.01M Sıfırdan Sovereign Cortex · Kendi Kendini Onaran Otonom Mühendis · Vision-to-UI & Ses Köprüsü · Canlı SCADA NAMUR NE43 · 61 Kilitli Eklenti (`484` Eylem)*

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
> *English Summary: Core source code, proprietary `506.01M` Sovereign Cortex weights, and `VANA1` cryptographic licensing tools are hosted in a private repository to protect intellectual property. This public repository serves as the official architectural overview and 30-day free trial showcase for **DeepPanda AI Next v1.8.0**. For authorized repository access, partnership, or enterprise demo inquiries, please open an Issue here or reach out via [`@deeppandaa`](https://github.com/deeppandaa).*

---

> [!TIP]
> ### ⬇️ 30 Günlük Ücretsiz Deneme Sürümünü İndir (Windows 10/11 x64 · `v1.8.0`)
> Herhangi bir bulut hesabı veya yönetici yetkisi (`UAC`) gerekmeden **DeepPanda AI Next `v1.8.0`** masaüstü ve Web Studio ortamını kendi bilgisayarınızda **30 gün boyunca ücretsiz** deneyebilirsiniz:
>
> - 📦 **[`DeepPanda-Trial-Setup.exe` İndir (`17,8 MB` · Doğrudan İndirme)](https://github.com/deeppandaa/deeppandaa-DeepPanda-AI-Next-i-zel-yap-readme-/releases/download/v1.8.0/DeepPanda-Trial-Setup.exe)** · **[`SHA-256 Dosyası`](https://github.com/deeppandaa/deeppandaa-DeepPanda-AI-Next-i-zel-yap-readme-/releases/download/v1.8.0/DeepPanda-Trial-Setup.sha256)** · **[`Sürüm Sayfası (Releases)`](https://github.com/deeppandaa/deeppandaa-DeepPanda-AI-Next-i-zel-yap-readme-/releases/tag/v1.8.0)**
> - **SHA-256 Özeti:** `b53aba31a4d15c5a4290f31c9988b8e54fd8d29c3c7038a5018fc3c1f8caf5f5`
> - **Nasıl Çalışır?** Kurucu `%LOCALAPPDATA%\Programs\DeepPanda` altına kullanıcı modunda kurulur; ilk açılışta **Qt İlk Kurulum Sihirbazı** ve **30 günlük çevrimdışı deneme** otomatik başlar, süre sonunda uygulama içindeki **Lisans Merkezi** üzerinden `VANA1` anahtarınızla tam sürüme geçebilirsiniz *(derlenmiş müşteri bayt kodu içerir; kaynak kodları özel depodadır)*.

---

## 🚀 `v1.8.0` Sürüm Öne Çıkanları (4 Yeni Mühendislik Sütunu)

1. **Sovereign Cortex `v1.8` Kendi Kendini Onaran Otonom Yazılım Mühendisi (`engineer_project` / `self_heal_project`):** Çok dosyalı Python / `DP-PureCode` projelerini oluşturur, izole `unittest` koşturur, Python `Traceback` çıktılarından `SyntaxError`, `ZeroDivisionError`, `NameError`, `ModuleNotFoundError` ve eksik `return` hatalarını otonom onarıp öğrenilen dersleri `live_telemetry.jsonl` hafızasına işler.
2. **Çevrimdışı Vision-to-UI Studio & Yerel Sesli Komut Köprüsü (`vision_to_ui` / `synthesize_system_tts`):** Herhangi bir UI taslağı veya ekran görüntüsünden (`PNG` / `JPEG` / `WebP`) buluta veri göndermeden renk paleti ve yerleşim bölgelerini çıkararak sözdizimi doğrulanmış çalışır **PySide6 Qt (`--self-test`)**, **Responsive HTML5/CSS3** veya **Tkinter** arayüz kodu üretir; Piper / Windows SAPI üzerinden `.wav` ses sentezi ve insan onaylı Türkçe sesli komut yönlendirmesi sunar.
3. **Görsel SCADA Canlı NAMUR NE43 Telemetri Simülatörü & Saha Raporu (`simulate_live_telemetry` / `generate_engineering_report`):** 4–20 mA endüstriyel tesis senaryolarını (`normal_pid`, `< 3.6 mA` kablo kopması, `> 20.5 mA` aşırı akım, `HiHi` termal açma, `E-Stop`) canlı kadranlar, Modbus RTU CRC-16 çerçevesi, satır içi SVG trend grafiği ve SHA-256 mühürlü saha devreye alma raporuyla doğrular.
4. **Ed25519 İmzalı Oto-Güncelleyici Sahneleme & Qt İlk Kurulum Sihirbazı (`download_and_stage_update` / `OnboardingAndUpdateDialog`):** SSRF korumalı HTTPS yönlendirme denetimi, Ed25519 dijital imza, SHA-256 özet ve tam bayt boyutu doğrulaması geçmeden hiçbir güncelleme paketini sahnelemez; Qt masaüstünde donanım, GPU beyni ve 30 günlük deneme durumunu tek pencerede yönetir.

---

## 🎯 Neden DeepPanda AI Next?

**DeepPanda AI Next**, verilerinizi buluta göndermek zorunda bırakmadan kendi bilgisayarınızda (`127.0.0.1`) çalışan, hem **PySide6 Qt Masaüstü Kontrol Merkezi** hem de **Web Studio** arayüzüne sahip tek parça bir otonom mühendislik platformudur:

1. **Dış Modele Bağımlı Olmayan Sıfırdan Yönetici Beyin (`506.01M`):** Haricî ağırlık kopyalamadan sıfırdan eğitilmiş `sovereign_500m` Transformer çekirdeği, **8 GB VRAM** sınıfı dizüstü/masaüstü GPU'larda ~`985 MB` `BF16` bellek ayak iziyle %100 yerleşik çalışır.
2. **Karantinada Evrimleşen Rüya Alt-Beyni (`DreamSubcortex`):** Sistem boştayken öğrenilen yeni deneyimler doğrudan ana çekirdeğe yazılmaz; izole `13.77M` Hipokampus alt modeline işlenir. `506.01M` Ana Çekirdek alt modeli 5 farklı kategoride sınar (`>= %80` geçer not); mantıklıysa kullanır, yetersizse kendi ürettiği eğitim kümesiyle alt modeli eğitir.
3. **Sohbetle Yetinmeyen Gerçek Araç Yürütümü:** Doğal dilde *"yılan oyunu yaz, exe'ye çevirip masaüstüne kaydet"* veya *"sen yap"* dendiğinde kodu yalnızca ekrana yazıp bırakmaz; izole sanal ortam kurar, `unittest` testlerini çalıştırır, hataları otonom onarır, `PyInstaller --onefile` ile `.exe` derler ve SHA-256 doğrulamasıyla istediğiniz klasöre teslim eder.
4. **Endüstriyel ve Siber Güvenlik Derinliği:** Canlı NAMUR NE43 SCADA simülasyonu ve IEC 61131-3 PLC üretiminden (`scada_studio`), çalıştırmadan statik PE/ELF/Mach-O ikili analizi, YARA tehdit taraması ve Clean-Room yazılım klonlamaya (`binary_analysis`) kadar **61 kilitli çekirdek eklenti (`484` eylem)** içerir.

---

## 📊 Doğrulanmış Sistem Göstergeleri (`v1.8.0`)

| Katman | Doğrulanmış Teknik Durum |
| :--- | :--- |
| **Yönetici Yerel Sinir Ağı (`sovereign_500m`)** | **506.010.880 parametre** · ByteLevel BPE (`vocab=8192`) · `28` katman · `d_model=1280` · `20Q:4KV` (5:1 GQA) · `RoPE` · `SwiGLU` · `BF16` (~`985 MB` VRAM) |
| **İzole Rüya Alt-Beyni & Otonom Mühendis** | **13,77M parametre** `DreamSubcortex` + `unittest` Traceback tabanlı kendi kendini onaran çok dosyalı mühendis (`SyntaxError` / `ZeroDivisionError` / `NameError` / `ImportError`) |
| **Kilitli Eklenti & Eylem Envanteri** | **61 kilitli çekirdek eklenti (`_protected_ids`) · 484 eylem** (`PluginGateway` RBAC + kiracı izolasyonu) |
| **Masaüstü (Qt) & Web Studio Arayüzü** | **45 araç grubu · 354 etkileşimli form** (`316` genel form + Windows Host & özel masaüstü araçları) · **256 grup sayfalı** `ChatAgent` |
| **Multimodal Vision & Endüstriyel SCADA** | Çevrimdışı `Vision-to-UI` (`PySide6` / `HTML5` / `Tkinter`), yerel SAPI/Piper `.wav` TTS ve canlı **NAMUR NE43 4–20 mA SVG** SCADA simülatörü |
| **Yerel Kaynak & Sembol Grafiği (`graphify`)** | Buluta kod göndermeyen yerel AST mimari grafiği (`6.117+` sembol düğümü, `6.939+` bağımlılık kenarı) |
| **Otomatik Kalite & Güvenlik Kapıları** | **904 Python/Qt testi** (`0` hata) · `diagnostics.scan` **0 hata / 0 uyarı** · Bandit **0 HIGH** · `pip-audit` **0 açık** · GitHub Actions CI **3/3 ✓** |
| **Dağıtım & Lisanslama** | **Microsoft Store (`.msix` — `9ND83RZ2W84R`)** · **WinGet (`DeepPanda.DeepPandaAI`)** · Ed25519 oto-güncelleyici · `DeepPanda-Trial-Setup.exe` · Çevrimdışı **`VANA1`** lisanslama |

---

## 🏗️ Yüksek Seviyeli Sistem Mimarisi

```mermaid
flowchart TD
    User["Kullanıcı (Windows 10/11)"] --> Qt["PySide6 Qt Kontrol Merkezi (354 Form · İlk Kurulum Sihirbazı)"]
    User --> Web["Web Studio ve PE Lab (127.0.0.1 Loopback)"]

    Qt --> API["FastAPI Çekirdeği ve /v1 OpenAI Köprüsü (CSRF · RBAC · Kiracı İzolasyonu)"]
    Web --> API

    API --> Cortex["DeepPanda Sovereign Cortex 506.01M (28L GQA · RoPE · SwiGLU · BF16)"]
    Cortex <-->|"5-Görev Sorgu ve Öğretmenlik"| Dream["İzole DreamSubcortex 13.77M (Boşta Uyku Konsolidasyonu)"]
    Cortex --> AutoEng["Otonom Mühendis v1.8 (AST Guard · unittest · Traceback Self-Heal)"]

    API --> Gateway["Kilitli PluginGateway (61 Çekirdek Eklenti · 484 Eylem)"]
    Gateway --> Industrial["Canlı SCADA NAMUR NE43, SVG Trend ve PLC Stüdyosu"]
    Gateway --> Multimodal["Vision-to-UI Studio (PySide6/HTML/Tk) ve Yerel Ses Köprüsü"]
    Gateway --> SecLab["Binary, YARA ve Clean-Room (LIEF · Capstone · ASLR/DEP)"]
    Gateway --> Updater["Ed25519 İmzalı Oto-Güncelleyici ve VANA1 Lisans Merkezi"]
```

---

## 🧩 61 Kilitli Eklenti Ekosistemi (Özet Yetenek Matrisi)

| Kategori | Başlıca Modüller | Ne Sağlar? |
| :--- | :--- | :--- |
| **1. Sıfırdan Sovereign AI & Otonom Mühendis** | `deeppanda_native_brain`, `lora_studio`, `ktransformers` | `506.01M` yerel GPU çıkarımı, `13.77M` rüya konsolidasyonu, Traceback tabanlı kendi kendini onaran çok dosyalı mühendis (`engineer_project`), `DP-PureCode` ve QLoRA veri stüdyosu |
| **2. Multimodal Görsel UI & Ses Köprüsü** | `media`, `speech`, `ocr`, `assets` | Çevrimdışı ekran görüntüsünden çalışır `PySide6` / `HTML5` / `Tkinter` üretimi (`vision_to_ui`), Piper/Windows SAPI `.wav` TTS, Türkçe sesli komut yönlendirme önizlemesi ve e-ticaret görsel işleme |
| **3. Otonom Yazılım & `.exe` Üretimi** | `windows_host`, `venture_factory`, `workspace`, `self_evolution`, `tasks` | Çok dosyalı Python projesi oluşturma, izole sanal ortam, `unittest` doğrulaması, tek geçişte `--onefile` `.exe` derleme (`deliver_path` + Masaüstü), canlı eklenti sentezi ve geri alınabilir diff yazma |
| **4. Ortak Hibrit Konsey & Çoklu Ajan** | `multi_agent`, `agentic_core`, `autonomous_runner`, `agent_harness`, `gemini_cli`, `mcp` | `planner → architect → developer → reviewer → synthesizer` 5 aşamalı hibrit konsey, risk tabanlı politika matrisi, zamanlayıcı ve 5 yerel MCP sunucusu entegrasyonu |
| **5. Endüstriyel Otomasyon (SCADA/PLC)** | `scada_studio`, `arc_lan` | Canlı NAMUR NE43 (`< 3.6 mA` / `> 20.5 mA` / HiHi / E-Stop) SVG trend simülatörü, SHA-256 saha devreye alma raporu, IEC 61131-3 / Arduino Opta / ESP32 / STM32 üretimi ve Modbus RTU CRC-16 doğrulaması |
| **6. Siber Güvenlik, Binary & Kalite** | `binary_analysis`, `redteam_eval`, `repair_capsules`, `diagnostics`, `codegraph`, `graphify` | Dosyayı çalıştırmadan PE/ELF/Mach-O tersine mühendislik, saf Python YARA tarayıcısı, Clean-Room mimari klonlama, `HMAC-SHA256` atomik onarım kapsülleri ve 9 senaryolu Prompt Red-Team testi |
| **7. Bellek, Bağışıklık & Ticari Altyapı** | `memory`, `windows_watchdog`, `licensing`, `saas_platform`, `shopify_cj`, `shopier`, `updater` | Qdrant (`768d`) anlamsal bellek, çöken süreçleri onaran Watchdog, Ed25519 imzalı oto-güncelleyici sahneleme, çevrimdışı `VANA1` lisanslama, çok kiracılı JWT SaaS ve marj korumalı e-ticaret otomasyonu |

---

## 🛡️ Güvenlik ve Gizlilik İlkeleri

- **Varsayılan `%100` Yerel Sınır (`127.0.0.1`):** API, Web Studio ve veritabanı servisleri yalnızca yerel geri döngü (*loopback*) arayüzünde açılır; açık bulut onayı verilmedikçe hiçbir dosya veya araç bağlamı dış ağa çıkmaz.
- **Zorunlu İnsan Onayı (*Human-in-the-Loop*):** Dosya yazma, silme, komut yürütme, paket kurma, güncelleme sahneleme ve haricî MCP çağrılarının tamamı **SHA-256 özetli diff önizlemesi ve tek kullanımlık kullanıcı onayı** gerektirir; hiçbir model kendi kendine onay veremez.
- **Kilitli Çekirdek ve Konteyner Sıkılaştırması:** `61` çekirdek eklenti çalışma zamanında ezilemez (`422`); Docker profilinde servisler `non-root` (`10001:10001`), salt-okunur kök dosya sistemi (`read_only: true`), `cap_drop: [ALL]` ve `no-new-privileges` ilkeleriyle çalışır.
- **Şifreli Yedekleme:** Yerel çalışma verileri çevrimiçi SQLite WAL kopyası + `PBKDF2-HMAC-SHA256` (`600.000` iterasyon) + `AES-256-GCM` ile `.dpbak` arşivleri halinde yedeklenir.

---

## 📬 Erişim, Dağıtım ve İletişim

| Kanal | Bilgi |
| :--- | :--- |
| **30 Günlük Ücretsiz Deneme (`.exe`)** | **[`DeepPanda-Trial-Setup.exe` İndir (`v1.8.0` · `17,8 MB`)](https://github.com/deeppandaa/deeppandaa-DeepPanda-AI-Next-i-zel-yap-readme-/releases/download/v1.8.0/DeepPanda-Trial-Setup.exe)** · [`SHA-256`](https://github.com/deeppandaa/deeppandaa-DeepPanda-AI-Next-i-zel-yap-readme-/releases/download/v1.8.0/DeepPanda-Trial-Setup.sha256) |
| **Microsoft Store** | `DeepPanda AI` (`Store ID: 9ND83RZ2W84R`) |
| **WinGet Kurulumu** | `winget install DeepPanda.DeepPandaAI` |
| **Özel Kaynak Depo Erişimi** | İş birliği, teknik denetim veya özel bağlantı yetkisi için bu depoda **Issue** açabilir ya da **[`@deeppandaa`](https://github.com/deeppandaa)** üzerinden iletişime geçebilirsiniz. |

---

<div align="center">
  <sub>© 2026 DeepPanda AI · Tüm hakları saklıdır. Kaynak kodları ve <code>DeepPandaBrainCore</code> model ağırlıkları özel depoda korunmaktadır.</sub>
</div>
