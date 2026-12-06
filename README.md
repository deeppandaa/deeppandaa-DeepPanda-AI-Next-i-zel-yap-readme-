# 🐼 DeepPanda AI Next (`v1.7.4`)

**Yerel-Öncelikli (*Local-First*) Otonom Yapay Zekâ, Yazılım Mühendisliği ve Endüstriyel Otomasyon Stüdyosu**  
*506.01M Sıfırdan Sovereign Cortex · İzole Rüya Alt-Beyni · 61 Kilitli Eklenti · PySide6 Qt & Web Studio · Endüstriyel SCADA/PLC*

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
> *English Summary: Core source code, proprietary `506.01M` Sovereign Cortex weights, and `VANA1` cryptographic licensing tools are hosted in a private repository to protect intellectual property. This public repository serves as the official architectural overview and 30-day free trial showcase for **DeepPanda AI Next v1.7.4**. For authorized repository access, partnership, or enterprise demo inquiries, please open an Issue here or reach out via [`@deeppandaa`](https://github.com/deeppandaa).*

---

> [!TIP]
> ### ⬇️ 30 Günlük Ücretsiz Deneme Sürümünü İndir (Windows 10/11 x64 · `v1.7.4`)
> Herhangi bir bulut hesabı veya yönetici yetkisi (`UAC`) gerekmeden **DeepPanda AI Next `v1.7.4`** masaüstü ve Web Studio ortamını kendi bilgisayarınızda **30 gün boyunca ücretsiz** deneyebilirsiniz:
>
> - 📦 **[`DeepPanda-Trial-Setup.exe` İndir (`17,7 MB` · Doğrudan İndirme)](https://github.com/deeppandaa/deeppandaa-DeepPanda-AI-Next-i-zel-yap-readme-/releases/download/v1.7.4/DeepPanda-Trial-Setup.exe)** · **[`SHA-256 Dosyası`](https://github.com/deeppandaa/deeppandaa-DeepPanda-AI-Next-i-zel-yap-readme-/releases/download/v1.7.4/DeepPanda-Trial-Setup.sha256)** · **[`Sürüm Sayfası (Releases)`](https://github.com/deeppandaa/deeppandaa-DeepPanda-AI-Next-i-zel-yap-readme-/releases/tag/v1.7.4)**
> - **SHA-256 Özeti:** `43f4acbf5bd72dfe8066d0c482ae1e36b7eb699e7b3b07b6507c77e0e9b6deb9`
> - **Nasıl Çalışır?** Kurucu `%LOCALAPPDATA%\Programs\DeepPanda` altına kullanıcı modunda kurulur; ilk açılışta **30 günlük çevrimdışı deneme** otomatik başlar, süre sonunda uygulama içindeki **Lisans Merkezi** üzerinden `VANA1` anahtarınızla tam sürüme geçebilirsiniz *(derlenmiş müşteri bayt kodu içerir; kaynak kodları özel depodadır)*.

---

## 🎯 Neden DeepPanda AI Next?

**DeepPanda AI Next**, verilerinizi buluta göndermek zorunda bırakmadan kendi bilgisayarınızda (`127.0.0.1`) çalışan, hem **PySide6 Qt Masaüstü Kontrol Merkezi** hem de **Web Studio** arayüzüne sahip tek parça bir otonom mühendislik platformudur:

1. **Dış Modele Bağımlı Olmayan Sıfırdan Yönetici Beyin (`506.01M`):** Haricî ağırlık kopyalamadan sıfırdan eğitilmiş `sovereign_500m` Transformer çekirdeği, **8 GB VRAM** sınıfı dizüstü/masaüstü GPU'larda ~`985 MB` `BF16` bellek ayak iziyle %100 yerleşik çalışır.
2. **Karantinada Evrimleşen Rüya Alt-Beyni (`DreamSubcortex`):** Sistem boştayken öğrenilen yeni deneyimler doğrudan ana çekirdeğe yazılmaz; izole `13.77M` Hipokampus alt modeline işlenir. `506.01M` Ana Çekirdek alt modeli 5 farklı kategoride sınar (`>= %80` geçer not); mantıklıysa kullanır, yetersizse kendi ürettiği eğitim kümesiyle alt modeli eğitir.
3. **Sohbetle Yetinmeyen Gerçek Araç Yürütümü (`v1.7.4`):** Doğal dilde *"yılan oyunu yaz, exe'ye çevirip masaüstüne kaydet"* veya *"sen yap"* dendiğinde kodu yalnızca ekrana yazıp bırakmaz; izole sanal ortam kurar, `unittest` testlerini çalıştırır, `PyInstaller --onefile` ile `.exe` derler, `--self-test` duman testinden geçirir ve SHA-256 doğrulamasıyla istediğiniz klasöre teslim eder.
4. **Endüstriyel ve Siber Güvenlik Derinliği:** IEC 61131-3 PLC / Modbus RTU / 4–20 mA döngü doğrulamasından (`scada_studio`), çalıştırmadan statik PE/ELF/Mach-O ikili analizi, YARA tehdit taraması ve Clean-Room yazılım klonlamaya (`binary_analysis`) kadar **61 kilitli çekirdek eklenti (`474` eylem)** içerir.

---

## 📊 Doğrulanmış Sistem Göstergeleri (`v1.7.4`)

| Katman | Doğrulanmış Teknik Durum |
| :--- | :--- |
| **Yönetici Yerel Sinir Ağı (`sovereign_500m`)** | **506.010.880 parametre** · ByteLevel BPE (`vocab=8192`) · `28` katman · `d_model=1280` · `20Q:4KV` (5:1 GQA) · `RoPE` · `SwiGLU` · `BF16` (~`985 MB` VRAM) |
| **İzole Rüya Alt-Beyni (`DreamSubcortex`)** | **13,77M parametre** · `5` görevlik Ana Çekirdek sorgu kapısı (`CHAT`, `PURECODE`, `TOOL_CALL`, `PLAN`, `EXECUTIVE`) + `Anti-Downgrade` & `Anti-Regression` kilitleri |
| **Kilitli Eklenti & Eylem Envanteri** | **61 kilitli çekirdek eklenti (`_protected_ids`) · 474 eylem** (`PluginGateway` RBAC + kiracı izolasyonu) |
| **Masaüstü (Qt) & Web Studio Arayüzü** | **45 araç grubu · 337 etkileşimli form** (`306` genel form + `31` Windows Host donanım/dosya/kayıt aracı) · **256 grup sayfalı** `ChatAgent` |
| **Yerel Kaynak & Sembol Grafiği (`graphify`)** | Buluta kod göndermeyen yerel AST mimari grafiği (`6.117` sembol düğümü, `6.939` bağımlılık kenarı) |
| **Otomatik Kalite & Güvenlik Kapıları** | **897 Python/Qt testi** · `16/16` Node/MCP testi · `diagnostics.scan` **0 hata / 0 uyarı** · Bandit **0 HIGH** · `pip-audit` **0 açık** · GitHub Actions CI **3/3 ✓** |
| **Dağıtım & Lisanslama** | **Microsoft Store (`.msix` — `9ND83RZ2W84R`)** · **WinGet (`DeepPanda.DeepPandaAI`)** · `DeepPanda-Trial-Setup.exe` · Çevrimdışı **Ed25519 `VANA1`** lisanslama |

---

## 🏗️ Yüksek Seviyeli Sistem Mimarisi

```mermaid
flowchart TD
    User["Kullanıcı (Windows 10/11)"] --> Qt["PySide6 Qt Kontrol Merkezi (337 Form · 256-Grup ChatAgent)"]
    User --> Web["Web Studio ve PE Lab (127.0.0.1 Loopback)"]

    Qt --> API["FastAPI Çekirdeği ve /v1 OpenAI Köprüsü (CSRF · RBAC · Kiracı İzolasyonu)"]
    Web --> API

    API --> Cortex["DeepPanda Sovereign Cortex 506.01M (28L GQA · RoPE · SwiGLU · BF16)"]
    Cortex <-->|"5-Görev Sorgu ve Öğretmenlik"| Dream["İzole DreamSubcortex 13.77M (Boşta Uyku Konsolidasyonu)"]
    Cortex --> PureCode["DP-PureCode v1 ve _dp_selftest() Kum Havuzu"]

    API --> Gateway["Kilitli PluginGateway (61 Çekirdek Eklenti · 474 Eylem)"]
    Gateway --> Industrial["SCADA ve PLC Stüdyosu (IEC 61131-3 · Modbus RTU · 4-20mA)"]
    Gateway --> SecLab["Binary, YARA ve Clean-Room (LIEF · Capstone · ASLR/DEP)"]
    Gateway --> Council["Ortak Hibrit Konsey (Yerel Ollama · Claude · GPT · Gemini)"]
    Gateway --> ExeFactory["Otonom Proje ve .exe Hattı (unittest · PyInstaller · SHA-256)"]
```

---

## 🧩 61 Kilitli Eklenti Ekosistemi (Özet Yetenek Matrisi)

| Kategori | Başlıca Modüller | Ne Sağlar? |
| :--- | :--- | :--- |
| **1. Sıfırdan Sovereign AI & Öğrenme** | `deeppanda_native_brain`, `lora_studio`, `ktransformers` | `506.01M` yerel GPU çıkarımı, `13.77M` rüya konsolidasyonu, `DP-PureCode` dönüşümü, Gölge Hasatçı (`MultiAIShadowHarvester`), Yerel AI Radarı, 64-hizalı dinamik şekil analizi ve QLoRA veri stüdyosu |
| **2. Otonom Yazılım & `.exe` Üretimi** | `windows_host`, `venture_factory`, `workspace`, `self_evolution`, `tasks` | Çok dosyalı Python projesi oluşturma, izole sanal ortam, `unittest` doğrulaması, tek geçişte `--onefile` `.exe` derleme (`deliver_path` + Masaüstü), canlı eklenti sentezi ve geri alınabilir diff yazma |
| **3. Ortak Hibrit Konsey & Çoklu Ajan** | `multi_agent`, `agentic_core`, `autonomous_runner`, `agent_harness`, `gemini_cli`, `mcp` | `planner → architect → developer → reviewer → synthesizer` 5 aşamalı hibrit konsey, risk tabanlı politika matrisi, zamanlayıcı ve 5 yerel MCP sunucusu entegrasyonu |
| **4. Endüstriyel Otomasyon (SCADA/PLC)** | `scada_studio`, `arc_lan` | IEC 61131-3 Structured Text ve Arduino Opta / ESP32 / RP2040 / STM32 üretimi, Modbus RTU CRC-16 çerçeve simülasyonu, 4–20 mA akım döngüsü hesabı ve imzalı LAN paket protokolü |
| **5. Siber Güvenlik, Binary & Kalite** | `binary_analysis`, `redteam_eval`, `repair_capsules`, `diagnostics`, `codegraph`, `graphify` | Dosyayı çalıştırmadan PE/ELF/Mach-O tersine mühendislik, saf Python YARA tarayıcısı, Clean-Room mimari klonlama, `HMAC-SHA256` atomik onarım kapsülleri ve 9 senaryolu Prompt Red-Team testi |
| **6. Bellek, RAG, Belge & Veri** | `memory`, `knowledge`, `documents`, `database`, `sql_ast_analytics`, `research`, `repo_watch` | Qdrant + `nomic-embed-text` (`768d`) anlamsal bellek, sayfa bazlı PDF/Office/medya zengin önizleme, salt-okunur zaman sınırlı SQLite/DuckDB analitiği ve SSRF korumalı GitHub AST kod analizi |
| **7. Windows Bağışıklık & Ticari Altyapı** | `windows_watchdog`, `licensing`, `saas_platform`, `shopify_cj`, `shopier`, `updater` | Çöken yerel süreçleri izleme ve onarma, çevrimdışı Ed25519 `VANA1` lisanslama + cihaz transferi, çok kiracılı JWT SaaS altyapısı ve marj korumalı e-ticaret otomasyonu |

---

## 🛡️ Güvenlik ve Gizlilik İlkeleri

- **Varsayılan `%100` Yerel Sınır (`127.0.0.1`):** API, Web Studio ve veritabanı servisleri yalnızca yerel geri döngü (*loopback*) arayüzünde açılır; açık bulut onayı verilmedikçe hiçbir dosya veya araç bağlamı dış ağa çıkmaz.
- **Zorunlu İnsan Onayı (*Human-in-the-Loop*):** Dosya yazma, silme, komut yürütme, paket kurma, kayıt defteri işlemi ve haricî MCP çağrılarının tamamı **SHA-256 özetli diff önizlemesi ve tek kullanımlık kullanıcı onayı** gerektirir; hiçbir model kendi kendine onay veremez.
- **Kilitli Çekirdek ve Konteyner Sıkılaştırması:** `61` çekirdek eklenti çalışma zamanında ezilemez (`422`); Docker profilinde servisler `non-root` (`10001:10001`), salt-okunur kök dosya sistemi (`read_only: true`), `cap_drop: [ALL]` ve `no-new-privileges` ilkeleriyle çalışır.
- **Şifreli Yedekleme:** Yerel çalışma verileri çevrimiçi SQLite WAL kopyası + `PBKDF2-HMAC-SHA256` (`600.000` iterasyon) + `AES-256-GCM` ile `.dpbak` arşivleri halinde yedeklenir.

---

## 📬 Erişim, Dağıtım ve İletişim

| Kanal | Bilgi |
| :--- | :--- |
| **30 Günlük Ücretsiz Deneme (`.exe`)** | **[`DeepPanda-Trial-Setup.exe` İndir (`v1.7.4` · `17,7 MB`)](https://github.com/deeppandaa/deeppandaa-DeepPanda-AI-Next-i-zel-yap-readme-/releases/download/v1.7.4/DeepPanda-Trial-Setup.exe)** · [`SHA-256`](https://github.com/deeppandaa/deeppandaa-DeepPanda-AI-Next-i-zel-yap-readme-/releases/download/v1.7.4/DeepPanda-Trial-Setup.sha256) |
| **Microsoft Store** | `DeepPanda AI` (`Store ID: 9ND83RZ2W84R`) |
| **WinGet Kurulumu** | `winget install DeepPanda.DeepPandaAI` |
| **Özel Kaynak Depo Erişimi** | İş birliği, teknik denetim veya özel bağlantı yetkisi için bu depoda **Issue** açabilir ya da **[`@deeppandaa`](https://github.com/deeppandaa)** üzerinden iletişime geçebilirsiniz. |

---

<div align="center">
  <sub>© 2026 DeepPanda AI · Tüm hakları saklıdır. Kaynak kodları ve <code>DeepPandaBrainCore</code> model ağırlıkları özel depoda korunmaktadır.</sub>
</div>
