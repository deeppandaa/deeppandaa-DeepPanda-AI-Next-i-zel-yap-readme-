# ğŸ¼ DeepPanda AI Next (`v2.1.9`)

<p align="center">
  <a href="README.md"><strong>ğŸ‡¬ğŸ‡§ English Documentation</strong></a> Â· <strong>ğŸ‡¹ğŸ‡· TÃ¼rkÃ§e (GeÃ§erli)</strong>
</p>

**AylÄ±k Bulut Yapay ZekÃ¢ FaturalarÄ±nÄ± SÄ±fÄ±rlayÄ±n &amp; Åirket Verilerini Cihazda Tutun â€” Beyaz Yaka, Mavi Yaka / Saha Ekipleri, YazÄ±lÄ±mcÄ±lar &amp; KOBÄ°'ler Ä°Ã§in (Windows 10/11 x64)**

| Kimler Ä°Ã§in? | SaÄŸladÄ±ÄŸÄ± Somut Fayda |
| :--- | :--- |
| **ğŸ‘” Beyaz Yaka (Finans, Ä°K, Hukuk, Operasyon)** | SÃ¶zleÅŸmeleri, PDF raporlarÄ±nÄ±, Excel verilerini ve Ã§ift-kayÄ±t SQLite ERP defterlerini ÅŸirket dÄ±ÅŸÄ±na tek bayt veri Ã§Ä±karmadan saniyeler iÃ§inde analiz edip raporlar (tam KVKK/GDPR gÃ¼venliÄŸi). |
| **ğŸ› ï¸ Mavi Yaka, BakÄ±m &amp; Saha IT Ekipleri** | **[DeepPanda PXE Station (`9NHP5B91XSTR`)](https://apps.microsoft.com/detail/9NHP5B91XSTR)** ile bozuk/internetsiz PC'lerin `PCI/USB` donanÄ±m kimliklerini tarar, eksik INF sÃ¼rÃ¼cÃ¼leri eÅŸleÅŸtirir, mevcut modemi bozmadan ProxyDHCP/TFTP/HTTP ile aÄŸdan kurulum yapar; SCADA `4-20 mA` ve USB/COM seri port arÄ±zalarÄ±nÄ± yerelde Ã§Ã¶zer. |
| **ğŸ’» YazÄ±lÄ±m GeliÅŸtiriciler &amp; DevOps** | Yerel modellerin uydurma kod sorununu AST + izole `_dp_selftest()` (`||r|| < 1e-10`) doÄŸrulamasÄ±yla bitirir; `Ã‡ift-GPU (RTX + Intel iGPU 47.7 GB)` zamanlama ve Ã§evrimdÄ±ÅŸÄ± CycloneDX SBOM / CRA gÃ¼venlik denetimi sunar. |
| **ğŸ¢ KOBÄ° &amp; Ä°ÅŸletme Sahipleri** | KiÅŸi baÅŸÄ± aylÄ±k pahalÄ± bulut abonelikleri yerine tek kurulumla (`$7.50/ay`, `$25/yÄ±l`, `$50/2 yÄ±l` veya YÄ±lbaÅŸÄ±na Ã¶zel `$120/3 yÄ±l Pro`) yÄ±llÄ±k binlerce dolar tasarruf saÄŸlar. |

*Ä°lk Kurulum `506M â†’ 500B+` Otomatik Dil Modeli SihirbazÄ± Â· 506.01M SÄ±fÄ±rdan Sovereign Cortex Â· `System-One` 0-Token OlasÄ±lÄ±k KapÄ±sÄ± Â· 70 Ã‡ekirdek Eklenti (`559` Eylem) Â· CanlÄ± `TR / EN / AR (RTL)` MasaÃ¼stÃ¼ Qt &amp; Web Studio*

[![Microsoft Store'dan Ä°ndir](https://img.shields.io/badge/Microsoft_Store-YayÄ±nda_(9ND83RZ2W84R)-0078D4?style=for-the-badge&logo=microsoft)](https://apps.microsoft.com/detail/9ND83RZ2W84R)
[![Son Beta / Deneme SÃ¼rÃ¼mÃ¼](https://img.shields.io/badge/Beta_%26_30_GÃ¼n_Deneme-v2.1.9_(Windows_x64)-0284c7?style=for-the-badge&logo=windows)](https://github.com/deeppandaa/deeppandaa-DeepPanda-AI-Next-i-zel-yap-readme-/releases/tag/v2.1.9)
[![Resmi VANA1 Lisans SatÄ±n Al](https://img.shields.io/badge/Gumroad-VANA1_Lisans_SatÄ±n_Al-ff90e8?style=for-the-badge&logo=gumroad&logoColor=000)](https://emrekocak.gumroad.com/l/deeppanda-ai-1year)
[![YouTube 1080p CanlÄ± Ã‡alÄ±ÅŸma Demosu](https://img.shields.io/badge/YouTube-18_Dk_Masterclass_Ä°zle_(TR%2FEN)-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://youtu.be/KhrZlEaBu8k)
[![CanlÄ± Ä°nteraktif AI KÄ±yaslama & Yetenek PortalÄ±](https://img.shields.io/badge/CanlÄ±_Web_PortalÄ±-AI_KarÅŸÄ±laÅŸtÄ±rma_Grafikleri_%26_Yandex_Disk-10b981?style=for-the-badge&logo=googlechrome&logoColor=white)](https://deeppandaa.github.io/deeppandaa-DeepPanda-AI-Next-i-zel-yap-readme-/)
[![Åirketlere Ã–zel Eklenti ve Ajan Talebi](https://img.shields.io/badge/Kurumsal-Ã–zel_Eklenti_%26_Ajan_Ä°ste-0ea5e9?style=for-the-badge&logo=gmail&logoColor=white)](mailto:emrekocak42@gmail.com?subject=%C5%9Eirket%20%C4%B0%C3%A7in%20%C3%96zel%20DeepPanda%20AI%20Eklenti%20%2F%20Ajan%20Talebi&body=%C5%9Eirket%20Ad%C4%B1%3A%20%0A%C4%B0htiya%C3%A7%20(ERP%20%2F%20RAG%20%2F%20PXE%20%2F%20SCADA)%3A%20%0ABilgisayar%20%2F%20Kullan%C4%B1c%C4%B1%20Say%C4%B1s%C4%B1%3A%20%0ANotlar%3A%20)
[![BaÄŸÄ±ÅŸ ve Destek](https://img.shields.io/badge/BaÄŸÄ±ÅŸ-DeepPanda_AI_Destekle-ea4aaa?style=for-the-badge&logo=githubsponsors&logoColor=white)](https://deeppandaa.github.io/deeppandaa-DeepPanda-AI-Next-i-zel-yap-readme-/#support-donate)

---

## ğŸ“Š CanlÄ± Ä°nteraktif Yapay ZekÃ¢ KarÅŸÄ±laÅŸtÄ±rma & Yetenek PortalÄ± (`0-Sunucu` Â· Yandex Disk & HTTPS)

- ğŸŒ **[CanlÄ± Ä°nteraktif KarÅŸÄ±laÅŸtÄ±rma & Yetenek Web SayfasÄ±nÄ± AÃ§ (`TR / EN`)](https://deeppandaa.github.io/deeppandaa-DeepPanda-AI-Next-i-zel-yap-readme-/)** â€” DeepPanda Sovereign AI mimarisini **GPT-4o, Claude Sonnet, Gemini Pro ve Ham Yerel 7B LLM'lerle** 6 eksenli interaktif **SVG Radar GrafiÄŸi**, sekmeli baÅŸarÄ± Ã§ubuklarÄ±, **Bulut Maliyet/Tasarruf HesaplayÄ±cÄ±sÄ±**, 11 kartlÄ± **Yetenek AtlasÄ±** ve **Yandex Disk CanlÄ± Cloud API (`?ydisk=`)** baÄŸlayÄ±cÄ±sÄ±yla kÄ±yaslayÄ±n.
- ğŸ§ª **[Tekrarlanabilir Ham Benchmark KayÄ±tlarÄ± (`/benchmarks/`)](benchmarks/README.md)** Â· **[Ham Vanilla Ollama `qwen2.5-coder:7b` vs. DeepPanda `AST + _dp_selftest()` KÄ±yaslamasÄ±](benchmarks/vanilla_ollama_vs_deeppanda.md)** â€” `17/17` Doktora Ã§Ã¶zÃ¼cÃ¼sÃ¼ ve `11/11` Kurumsal motorun izole `-I` sandbox Ã§Ä±ktÄ± loglarÄ± ve Vanilla Ollama `7B` yan yana hata/baÅŸarÄ± karÅŸÄ±laÅŸtÄ±rmasÄ±.
- â˜ï¸ **[ResmÃ® Yandex Disk CanlÄ± PaylaÅŸÄ±m KlasÃ¶rÃ¼ (`DeepPanda-AI-Portal`)](https://disk.yandex.com.tr/d/sq0NBiS1dJ-ctg)** Â· **[Sunucusuz Yandex Disk Web Paketi Ä°ndir (`DeepPanda-YandexDisk-Serverless-Portal.zip`)](https://github.com/deeppandaa/deeppandaa-DeepPanda-AI-Next-i-zel-yap-readme-/releases/download/v2.1.7/DeepPanda-YandexDisk-Serverless-Portal.zip)** â€” Yandex Disk klasÃ¶rÃ¼nÃ¼zden hiÃ§bir sunucuya ihtiyaÃ§ duymadan doÄŸrudan aÃ§Ä±lan tek dosyalÄ± interaktif portal + otomatik Yandex Disk Cloud API yayÄ±n betiÄŸi.

---

## ğŸ¬ CanlÄ± Masterclass & Ã‡alÄ±ÅŸma DemolarÄ± (`1080p` Â· `TR / EN`)

<p align="center">
  <a href="https://youtu.be/KhrZlEaBu8k">
    <img src="assets/demo_video_poster_v213.png" alt="DeepPanda AI Next v2.1.7 + PXE Station 18 DakikalÄ±k CanlÄ± Masterclass (TR/EN)" width="960" />
  </a>
</p>

- ğŸ“ **[YouTube'da Tam `18:48` CanlÄ± Masterclass'Ä± Ä°zle (`TR / EN` Â· GerÃ§ek RAM/RTX GPU + 14 Web StÃ¼dyosu + PXE Station Beta + VirtualBox Testi)](https://youtu.be/KhrZlEaBu8k)**
- â–¶ï¸ **[YouTube Ãœzerinde `5:09` CanlÄ± Ã‡alÄ±ÅŸma Demosunu Ä°zle (`1080p` + BÃ¶lÃ¼mler Â· `v2.1.3` Ã¼zerinde kaydedildi)](https://youtu.be/pIX2Qmj40WY)**
- ğŸ”¬ **[YouTube'da Kesintisiz `1x` CanlÄ± Yerel KanÄ±tÄ± Ä°zle (`v2.1.7` Â· EN + RTX 4060 `nvidia-smi` + `0` DÄ±ÅŸ AÄŸ + `_dp_selftest()`)](https://youtu.be/ih8mgCPmYkc)** Â· **[DoÄŸrudan `.mp4`](https://github.com/deeppandaa/deeppandaa-DeepPanda-AI-Next-i-zel-yap-readme-/releases/download/v2.1.7/DeepPanda-AI-v2.1.7-Live-1x-Proof-EN.mp4)**
- ğŸ“¥ **[DoÄŸrudan `.mp4` Ä°ndir â€” Tam Demo (`19,4 MB`)](https://github.com/deeppandaa/deeppandaa-DeepPanda-AI-Next-i-zel-yap-readme-/releases/download/v2.1.3/DeepPanda-AI-v2.1.3-Full-Demo-EN.mp4)** Â· **[`1:23` KÄ±sa Fragman (`6,3 MB`)](https://github.com/deeppandaa/deeppandaa-DeepPanda-AI-Next-i-zel-yap-readme-/releases/download/v2.1.3/DeepPanda-AI-v2.1.3-Social-Highlight-EN.mp4)**

---

> [!IMPORTANT]
> ### ğŸ”’ Ã–zel (Private) Kaynak Depo, ResmÃ® DokÃ¼mantasyon & Beta KanalÄ±
> **DeepPanda AI Next** projesinin kaynak kodlarÄ±, ticari `VANA1` lisanslama altyapÄ±sÄ± ve kurumsal gÃ¼venlik bileÅŸenleri fikrÃ® mÃ¼lkiyet korumasÄ± kapsamÄ±nda **Ã¶zel (`Private`) ana depoda** muhafaza edilmektedir.
>
> **Bu herkese aÃ§Ä±k (`Public`) depo;** Microsoft Store kullanÄ±cÄ±larÄ±, geliÅŸtiriciler ve kurumlar iÃ§in **Ã§ift dilli (`TR / EN`) ayrÄ±ntÄ±lÄ± teknik mimari kÄ±lavuzu, erken eriÅŸim / Beta derlemeleri, 30 gÃ¼nlÃ¼k Ã¼cretsiz deneme merkezi ve SHA-256 doÄŸrulamalÄ± `506M` Sovereign BrainPack indirme yansÄ±sÄ±** olarak sunulmaktadÄ±r.
>
> - ğŸ›ï¸ **ResmÃ® Microsoft Store SayfasÄ± (KararlÄ± SÃ¼rÃ¼m):** **[`DeepPanda AI â€” Microsoft Store (9ND83RZ2W84R)`](https://apps.microsoft.com/detail/9ND83RZ2W84R)**
> - ğŸ§ª **Erken EriÅŸim Beta & 30 GÃ¼nlÃ¼k Deneme:** **5 AÅŸamalÄ± Cihaz KeÅŸfi & Otonom `.EXE` Ãœretim HattÄ±**, **20 Maddelik Derleme Ã–ncesi Kanarya KapÄ±sÄ±**, **Semantik QdrantKB RAG**, **Kurumsal Otomatik Port Ã‡akÄ±ÅŸma KorumasÄ±**, **`Windows.Services.Store` Eklenti Lisanslama**, **Ä°lk Kurulum `506M â†’ 500B+` Otomatik Dil Modeli SeÃ§im SihirbazÄ±** ve canlÄ± `Gemini 3.5 Flash Lite` + `Qwen 2.5` yÃ¶nlendirmesi iÃ§eren en yeni **`v2.1.9` Kurulum Paketini (`DeepPanda-Trial-Setup.exe`)** aÅŸaÄŸÄ±dan indirebilirsiniz.
> - ğŸ›°ï¸ **YENÄ° â€” DeepPanda PXE Station (`Beta v1.0` Â· KOBÄ°, Bilgi Ä°ÅŸlem & Saha Servisleri Ä°Ã§in):** Herhangi bir Windows bilgisayarÄ± bulut sunucusu gerektirmeden yerel aÄŸdan (`LAN`) iÅŸletim sistemi/sÃ¼rÃ¼cÃ¼ yÃ¼kleyen PXE daÄŸÄ±tÄ±m istasyonuna dÃ¶nÃ¼ÅŸtÃ¼rÃ¼n (`ProxyDHCP 67/4011 + TFTP 69 + HTTP Boot 8095`, WMI/PnP HWID donanÄ±m eÅŸleÅŸtirme, Ed25519 + SHA-256 imzalÄ± katalog, VirtualBox 7.2.14 doÄŸrulamalÄ± Â· Store ID **`9NHP5B91XSTR`** sertifikasyon sÃ¼recinde):
>   - **[`DeepPanda-PXE-Station-Store.msix` Ä°ndir (`45.4 MB` Â· Beta v1.0)](https://github.com/deeppandaa/deeppandaa-DeepPanda-AI-Next-i-zel-yap-readme-/releases/download/pxe-beta-v1.0/DeepPanda-PXE-Station-Store.msix)** Â· **[TaÅŸÄ±nabilir `DeepPandaPXE.exe`](https://github.com/deeppandaa/deeppandaa-DeepPanda-AI-Next-i-zel-yap-readme-/releases/download/pxe-beta-v1.0/DeepPandaPXE.exe)** Â· **[`SHA-256` & SÃ¼rÃ¼m NotlarÄ±](https://github.com/deeppandaa/deeppandaa-DeepPanda-AI-Next-i-zel-yap-readme-/releases/tag/pxe-beta-v1.0)**
> - ğŸ”‘ **ResmÃ® Ã‡evrimdÄ±ÅŸÄ± `VANA1` Lisans Paketleri (Gumroad AnÄ±nda Teslimat):**
>   - **[AylÄ±k Lisans ($7.50+)](https://emrekocak.gumroad.com/l/deeppanda-ai-monthly)** Â· **[1 YÄ±llÄ±k Lisans ($25+)](https://emrekocak.gumroad.com/l/deeppanda-ai-1year)** Â· **[2 YÄ±llÄ±k Lisans ($50+)](https://emrekocak.gumroad.com/l/deeppanda-ai-2year)** Â· **[3 YÄ±llÄ±k Lisans (~~$189~~ $120+ Â· YÄ±lbaÅŸÄ± FÄ±rsatÄ±)](https://emrekocak.gumroad.com/l/deeppanda-ai-3year)**
> - ğŸ‡¬ğŸ‡§ **English Guide:** Switch to **[`README.md`](README.md)** for full English documentation.

---

> [!TIP]
> ### â¬‡ï¸ Beta, 30 GÃ¼nlÃ¼k Deneme SÃ¼rÃ¼mÃ¼ & Sovereign `506M` BrainPack Ä°ndir (Windows 10/11 x64 Â· `v2.1.9` Â· `TR / EN / AR`)
> Herhangi bir bulut hesabÄ± veya yÃ¶netici yetkisi (`UAC`) gerekmeden **DeepPanda AI Next `v2.1.9`** masaÃ¼stÃ¼ Qt Kontrol Merkezi, **Ä°lk Kurulum `506M â†’ 500B+` Dil Modeli SihirbazÄ±**, 14 stÃ¼dyolu MÃ¼hendislik ÃœssÃ¼, `System-One` olasÄ±lÄ±ksal karar kapÄ±sÄ± ve Heterojen Ã‡ift-GPU (`RTX + Intel iGPU`) ortamÄ±nÄ± kendi bilgisayarÄ±nÄ±zda **30 gÃ¼n boyunca Ã¼cretsiz** deneyebilirsiniz (tek tÄ±kla **`ğŸŒ TR | EN | AR`** canlÄ± dil & kilidi deÄŸiÅŸtiricisi dahildir):

> - ğŸ“¦ **[`DeepPanda-Trial-Setup.exe` Ä°ndir (`18,1 MB` Â· `v2.1.9` DoÄŸrudan Ä°ndirme)](https://github.com/deeppandaa/deeppandaa-DeepPanda-AI-Next-i-zel-yap-readme-/releases/download/v2.1.9/DeepPanda-Trial-Setup.exe)** Â· **[`SHA-256 DosyasÄ±`](https://github.com/deeppandaa/deeppandaa-DeepPanda-AI-Next-i-zel-yap-readme-/releases/download/v2.1.9/DeepPanda-Trial-Setup.sha256)** Â· **[`TÃ¼m SÃ¼rÃ¼mler (Releases)`](https://github.com/deeppandaa/deeppandaa-DeepPanda-AI-Next-i-zel-yap-readme-/releases)**
>   - **Kurulum SHA-256 Ã–zeti:** `bc9a29f249ff74330201595744e40e3eca0bb40be976dff9dc8c15ba6fc61a70`
> - ğŸ§  **[`DeepPanda-Sovereign-500M-BrainPack.zip` Ä°ndir (`959,8 MB` Â· 80/80 Doktora + 11-Alan + Otonom ERP + Sentez + SystemCore v2 EÄŸitilmiÅŸ 506M + 22.72M)](https://github.com/deeppandaa/deeppandaa-DeepPanda-AI-Next-i-zel-yap-readme-/releases/download/v2.1.2/DeepPanda-Sovereign-500M-BrainPack.zip)** Â· **[`SHA-256 DosyasÄ±`](https://github.com/deeppandaa/deeppandaa-DeepPanda-AI-Next-i-zel-yap-readme-/releases/download/v2.1.2/DeepPanda-Sovereign-500M-BrainPack.sha256)** *(uygulama iÃ§indeki **`ğŸ“¥ Modeller`** sihirbazÄ± tarafÄ±ndan ilk aÃ§Ä±lÄ±ÅŸta otomatik indirilir, SHA-256 ile doÄŸrulanÄ±r ve kurulur!)*
>   - **BrainPack SHA-256 Ã–zeti:** `bc9a29f249ff74330201595744e40e3eca0bb40be976dff9dc8c15ba6fc61a70`
> - **NasÄ±l Ã‡alÄ±ÅŸÄ±r:** YÃ¶netici (`UAC`) istemi olmadan kullanÄ±cÄ± modunda `%LOCALAPPDATA%\Programs\DeepPanda` altÄ±na kurulur. Temiz bir bilgisayarda **Dil Modeli SeÃ§im SihirbazÄ±** otomatik aÃ§Ä±lÄ±r; tek tÄ±kla **Sovereign Cortex `506M`**, kullanÄ±cÄ± modu **Ollama** ve **`1.5B` / `3B` / `7B` / `14B` / `32B` / `70B`** yerel modellerden **`480B` (`Qwen3-Coder 480B`) ve `671B` (`DeepSeek-V3.1 671B` / `500B+` sÄ±nÄ±fÄ±)** modellere kadar kurulum yapabilirsiniz â€” `qwen3-coder:480b-cloud` ve `deepseek-v3.1:671b-cloud` **Ollama Cloud Bridge** Ã¼zerinden Ã§alÄ±ÅŸÄ±r (~`0 MB` yerel disk; Ollama hesabÄ±yla oturum gerekir), diÄŸer tÃ¼m modeller tamamen Ã§evrimdÄ±ÅŸÄ± Ã§alÄ±ÅŸÄ±r.

---

## ğŸ”‘ ResmÃ® `VANA1` Ã‡evrimdÄ±ÅŸÄ± Kriptografik Lisans PlanlarÄ± (Gumroad)

Her Gumroad yuvasÄ± **`Stok = 1` (`Quantity: 1`)** kilitli, yalnÄ±zca size Ã¶zel tekil **Ed25519 imzalÄ± `VANA1` Ã§evrimdÄ±ÅŸÄ± lisans anahtarÄ±** teslim eder; hem **Microsoft Store (`9ND83RZ2W84R`)** sÃ¼rÃ¼mÃ¼yle hem de **`DeepPanda-Trial-Setup.exe`** ile sunucu baÄŸÄ±mlÄ±lÄ±ÄŸÄ± olmadan `%100` Ã§evrimdÄ±ÅŸÄ± Ã§alÄ±ÅŸÄ±r:

| Paket | SÃ¼re | Cihaz & Kota | Fiyat (USD) | AnÄ±nda SatÄ±n Alma BaÄŸlantÄ±sÄ± |
| :--- | :--- | :--- | :--- | :--- |
| **AylÄ±k Lisans** | `30 GÃ¼n` | 2 Cihaz Â· 5.000 istek/ay | **$7.50+** *(YÄ±lbaÅŸÄ± FÄ±rsatÄ±)* | **[AylÄ±k SatÄ±n Al (`deeppanda-ai-monthly`)](https://emrekocak.gumroad.com/l/deeppanda-ai-monthly)** |
| **1 YÄ±llÄ±k Lisans** | `365 GÃ¼n` | 5 Cihaz Â· 100.000 istek/ay | **$25+** *(YÄ±lbaÅŸÄ± FÄ±rsatÄ±)* | **[1 YÄ±llÄ±k SatÄ±n Al (`deeppanda-ai-1year`)](https://emrekocak.gumroad.com/l/deeppanda-ai-1year)** |
| **2 YÄ±llÄ±k Lisans** | `730 GÃ¼n` | 10 Cihaz Â· 500.000 istek/ay Â· Tam StÃ¼dyo EriÅŸimi | **$50+** *(YÄ±lbaÅŸÄ± FÄ±rsatÄ±)* | **[2 YÄ±llÄ±k SatÄ±n Al (`deeppanda-ai-2year`)](https://emrekocak.gumroad.com/l/deeppanda-ai-2year)** |
| **3 YÄ±llÄ±k Lisans** | `1095 GÃ¼n` | 10 Cihaz Â· 1M istek/ay Â· 50 Stok | ~~$189~~ **$120+** *(YÄ±lbaÅŸÄ± Ä°ndirimi)* | **[3 YÄ±llÄ±k SatÄ±n Al (`deeppanda-ai-3year`)](https://emrekocak.gumroad.com/l/deeppanda-ai-3year)** |

Paketler yerel `VANA1` plan anahtarlarÄ±yla eÅŸleÅŸir (`monthly`, `annual`, `biennial`/`2year`, `triennial`/`3year`; ayrÄ±ca `quarterly` ve `lifetime`). Daha Ã¶nce verilmiÅŸ anahtarlar geÃ§erliliÄŸini korur (aynÄ± Ed25519 kÃ¶kÃ¼).

---

## ğŸ„ YÄ±lbaÅŸÄ± Ä°ndirimi & `v2.1.6` Yenilikleri

<p align="center">
  <a href="https://deeppandaa.github.io/deeppandaa-DeepPanda-AI-Next-i-zel-yap-readme-/?ydisk=https%3A%2F%2Fdisk.yandex.com.tr%2Fd%2Fsq0NBiS1dJ-ctg">
    <img src="assets/DeepPanda-v216-NewYear-Banner.jpg" alt="DeepPanda AI Next v2.1.6 YÄ±lbaÅŸÄ± Ä°ndirimi Panosu" width="880" />
  </a>
</p>

## âš¡ `v2.1.6`, `v2.1.5 BrainPack`, `v2.1.3`, `v2.1.1` & `v2.1.0` Yenilikleri

- **Mutant Hybrid (`deeppanda-mutant`) & BaÄŸÄ±msÄ±z `DeepPandaWorker.exe` (`v2.1.6`):** HalÃ¼sinasyon/KanÄ±t KapÄ±sÄ±, 16 Ã§iftli dosya dÃ¶nÃ¼ÅŸtÃ¼rÃ¼cÃ¼ (`JSON <-> CSV/TSV/MD/HTML`, `ZIP`), dosyalar arasÄ± AST doÄŸrulamasÄ±, pencere modlu GUI `.exe` Ã¼retimi, okunabilir Qt onay Ã¶nizlemeleri, DNS-rebinding & HTTP gÃ¼venlik baÅŸlÄ±klarÄ±, canlÄ± doÄŸrulanan Ollama Cloud modelleri (`deepseek-v4.1-flash:cloud`, `glm-5.4:cloud`, `nemotron-3-super:cloud` + otomatik yedek) ve uygulama iÃ§i GitHub/Yandex gÃ¼ncelleme denetleyicisi.

0. **`80 / 80 (%100)` 6 SÄ±navlÄ± Egemen Beyin Mezuniyeti â€” Doktora MÃ¼hendisliÄŸi, 11-Alan Kurumsal/Saha, Otonom Ã‡ift-KayÄ±t ERP, Ã‡apraz Sentez, SystemCore v2 DonanÄ±m/Seri Port/Ã‡evrimdÄ±ÅŸÄ± EXE & DoÄŸal TÃ¼rkÃ§e (`v2.1.5 BrainPack`):**
   - **9 Anabilim DalÄ± Doktora MÃ¼hendislik DÃ¼ÅŸÃ¼nme Modeli (`26/26`):** Matematik; Kimya (ekzotermik CSTR + PID); Elektronik/RF (`Rollett K`, LNA, MNA SPICE); Makine/Termo-AkÄ±ÅŸkan; Kontrol/Robotik (`DARE` LQR + Lyapunov); Ä°nÅŸaat/Sismik (`Newmark-Beta`); Malzeme (`Arrhenius-Fick` karbÃ¼rizasyon + `Griffith-Irwin` $K_{IC}$); GÃ¼Ã§ Åebekesi (`Newton-Raphson` AC gÃ¼Ã§ akÄ±ÅŸÄ±); Bilgisayar/Sistem (`Erlang-C` kuyruk + `EDF/RMS` zamanlama + `Kripke` model denetimi) Ã§Ã¶zÃ¼cÃ¼leri (`_dp_selftest()` ile doÄŸrulanmÄ±ÅŸ).
   - **11-Alan Kurumsal YazÄ±lÄ±m, AI/MLOps, GÃ¼venlik, Saha (SCADA, TIG Argon KaynakÃ§Ä±lÄ±ÄŸÄ±, ATM Ä°kmal) & SAP/CBAP (`22/22`)** + **Otonom 4 KatmanlÄ± Ã‡ift-KayÄ±t (`BorÃ§ == Alacak`) ERP, Åema Migrasyonu & CanlÄ± DokÃ¼man â†’ GÃ¶mÃ¼lÃ¼ Qdrant (`768-D iGPU`, `22` DokÃ¼man / `161` VektÃ¶r) â†’ LoRA Boru HattÄ± (`6/6`)**.
   - **Evrensel Ã‡apraz Disiplin Sistem Sentezleyicisi (`6/6`) & SystemCore v2 DonanÄ±m/Ã‡evrimdÄ±ÅŸÄ± EXE Paketi (`8/8`):** `psutil`-baÄŸÄ±msÄ±z Stdlib Telemetri, Windows Event Log `HealthController` kendi kendini iyileÅŸtirme dÃ¶ngÃ¼sÃ¼, Ã§ift yÃ¶nlÃ¼ `CRC-8` USB/COM Seri Port (`PySerial SEND_USB`), gÃ¼venli `shell=False` `EXEC_CMD`, dÃ¼ÅŸÃ¼k VRAM `Unsloth` 4-Bit `NF4` QLoRA â†’ `GGUF` â†’ `Ollama` ve Ã§evrimdÄ±ÅŸÄ± `PyInstaller` + `Inno Setup` tek parÃ§a `.exe` kurulum mimarisi.
   - **GÃ¼ndelik TÃ¼rkÃ§e & 70-Eklenti YÃ¶nlendirme SÄ±navÄ± (`12/12`):** doÄŸal gÃ¼nlÃ¼k TÃ¼rkÃ§e istekler 70 Ã§ekirdek eklenti arasÄ±nda doÄŸru araca yÃ¶nlendirilir. Toplam: `26 + 22 + 6 + 6 + 8 + 12 = 80/80`.
   - **Denetim saÄŸlamlaÅŸtÄ±rmasÄ±:** sÄ±fÄ±r-LLM deterministik yedek niyet yÃ¶nlendirme, onay kapÄ±lÄ± doÄŸal dil sentez Ã¶nerileri (model kendi kendine onay veremez), sohbette ve `/v1/chat/completions` iÃ§inde gÃ¶mÃ¼lÃ¼ Qdrant bilgi tabanÄ± aramasÄ±, 405 Web Studio araÃ§ formu ve 14 stÃ¼dyolu MÃ¼hendislik ÃœssÃ¼.
1. **Ä°lk Kurulum `506M â†’ 500B+` Dil Modeli SeÃ§im & Otomatik Kurulum SihirbazÄ± (`v2.1.3`):** Temiz Windows 10/11 bilgisayarlarda ve VirtualBox sanal makinelerinde RAM, boÅŸ disk ve GPU donanÄ±mÄ±nÄ± otomatik algÄ±lar; tek tÄ±kla **`DeepPanda Sovereign Cortex 506M + 22.72M Alt-Beyin`**, yÃ¶netici izni gerektirmeyen sessiz **Ollama** Ã§alÄ±ÅŸma zamanÄ±, **`Qwen 2.5 Coder 1.5B / 3B / 7B / 14B / 32B`**, **`DeepSeek-R1 8B`**, **`Llama 3.3 70B`** ve **`500B+` Dev Modelleri (`Qwen3-Coder 480B` & `DeepSeek-V3.1 671B` â€” Ollama Cloud Bridge, ~`0 MB` yerel disk)** seÃ§ip indirmenizi saÄŸlar. AyrÄ±ca Microsoft Store Ã§ift tÄ±klama (`Mutex` + canlÄ± ilerleme ekranÄ±) korumasÄ± ve `Otomatik` modda yerel `Sovereign Cortex` yedeklemesi iÃ§erir.
2. **CanlÄ± Ã‡ift YÃ¶nlÃ¼ `ğŸŒ TR | EN` Ã‡oklu Dil DesteÄŸi (`v2.1.1`):** PySide6 Qt MasaÃ¼stÃ¼ Kontrol Merkezi, Ä°lk Kurulum & Model SihirbazlarÄ±, Web Studio Sohbet, 14 StÃ¼dyolu MÃ¼hendislik ÃœssÃ¼, MÃ¼ÅŸteri/Lisans PortalÄ± ve PE Lab ekranlarÄ±nÄ±n tamamÄ±nda tek tÄ±kla anÄ±nda TÃ¼rkÃ§e â†” Ä°ngilizce arayÃ¼z geÃ§iÅŸi.
3. **`System-One` SÄ±fÄ±r-Ãœretimli OlasÄ±lÄ±ksal Karar KapÄ±sÄ± & Ã–ÄŸrenen 64-Uzman HaritasÄ± (`v2.1.0`):** `POST /v1/systemone` ve `deeppanda_native_brain.system_one_decide` ile kod incelemesi, SCADA arÄ±zasÄ± ve sÃ¼rÃ¼m kapÄ±sÄ± kararlarÄ±nÄ± **`0` token Ã¼reterek** tek ileri geÃ§iÅŸte (`openvino:GPU.0` + PMI olasÄ±lÄ±k kalibrasyonu) deÄŸerlendirir; kesin olasÄ±lÄ±k daÄŸÄ±lÄ±mÄ± ($\sum p_i = 1.0$), normalize Shannon entropisi, gÃ¼ven skoru ve **3 katmanlÄ± bellek hiyerarÅŸisine** (`16 SÄ±cak VRAM` â†’ `32 IlÄ±k 47.7 GB iGPU` â†’ `16 SoÄŸuk NVMe`) yerleÅŸen 64-hÃ¼creli canlÄ± ateÅŸleme SVG haritasÄ± sunar.
4. **70 Kilitli Ã‡ekirdek Eklenti (`559` Eylem) & Heterojen Ã‡ift-GPU (`RTX + Intel iGPU 47.7 GB Havuz`):** BiÃ§imsel Model DenetÃ§isi (`formal_verifier` â€” Kripke BFS & Tarjan SCC), SRE Kaos & SLO (`chaos_resilience`), SaÄŸlama ToplamlÄ± KVKK/GDPR DLP (`privacy_dlp`), CycloneDX 1.5 SBOM & AB CRA (`sbom_compliance`), CIS/SLSA IaC KalkanÄ± (`iac_shield`), OpenAPI 3.1 SDK Forge (`api_forge`), SIMC PID Dijital Ä°kiz & RUL (`digital_twin_sim`) ve CanlÄ± NAMUR NE43 SCADA (`scada_studio`).

---

## ğŸ“Š DoÄŸrulanmÄ±ÅŸ Sistem KÄ±yaslamalarÄ± (`v2.1.9`)

| Katman | DoÄŸrulanmÄ±ÅŸ Teknik Durum |
| :--- | :--- |
| **YÃ¼rÃ¼tÃ¼cÃ¼ Yerel Sinir Ã‡ekirdeÄŸi (`sovereign_500m`)** | **506.010.880 parametre** Â· ByteLevel BPE (`vocab=8192`) Â· `28` katman Â· `d_model=1280` Â· `20Q:4KV` (5:1 GQA) Â· `RoPE` Â· `SwiGLU` Â· `BF16` (~`985 MB` VRAM) Â· `val_loss 0.022945` (CUDA) |
| **Ä°lk Kurulum Model KataloÄŸu (`ğŸ“¥ Modeller`)** | **15 CanlÄ± DoÄŸrulanmÄ±ÅŸ Model (`506M` â†’ Cloud Frontier + Otomatik Yedek)** Â· Otomatik sÄ±fÄ±r-UAC `OllamaSetup.exe` kurulumu Â· SHA-256 doÄŸrulamalÄ± `BrainPack` Â· `fast` / `rag-coder` / `tool-agent` uzman profilleri Â· `480B` / `671B` Ollama Cloud Bridge (~`0 MB` disk) |
| **`System-One` & Heterojen Ã‡ift-GPU** | **`System-One` 0-Token KapÄ±sÄ± (`/v1/systemone`)** Â· **64 HÃ¼creli Ã–ÄŸrenen Uzman HaritasÄ± + Router-Lookahead** Â· **`22.72M` `sovereign_pro` `DreamSubcortex`** (`8` katman Â· `3072` baÄŸlam Â· `val_loss 0.000902` Â· Intel iGPU OpenVINO `GPU.0` FP16 IR, **`0 MB` dGPU VRAM**) + `768-D` iGPU GÃ¶mme + QuickSync |
| **`80/80` 6 SÄ±navlÄ± Egemen Beyin Mezuniyeti** | `PHD 26/26` (9 dal) Â· `ENT 22/22` (11 alan) Â· `ERP 6/6` Â· `SYN 6/6` Â· `SC2 8/8` Â· `HUMAN 12/12` |
| **GÃ¶mÃ¼lÃ¼ Qdrant MÃ¼hendislik Bilgi TabanÄ±** | **`22` dokÃ¼man Â· `161` vektÃ¶r Â· `768-D`** Â· sohbet salt-okunur araÃ§larÄ±, `/api/agent/stream` ve `/v1/chat/completions` Ã¼zerinden aranabilir |
| **Kilitli Eklenti & Eylem Envanteri** | **70 kilitli Ã§ekirdek eklenti Â· 559 eylem** (`PluginGateway` RBAC + yalnÄ±z-yÃ¶netici aÄŸÄ±r eylemler + kiracÄ± izolasyonu) |
| **MasaÃ¼stÃ¼ (Qt) & Web MÃ¼hendislik ÃœssÃ¼ (`TR / EN`)** | Web Studio **55 grupta 405 araÃ§ formu** Â· Qt MasaÃ¼stÃ¼ **443 form** Â· **32 Katalog kartÄ±** Â· Web **`/engineering-hub.html` (14 StÃ¼dyo)** + **`/pe-lab.html`** Â· CanlÄ± **`ğŸŒ TR | EN`** dil desteÄŸi |
| **Otomatik Kalite & GÃ¼venlik KapÄ±larÄ±** | **pytest: 975 geÃ§ti, 1 atlandÄ± (1.652 alt test)** Â· [`/benchmarks/` ham kanÄ±t loglarÄ±](benchmarks/README.md) Â· [`Vanilla 7B vs DeepPanda`](benchmarks/vanilla_ollama_vs_deeppanda.md) Â· Bandit **0 HIGH** Â· `pip-audit` **0 aÃ§Ä±k** |
| **DaÄŸÄ±tÄ±m & Lisanslama** | **[Microsoft Store (`9ND83RZ2W84R`)](https://apps.microsoft.com/detail/9ND83RZ2W84R)** Â· **`DeepPanda-Trial-Setup.exe`** Â· **[Gumroad VANA1 MaÄŸazasÄ±](https://emrekocak.gumroad.com/l/deeppanda-ai-1year)** Â· **WinGet (`DeepPanda.DeepPandaAI` `2.1.6`)** Â· Ed25519 Ä°mzalÄ± Otomatik GÃ¼ncelleyici |
| **Sunucusuz KÄ±yaslama PortalÄ±** | **[0-sunucu GitHub Pages portalÄ±](https://deeppandaa.github.io/deeppandaa-DeepPanda-AI-Next-i-zel-yap-readme-/)** (Yandex Disk ile eÅŸitlenir) Â· OpenAI uyumlu `/v1/chat/completions` + `/v1/systemone` |

---

## ğŸ—ï¸ Ãœst DÃ¼zey Sistem Mimarisi (`v2.1.9`)

```mermaid
flowchart TD
    User["GeliÅŸtirici / MÃ¼hendis (Windows 10/11 Â· TR / EN / AR)"] --> Qt["PySide6 Qt Kontrol Merkezi (506Mâ€“500B+ Model SihirbazÄ± Â· 443 Form Â· TR/EN/AR)"]
    User --> Web["Web Studio, MÃ¼hendislik ÃœssÃ¼ v2.1.9 (14 StÃ¼dyo) & PE Lab (127.0.0.1:8787 Â· TR/EN/AR)"]
    User --> Portal["Sunucusuz KÄ±yaslama PortalÄ± (GitHub Pages + Yandex Disk)"]

    Qt --> API["FastAPI Ã‡ekirdeÄŸi, /v1 OpenAI KÃ¶prÃ¼sÃ¼ & /v1/systemone (CSRF Â· RBAC Â· KiracÄ± Ä°zolasyonu)"]
    Web --> API

    API --> Cortex["1. Birincil dGPU (NVIDIA RTX): Sovereign Cortex 506.01M (28L GQA Â· BF16)"]
    Cortex <-->|"System-One 0-Token KapÄ±sÄ± & 64-Uzman HaritasÄ±"| Dream["2. YardÄ±mcÄ± iGPU (Intel iGPU + 47.7 GB Havuz): DreamSubcortex 22.72M FP16 + 768D VektÃ¶rler + QuickSync"]
    Cortex --> AutoEng["Otonom MÃ¼hendis & BiÃ§imsel DoÄŸrulayÄ±cÄ± (Kripke BFS Â· Tarjan SCC Â· unittest)"]
    Cortex --> PhD["9-Dal Doktora (26/26) & 11-Alan Kurumsal (22/22) AkÄ±l YÃ¼rÃ¼tme"]
    Cortex --> ERP["Otonom Ã‡ift-KayÄ±t ERP & GÃ¶mÃ¼lÃ¼ Qdrant 768-D (22 dokÃ¼man / 161 vektÃ¶r)"]
    Cortex --> Synth["Ã‡apraz Disiplin Sistem Sentezleyici (onay kapÄ±lÄ± Ã¶neriler)"]
    Cortex --> SC2["SystemCore v2: DonanÄ±m Telemetrisi, USB/COM Seri Port & Ã‡evrimdÄ±ÅŸÄ± EXE"]

    API --> Gateway["Kilitli PluginGateway (70 Ã‡ekirdek Eklenti Â· 559 Eylem)"]
    Gateway --> Industrial["SCADA NAMUR NE43, PID Dijital Ä°kiz, ISO 10816-3 & RUL"]
    Gateway --> DevSecOps["CycloneDX SBOM, AB CRA, CIS/SLSA IaC KalkanÄ± & OpenAPI 3.1 Forge"]
    Gateway --> PrivacySRE["KVKK/GDPR SaÄŸlama ToplamlÄ± DLP, k-Anonimlik, SRE Kaos/SLO & Edge GGUF PlanlayÄ±cÄ±"]
    Gateway --> SecLab["Binary PE/ELF/Mach-O, YARA, Clean-Room, GÃ¶rselden-ArayÃ¼ze & AI FinOps"]
```

---

## ğŸ¢ Åirketlere Ã–zel Eklenti / Ajan Talebi & â¤ï¸ BaÄŸÄ±ÅŸ AlanÄ±

> [!NOTE]
> ### Åirketinize Ã–zel Ã‡evrimdÄ±ÅŸÄ± Eklenti veya Yapay ZekÃ¢ AjanÄ± YaptÄ±rÄ±n (Tek TÄ±k HazÄ±r E-Posta)
> Verilerinizi buluta Ã§Ä±karmadan Ã§alÄ±ÅŸan **Ã¶zel ERP/SQL eklentisi, kurumsal dokÃ¼man RAG ajanÄ±, SCADA/donanÄ±m entegrasyonu veya PXE toplu kurulum akÄ±ÅŸÄ±** iÃ§in doÄŸrudan hazÄ±r e-posta ÅŸablonuyla bize ulaÅŸabilirsiniz:
>
> - **[âœ‰ï¸ HazÄ±r E-Posta Penceresini AÃ§ (`emrekocak42@gmail.com`)](mailto:emrekocak42@gmail.com?subject=%C5%9Eirket%20%C4%B0%C3%A7in%20%C3%96zel%20DeepPanda%20AI%20Eklenti%20%2F%20Ajan%20Talebi&body=%C5%9Eirket%20Ad%C4%B1%3A%20%0A%C4%B0htiya%C3%A7%20(ERP%20%2F%20RAG%20%2F%20PXE%20%2F%20SCADA)%3A%20%0ABilgisayar%20%2F%20Kullan%C4%B1c%C4%B1%20Say%C4%B1s%C4%B1%3A%20%0A%C3%87al%C4%B1%C5%9Fma%20Tercihi%20(%25100%20%C3%87evrimd%C4%B1%C5%9F%C4%B1%20%2F%20Hibrit)%3A%20%0ANotlar%3A%20)**
> - Veya interaktif form iÃ§in **[CanlÄ± Web PortalÄ± â€” Ã–zel Ajan BÃ¶lÃ¼mÃ¼ (`#custom-enterprise-agent`)](https://deeppandaa.github.io/deeppandaa-DeepPanda-AI-Next-i-zel-yap-readme-/#custom-enterprise-agent)** sayfasÄ±nÄ± aÃ§abilirsiniz.
>
> ### â¤ï¸ BaÄŸÄ±msÄ±z GeliÅŸtirmeye Destek Olun (BaÄŸÄ±ÅŸ & Sponsorluk)
> DeepPanda AI ve PXE Station projelerinin Ã¼cretsiz sÃ¼rÃ¼mlerini, Ã§evrimdÄ±ÅŸÄ± `506M` Sovereign BrainPack eÄŸitimlerini ve donanÄ±m testlerini desteklemek isterseniz:
> - **[â˜• Gumroad Ãœzerinden Destek / BaÄŸÄ±ÅŸ (`$7.50+`)](https://emrekocak.gumroad.com/l/deeppanda-ai-monthly)** Â· **[â¤ï¸ GitHub Sponsor & BaÄŸÄ±ÅŸ SayfasÄ±](https://deeppandaa.github.io/deeppandaa-DeepPanda-AI-Next-i-zel-yap-readme-/#support-donate)** Â· **[ğŸ¤ Sponsorluk Ä°letiÅŸimi (E-Posta)](mailto:emrekocak42@gmail.com?subject=DeepPanda%20AI%20Sponsorluk%20%2F%20Ba%C4%9F%C4%B1%C5%9F)**

---

## ğŸ›¡ï¸ GÃ¼venlik ve Gizlilik Ä°lkeleri

- **VarsayÄ±lan %100 Yerel Loopback SÄ±nÄ±rÄ± (`127.0.0.1`):** TÃ¼m API, Web Studio, MÃ¼hendislik ÃœssÃ¼ ve veritabanÄ± servisleri yalnÄ±zca localhost'a baÄŸlanÄ±r; bir bulut saÄŸlayÄ±cÄ± Ã§aÄŸrÄ±sÄ±nÄ± aÃ§Ä±kÃ§a onaylamadÄ±ÄŸÄ±nÄ±z sÃ¼rece (isteÄŸe baÄŸlÄ± `privacy_dlp` Ã¶n-maskelemesiyle) hiÃ§bir dosya veya istem bilgisayarÄ±nÄ±zdan Ã§Ä±kmaz.
- **Zorunlu Ä°nsan OnayÄ± (Human-in-the-Loop):** Dosya yazma, silme, kabuk komutlarÄ±, paket kurulumlarÄ±, SBOM/rapor dÄ±ÅŸa aktarÄ±mlarÄ±, gÃ¼ncelleme sahneleme ve harici MCP Ã§aÄŸrÄ±larÄ± **SHA-256 fark Ã¶nizlemesi ve tek kullanÄ±mlÄ±k kullanÄ±cÄ± onayÄ±** gerektirir; model Ã§Ä±ktÄ±sÄ± kendi kendine onay veremez.
- **DeÄŸiÅŸtirilemez Ã‡ekirdek & Konteyner SÄ±kÄ±laÅŸtÄ±rma:** `70` Ã§ekirdek eklentinin tamamÄ± Ã§alÄ±ÅŸma anÄ±nda yazmaya karÅŸÄ± korumalÄ±dÄ±r (`HTTP 422`); Docker profilleri `non-root` (`10001:10001`), `read_only: true`, `cap_drop: [ALL]` ve `no-new-privileges` ile Ã§alÄ±ÅŸÄ±r.
- **Åifreli Yedekler:** Yerel durum, Ã§evrimiÃ§i SQLite WAL anlÄ±k gÃ¶rÃ¼ntÃ¼leri + `PBKDF2-HMAC-SHA256` (`600.000` iterasyon) + `AES-256-GCM` `.dpbak` arÅŸivleriyle yedeklenir.

---

## ğŸ› ï¸ Sorun Giderme (Kurulum, Portlar, Modeller & GÃ¼ncellemeler)

- **Port Ã‡akÄ±ÅŸmasÄ± (`8787` / `8788` / `11434` / `6333`):** BaÅŸlatÄ±cÄ±lar `8787â€“8837` (Standalone) ve `8788` (Docker) aralÄ±ÄŸÄ±nÄ± otomatik tarar; baÅŸka servis portu tutuyorsa boÅŸ porta geÃ§er.
- **Harici Disk / Yeniden BaÅŸlatma SonrasÄ± BoÅŸ Model Listesi:** `run-web.ps1` ve model kataloÄŸu `C:`â€“`Z:` sÃ¼rÃ¼cÃ¼lerini ve `%LOCALAPPDATA%\DeepPanda\models_location.json` ayarÄ±nÄ± (`F:\DeepPanda Agentic Al\models\ollama`) otomatik algÄ±layÄ±p boÅŸ Ollama sÃ¼recini yeniden baÄŸlar.
- **8 GB VRAM & BaÄŸlam SÄ±nÄ±rlarÄ±:** CPU gÃ¶revleri (`watch`, `dos`, `rag`, izole Ã§eviri) GPU yÃ¼kÃ¼ olmadan `cpu_light` ÅŸeridinde Ã§alÄ±ÅŸÄ±r; `506M` `2048` baÄŸlamlÄ± eÄŸitimlerde optimizer durumu otomatik olarak System RAM'e taÅŸÄ±nÄ±r (`offload_optimizer_to_ram`).
- **YÃ¼kseltme SÄ±rasÄ±nda AyarlarÄ±n KorunmasÄ±:** `DeepPanda-Setup.exe` ve Store gÃ¼ncellemeleri `%LOCALAPPDATA%\DeepPanda` altÄ±ndaki kalÄ±cÄ± ayarlarÄ± (`config.json`, `ai_routing_policy.json`, `models_location.json`, `cloud-providers.json`, `native_brain_location.json`) korur; aÃ§Ä±lÄ±ÅŸta yalnÄ±zca `runtime_state.json` temiz (`idle`) duruma Ã§ekilir.

---

<div align="center">
  <sub>Â© 2026 DeepPanda AI Â· TÃ¼m haklarÄ± saklÄ±dÄ±r. Kaynak kodlarÄ± Ã¶zel depoda korunmaktadÄ±r. Â· <a href="README.md">English (EN)</a></sub>
</div>
