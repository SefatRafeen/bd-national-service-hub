/* ==========================================================================
   Dynamic Service Hub Renderer & Interactive Tools (service.html)
   ========================================================================== */

(function () {
  const params = new URLSearchParams(window.location.search);
  const key = (params.get("s") || "identity").toLowerCase();
  const data = (window.BD_SERVICES && window.BD_SERVICES[key]) || window.BD_SERVICES.identity;

  const html = document.documentElement;
  const isBn = () => html.lang === "bn";

  function renderToolMarkup(type) {
    const bn = isBn();
    if (type === "identity") {
      return `
        <h2>${bn ? "এনআইডি / জন্ম সনদ দ্রুত যাচাই" : "Quick NID & Birth Reg. Status Check"}</h2>
        <p class="content-card__lead">${bn ? "আপনার এনআইডি (১০/১৭ ডিজিট) বা জন্ম নিবন্ধন নম্বর (১৭ ডিজিট) দিয়ে তাৎক্ষণিক ডেমো স্ট্যাটাস দেখুন।" : "Enter a 10/17-digit NID or 17-digit Birth Registration number to preview live status."}</p>
        <form id="tool-form" class="tracker-form">
          <div class="field">
            <label for="id-type">${bn ? "সেবার ধরন" : "Document Type"}</label>
            <select id="id-type" class="tool-select">
              <option value="nid">${bn ? "স্মার্ট এনআইডি / সংশোধন" : "Smart NID / Correction"}</option>
              <option value="bdris">${bn ? "ডিজিটাল জন্ম নিবন্ধন (BDRIS)" : "Birth Certificate (BDRIS)"}</option>
            </select>
          </div>
          <div class="field">
            <label for="id-number">${bn ? "কার্ড / নিবন্ধন নম্বর" : "Reference / ID Number"}</label>
            <input id="id-number" type="text" placeholder="${bn ? "যেমন: 1998451234567" : "e.g. 1998451234567"}" />
          </div>
          <button type="submit" class="btn btn-primary">${bn ? "স্ট্যাটাস দেখুন" : "Verify Status"}</button>
        </form>
        <div id="tool-output" class="tracker-result" role="status" aria-live="polite"></div>
      `;
    }

    if (type === "land") {
      return `
        <h2>${bn ? "ই-নামজারি ও ভূমি কর ক্যালকুলেটর" : "Land Mutation & Tax Estimator"}</h2>
        <p class="content-card__lead">${bn ? "জমির ধরন ও পরিমাণ (শতাংশ) দিয়ে আনুমানিক বার্ষিক ভূমি কর ও নামজারি ফি দেখুন।" : "Estimate annual Land Development Tax and see your fixed e-Mutation fee breakdown."}</p>
        <form id="tool-form" class="tracker-form">
          <div class="field">
            <label for="land-type">${bn ? "জমির শ্রেণি" : "Land Category"}</label>
            <select id="land-type" class="tool-select">
              <option value="agri">${bn ? "কৃষি জমি (২৫ বিঘা পর্যন্ত মওকুফ)" : "Agricultural (Exempt <=25 Bigha)"}</option>
              <option value="res">${bn ? "আবাসিক / বসতভিটা" : "Residential / Homestead"}</option>
              <option value="com">${bn ? "বাণিজ্যিক / শিল্প" : "Commercial / Industrial"}</option>
            </select>
          </div>
          <div class="field">
            <label for="land-area">${bn ? "পরিমাণ (শতাংশ / Decimal)" : "Area (Decimals / শতাংশ)"}</label>
            <input id="land-area" type="number" min="1" max="5000" value="5" />
          </div>
          <button type="submit" class="btn btn-primary">${bn ? "হিসাব করুন" : "Estimate Fee"}</button>
        </form>
        <div id="tool-output" class="tracker-result" role="status" aria-live="polite"></div>
      `;
    }

    if (type === "health") {
      return `
        <h2>${bn ? "বিভাগভিত্তিক সরকারি হাসপাতাল খুঁজুন" : "Division Public Hospital & Helpline Locator"}</h2>
        <p class="content-card__lead">${bn ? "আপনার বিভাগ নির্বাচন করে প্রধান সরকারি মেডিকেল কলেজ হাসপাতাল ও জরুরি নম্বর দেখুন।" : "Select your division to view major public hospitals and 24/7 emergency contacts."}</p>
        <div class="field" style="max-width:340px; margin-bottom:1rem;">
          <label for="health-div">${bn ? "বিভাগ নির্বাচন করুন" : "Select Division"}</label>
          <select id="health-div" class="tool-select">
            <option value="dhaka">${bn ? "ঢাকা বিভাগ" : "Dhaka Division"}</option>
            <option value="chattogram">${bn ? "চট্টগ্রাম বিভাগ" : "Chattogram Division"}</option>
            <option value="rajshahi">${bn ? "রাজশাহী বিভাগ" : "Rajshahi Division"}</option>
            <option value="khulna">${bn ? "খুলনা বিভাগ" : "Khulna Division"}</option>
            <option value="sylhet">${bn ? "সিলেট বিভাগ" : "Sylhet Division"}</option>
            <option value="barishal">${bn ? "বরিশাল বিভাগ" : "Barishal Division"}</option>
            <option value="rangpur">${bn ? "রংপুর বিভাগ" : "Rangpur Division"}</option>
            <option value="mymensingh">${bn ? "ময়মনসিংহ বিভাগ" : "Mymensingh Division"}</option>
          </select>
        </div>
        <div id="tool-output" class="tracker-result is-visible" role="status" aria-live="polite"></div>
      `;
    }

    if (type === "education") {
      return `
        <h2>${bn ? "বোর্ড পরীক্ষার ফলাফল প্রিভিউ" : "SSC / HSC Board Result Quick Lookup"}</h2>
        <p class="content-card__lead">${bn ? "বোর্ড, বছর এবং রোল নম্বর দিয়ে নমুনা গ্রেডশিট প্রিভিউ দেখুন।" : "Select examination, board, and roll number to preview your formatted GPA summary."}</p>
        <form id="tool-form" class="tracker-form">
          <div class="field">
            <label for="edu-board">${bn ? "শিক্ষা বোর্ড" : "Education Board"}</label>
            <select id="edu-board" class="tool-select">
              <option value="Dhaka">Dhaka</option>
              <option value="Chattogram">Chattogram</option>
              <option value="Rajshahi">Rajshahi</option>
              <option value="Cumilla">Cumilla</option>
              <option value="Sylhet">Sylhet</option>
              <option value="Dinajpur">Dinajpur</option>
            </select>
          </div>
          <div class="field">
            <label for="edu-roll">${bn ? "রোল নম্বর" : "Roll Number"}</label>
            <input id="edu-roll" type="text" placeholder="e.g. 142589" />
          </div>
          <button type="submit" class="btn btn-primary">${bn ? "ফলাফল দেখুন" : "Check Result"}</button>
        </form>
        <div id="tool-output" class="tracker-result" role="status" aria-live="polite"></div>
      `;
    }

    if (type === "business") {
      return `
        <h2>${bn ? "ব্যক্তিগত আয়কর ক্যালকুলেটর (NBR)" : "Individual Income Tax Estimator (NBR)"}</h2>
        <p class="content-card__lead">${bn ? "আপনার বার্ষিক করযোগ্য আয় লিখুন এবং আনুমানিক আয়কর ও ন্যূনতম কর দেখুন।" : "Enter your annual income in BDT to estimate your tax slab before filing e-Return."}</p>
        <form id="tool-form" class="tracker-form">
          <div class="field">
            <label for="tax-cat">${bn ? "করদাতার শ্রেণি" : "Taxpayer Category"}</label>
            <select id="tax-cat" class="tool-select">
              <option value="350000">${bn ? "সাধারণ (করমুক্ত ৳৩.৫ লাখ)" : "General (৳3.5L Free)"}</option>
              <option value="400000">${bn ? "নারী / প্রবীণ ৬৫+ (৳৪ লাখ)" : "Women / Senior 65+ (৳4.0L)"}</option>
              <option value="475000">${bn ? "প্রতিবন্ধী নাগরিক (৳৪.৭৫ লাখ)" : "Person w/ Disability (৳4.75L)"}</option>
            </select>
          </div>
          <div class="field">
            <label for="tax-income">${bn ? "বার্ষিক মোট আয় (৳)" : "Annual Income (৳ BDT)"}</label>
            <input id="tax-income" type="number" min="0" step="10000" value="600000" />
          </div>
          <button type="submit" class="btn btn-primary">${bn ? "কর হিসাব করুন" : "Calculate Tax"}</button>
        </form>
        <div id="tool-output" class="tracker-result" role="status" aria-live="polite"></div>
      `;
    }

    if (type === "agriculture") {
      return `
        <h2>${bn ? "মৌসুমি ফসল ও সরকারি সহায়তা গাইড" : "Seasonal Crop & Subsidy Advisory"}</h2>
        <p class="content-card__lead">${bn ? "মৌসুম নির্বাচন করে প্রধান ফসল, সার-বীজ প্রণোদনা এবং আবহাওয়া নির্দেশনা দেখুন।" : "Choose a farming season to view recommended crops, subsidy drives, and weather tips."}</p>
        <div class="field" style="max-width:340px; margin-bottom:1rem;">
          <label for="agri-season">${bn ? "চাষের মৌসুম" : "Farming Season"}</label>
          <select id="agri-season" class="tool-select">
            <option value="robi">${bn ? "রবি মৌসুম (নভেম্বর – মার্চ)" : "Robi Season (Nov – Mar)"}</option>
            <option value="kharif1">${bn ? "খরিপ-১ মৌসুম (মার্চ – জুন)" : "Kharif-1 Season (Mar – Jun)"}</option>
            <option value="kharif2">${bn ? "খরিপ-২ মৌসুম (জুলাই – অক্টোবর)" : "Kharif-2 Season (Jul – Oct)"}</option>
          </select>
        </div>
        <div id="tool-output" class="tracker-result is-visible" role="status" aria-live="polite"></div>
      `;
    }

    // Legal & Safety
    return `
      <h2>${bn ? "পুলিশ ক্লিয়ারেন্স ও অনলাইন জিডি গাইড" : "Police Clearance & Online GD Readiness"}</h2>
      <p class="content-card__lead">${bn ? "আপনার সেবার উদ্দেশ্য বেছে নিয়ে সঠিক পোর্টাল, চালান কোড ও জরুরি করণীয় দেখুন।" : "Choose your service need to view exact challan codes, portal steps, or emergency helplines."}</p>
      <div class="field" style="max-width:340px; margin-bottom:1rem;">
        <label for="legal-purpose">${bn ? "সেবার উদ্দেশ্য" : "Service Purpose"}</label>
        <select id="legal-purpose" class="tool-select">
          <option value="pcc">${bn ? "বিদেশ গমনের পুলিশ ক্লিয়ারেন্স (PCC)" : "Abroad Travel / Job (Police Clearance)"}</option>
          <option value="gd">${bn ? "হারানো এনআইডি / সনদ / মোবাইল জিডি" : "Lost Document / Phone (Online GD)"}</option>
          <option value="emergency">${bn ? "তাৎক্ষণিক জরুরি নিরাপত্তা সহায়তা" : "Immediate Safety Emergency"}</option>
        </select>
      </div>
      <div id="tool-output" class="tracker-result is-visible" role="status" aria-live="polite"></div>
    `;
  }

  function wireToolEvents(type) {
    const bn = isBn();
    const out = document.getElementById("tool-output");
    const form = document.getElementById("tool-form");

    if (type === "identity" && form && out) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const docType = document.getElementById("id-type").value;
        const val = (document.getElementById("id-number").value || "").trim() || "1998451234567";
        out.innerHTML = docType === "nid"
          ? (bn
              ? `<strong>NID নম্বর: ${val}</strong><br>অবস্থা: <strong>যাচাইকৃত (Smart Card প্রস্তুত)</strong> · উপজেলা নির্বাচন অফিসে সংগ্রহযোগ্য`
              : `<strong>NID Ref: ${val}</strong><br>Status: <strong>Verified (Smart Card Ready)</strong> · Available at Upazila Election Office`)
          : (bn
              ? `<strong>জন্ম নিবন্ধন: ${val}</strong><br>অবস্থা: <strong>অনলাইন BDRIS ডাটাবেজে সক্রিয় ও বৈধ</strong>`
              : `<strong>Birth Reg No: ${val}</strong><br>Status: <strong>Active & Verified in BDRIS Registry</strong>`);
        out.classList.add("is-visible");
      });
    }

    if (type === "land" && form && out) {
      const calc = () => {
        const lType = document.getElementById("land-type").value;
        const area = Math.max(1, parseFloat(document.getElementById("land-area").value) || 5);
        let rate = 0;
        if (lType === "res") rate = 20;
        if (lType === "com") rate = 125;
        const annualTax = lType === "agri" ? 10 : Math.round(area * rate);
        out.innerHTML = bn
          ? `<strong>আনুমানিক বার্ষিক ভূমি কর: ৳${annualTax.toLocaleString()}</strong> (${area} শতাংশ)<br>ই-নামজারি মোট ফি: <strong>৳১,১৭০</strong> (প্রাথমিক ৳৭০ + অনুমোদনের পর ডিসিআর ৳১,১০০)`
          : `<strong>Est. Annual Land Tax: ৳${annualTax.toLocaleString()}</strong> (${area} decimals)<br>Fixed e-Mutation Total: <strong>৳1,170</strong> (৳70 upfront + ৳1,100 DCR on approval)`;
        out.classList.add("is-visible");
      };
      form.addEventListener("submit", (e) => { e.preventDefault(); calc(); });
      calc();
    }

    if (type === "health" && out) {
      const sel = document.getElementById("health-div");
      const hospitals = {
        dhaka: { en: "Dhaka Medical College Hospital (DMCH) · Shaheed Suhrawardy Medical · Kurmitola General", bn: "ঢাকা মেডিকেল কলেজ হাসপাতাল · শহীদ সোহরাওয়ার্দী মেডিকেল · কুর্মিটোলা জেনারেল" },
        chattogram: { en: "Chattogram Medical College Hospital (CMCH) · Cox's Bazar 250-Bed Sadar Hospital", bn: "চট্টগ্রাম মেডিকেল কলেজ হাসপাতাল (চমেক) · কক্সবাজার সদর হাসপাতাল" },
        rajshahi: { en: "Rajshahi Medical College Hospital (RMCH) · Bogura Shaheed Ziaur Rahman Medical", bn: "রাজশাহী মেডিকেল কলেজ হাসপাতাল (রামেক) · বগুড়া শহীদ জিয়াউর রহমান মেডিকেল" },
        khulna: { en: "Khulna Medical College Hospital (KMCH) · Satkhira Medical College Hospital", bn: "খুলনা মেডিকেল কলেজ হাসপাতাল · সাতক্ষীরা মেডিকেল কলেজ হাসপাতাল" },
        sylhet: { en: "MAG Osmani Medical College Hospital · Sylhet Shahid Shamsuddin District Hospital", bn: "এম এ জি ওসমানী মেডিকেল কলেজ হাসপাতাল · শহীদ শামসুদ্দিন জেলা হাসপাতাল" },
        barishal: { en: "Sher-e-Bangla Medical College Hospital (SBMCH) · Patuakhali Medical College", bn: "শের-ই-বাংলা মেডিকেল কলেজ হাসপাতাল · পটুয়াখালী মেডিকেল কলেজ" },
        rangpur: { en: "Rangpur Medical College Hospital (RpMCH) · Dinajpur M Abdur Rahim Medical", bn: "রংপুর মেডিকেল কলেজ হাসপাতাল · দিনাজপুর এম আব্দুর রহিম মেডিকেল" },
        mymensingh: { en: "Mymensingh Medical College Hospital (MMCH) · Jamalpur 250-Bed General Hospital", bn: "ময়মনসিংহ মেডিকেল কলেজ হাসপাতাল · জামালপুর জেনারেল হাসপাতাল" }
      };
      const update = () => {
        const info = hospitals[sel.value] || hospitals.dhaka;
        out.innerHTML = `${bn ? "<strong>প্রধান সরকারি হাসপাতাল:</strong>" : "<strong>Major Public Hospitals:</strong>"}<br>${bn ? info.bn : info.en}<br><div style="margin-top:0.55rem; display:flex; gap:0.5rem; flex-wrap:wrap;"><a href="tel:16263" class="btn btn-primary btn-sm">${bn ? "কল ১৬২৬৩ (ডাক্তার)" : "Call 16263 (Doctor)"}</a><a href="tel:999" class="btn btn-secondary btn-sm">${bn ? "জরুরি ৯৯৯" : "Emergency 999"}</a></div>`;
      };
      sel.addEventListener("change", update);
      update();
    }

    if (type === "education" && form && out) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const board = document.getElementById("edu-board").value;
        const roll = (document.getElementById("edu-roll").value || "").trim() || "142589";
        out.innerHTML = bn
          ? `<strong>বোর্ড: ${board} · রোল: ${roll}</strong><br>ফলাফল: <strong>PASSED · GPA: 5.00</strong> (নমুনা ডেমো ফলাফল) — আসল নম্বরপত্রের জন্য নিচের পোর্টালে যান।`
          : `<strong>Board: ${board} · Roll: ${roll}</strong><br>Result: <strong>PASSED · GPA: 5.00</strong> (Sample preview) — Visit the official board portal below for live records.`;
        out.classList.add("is-visible");
      });
    }

    if (type === "business" && form && out) {
      const calcTax = () => {
        const limit = parseInt(document.getElementById("tax-cat").value, 10) || 350000;
        const income = Math.max(0, parseInt(document.getElementById("tax-income").value, 10) || 0);
        const taxable = Math.max(0, income - limit);
        let tax = 0;
        if (taxable > 0) {
          const s1 = Math.min(taxable, 100000);
          const s2 = Math.min(Math.max(0, taxable - 100000), 400000);
          const s3 = Math.max(0, taxable - 500000);
          tax = Math.round(s1 * 0.05 + s2 * 0.10 + s3 * 0.15);
          if (tax > 0 && tax < 5000) tax = 5000;
        }
        out.innerHTML = bn
          ? `<strong>করযোগ্য আয়: ৳${taxable.toLocaleString()}</strong><br>আনুমানিক বার্ষিক আয়কর: <strong>৳${tax.toLocaleString()}</strong> (সিটি কর্পোরেশন ন্যূনতম কর ৳৫,০০০ প্রযোজ্য হতে পারে)`
          : `<strong>Taxable Income: ৳${taxable.toLocaleString()}</strong><br>Estimated Annual Tax: <strong>৳${tax.toLocaleString()}</strong> (City Corp minimum ৳5,000 may apply if taxable)`;
        out.classList.add("is-visible");
      };
      form.addEventListener("submit", (e) => { e.preventDefault(); calcTax(); });
      calcTax();
    }

    if (type === "agriculture" && out) {
      const sel = document.getElementById("agri-season");
      const seasons = {
        robi: { en: "Boro Rice, Wheat, Mustard, Potato, Maize & Winter Vegetables · Active govt seed & fertilizer incentives.", bn: "বোরো ধান, গম, সরিষা, আলু, ভুট্টা ও শীতকালীন সবজি · সরকারি বীজ ও সার প্রণোদনা চলমান।" },
        kharif1: { en: "Aus Rice, Jute, Summer Mungbean & Sesame · Focus on drought-tolerant varieties & irrigation scheduling.", bn: "আউশ ধান, পাট, গ্রীষ্মকালীন মুগ ও তিল · খরা-সহিষ্ণু জাত ও সেচ ব্যবস্থাপনা পরামর্শ।" },
        kharif2: { en: "Aman Rice, Black Gram & Flood-tolerant BRRI Dhan · Track monsoon flood alerts via BAMIS.", bn: "আমন ধান, মাষকলাই ও বন্যা-সহিষ্ণু ব্রি ধান · বামিস পোর্টালে আবহাওয়া সতর্কতা দেখুন।" }
      };
      const update = () => {
        const info = seasons[sel.value] || seasons.robi;
        out.innerHTML = `${bn ? info.bn : info.en}<br><div style="margin-top:0.55rem;"><a href="tel:16123" class="btn btn-primary btn-sm">${bn ? "কৃষি কল সেন্টার ১৬১২৩-এ কল করুন" : "Call Krishi Helpdesk 16123"}</a></div>`;
      };
      sel.addEventListener("change", update);
      update();
    }

    if (type === "legal" && out) {
      const sel = document.getElementById("legal-purpose");
      const map = {
        pcc: { en: "<strong>Police Clearance:</strong> Passport validity >=3 months + A-Challan ৳500 (Code 1-7301-0001-2681). Submit at pcc.police.gov.bd.", bn: "<strong>পুলিশ ক্লিয়ারেন্স:</strong> ন্যূনতম ৩ মাস মেয়াদি পাসপোর্ট + ৳৫০০ এ-চালান। আবেদন করুন pcc.police.gov.bd-এ।" },
        gd: { en: "<strong>Online GD:</strong> Completely Free! Report lost NID, certificates, or phones online without visiting a Thana.", bn: "<strong>অনলাইন জিডি:</strong> সম্পূর্ণ বিনামূল্যে! থানায় না গিয়েই হারানো এনআইডি, সনদ বা ফোনের জিডি করুন।" },
        emergency: { en: "<strong>Immediate Emergency:</strong> Call toll-free <strong>999</strong> (Police/Fire/Ambulance) or <strong>109</strong> (Women & Child Helpline).", bn: "<strong>জরুরি সহায়তা:</strong> সাথে সাথে টোল-ফ্রি <strong>৯৯৯</strong> (পুলিশ/ফায়ার/অ্যাম্বুলেন্স) অথবা <strong>১০৯</strong> নম্বরে কল করুন।" }
      };
      const update = () => {
        const info = map[sel.value] || map.pcc;
        out.innerHTML = `${bn ? info.bn : info.en}<br><div style="margin-top:0.55rem; display:flex; gap:0.5rem; flex-wrap:wrap;"><a href="tel:999" class="btn btn-secondary btn-sm">${bn ? "জরুরি ৯৯৯" : "Call 999"}</a><a href="tel:109" class="btn btn-secondary btn-sm">${bn ? "সহায়তা ১০৯" : "Call 109"}</a></div>`;
      };
      sel.addEventListener("change", update);
      update();
    }
  }

  function renderPage() {
    const bn = isBn();
    document.title = `${bn ? data.titleBn : data.titleEn} — Bangladesh Portal`;

    document.getElementById("dyn-crumb-cat").textContent = bn ? data.categoryBn : data.categoryEn;
    document.getElementById("dyn-crumb-title").textContent = bn ? data.titleBn : data.titleEn;
    document.getElementById("dyn-agency").textContent = bn ? data.agencyBn : data.agencyEn;
    document.getElementById("dyn-title").textContent = bn ? data.titleBn : data.titleEn;
    document.getElementById("dyn-sub").textContent = bn ? data.subBn : data.subEn;

    const applyLinks = [document.getElementById("dyn-apply-top"), document.getElementById("dyn-apply-bottom"), document.getElementById("dyn-apply-sticky")];
    applyLinks.forEach((a) => {
      if (!a) return;
      a.href = data.portalUrl;
      if (a.id === "dyn-apply-bottom") {
        a.textContent = bn ? data.portalLabelBn : data.portalLabelEn;
      }
    });

    document.getElementById("dyn-helpline-note").textContent = bn ? data.helplineTextBn : data.helplineTextEn;

    // 4 Stat Tiles
    document.getElementById("dyn-stats").innerHTML = data.stats.map((st) => `
      <div class="stat-tile">
        <span class="stat-tile__label">${bn ? st.labelBn : st.labelEn}</span>
        <span class="stat-tile__value">${bn ? st.valBn : st.valEn}</span>
      </div>
    `).join("");

    // Interactive Tool Card
    document.getElementById("tool-card").innerHTML = renderToolMarkup(data.toolType);
    wireToolEvents(data.toolType);

    // Checklist
    const checklistEl = document.getElementById("dyn-checklist");
    checklistEl.innerHTML = data.docs.map((doc) => `
      <li class="checklist-item">
        <label>
          <input type="checkbox" data-checklist-item />
          <span>
            <span class="checklist-title">
              <span>${bn ? doc.titleBn : doc.titleEn}</span>
              <span class="badge ${doc.req ? "badge-required" : "badge-optional"}">${
                doc.req ? (bn ? "আবশ্যক" : "Mandatory") : (bn ? "প্রযোজ্য ক্ষেত্রে" : "If applicable")
              }</span>
            </span>
            <span class="checklist-desc">${bn ? doc.descBn : doc.descEn}</span>
          </span>
        </label>
      </li>
    `).join("");

    // Re-wire checklist progress bar
    const boxes = Array.from(checklistEl.querySelectorAll("[data-checklist-item]"));
    const pText = document.getElementById("checklist-progress-text");
    const pFill = document.getElementById("checklist-progress-fill");
    const updateProg = () => {
      const total = boxes.length || 1;
      const checked = boxes.filter((b) => b.checked).length;
      const pct = Math.round((checked / total) * 100);
      pFill.style.width = `${pct}%`;
      pText.textContent = bn
        ? `${checked}/${total}টি কাগজপত্র প্রস্তুত (${pct}%)`
        : `${checked} of ${total} documents ready (${pct}%)`;
    };
    boxes.forEach((b) => b.addEventListener("change", updateProg));
    updateProg();

    // Steps
    document.getElementById("dyn-steps").innerHTML = data.steps.map((st, idx) => `
      <li class="step-item">
        <span class="step-num" aria-hidden="true">${idx + 1}</span>
        <div class="step-body">
          <h3>${bn ? st.titleBn : st.titleEn}</h3>
          <p>${bn ? st.descBn : st.descEn}</p>
        </div>
      </li>
    `).join("");

    // Fees
    const thead = document.querySelector("#fee-table thead tr");
    thead.innerHTML = data.feeHeaders.map((h) => `<th>${h}</th>`).join("");
    const tbody = document.querySelector("#fee-table tbody");
    tbody.innerHTML = data.fees.map((row) => `
      <tr>
        <td data-label="${data.feeHeaders[0]}"><strong>${bn ? row.typeBn : row.typeEn}</strong></td>
        <td data-label="${data.feeHeaders[1]}">${row.col1}</td>
        <td data-label="${data.feeHeaders[2]}">${row.col2}</td>
        <td data-label="${data.feeHeaders[3]}">${row.col3}</td>
      </tr>
    `).join("");

    // Re-wire interactive fee cells
    const feeNote = document.getElementById("selected-fee-note");
    const feeCells = Array.from(tbody.querySelectorAll("td:not(:first-child)"));
    feeCells.forEach((cell) => {
      cell.setAttribute("tabindex", "0");
      cell.setAttribute("role", "button");
      const pick = () => {
        feeCells.forEach((c) => c.classList.remove("is-fee-selected"));
        cell.classList.add("is-fee-selected");
        const rType = cell.parentElement.querySelector("td:first-child")?.textContent.trim() || "";
        feeNote.innerHTML = bn
          ? `নির্বাচিত: <strong>${rType}</strong> (${cell.dataset.label}) — <strong>${cell.textContent.trim()}</strong>`
          : `Selected: <strong>${rType}</strong> · ${cell.dataset.label} — <strong>${cell.textContent.trim()}</strong>`;
      };
      cell.addEventListener("click", pick);
      cell.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); }
      });
    });

    // FAQs
    document.getElementById("dyn-faqs").innerHTML = data.faqs.map((fq) => `
      <details class="faq-item">
        <summary>${bn ? fq.qBn : fq.qEn}</summary>
        <div class="faq-item__body">${bn ? fq.aBn : fq.aEn}</div>
      </details>
    `).join("");
  }

  renderPage();
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => setTimeout(renderPage, 10));
  });
})();
