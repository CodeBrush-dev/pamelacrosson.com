// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.pamelacrosson.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.pamelacrosson.com/","title_tag":"Manual Osteopathy & Holistic Nutritionist | Pamela Crosson","meta_description":"Santa Rosa Manual Osteopath offering Manual Osteopathy, holistic nutrition, neck pain treatment, fertility support and chronic pain management for whole-body balance."},{"page_url":"https://www.pamelacrosson.com/blog","title_tag":"Manual Osteopathy Pain Relief Insights | Pamela Crosson","meta_description":"Explore Manual Osteopathy, neck pain treatment, concussion treatment, fertility support and holistic nutrition tips from Santa Rosa Manual Osteopath Pamela Crosson."}],"keywords":["Manual Osteopathy","Holistic Nutritionist","Pain Relief Therapy","Neck Pain Treatment","Fertility Support","Chronic Pain Management","Santa Rosa Manual Osteopath","Myofascial Release","Back Pain Solutions","Concussion Treatment"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://www.pamelacrosson.com/#localbusiness",
  "name": "Balanced Body Manual Osteopathy",
  "url": "https://www.pamelacrosson.com/",
  "image": [
    "https://static.wixstatic.com/media/41fa85_8fd3ab3814484dc180ce232821ff5e4b~mv2.jpg/v1/crop/x_142,y_0,w_1427,h_1427/fill/w_201,h_201,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/08FE70CF-5CA5-4964-8996-429A40760E7F_edited.jpg",
    "https://static.wixstatic.com/media/41fa85_ef83ad57769f413fa91807eae98833ea~mv2.png/v1/fill/w_450,h_330,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/378F7B9D-5001-4D81-8C8B-63F1199FE29B.png",
    "https://static.wixstatic.com/media/41fa85_768dbaea6be04a278cb37fc99b40e047~mv2.jpg/v1/fill/w_147,h_98,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/41fa85_768dbaea6be04a278cb37fc99b40e047~mv2.jpg"
  ],
  "logo": "https://static.wixstatic.com/media/11062b_83cafbd3ccd640e2935b57a5500c8687%7Emv2.jpg/v1/fill/w_192%2Ch_192%2Clg_1%2Cusm_0.66_1.00_0.01/11062b_83cafbd3ccd640e2935b57a5500c8687%7Emv2.jpg",
  "description": "Balanced Body Manual Osteopathy with Manual Osteopathic Practitioner and Holistic Nutritionist Pamela Crosson in Santa Rosa, CA. Gentle hands-on manual osteopathy and holistic nutritional counseling to restore balance, relieve pain, and support whole-body wellness.",
  "email": "mailto:admin@balancedbodyosteopathy.com",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Santa Rosa",
    "addressRegion": "CA",
    "addressCountry": "US"
  },
  "areaServed": {
    "@type": "AdministrativeArea",
    "name": "Santa Rosa, CA"
  },
  "founder": {
    "@type": "Person",
    "name": "Pamela Crosson",
    "jobTitle": "Manual Osteopathic Practitioner and Holistic Nutritionist"
  },
  "sameAs": [
    "https://www.pamelacrosson.com/"
  ],
  "serviceType": [
    "Manual Osteopathic Therapy",
    "Holistic Nutritional Counseling"
  ],
  "slogan": "Therapeutic Touch. Whole-body Balance. Release, Unwind, Restore.",
  "knowsAbout": [
    "manual osteopathy",
    "holistic nutrition",
    "neck and back pain",
    "headaches and migraines",
    "vertigo and tinnitus",
    "sciatica and nerve pain",
    "arthritis and joint injuries",
    "digestive issues",
    "children and infant care",
    "TMJ pain and bruxism",
    "fibromyalgia and chronic myofascial pain",
    "concussions and sports injuries",
    "post-surgical pain",
    "sleeping disorders and chronic fatigue",
    "pregnancy and postpartum care",
    "fertility support",
    "reproductive health"
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Osteopathy and Holistic Nutrition Services",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Manual Osteopathic Therapy",
          "description": "Hands-on manual osteopathy focused on restoring function and eliminating pain by addressing the root cause of dysfunction through gentle, non-invasive techniques for the musculoskeletal, fascial, visceral, circulatory, and lymphatic systems."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Holistic Nutritional Counseling",
          "description": "Foundational and bio-individual holistic nutrition counseling to balance body chemistry, optimize hormones, and support overall wellness, often combined with manual osteopathy for fertility and whole-body health."
        }
      }
    ]
  },
  "review": [
    {
      "@type": "Review",
      "reviewBody": "She is truly a magician. Every time I see her, she reads my body like a book—pinpointing old injuries and connecting the dots to uncover the root of my pain. I always leave feeling lighter, better, and deeply cared for. I’ve never trusted anyone more with my health and healing.",
      "author": {
        "@type": "Person",
        "name": "Simone G"
      }
    },
    {
      "@type": "Review",
      "reviewBody": "I can’t thank Pam enough for the exceptional care during my fertility journey. The personalized, gentle osteopathic treatments addressed my body’s imbalances and gave me hope when I needed it most. After a few months, I was thrilled to conceive and have a healthy pregnancy. Pam now treats myself and my little girl. Her expertise and compassion made all the difference, and I highly recommend them to anyone seeking fertility support.",
      "author": {
        "@type": "Person",
        "name": "Kate T"
      }
    },
    {
      "@type": "Review",
      "reviewBody": "My eight year old son was treated by Pamela after a minor concussion, I was amazed how gentle yet effective her approach was. She explained everything clearly and made him feel comfortable and supported throughout the process. We noticed a real improvement in his recovery.",
      "author": {
        "@type": "Person",
        "name": "Robert F"
      }
    }
  ],
  "hasFAQPage": {
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Can you explain what manual osteopathy is?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Manual osteopathy is a gentle, hands-on therapeutic approach that focuses on restoring your body's natural alignment and function. It involves a full assessment and techniques like soft tissue manipulation, myofascial release, visceral manipulation, joint mobilization, and cranial sacral techniques to address imbalances in your body. By treating your body as a whole, manual osteopathy aims to alleviate pain, enhance mobility, and promote overall wellness."
        }
      },
      {
        "@type": "Question",
        "name": "What conditions can manual osteopathy help with?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Manual osteopathy can help manage and alleviate a variety of conditions including: musculoskeletal issues such as back pain, neck pain, and joint pain, cervicogenic headaches. It is also effective for addressing visceral issues like digestive issues, IBS, constipation, post-surgical adhesions in the abdomen and pelvic or abdominal restrictions that could be affecting fertility. Beyond that, manual osteopathy can aid in managing post-concussive recovery, migraines, vertigo, sleep disturbances, anxiety, or lymphatic swelling/edema. By treating the body as a whole, manual osteopathy aims to enhance overall wellness and support the body’s natural healing processes. Each treatment is customized to meet the specific needs of the individual, ensuring comprehensive care and improved health outcomes."
        }
      },
      {
        "@type": "Question",
        "name": "How can manual osteopathy support fertility?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Manual osteopathy can support fertility by optimizing the pelvic environment, improving circulation, reducing restrictions, and regulating the nervous system. This holistic approach helps your body return to a balanced state. While it doesn't replace medical fertility treatments, it complements them, especially for women dealing with unexplained infertility, secondary infertility, scar tissue, pelvic pain, or cycle irregularities. Pairing this with holistic nutrition nourishes your body with hormone-optimizing foods, improving egg and uterine lining quality, and reducing inflammation."
        }
      }
    ]
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
