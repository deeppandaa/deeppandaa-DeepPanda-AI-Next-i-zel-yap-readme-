/* DeepPanda AI — Google Analytics 4 (GA4) + Google Ads (gtag.js) Conversion & Attribution Tracker */
(() => {
  const UTM_STORAGE_KEY = "dp_ad_attribution_v1";
  const TRACKED_PARAMS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "wbraid", "gbraid"];

  const GUMROAD_PLANS = {
    "deeppanda-ai-monthly": { item_id: "dp-monthly", item_name: "DeepPanda AI Monthly", price: 7.5 },
    "deeppanda-ai-1year": { item_id: "dp-1year", item_name: "DeepPanda AI 1-Year", price: 25.0 },
    "deeppanda-ai-2year": { item_id: "dp-2year", item_name: "DeepPanda AI 2-Year", price: 50.0 },
    "deeppanda-ai-3year": { item_id: "dp-3year", item_name: "DeepPanda AI 3-Year Pro", price: 120.0 }
  };

  function captureAttribution() {
    const params = new URLSearchParams(window.location.search);
    const saved = JSON.parse(sessionStorage.getItem(UTM_STORAGE_KEY) || "{}");
    let changed = false;
    for (const k of TRACKED_PARAMS) {
      const val = params.get(k);
      if (val) {
        saved[k] = val;
        changed = true;
      }
    }
    if (changed) {
      sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(saved));
    }
    return saved;
  }

  function decorateOutboundLinks(attr) {
    const keys = Object.keys(attr);
    if (!keys.length) return;
    document.querySelectorAll("a[href]").forEach((anchor) => {
      try {
        const url = new URL(anchor.href, window.location.href);
        if (url.hostname.includes("gumroad.com")) {
          for (const k of keys) {
            if (!url.searchParams.has(k)) url.searchParams.set(k, attr[k]);
          }
          anchor.href = url.toString();
        }
      } catch (_err) {
        // ignore invalid href
      }
    });
  }

  function bootstrapGtag(cfg) {
    const primaryId = (cfg.google_ads_id || cfg.ga4_measurement_id || "").trim();
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function gtag() { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    if (!primaryId) return false;

    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(primaryId)}`;
    document.head.appendChild(script);

    if (cfg.ga4_measurement_id) {
      window.gtag("config", cfg.ga4_measurement_id.trim(), { send_page_view: true });
    }
    if (cfg.google_ads_id) {
      window.gtag("config", cfg.google_ads_id.trim());
    }
    return true;
  }

  function emitConversion(cfg, eventName, params, adsLabelKey) {
    if (typeof window.gtag !== "function") return;
    window.gtag("event", eventName, params || {});
    const awId = (cfg.google_ads_id || "").trim();
    const label = (cfg.conversion_labels && cfg.conversion_labels[adsLabelKey]) || "";
    if (awId && label) {
      window.gtag("event", "conversion", {
        send_to: `${awId}/${label}`,
        value: params && typeof params.value === "number" ? params.value : 0,
        currency: (params && params.currency) || "USD"
      });
    }
  }

  function wireClickEvents(cfg, attr) {
    document.addEventListener("click", (evt) => {
      const anchor = evt.target && evt.target.closest ? evt.target.closest("a[href]") : null;
      if (!anchor) return;
      const href = anchor.getAttribute("href") || "";
      const low = href.toLowerCase();

      if (low.includes(".exe") || low.includes("/releases/download/")) {
        emitConversion(cfg, "file_download", {
          file_name: href.split("/").pop() || "DeepPanda-Trial-Setup.exe",
          link_url: href,
          campaign: attr.utm_campaign || "direct",
          value: 1.0,
          currency: "USD"
        }, "download");
        return;
      }

      if (low.includes("apps.microsoft.com")) {
        emitConversion(cfg, "store_click", {
          store: "microsoft_store",
          link_url: href,
          campaign: attr.utm_campaign || "direct"
        }, "store_click");
        return;
      }

      if (low.includes("gumroad.com")) {
        const slug = Object.keys(GUMROAD_PLANS).find((k) => low.includes(k));
        const plan = slug ? GUMROAD_PLANS[slug] : { item_id: "dp-license", item_name: "DeepPanda AI License", price: 120.0 };
        emitConversion(cfg, "begin_checkout", {
          currency: "USD",
          value: plan.price,
          items: [{ item_id: plan.item_id, item_name: plan.item_name, price: plan.price, quantity: 1 }],
          campaign: attr.utm_campaign || "direct"
        }, "begin_checkout");
      }
    });
  }

  async function init() {
    const attr = captureAttribution();
    decorateOutboundLinks(attr);

    let cfg = { ga4_measurement_id: "", google_ads_id: "", conversion_labels: {} };
    try {
      const res = await fetch("./tracking-config.json", { cache: "no-store" });
      if (res.ok) cfg = await res.json();
    } catch (_err) {
      // Offline / file:// fallback
    }

    const active = bootstrapGtag(cfg);
    wireClickEvents(cfg, attr);
    window.DeepPandaTracker = {
      active,
      attribution: attr,
      config: cfg,
      trackPurchase(valueUsd, txId, planName) {
        emitConversion(cfg, "purchase", {
          transaction_id: txId || `dp-${Date.now()}`,
          value: Number(valueUsd || 120),
          currency: "USD",
          items: [{ item_id: planName || "dp-license", item_name: planName || "DeepPanda AI", price: Number(valueUsd || 120), quantity: 1 }]
        }, "purchase");
      }
    };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
