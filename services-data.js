/* ==========================================================================
   Bangladesh National Service Hub — Dynamic Service Hub Data & Renderer
   Covers: Identity, Land, Health, Education, Business/Tax, Agriculture, Legal
   ========================================================================== */

window.BD_SERVICES = {
  identity: {
    key: "identity",
    categoryEn: "Identity & Citizenship",
    categoryBn: "পরিচয় ও নাগরিকত্ব",
    agencyEn: "Election Commission & BDRIS",
    agencyBn: "নির্বাচন কমিশন ও বিডিআরআইএস",
    titleEn: "NID Correction & Birth Registration",
    titleBn: "জাতীয় পরিচয়পত্র (NID) ও জন্ম নিবন্ধন",
    subEn: "Correct National ID details, check Smart Card status, or register and verify digital Birth Certificates online.",
    subBn: "অনলাইনে এনআইডি তথ্য সংশোধন, স্মার্ট কার্ড স্ট্যাটাস যাচাই এবং ডিজিটাল জন্ম নিবন্ধন সনদ আবেদন ও যাচাই করুন।",
    portalUrl: "https://services.nidw.gov.bd",
    portalLabelEn: "Go to services.nidw.gov.bd ↗",
    portalLabelBn: "services.nidw.gov.bd-এ যান ↗",
    helpline: "105",
    helplineTextEn: "NID Helpline 105 · National 333",
    helplineTextBn: "এনআইডি হেল্পলাইন ১০৫ · জাতীয় ৩৩৩",
    stats: [
      { labelEn: "Processing Time", labelBn: "সময়সীমা", valEn: "5 – 30 days", valBn: "৫ – ৩০ দিন" },
      { labelEn: "Fee Range", labelBn: "ফি সীমা", valEn: "Free – ৳575", valBn: "বিনামূল্যে – ৳৫৭৫" },
      { labelEn: "Delivery Mode", labelBn: "মাধ্যম", valEn: "100% Online", valBn: "সম্পূর্ণ অনলাইন" },
      { labelEn: "Official Portals", labelBn: "অফিশিয়াল পোর্টাল", valEn: "NIDW & BDRIS", valBn: "এনআইডি ও বিডিআরআইএস" }
    ],
    toolType: "identity",
    docs: [
      { titleEn: "SSC / Equivalent Academic Certificate", titleBn: "এসএসসি / সমমান শিক্ষাগত সনদ", descEn: "Required for name or date-of-birth correction on NID.", descBn: "নাম বা জন্ম তারিখ সংশোধনের জন্য মূল সনদের স্ক্যান কপি।", req: true },
      { titleEn: "Online Birth Registration (17-digit)", titleBn: "অনলাইন জন্ম নিবন্ধন সনদ (১৭ ডিজিট)", descEn: "Mandatory for new birth certificate verification or NID age proof.", descBn: "বয়স প্রমাণ ও নতুন নিবন্ধনের জন্য ১৭ ডিজিটের ডিজিটাল সনদ।", req: true },
      { titleEn: "Parents' NID Copies", titleBn: "পিতা-মাতার এনআইডি কপি", descEn: "Needed for newborn birth registration or parent name correction.", descBn: "শিশুর জন্ম নিবন্ধন বা পিতা-মাতার নাম সংশোধনে আবশ্যক।", req: false },
      { titleEn: "Utility Bill / Holding Tax Receipt", titleBn: "বিদ্যুৎ বিল / হোল্ডিং ট্যাক্স রসিদ", descEn: "Required only when updating present or permanent address.", descBn: "বর্তমান বা স্থায়ী ঠিকানা পরিবর্তনের ক্ষেত্রে প্রযোজ্য।", req: false }
    ],
    steps: [
      { titleEn: "Register on NIDW or BDRIS Portal", titleBn: "NIDW বা BDRIS পোর্টালে নিবন্ধন করুন", descEn: "Log in at services.nidw.gov.bd (NID) or bdris.gov.bd (Birth Reg.) using your mobile OTP.", descBn: "services.nidw.gov.bd বা bdris.gov.bd-এ মোবাইল ওটিপি দিয়ে লগইন করুন।" },
      { titleEn: "Submit Correction or New Form", titleBn: "সংশোধন বা নতুন ফর্ম পূরণ করুন", descEn: "Select the fields to update, upload clear scanned supporting documents, and review carefully.", descBn: "সংশোধনের তথ্য নির্বাচন করে প্রয়োজনীয় কাগজপত্রের স্পষ্ট স্ক্যান আপলোড করুন।" },
      { titleEn: "Pay Fee via bKash / Rocket / EkPay", titleBn: "বিকাশ / রকেট / একপে দিয়ে ফি দিন", descEn: "Pay the prescribed fee directly from mobile banking using your NID/Application reference.", descBn: "আবেদন নম্বর ব্যবহার করে মোবাইল ব্যাংকিংয়ে নির্ধারিত ফি পরিশোধ করুন।" },
      { titleEn: "Download Updated Card / Certificate", titleBn: "হালনাগাদ কার্ড বা সনদ সংগ্রহ করুন", descEn: "Receive SMS confirmation once approved and download your PDF copy or collect from local office.", descBn: "অনুমোদনের এসএমএস পাওয়ার পর অনলাইন কপি ডাউনলোড বা অফিস থেকে সংগ্রহ করুন।" }
    ],
    fees: [
      { typeEn: "NID Info Correction (1st time)", typeBn: "এনআইডি তথ্য সংশোধন (১ম বার)", col1: "৳230", col2: "৳345 (Both)", col3: "7–15 days" },
      { typeEn: "Lost / Damaged NID Reissue", typeBn: "হারানো / নষ্ট এনআইডি রি-ইস্যু", col1: "৳345", col2: "৳575 (Urgent)", col3: "7–15 days" },
      { typeEn: "Newborn Birth Reg (0–45 days)", typeBn: "নবজাতক জন্ম নিবন্ধন (৪৫ দিন)", col1: "Free", col2: "Free", col3: "5 work days" },
      { typeEn: "Birth Certificate Correction", typeBn: "জন্ম সনদ তথ্য সংশোধন", col1: "৳100", col2: "৳100", col3: "7–15 work days" }
    ],
    feeHeaders: ["Service Type", "Standard Fee", "Urgent / Combined", "Est. Time"],
    faqs: [
      { qEn: "How do I check my Smart NID Card status?", qBn: "স্মার্ট এনআইডি কার্ডের অবস্থা কীভাবে জানবো?", aEn: "Use the quick status tool at the top of this page or SMS 'SC <space> NID' to 105.", aBn: "উপরের দ্রুত যাচাই টুল ব্যবহার করুন অথবা ১০৫ নম্বরে এসএমএস করুন।" },
      { qEn: "Is birth registration free for infants?", qBn: "নবজাতকের জন্ম নিবন্ধন কি বিনামূল্যে করা যায়?", aEn: "Yes, within 45 days of birth it is completely free across all Union Parishads and City Corporations.", aBn: "হ্যাঁ, জন্মের ৪৫ দিনের মধ্যে নিবন্ধন সম্পূর্ণ বিনামূল্যে করা যায়।" }
    ]
  },

  land: {
    key: "land",
    categoryEn: "Land & Property",
    categoryBn: "ভূমি ও সম্পত্তি",
    agencyEn: "Ministry of Land",
    agencyBn: "ভূমি মন্ত্রণালয়",
    titleEn: "e-Mutation & Land Development Tax",
    titleBn: "ই-নামজারি ও ভূমি উন্নয়ন কর (খাজনা)",
    subEn: "Apply for digital land mutation (নামজারি), pay annual Land Development Tax via e-Dakhila, and order certified Khatian copies.",
    subBn: "অনলাইনে ই-নামজারি আবেদন করুন, ই-দাখিলার মাধ্যমে ভূমি উন্নয়ন কর পরিশোধ করুন এবং খতিয়ানের কপি সংগ্রহ করুন।",
    portalUrl: "https://land.gov.bd",
    portalLabelEn: "Go to land.gov.bd ↗",
    portalLabelBn: "land.gov.bd-এ যান ↗",
    helpline: "16122",
    helplineTextEn: "Land Helpline 16122 · National 333",
    helplineTextBn: "ভূমি সেবা হেল্পলাইন ১৬১২২ · জাতীয় ৩৩৩",
    stats: [
      { labelEn: "e-Mutation Timeline", labelBn: "নামজারি সময়", valEn: "Up to 28 days", valBn: "সর্বোচ্চ ২৮ দিন" },
      { labelEn: "Fixed Mutation Fee", labelBn: "নির্ধারিত নামজারি ফি", valEn: "৳1,170 total", valBn: "মোট ৳১,১৭০" },
      { labelEn: "Delivery Mode", labelBn: "মাধ্যম", valEn: "100% Online", valBn: "সম্পূর্ণ অনলাইন" },
      { labelEn: "Helpline", labelBn: "হেল্পলাইন", valEn: "16122 (24/7)", valBn: "১৬১২২ (২৪/৭)" }
    ],
    toolType: "land",
    docs: [
      { titleEn: "Registered Land Deed (দলিল) & Via Deeds", titleBn: "রেজিস্ট্রিকৃত মূল দলিল ও ভায়া দলিল", descEn: "Clear PDF scan of the registered deed and chain of ownership.", descBn: "জমির মালিকানার ধারাবাহিক দলিল ও বায়া দলিলের স্ক্যান কপি।", req: true },
      { titleEn: "Latest Khatian (RS / BS / City JoriP)", titleBn: "সর্বশেষ খতিয়ান (আরএস / বিএস / সিটি জরিপ)", descEn: "Recorded seller/owner Khatian copy matching the Mouza & Dag no.", descBn: "মৌজা ও দাগ নম্বরের সাথে মিল থাকা সর্বশেষ খতিয়ান কপি।", req: true },
      { titleEn: "Applicant NID & Passport Photo", titleBn: "আবেদনকারীর এনআইডি ও ছবি", descEn: "Verified via NID database during land.gov.bd citizen registration.", descBn: "land.gov.bd-এ নাগরিক নিবন্ধনের সময় এনআইডি দিয়ে যাচাইকৃত।", req: true },
      { titleEn: "Up-to-date Land Tax Receipt (দাখিলা)", titleBn: "হালনাগাদ ভূমি করের দাখিলা", descEn: "Digital e-Dakhila receipt showing cleared annual land tax.", descBn: "হালনাগাদ ভূমি উন্নয়ন কর পরিশোধের অনলাইন ই-দাখিলা রসিদ।", req: false }
    ],
    steps: [
      { titleEn: "Register Citizen Account at land.gov.bd", titleBn: "land.gov.bd-এ নাগরিক অ্যাকাউন্ট খুলুন", descEn: "Verify your mobile number and NID to access e-Mutation and LD Tax dashboards.", descBn: "মোবাইল নম্বর ও এনআইডি যাচাই করে ই-নামজারি ও ভূমি কর ড্যাশবোর্ডে প্রবেশ করুন।" },
      { titleEn: "Submit Application & Pay ৳70 Initial Fee", titleBn: "আবেদন জমা ও প্রাথমিক ৳৭০ ফি দিন", descEn: "Fill Mouza, Dag, and Deed info, upload PDFs, and pay ৳20 Court Fee + ৳50 Notice Fee online.", descBn: "মৌজা, দাগ ও দলিলের তথ্য দিয়ে কোর্ট ফি ৳২০ ও নোটিশ জারি ফি ৳৫০ অনলাইনে দিন।" },
      { titleEn: "AC Land Verification & Hearing", titleBn: "এসিল্যান্ড যাচাই ও শুনানি", descEn: "Track SMS updates as the Union Land Office verifies records and AC Land approves.", descBn: "ইউনিয়ন ভূমি অফিসের প্রতিবেদন ও এসিল্যান্ড অনুমোদনের এসএমএস আপডেট দেখুন।" },
      { titleEn: "Pay ৳1,100 & Download QR Khatian", titleBn: "৳১,১০০ পরিশোধ ও কিউআর খতিয়ান ডাউনলোড", descEn: "Once approved, pay DCR (৳1,100) online to download your QR-verified DCR & Khatian.", descBn: "অনুমোদনের পর ডিসিআর ফি ৳১,১০০ পরিশোধ করে কিউআর-যুক্ত খতিয়ান ডাউনলোড করুন।" }
    ],
    fees: [
      { typeEn: "e-Mutation Court & Notice Fee", typeBn: "ই-নামজারি কোর্ট ও নোটিশ ফি", col1: "৳70 (Upfront)", col2: "Online", col3: "Day 1" },
      { typeEn: "Record Revision & Khatian Copy", typeBn: "রেকর্ড সংশোধন ও খতিয়ান ফি", col1: "৳1,100 (On Approval)", col2: "Online", col3: "Within 28 days" },
      { typeEn: "Certified Khatian (Porcha)", typeBn: "সার্টিফায়েড খতিয়ান (পর্চা)", col1: "৳100", col2: "+৳40 Postal", col3: "3–7 work days" },
      { typeEn: "Agricultural Land Tax (<=25 Bigha)", typeBn: "কৃষি ভূমি কর (২৫ বিঘা পর্যন্ত)", col1: "Exempt (৳10 Dakhila)", col2: "Instant e-Dakhila", col3: "Annual" }
    ],
    feeHeaders: ["Land Service", "Official Fee", "Delivery", "Timeline"],
    faqs: [
      { qEn: "Do I have to pay any extra cash at the land office for e-Mutation?", qBn: "ই-নামজারির জন্য ভূমি অফিসে কি অতিরিক্ত কোনো নগদ টাকা দিতে হয়?", aEn: "No. The total government-fixed fee for e-Mutation is strictly ৳1,170 (৳70 upfront + ৳1,100 DCR after approval), paid digitally.", aBn: "না। ই-নামজারির মোট সরকারি ফি সর্বমোট ৳১,১৭০ (প্রথমে ৳৭০ এবং অনুমোদনের পর ৳১,১০০), যা সম্পূর্ণ অনলাইনে পরিশোধযোগ্য।" },
      { qEn: "What if my Khatian or tax holding is missing online?", qBn: "অনলাইনে আমার খতিয়ান বা হোল্ডিং না দেখালে কী করবো?", aEn: "Call the 24/7 Land Helpline 16122 or submit an online holding-entry request through land.gov.bd.", aBn: "২৪/৭ ভূমি হেল্পলাইন ১৬১২২ নম্বরে কল করুন অথবা land.gov.bd-এ হোল্ডিং এন্ট্রির আবেদন করুন।" }
    ]
  },

  health: {
    key: "health",
    categoryEn: "Health & Emergency",
    categoryBn: "স্বাস্থ্য ও জরুরি সেবা",
    agencyEn: "DGHS · Ministry of Health",
    agencyBn: "স্বাস্থ্য অধিদপ্তর · স্বাস্থ্য ও পরিবার কল্যাণ মন্ত্রণালয়",
    titleEn: "Public Hospitals, Telehealth & Emergency",
    titleBn: "সরকারি হাসপাতাল, টেলিহেলথ ও জরুরি সেবা",
    subEn: "Locate major government hospitals by division, access 24/7 Shastho Batayon doctor telehealth (16263), and check vaccination records.",
    subBn: "বিভাগ অনুযায়ী প্রধান সরকারি হাসপাতাল খুঁজুন, ২৪/৭ স্বাস্থ্য বাতায়ন চিকিৎসক সেবা (১৬২৬৩) ও টিকা সনদ তথ্য জানুন।",
    portalUrl: "https://dghs.gov.bd",
    portalLabelEn: "Go to dghs.gov.bd ↗",
    portalLabelBn: "dghs.gov.bd-এ যান ↗",
    helpline: "16263",
    helplineTextEn: "Shastho Batayon 16263 · Emergency 999",
    helplineTextBn: "স্বাস্থ্য বাতায়ন ১৬২৬৩ · জরুরি ৯৯৯",
    stats: [
      { labelEn: "Doctor Telehealth", labelBn: "টেলিহেলথ সেবা", valEn: "16263 (24/7)", valBn: "১৬২৬৩ (২৪/৭)" },
      { labelEn: "Govt OPD Ticket", labelBn: "বহির্বিভাগ টিকিট", valEn: "৳5 – ৳10", valBn: "৳৫ – ৳১০" },
      { labelEn: "Ambulance Dispatch", labelBn: "জরুরি অ্যাম্বুলেন্স", valEn: "Dial 999 / 16263", valBn: "কল ৯৯৯ / ১৬২৬৩" },
      { labelEn: "EPI & Vaccines", labelBn: "ইপিআই ও টিকা", valEn: "Free at Upazila/City", valBn: "বিনামূল্যে" }
    ],
    toolType: "health",
    docs: [
      { titleEn: "National ID (NID) or Birth Certificate", titleBn: "জাতীয় পরিচয়পত্র (NID) বা জন্ম সনদ", descEn: "Needed for hospital admission registration or digital vaccine certificates.", descBn: "হাসপাতালে ভর্তি নিবন্ধন বা ডিজিটাল টিকা সনদের জন্য প্রয়োজন।", req: true },
      { titleEn: "Previous Prescriptions & Test Reports", titleBn: "পূর্ববর্তী প্রেসক্রিপশন ও পরীক্ষার রিপোর্ট", descEn: "Helpful during specialist OPD visits or Shastho Batayon consultations.", descBn: "বিশেষজ্ঞ ডাক্তার দেখানোর সময় পূর্ববর্তী রিপোর্ট সাথে রাখুন।", req: false },
      { titleEn: "Maternal / Child EPI Card", titleBn: "মা ও শিশু ইপিআই টিকা কার্ড", descEn: "For routine childhood immunization at any public clinic.", descBn: "নিয়মিত শিশু টিকাদানের জন্য সরকারি টিকা কার্ড।", req: false }
    ],
    steps: [
      { titleEn: "Call 16263 for Instant Medical Advice", titleBn: "তাৎক্ষণিক পরামর্শে ১৬২৬৩-এ কল করুন", descEn: "Speak directly with a licensed MBBS doctor 24/7 or request nearest government ambulance info.", descBn: "২৪ ঘণ্টা সরাসরি এমবিবিএস চিকিৎসকের পরামর্শ ও সরকারি অ্যাম্বুলেন্সের তথ্য নিন।" },
      { titleEn: "Visit Nearest Public Hospital OPD", titleBn: "নিকটস্থ সরকারি হাসপাতালের বহির্বিভাগে যান", descEn: "Collect a ৳10 OPD ticket at Medical Colleges, District Sadar Hospitals, or Upazila Health Complexes.", descBn: "মেডিকেল কলেজ, জেলা সদর বা উপজেলা স্বাস্থ্য কমপ্লেক্সে ৳১০ টিকিটে চিকিৎসা নিন।" },
      { titleEn: "Access Diagnostic & Essential Medicines", titleBn: "স্বল্পমূল্যে পরীক্ষা ও বিনামূল্যে ওষুধ", descEn: "Subsidized diagnostic tests and free essential medicines are provided at public facilities.", descBn: "সরকারি হাসপাতালে ভর্তুকি মূল্যে পরীক্ষা ও বিনামূল্যে প্রয়োজনীয় ওষুধ পান।" },
      { titleEn: "Download Digital Vaccine Certificates", titleBn: "ডিজিটাল টিকা সনদ সংগ্রহ করুন", descEn: "Retrieve COVID-19 or routine immunization records online using your NID or Birth Reg number.", descBn: "এনআইডি বা জন্ম নিবন্ধন নম্বর দিয়ে অনলাইন থেকে টিকা সনদ ডাউনলোড করুন।" }
    ],
    fees: [
      { typeEn: "Govt Hospital OPD Consultation", typeBn: "সরকারি হাসপাতাল বহির্বিভাগ টিকিট", col1: "৳5 – ৳10", col2: "Same day", col3: "Walk-in" },
      { typeEn: "Shastho Batayon Telehealth (16263)", typeBn: "স্বাস্থ্য বাতায়ন টেলিহেলথ (১৬২৬৩)", col1: "Standard Call Rate", col2: "24/7 Live Doctor", col3: "Instant" },
      { typeEn: "Routine Child EPI Immunization", typeBn: "নিয়মিত শিশু টিকাদান (ইপিআই)", col1: "Free", col2: "All Govt Centers", col3: "Scheduled" },
      { typeEn: "Emergency Ambulance (999 Dispatch)", typeBn: "জরুরি অ্যাম্বুলেন্স সহায়তা (৯৯৯)", col1: "Toll-Free Call", col2: "24/7 Dispatch", col3: "Immediate" }
    ],
    feeHeaders: ["Health Service", "Citizen Cost", "Availability", "Access"],
    faqs: [
      { qEn: "Is 16263 available outside Dhaka and on holidays?", qBn: "১৬২৬৩ কি ঢাকার বাইরে এবং ছুটির দিনেও খোলা থাকে?", aEn: "Yes, Shastho Batayon 16263 operates 24/7 nationwide, including weekends and public holidays.", aBn: "হ্যাঁ, স্বাস্থ্য বাতায়ন ১৬২৬৩ সাপ্তাহিক ও সরকারি ছুটির দিনসহ সারাদেশে ২৪ ঘণ্টা চালু থাকে।" },
      { qEn: "Where can I report an emergency medical incident?", qBn: "জরুরি চিকিৎসা পরিস্থিতি বা দুর্ঘটনায় কোথায় কল করবো?", aEn: "Dial 999 (toll-free) immediately for emergency police, fire, and ambulance coordination.", aBn: "জরুরি অ্যাম্বুলেন্স, ফায়ার সার্ভিস ও পুলিশ সহায়তার জন্য সাথে সাথে টোল-ফ্রি ৯৯৯ নম্বরে কল করুন।" }
    ]
  },

  education: {
    key: "education",
    categoryEn: "Education & Jobs",
    categoryBn: "শিক্ষা ও কর্মসংস্থান",
    agencyEn: "Education Boards · BPSC · Teletalk",
    agencyBn: "শিক্ষা বোর্ড · বিপিএসসি · টেলিটক",
    titleEn: "Exam Results, Stipends & Govt Job Portals",
    titleBn: "পরীক্ষার ফলাফল, উপবৃত্তি ও সরকারি চাকরি",
    subEn: "Check SSC/HSC board results, verify academic certificates, and apply for BCS or government jobs through unified Teletalk portals.",
    subBn: "এসএসসি/এইচএসসি ফলাফল দেখুন, সনদ যাচাই করুন এবং বিসিএস ও সরকারি চাকরির অনলাইন আবেদন নির্দেশিকা দেখুন।",
    portalUrl: "http://www.educationboardresults.gov.bd",
    portalLabelEn: "Board Results Portal ↗",
    portalLabelBn: "শিক্ষা বোর্ড ফলাফল পোর্টাল ↗",
    helpline: "333",
    helplineTextEn: "Govt Info 333 · Teletalk 121",
    helplineTextBn: "সরকারি তথ্য ৩৩৩ · টেলিটক ১২১",
    stats: [
      { labelEn: "Result Lookup", labelBn: "ফলাফল যাচাই", valEn: "Instant Online", valBn: "তাৎক্ষণিক অনলাইন" },
      { labelEn: "Job Fee (Grade 9–10)", labelBn: "চাকরির ফি (৯ম–১০ম গ্রেড)", valEn: "৳200 (Revised)", valBn: "৳২০০ (সংশোধিত)" },
      { labelEn: "Application Mode", labelBn: "আবেদন মাধ্যম", valEn: "Online + Teletalk SMS", valBn: "অনলাইন + টেলিটক" },
      { labelEn: "Stipend Portal", labelBn: "উপবৃত্তি সেবা", valEn: "PMEAT / Samanway", valBn: "প্রধানমন্ত্রীর শিক্ষা সহায়তা" }
    ],
    toolType: "education",
    docs: [
      { titleEn: "Board Roll & Registration Number", titleBn: "বোর্ড রোল ও রেজিস্ট্রেশন নম্বর", descEn: "Required for SSC/HSC marksheet lookup and job application verification.", descBn: "বোর্ড পরীক্ষার নম্বরপত্র দেখা এবং চাকরির আবেদনে আবশ্যক।", req: true },
      { titleEn: "Digital Photo (300×300px) & Signature (300×80px)", titleBn: "ডিজিটাল ছবি (৩০০×৩০০) ও স্বাক্ষর (৩০০×৮০)", descEn: "Standard dimensions required for BPSC and alljobs.teletalk.com.bd.", descBn: "বিপিএসসি ও টেলিটক চাকরির আবেদনের নির্ধারিত মাপের ছবি ও স্বাক্ষর।", req: true },
      { titleEn: "NID / Birth Certificate & MFS Account", titleBn: "এনআইডি / জন্ম সনদ ও মোবাইল ব্যাংকিং", descEn: "Needed for student stipend disbursements via Nagad / bKash.", descBn: "উপবৃত্তির টাকা গ্রহণের জন্য শিক্ষার্থীর অভিভাবকের সক্রিয় অ্যাকাউন্ট।", req: false }
    ],
    steps: [
      { titleEn: "Verify Exam Results or Job Circular", titleBn: "ফলাফল বা চাকরির বিজ্ঞপ্তি যাচাই করুন", descEn: "Check official board marksheets or browse active circulars at alljobs.teletalk.com.bd.", descBn: "অফিশিয়াল বোর্ড ফলাফল অথবা alljobs.teletalk.com.bd-এ চলমান বিজ্ঞপ্তি দেখুন।" },
      { titleEn: "Fill Online Application Form", titleBn: "অনলাইন আবেদন ফর্ম পূরণ করুন", descEn: "Enter academic GPA, NID, and upload properly cropped photo and signature.", descBn: "শিক্ষাগত যোগ্যতা, এনআইডি এবং নির্ধারিত মাপের ছবি ও স্বাক্ষর আপলোড করুন।" },
      { titleEn: "Pay Application Fee via Teletalk SMS", titleBn: "টেলিটক এসএমএস-এ ফি জমা দিন", descEn: "Complete two-step SMS confirmation within 72 hours using your User ID.", descBn: "ইউজার আইডি ব্যবহার করে ৭২ ঘণ্টার মধ্যে টেলিটক এসএমএস-এ ফি পরিশোধ করুন।" },
      { titleEn: "Download Admit Card & Track Updates", titleBn: "প্রবেশপত্র ডাউনলোড ও ফলাফল ট্র্যাক", descEn: "Receive exam date SMS and download your admit card directly from the portal.", descBn: "পরীক্ষার তারিখ এসএমএস-এ পাবেন এবং পোর্টাল থেকে প্রবেশপত্র ডাউনলোড করতে পারবেন।" }
    ],
    fees: [
      { typeEn: "SSC / HSC Board Result Lookup", typeBn: "এসএসসি / এইচএসসি ফলাফল", col1: "Free", col2: "Instant", col3: "Online" },
      { typeEn: "Result Re-scrutiny (Board Challenge)", typeBn: "ফলাফল পুনঃনিরীক্ষণ (প্রতি পত্র)", col1: "৳125 – ৳150", col2: "15–30 days", col3: "Teletalk SMS" },
      { typeEn: "Govt Job Fee (Grade 9 & Above)", typeBn: "সরকারি চাকরি ফি (৯ম গ্রেড ও তদূর্ধ্ব)", col1: "৳200", col2: "72h Pay Window", col3: "Teletalk" },
      { typeEn: "Govt Job Fee (Grade 13–16)", typeBn: "সরকারি চাকরি ফি (১৩তম–১৬তম গ্রেড)", col1: "৳100", col2: "72h Pay Window", col3: "Teletalk" }
    ],
    feeHeaders: ["Education / Job Service", "Official Fee", "Timeline", "Channel"],
    faqs: [
      { qEn: "How can I apply for multiple government jobs with one profile?", qBn: "একই প্রোফাইল দিয়ে একাধিক সরকারি চাকরিতে কীভাবে আবেদন করবো?", aEn: "Register once on alljobs.teletalk.com.bd to save your photo, signature, and academic records for 1-click applications.", aBn: "alljobs.teletalk.com.bd-এ একবার প্রোফাইল তৈরি করলে একই তথ্য দিয়ে সহজেই একাধিক চাকরিতে আবেদন করা যায়।" },
      { qEn: "Can I view full subject-wise grades online?", qBn: "অনলাইনে কি বিষয়ভিত্তিক নম্বর ও গ্রেড দেখা যায়?", aEn: "Yes, use the Education Board Results portal with both Roll and Registration numbers to view full GPA & subject grades.", aBn: "হ্যাঁ, রোল ও রেজিস্ট্রেশন নম্বর দিয়ে বোর্ডের পোর্টাল থেকে বিষয়ভিত্তিক গ্রেডসহ মার্কশিট দেখা যায়।" }
    ]
  },

  business: {
    key: "business",
    categoryEn: "Business & Tax",
    categoryBn: "ব্যবসা ও আয়কর",
    agencyEn: "National Board of Revenue (NBR) · BIDA",
    agencyBn: "জাতীয় রাজস্ব বোর্ড (এনবিআর) · বিডা",
    titleEn: "e-TIN, e-Return & Business Licensing",
    titleBn: "ই-টিআইএন, ই-রিটার্ন ও ব্যবসা নিবন্ধন",
    subEn: "Generate your 12-digit e-TIN instantly, estimate annual income tax, and file your e-Return online without visiting a tax office.",
    subBn: "তাৎক্ষণিকভাবে ১২ ডিজিটের ই-টিআইএন তৈরি করুন, আনুমানিক আয়কর হিসাব করুন এবং অনলাইনে ই-রিটার্ন জমা দিন।",
    portalUrl: "https://etaxnbr.gov.bd",
    portalLabelEn: "Go to etaxnbr.gov.bd ↗",
    portalLabelBn: "etaxnbr.gov.bd-এ যান ↗",
    helpline: "16555",
    helplineTextEn: "NBR e-Return Call Center 09643 71 71 71 · 333",
    helplineTextBn: "ই-রিটার্ন হেল্পলাইন ০৯৬৪৩ ৭১ ৭১ ৭১ · ৩৩৩",
    stats: [
      { labelEn: "e-TIN Fee", labelBn: "ই-টিআইএন ফি", valEn: "Free (Instant)", valBn: "বিনামূল্যে (তাৎক্ষণিক)" },
      { labelEn: "Tax-Free Threshold", labelBn: "করমুক্ত আয়সীমা", valEn: "৳3,50,000 (General)", valBn: "৳৩,৫০,০০০ (সাধারণ)" },
      { labelEn: "e-Return Slip", labelBn: "ই-রিটার্ন প্রাপ্তি স্বীকার", valEn: "Instant PSR PDF", valBn: "তাৎক্ষণিক পিএসআর" },
      { labelEn: "Trade License", labelBn: "ট্রেড লাইসেন্স", valEn: "City Corp / Union", valBn: "সিটি কর্পোরেশন / ইউপি" }
    ],
    toolType: "business",
    docs: [
      { titleEn: "National ID (NID) & Biometric Mobile", titleBn: "জাতীয় পরিচয়পত্র ও বায়োমেট্রিক নিবন্ধিত মোবাইল", descEn: "Must be registered under your own NID to receive e-TIN/e-Return OTPs.", descBn: "ই-টিআইএন ও ই-রিটার্ন ওটিপি পাওয়ার জন্য নিজ এনআইডিতে নিবন্ধিত সিম।", req: true },
      { titleEn: "Salary Statement / Bank Interest Certificate", titleBn: "বেতন বিবরণী / ব্যাংক সুদের সনদ", descEn: "Summarizes annual income and tax deducted at source (TDS).", descBn: "বার্ষিক আয় ও উৎস করের (TDS) হিসাবের জন্য প্রয়োজন।", req: false },
      { titleEn: "Rental Agreement / Holding Tax (Trade License)", titleBn: "দোকান/অফিস ভাড়ার চুক্তিপত্র (ট্রেড লাইসেন্স)", descEn: "Required only when applying for a new municipal Trade License.", descBn: "নতুন ট্রেড লাইসেন্স আবেদনের জন্য বাণিজ্যিক ঠিকানার প্রমাণপত্র।", req: false }
    ],
    steps: [
      { titleEn: "Generate 12-Digit e-TIN Instantly", titleBn: "তাৎক্ষণিক ১২ ডিজিটের ই-টিআইএন নিন", descEn: "Verify your NID and phone at secure.incometax.gov.bd to download your e-TIN certificate in 2 minutes.", descBn: "secure.incometax.gov.bd-এ এনআইডি ও মোবাইল যাচাই করে ২ মিনিটেই ই-টিআইএন ডাউনলোড করুন।" },
      { titleEn: "Estimate Income & Eligible Rebates", titleBn: "বার্ষিক আয় ও বিনিয়োগ রেয়াত হিসাব করুন", descEn: "Use the Tax Estimator above to preview your slab before opening your e-Return form.", descBn: "উপরের আয়কর ক্যালকুলেটর দিয়ে আপনার সম্ভাব্য করের হিসাব দেখে নিন।" },
      { titleEn: "File Annual e-Return Online", titleBn: "অনলাইনে বার্ষিক ই-রিটার্ন জমা দিন", descEn: "Log in at etaxnbr.gov.bd, enter income/assets, and pay any tax due via A-Challan or MFS.", descBn: "etaxnbr.gov.bd-এ লগইন করে আয়-ব্যয়ের তথ্য দিন এবং অনলাইনে কর পরিশোধ করুন।" },
      { titleEn: "Download Proof of Submission (PSR)", titleBn: "তাৎক্ষণিক প্রাপ্তি স্বীকারপত্র (PSR) নিন", descEn: "Download your verified Acknowledgement Receipt & Tax Certificate immediately after submission.", descBn: "রিটার্ন জমার সাথে সাথেই সত্যায়িত প্রাপ্তি স্বীকারপত্র (PSR) ডাউনলোড করুন।" }
    ],
    fees: [
      { typeEn: "New e-TIN Registration", typeBn: "নতুন ই-টিআইএন নিবন্ধন", col1: "Free", col2: "Instant", col3: "100% Online" },
      { typeEn: "Annual e-Return Filing", typeBn: "বার্ষিক ই-রিটার্ন দাখিল", col1: "Free", col2: "Instant PSR", col3: "100% Online" },
      { typeEn: "Minimum Tax (City Corp)", typeBn: "ন্যূনতম কর (সিটি কর্পোরেশন)", col1: "৳5,000", col2: "৳4,000 (District)", col3: "৳3,000 (Other)" },
      { typeEn: "Trade License (Small Retail)", typeBn: "ট্রেড লাইসেন্স (সাধারণ ব্যবসা)", col1: "৳500 – ৳5,000+", col2: "3–7 days", col3: "Local Govt" }
    ],
    feeHeaders: ["Business / Tax Item", "Amount / Fee", "Note / Speed", "Channel"],
    faqs: [
      { qEn: "Who gets a higher tax-free threshold than ৳3,50,000?", qBn: "কারা ৳৩,৫০,০০০-এর বেশি করমুক্ত আয়সীমা পান?", aEn: "Women and senior citizens (65+) enjoy a ৳4,00,000 threshold, while persons with disabilities get ৳4,75,000.", aBn: "নারী ও ৬৫+ বয়সী প্রবীণ নাগরিকদের করমুক্ত সীমা ৳৪,০০,০০০ এবং প্রতিবন্ধী ব্যক্তিদের ৳৪,৭৫,০০০।" },
      { qEn: "Is e-Return mandatory or optional?", qBn: "অনলাইনে ই-রিটার্ন জমা দেওয়া কি সহজ ও গ্রহণযোগ্য?", aEn: "Yes, etaxnbr.gov.bd provides instant legally valid PSR certificates accepted by all banks and agencies.", aBn: "হ্যাঁ, etaxnbr.gov.bd থেকে প্রাপ্ত তাৎক্ষণিক PSR সনদ সকল ব্যাংক ও সরকারি দপ্তরে সম্পূর্ণ গ্রহণযোগ্য।" }
    ]
  },

  agriculture: {
    key: "agriculture",
    categoryEn: "Agriculture & Farmers",
    categoryBn: "কৃষি ও কৃষক",
    agencyEn: "DAE · Ministry of Agriculture",
    agencyBn: "কৃষি সম্প্রসারণ অধিদপ্তর · কৃষি মন্ত্রণালয়",
    titleEn: "Farmer Subsidies, Weather & Krishi Advisory",
    titleBn: "কৃষি ভর্তুকি, আবহাওয়া ও কৃষি পরামর্শ",
    subEn: "Get seasonal crop advisories, access subsidized fertilizers & farm machinery, and reach agricultural experts via toll-short-code 16123.",
    subBn: "মৌসুমি ফসল পরামর্শ, সরকারি ভর্তুকিতে সার ও কৃষিযন্ত্র সহায়তা এবং ১৬১২৩ নম্বরে সরাসরি কৃষি বিশেষজ্ঞের পরামর্শ পান।",
    portalUrl: "https://krishi.gov.bd",
    portalLabelEn: "Go to krishi.gov.bd ↗",
    portalLabelBn: "krishi.gov.bd-এ যান ↗",
    helpline: "16123",
    helplineTextEn: "Krishi Call Center 16123 · National 333",
    helplineTextBn: "কৃষি কল সেন্টার ১৬১২৩ · জাতীয় ৩৩৩",
    stats: [
      { labelEn: "Krishi Call Center", labelBn: "কৃষি কল সেন্টার", valEn: "16123 (9am–5pm)", valBn: "১৬১২৩ (৯টা–৫টা)" },
      { labelEn: "Machinery Subsidy", labelBn: "কৃষিযন্ত্র ভর্তুকি", valEn: "50% – 70% Grant", valBn: "৫০% – ৭০% ভর্তুকি" },
      { labelEn: "4% Farm Loan", labelBn: "কৃষি ঋণ সুদ", valEn: "4% (Spices/Pulses)", valBn: "৪% (মসলা ও ডাল)" },
      { labelEn: "Weather Alert", labelBn: "কৃষি আবহাওয়া", valEn: "BAMIS Portal", valBn: "বামিস পোর্টাল" }
    ],
    toolType: "agriculture",
    docs: [
      { titleEn: "Krishi Upokoron Sohayota Card (Farmer Card)", titleBn: "কৃষি উপকরণ সহায়তা কার্ড (কৃষক কার্ড)", descEn: "Primary ID for receiving government seed, fertilizer, and cash incentives.", descBn: "সরকারি বীজ, সার ও নগদ প্রণোদনা পাওয়ার প্রধান কার্ড।", req: true },
      { titleEn: "National ID (NID) & 10-Taka Bank Account", titleBn: "জাতীয় পরিচয়পত্র ও ১০ টাকার ব্যাংক অ্যাকাউন্ট", descEn: "Used for direct disbursement of agricultural subsidies without middlemen.", descBn: "মধ্যস্বত্বভোগী ছাড়াই সরাসরি সরকারি ভর্তুকি পাওয়ার জন্য।", req: true },
      { titleEn: "Upazila Agriculture Officer Verification", titleBn: "উপজেলা কৃষি অফিসারের সুপারিশ", descEn: "Required when applying for 50%–70% subsidized harvesters or transplanters.", descBn: "৫০%–৭০% ভর্তুকিতে কৃষি যন্ত্রপাতি আবেদনের ক্ষেত্রে প্রযোজ্য।", req: false }
    ],
    steps: [
      { titleEn: "Call 16123 for Crop or Pest Diagnosis", titleBn: "রোগবালাই ও ফসল পরামর্শে ১৬১২৩-এ কল করুন", descEn: "Speak with an agronomist, livestock, or fisheries specialist by dialing 16123.", descBn: "ফসল, প্রাণিসম্পদ বা মৎস্য বিষয়ক পরামর্শের জন্য ১৬১২৩ নম্বরে কল করুন।" },
      { titleEn: "Enroll in Union Farmer List", titleBn: "ইউনিয়ন কৃষক তালিকায় নিবন্ধন করুন", descEn: "Contact your Sub-Assistant Agriculture Officer (SAAO) with your NID to register your Farmer Card.", descBn: "উপ-সহকারী কৃষি কর্মকর্তার মাধ্যমে এনআইডি দিয়ে কৃষক কার্ড নিবন্ধন করুন।" },
      { titleEn: "Apply for Seasonal Seeds & Machinery", titleBn: "মৌসুমি প্রণোদনা ও যন্ত্রপাতির আবেদন", descEn: "Submit applications at your Upazila Agriculture Office during Robi and Kharif incentive drives.", descBn: "রবি ও খরিপ মৌসুমে উপজেলা কৃষি অফিসে প্রণোদনা বা যন্ত্রপাতির জন্য আবেদন করুন।" },
      { titleEn: "Receive Direct Subsidy via Bank / MFS", titleBn: "সরাসরি ব্যাংক বা মোবাইলে সহায়তা পান", descEn: "Government incentives are transferred directly to your 10-Taka bank or mobile wallet.", descBn: "সরকারি অনুদান সরাসরি আপনার ১০ টাকার ব্যাংক বা মোবাইল অ্যাকাউন্টে পৌঁছাবে।" }
    ],
    fees: [
      { typeEn: "Krishi Call Center Advisory (16123)", typeBn: "কৃষি কল সেন্টার পরামর্শ (১৬১২৩)", col1: "৳0.25/min", col2: "Expert Help", col3: "Live" },
      { typeEn: "Seasonal Seed & Fertilizer Incentive", typeBn: "মৌসুমি বীজ ও সার প্রণোদনা", col1: "Free Grant", col2: "1 Bigha Pack", col3: "Seasonal" },
      { typeEn: "Farm Machinery Subsidy (Haor / Coastal)", typeBn: "কৃষিযন্ত্র ভর্তুকি (হাওর / উপকূল)", col1: "70% Govt Paid", col2: "50% Plainland", col3: "Upazila Office" },
      { typeEn: "Concessional Crop Loan (Pulses/Oilseeds)", typeBn: "বিশেষ কৃষি ঋণ (ডাল/তেলবীজ/মসলা)", col1: "4% Interest", col2: "State Banks", col3: "7–15 days" }
    ],
    feeHeaders: ["Farmer Program", "Support / Rate", "Coverage", "Channel"],
    faqs: [
      { qEn: "How do I check local soil & weather advisories?", qBn: "আমার এলাকার মাটি ও আবহাওয়ার পূর্বাভাস কীভাবে জানবো?", aEn: "Visit bamis.gov.bd or use the seasonal crop selector above for regional planting and weather alerts.", aBn: "bamis.gov.bd পোর্টালে অথবা উপরের মৌসুমি ফসল টুল থেকে আঞ্চলিক পূর্বাভাস জানতে পারবেন।" },
      { qEn: "Who is eligible for the 70% agricultural machinery subsidy?", qBn: "৭০% কৃষিযন্ত্র ভর্তুকি কারা পান?", aEn: "Farmers in Haor and coastal districts receive up to 70% subsidy, while plainland districts receive 50%.", aBn: "হাওর ও উপকূলীয় অঞ্চলের কৃষকরা ৭০% এবং সমতল জেলার কৃষকরা ৫০% সরকারি ভর্তুকি পান।" }
    ]
  },

  legal: {
    key: "legal",
    categoryEn: "Legal & Safety",
    categoryBn: "আইন ও নিরাপত্তা",
    agencyEn: "Bangladesh Police",
    agencyBn: "বাংলাদেশ পুলিশ",
    titleEn: "Police Clearance & Online General Diary (GD)",
    titleBn: "পুলিশ ক্লিয়ারেন্স সনদ ও অনলাইন জিডি",
    subEn: "Apply online for a QR-verified Police Clearance Certificate (PCC) or file an Online General Diary for lost documents without visiting a Thana.",
    subBn: "বিদেশে যাওয়ার জন্য কিউআর-যুক্ত পুলিশ ক্লিয়ারেন্স অথবা হারানো কাগজপত্রের অনলাইন জিডি করুন ঘরে বসেই।",
    portalUrl: "https://pcc.police.gov.bd",
    portalLabelEn: "Go to pcc.police.gov.bd ↗",
    portalLabelBn: "pcc.police.gov.bd-এ যান ↗",
    helpline: "999",
    helplineTextEn: "National Emergency 999 · Women/Child 109",
    helplineTextBn: "জাতীয় জরুরি সেবা ৯৯৯ · নারী ও শিশু ১০৯",
    stats: [
      { labelEn: "PCC Processing", labelBn: "পুলিশ ক্লিয়ারেন্স সময়", valEn: "7 – 15 work days", valBn: "৭ – ১৫ কর্মদিবস" },
      { labelEn: "PCC Challan Fee", labelBn: "চালান ফি", valEn: "৳500 (Online GD Free)", valBn: "৳৫০০ (জিডি ফ্রি)" },
      { labelEn: "Verification", labelBn: "যাচাইকরণ", valEn: "QR Code + MOFA", valBn: "কিউআর কোড + পররাষ্ট্র" },
      { labelEn: "Emergency", labelBn: "জরুরি সেবা", valEn: "Dial 999 (24/7)", valBn: "কল ৯৯৯ (২৪/৭)" }
    ],
    toolType: "legal",
    docs: [
      { titleEn: "Valid Passport Scan (Data Page)", titleBn: "বৈধ পাসপোর্টের স্ক্যান কপি", descEn: "At least 3 months validity remaining; address must match your Thana.", descBn: "ন্যূনতম ৩ মাস মেয়াদসহ পাসপোর্টের তথ্যপাতা (পিসিসি-এর জন্য)।", req: true },
      { titleEn: "National ID (NID) & Local Address Proof", titleBn: "জাতীয় পরিচয়পত্র ও বর্তমান ঠিকানার প্রমাণ", descEn: "Required for both Online GD and Police Clearance verification.", descBn: "অনলাইন জিডি ও পুলিশ ক্লিয়ারেন্স উভয়ের জন্যই প্রয়োজন।", req: true },
      { titleEn: "৳500 Treasury / A-Challan Receipt", titleBn: "৳৫০০ ট্রেজারি / এ-চালান রসিদ", descEn: "Paid online under code 1-7301-0001-2681 (only for PCC; GD is free).", descBn: "শুধুমাত্র পুলিশ ক্লিয়ারেন্সের জন্য অনলাইন চালান (অনলাইন জিডি সম্পূর্ণ ফ্রি)।", req: false }
    ],
    steps: [
      { titleEn: "Sign Up at pcc.police.gov.bd or Online GD App", titleBn: "pcc.police.gov.bd বা অনলাইন জিডিতে নিবন্ধন", descEn: "Create an account using your mobile number and NID.", descBn: "আপনার মোবাইল নম্বর ও এনআইডি ব্যবহার করে অ্যাকাউন্ট তৈরি করুন।" },
      { titleEn: "Fill Application & Upload Passport / Details", titleBn: "তথ্য পূরণ ও পাসপোর্ট/বিস্তারিত আপলোড", descEn: "Select your Police Station (Thana) matching your present/permanent address.", descBn: "সঠিক থানা নির্বাচন করে প্রয়োজনীয় তথ্য ও পাসপোর্ট স্ক্যান আপলোড করুন।" },
      { titleEn: "Pay ৳500 Online Challan (For PCC Only)", titleBn: "অনলাইনে ৳৫০০ চালান জমা (শুধু পিসিসি)", descEn: "Pay directly inside the portal via Sonali eSheba, bKash, or Nagad.", descBn: "পোর্টালেই সোনালী ই-সেবা, বিকাশ বা নগদ দিয়ে ৳৫০০ চালান পরিশোধ করুন।" },
      { titleEn: "Track Status & Receive QR Certificate", titleBn: "স্ট্যাটাস ট্র্যাক ও কিউআর সনদ সংগ্রহ", descEn: "Download your MOFA-ready QR Police Clearance or instant Online GD PDF.", descBn: "ভেরিফিকেশন শেষে কিউআর-যুক্ত পুলিশ ক্লিয়ারেন্স বা অনলাইন জিডি কপি ডাউনলোড করুন।" }
    ],
    fees: [
      { typeEn: "Police Clearance Certificate (PCC)", typeBn: "পুলিশ ক্লিয়ারেন্স সনদ (PCC)", col1: "৳500 (A-Challan)", col2: "7–15 work days", col3: "QR + MOFA" },
      { typeEn: "Online General Diary (Lost Items)", typeBn: "অনলাইন সাধারণ ডায়েরি (জিডি)", col1: "Free", col2: "Instant Tracking", col3: "100% Online" },
      { typeEn: "National Emergency Response (999)", typeBn: "জাতীয় জরুরি সেবা (৯৯৯)", col1: "Toll-Free", col2: "Immediate", col3: "24/7 Voice" },
      { typeEn: "Women & Child Helpline (109)", typeBn: "নারী ও শিশু সহায়তা (১০৯)", col1: "Toll-Free", col2: "Immediate", col3: "24/7 Voice" }
    ],
    feeHeaders: ["Safety / Legal Service", "Official Fee", "Timeline", "Format"],
    faqs: [
      { qEn: "Do I need to visit the Foreign Ministry (MOFA) separately for PCC attestation?", qBn: "পুলিশ ক্লিয়ারেন্সের পর পররাষ্ট্র মন্ত্রণালয়ে কি আলাদাভাবে সত্যায়িত করতে হয়?", aEn: "Online PCC certificates issued via pcc.police.gov.bd include digital QR verification accepted directly by MOFA and embassies.", aBn: "pcc.police.gov.bd থেকে প্রাপ্ত পিসিসি-তে ডিজিটাল কিউআর কোড থাকে যা অনলাইনেই যাচাইযোগ্য।" },
      { qEn: "Can I file an Online GD for a lost NID, Passport, or Certificate?", qBn: "হারানো এনআইডি, পাসপোর্ট বা সনদের জন্য কি অনলাইনে জিডি করা যায়?", aEn: "Yes! Any lost or found item GD can be filed completely online without going to the police station.", aBn: "হ্যাঁ! হারানো যেকোনো কাগজপত্র বা মোবাইল ফোনের জন্য থানায় না গিয়েই অনলাইন জিডি করা যায়।" }
    ]
  }
};
