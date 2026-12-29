// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Mobile navigation toggle
const mobileToggle = document.getElementById("mobileToggle");
const pillNav = document.getElementById("pillNav");
mobileToggle.addEventListener("click", () => {
  const open = pillNav.classList.toggle("open");
  mobileToggle.setAttribute("aria-expanded", String(open));
});
pillNav.querySelectorAll("a").forEach((a) => {
  a.addEventListener("click", () => {
    pillNav.querySelectorAll("a").forEach((x) => x.classList.remove("active"));
    a.classList.add("active");
    pillNav.classList.remove("open");
    mobileToggle.setAttribute("aria-expanded", "false");
  });
});

// Work filter pills
const filterBtns = document.querySelectorAll(".fpill");
const workRows = document.querySelectorAll(".work-row");
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const f = btn.dataset.filter;
    workRows.forEach((row) => {
      row.classList.toggle("hidden", f !== "all" && row.dataset.category !== f);
    });
  });
});

// List vs Grid toggle
const workList = document.getElementById("workList");
document.querySelectorAll(".vbtn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".vbtn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    workList.classList.toggle("grid-mode", btn.dataset.view === "grid");
  });
});

// Case Study Data (Engineering + Creative)
const CASES = {
  thermofisher: {
    tag: "ENTERPRISE ENGINEERING • UST GLOBAL",
    title: "Thermo Fisher",
    subtitle: "Lead Software Engineer delivering a global, multi-region e-commerce checkout platform.",
    pills: ["React", "Next.js", "TypeScript", "Node.js", "Jest / RTL"],
    year: "2025–Present",
    stageColor: "#1A3D6B",
    mainImg: "assets/preview-thermofisher.svg",
    stageNote: "Multi-region, multi-currency checkout & high-confidence testing!",
    quote: "\"Ownership from frontend architecture and state optimization through API workflows and release confidence.\"",
    briefHead: "Scaling complex global checkout flows with zero compromise on speed or reliability.",
    briefBody: "Leading full-stack delivery across React/Next.js and Node.js integration layers for Thermo Fisher Scientific. Designed reusable shared modules, handled internationalization, currencies, and region-specific payments, refactored legacy layers, and improved performance via lazy loading and memoization.",
    url: "assets/Amit_Bhatia_Resume.pdf",
    job: [
      ["Client", "Thermo Fisher Scientific"],
      ["Company", "UST Global"],
      ["Role", "Lead Software Engineer"],
      ["Stack", "React, Next.js, Node.js, Jest"],
    ],
    scraps: [
      { img: "assets/preview-thermofisher.svg", cap: "Global checkout architecture" },
      { img: "assets/preview-paytm.svg", cap: "Reusable shared modules" },
      { img: "assets/preview-amitcreates.svg", cap: "Performance & clean UI systems" },
    ],
  },
  adcb: {
    tag: "DIGITAL BANKING • PUBLICIS SAPIENT",
    title: "ADCB Banking",
    subtitle: "Technical Lead for Abu Dhabi Commercial Bank high-traffic digital banking workflows.",
    pills: ["React", "React Native", "Next.js", "TypeScript", "Zustand", "Node.js"],
    year: "2025",
    stageColor: "#7A1C3A",
    mainImg: "assets/preview-adcb.svg",
    stageNote: "High-traffic banking UX aligned cleanly with Figma & API contracts!",
    quote: "\"Translating strict banking API contracts and Figma systems into resilient, responsive journeys.\"",
    briefHead: "Transaction-oriented banking experiences engineered for clarity and speed.",
    briefBody: "Served as Lead Engineer via SureMinds for Publicis Sapient (Gurugram). Integrated backend banking APIs, transformed dynamic financial data, established clean error handling, and built reusable UI components across web and mobile.",
    url: "assets/Amit_Bhatia_Resume.pdf",
    job: [
      ["Client", "Abu Dhabi Commercial Bank"],
      ["Partner", "Publicis Sapient (SureMinds)"],
      ["Role", "Lead Engineer"],
      ["Stack", "React, Next.js, Zustand, Node"],
    ],
    scraps: [
      { img: "assets/preview-adcb.svg", cap: "Responsive customer journeys" },
      { img: "assets/preview-thermofisher.svg", cap: "API-driven architecture" },
      { img: "assets/preview-paytm.svg", cap: "Reusable component library" },
    ],
  },
  paytm: {
    tag: "INDIA-SCALE FINTECH • 6 YEARS",
    title: "Paytm Seller Panel",
    subtitle: "Six years leading React frontend engineering across high-volume fintech & seller workflows.",
    pills: ["React", "Redux", "Node.js", "Performance", "Mentoring"],
    year: "2016–2022",
    stageColor: "#0F5B87",
    mainImg: "assets/preview-paytm.svg",
    stageNote: "Product catalog, inventory, image uploads & low-stock alerts at scale!",
    quote: "\"Six years building complex React interfaces, mentoring engineers, and tuning frontend speed.\"",
    briefHead: "Powering everyday merchant operations inside India's leading digital ecosystem.",
    briefBody: "Led React frontend development for complex web applications at Paytm (Noida), collaborating closely with backend engineers on API integration, automated testing, performance profiling, and core Seller Panel workflows including product categorization and inventory management.",
    url: "https://www.linkedin.com/in/amit-bhatia-87241960",
    job: [
      ["Company", "Paytm, Noida"],
      ["Tenure", "Mar 2016 – Mar 2022 (6 Yrs)"],
      ["Role", "Frontend Engineer"],
      ["Highlight", "Paytm Seller Panel"],
    ],
    scraps: [
      { img: "assets/preview-paytm.svg", cap: "Seller Panel workflows" },
      { img: "assets/preview-thermofisher.svg", cap: "Frontend performance tuning" },
      { img: "assets/preview-lookfantastic.svg", cap: "E-commerce & merchant scale" },
    ],
  },
  lookfantastic: {
    tag: "E-COMMERCE • PURE SOFTWARE",
    title: "Lookfantastic",
    subtitle: "Technical Lead across Lookfantastic & MyProtein customer-facing cart and checkout apps.",
    pills: ["React", "Next.js", "Redux", "TypeScript", "Node.js"],
    year: "2022–2023",
    stageColor: "#2C5E50",
    mainImg: "assets/preview-lookfantastic.svg",
    stageNote: "Page-load optimization, caching strategies & mentoring!",
    quote: "\"Clean caching and data-access patterns cut unnecessary client-side work dramatically.\"",
    briefHead: "Leading full-stack e-commerce engineering from architecture to release.",
    briefBody: "Led full-stack React/Next.js/Node.js delivery at Pure Software (Noida), owning application architecture, reusable modules, code reviews, debugging standards, and conversion-critical cart & checkout responsiveness.",
    url: "assets/Amit_Bhatia_Resume.pdf",
    job: [
      ["Brands", "Lookfantastic / MyProtein"],
      ["Company", "Pure Software, Noida"],
      ["Role", "Technical Lead"],
      ["Stack", "React, Redux, Next.js, Node"],
    ],
    scraps: [
      { img: "assets/preview-lookfantastic.svg", cap: "Cart & checkout UI" },
      { img: "assets/preview-thermofisher.svg", cap: "Caching & speed tuning" },
      { img: "assets/preview-adcb.svg", cap: "Design collaboration" },
    ],
  },
  astrav: {
    tag: "SCI-FI SHORT FILM • KAHANIYAN WITH AMIT",
    title: "Astrav",
    subtitle: "AI vs Prachin Shakti — a 16-minute Hindi sci-fi mythological short film directed by Amit Bhatia.",
    pills: ["Direction", "Visual Storytelling", "Thumbnail Design", "9:16 Promo Pack"],
    year: "2026",
    stageColor: "#1B4B75",
    mainImg: "assets/astrav-thumb.jpg",
    stageNote: "16:42 full film + 4 vertical promo Shorts ready for launch!",
    quote: "\"When rogue AI conquers Earth, five ancient Astras awaken — sci-fi meets Indian roots.\"",
    briefHead: "Bringing blockbuster sci-fi storytelling to an independent YouTube channel.",
    briefBody: "Built from concept to final 1080p cut for Kahaniyan With Amit. Paired the full 16-minute premiere with four 30-second 9:16 vertical trailer Shorts, normalized stereo audio, and a high-contrast thumbnail designed for mobile click-through.",
    url: "https://www.youtube.com/@KahaniyanWithAmit",
    job: [
      ["Channel", "Kahaniyan With Amit"],
      ["Director", "Amit Bhatia"],
      ["Format", "16:42 Film + 4 Shorts"],
      ["Genre", "Hindi Sci-Fi Mythology"],
    ],
    scraps: [
      { img: "assets/astrav-thumb.jpg", cap: "Final 16:9 YouTube thumbnail" },
      { img: "assets/astrav-short1.jpg", cap: "Short 1 — Rise of Astrav" },
      { img: "assets/astrav-short.jpg", cap: "Short 2 — Robot Army Showdown" },
    ],
  },
  gufa: {
    tag: "UPCOMING FILM • PRE-PRODUCTION",
    title: "Gufa Ka Pita",
    subtitle: "गुफा का पिता — a prehistoric caveman family drama connecting 50,000 years ago with today's youth.",
    pills: ["Devanagari Script", "Character Art", "Google Flow Plan"],
    year: "2026",
    stageColor: "#B35D1E",
    mainImg: "assets/gufa-veer.jpg",
    stageNote: "All dialogues written in pure Hindi Devanagari!",
    quote: "\"50,000 years changed — the cave became a house, and the hunt became a job.\"",
    briefHead: "An emotional prehistoric story crafted for families and modern youngsters.",
    briefBody: "Follows Veer, a caveman father who silently endures daily jungle dangers to feed his wife Tara, son Aarav, and kind daughter Meera. Developed with consistent character reference portraits and a 26-shot Google Flow blueprint.",
    url: "https://www.youtube.com/@KahaniyanWithAmit",
    job: [
      ["Title", "गुफा का पिता"],
      ["Runtime", "~15 Minutes (3 Acts)"],
      ["Visuals", "Consistent Character Sheets"],
      ["Status", "In Production"],
    ],
    scraps: [
      { img: "assets/gufa-veer.jpg", cap: "Veer — Caveman Father" },
      { img: "assets/gufa-tara.jpg", cap: "Tara — Mother & Keeper" },
      { img: "assets/gufa-wolf.jpg", cap: "Loyal Forest Wolf Pup" },
    ],
  },
  rheashop: {
    tag: "INSTAGRAM BRAND • @RHEAWALISHOPPING",
    title: "Rhea Wali Shopping",
    subtitle: "Ethnic & desi fashion Instagram page showcasing pocket-friendly suits, sarees, bangles, and beauty finds.",
    pills: ["Instagram Reels", "Ethnic Fashion", "Content Curation", "Visual Branding"],
    year: "2026",
    stageColor: "#A82452",
    mainImg: "assets/preview-rheawalishopping.svg",
    stageNote: "Pocket-friendly suits, sarees, bangles & Reels!",
    quote: "\"Curating relatable, budget-friendly desi outfits and accessories for everyday Indian shoppers.\"",
    briefHead: "Building a relatable ethnic fashion discovery channel on Instagram.",
    briefBody: "An active Instagram shopping & fashion curation page (@rheawalishopping) focused on stylish, pocket-friendly suits, sarees, bangles, and lipsticks—combining trend-aware short-form Reels with crisp product visual hooks.",
    url: "https://www.instagram.com/rheawalishopping/",
    job: [
      ["Handle", "@rheawalishopping"],
      ["Platform", "Instagram Reels & Finds"],
      ["Category", "Suits, Sarees & Accessories"],
      ["Role", "Creator & Visual Direction"],
    ],
    scraps: [
      { img: "assets/preview-rheawalishopping.svg", cap: "Instagram brand preview" },
      { img: "assets/thumb-graphic.jpg", cap: "Visual packaging craft" },
      { img: "assets/ishq-wala-risk.jpg", cap: "Story-driven Reels aesthetic" },
    ],
  },
  shorts: {
    tag: "VERTICAL PROMO KIT • 9:16 DESIGN",
    title: "9:16 Promo Shorts",
    subtitle: "Four 30-second vertical trailers engineered for YouTube Shorts and Instagram Reels.",
    pills: ["9:16 Reframing", "Safe-Zone Overlays", "FFmpeg Pipeline"],
    year: "2026",
    stageColor: "#145E73",
    mainImg: "assets/astrav-short.jpg",
    stageNote: "Zero cropped captions — safe above YouTube's bottom UI!",
    quote: "\"Uncropped cinematic framing over synced blur keeps every robot and headline visible.\"",
    briefHead: "Turning a 16:9 movie into 4 days of high-retention vertical promos.",
    briefBody: "Each Short pairs uncropped widescreen action over a live blurred background, bold dual-tone typography, custom safe-zone CTA pills, and normalized 192 kbps stereo audio via automated FFmpeg pipelines.",
    url: "https://www.youtube.com/@KahaniyanWithAmit/shorts",
    job: [
      ["Format", "1080×1920 (9:16, 30fps)"],
      ["Length", "Exact 30.0s each"],
      ["Audio", "Loudnorm 192 kbps AAC"],
      ["Deliverables", "4 Staggered Launch Shorts"],
    ],
    scraps: [
      { img: "assets/astrav-short1.jpg", cap: "Origin & Armor Reveal" },
      { img: "assets/astrav-short.jpg", cap: "Robot Army Battle" },
      { img: "assets/astrav-thumb.jpg", cap: "Linked to Full Film" },
    ],
  },
  ishq: {
    tag: "SERIALIZED DRAMA • YOUTUBE",
    title: "Ishq Wala Risk",
    subtitle: "A 6-part Hindi romantic drama mini-series reaching 2.9K+ views on an early-stage channel.",
    pills: ["Series Packaging", "Thumbnails", "Story Pacing"],
    year: "2026",
    stageColor: "#8C2644",
    mainImg: "assets/ishq-wala-risk.jpg",
    stageNote: "2.9K views on a 38-sub channel proves packaging works!",
    quote: "\"Consistent character branding and cliffhanger titles turned viewers into binge-watchers.\"",
    briefHead: "Serialized storytelling + bold thumbnails that earn organic clicks.",
    briefBody: "A tight 3–4 minute episodic Hindi love story following Rhea and Aarav, packaged with warm dramatic lighting and bold white/red/yellow typography that stood out in YouTube recommendations.",
    url: "https://www.youtube.com/@KahaniyanWithAmit/playlists",
    job: [
      ["Format", "Serialized Mini-Series"],
      ["Top Episode", "2.9K+ Views"],
      ["Scope", "Writing, Editing, Thumbnails"],
      ["Platform", "YouTube Long-Form & Shorts"],
    ],
    scraps: [
      { img: "assets/ishq-wala-risk.jpg", cap: "Rhea & Aarav lead artwork" },
      { img: "assets/youtube-banner.jpg", cap: "Channel identity banner" },
      { img: "assets/thumb-graphic.jpg", cap: "Thumbnail graphic study" },
    ],
  },
  thumbnails: {
    tag: "GRAPHIC DESIGN • ARENA AAIP",
    title: "YouTube Packaging",
    subtitle: "High-CTR thumbnail templates, safe-zone banners, and consistent character art direction.",
    pills: ["Thumbnails", "Channel Art", "Character Sheets"],
    year: "2026",
    stageColor: "#D96629",
    mainImg: "assets/youtube-banner.jpg",
    stageNote: "Grounded in formal Arena AAIP Graphic & Web Design training!",
    quote: "\"Good packaging communicates emotion and conflict in less than half a second.\"",
    briefHead: "Click-worthy creator visuals and cohesive character reference sheets.",
    briefBody: "Combining formal graphic design fundamentals with modern AI workflows to produce mobile-readable thumbnails, YouTube banners, and consistent character portraits for storytelling channels.",
    url: "#contact",
    job: [
      ["Training", "Arena AAIP Graphic & Web"],
      ["Assets", "Thumbnails, Banners, Cast Art"],
      ["Turnaround", "24–48 Hours"],
      ["Best For", "Creators & Small Brands"],
    ],
    scraps: [
      { img: "assets/youtube-banner.jpg", cap: "Channel banner design" },
      { img: "assets/thumb-graphic.jpg", cap: "Custom graphic artwork" },
      { img: "assets/ishq-wala-risk.jpg", cap: "Series packaging visual" },
    ],
  },
  amitcreates: {
    tag: "WEB UI • PORTFOLIO SITE",
    title: "amitcreates.com",
    subtitle: "A warm editorial static portfolio uniting 10+ years of software engineering with creative direction.",
    pills: ["HTML5", "CSS3", "Vanilla JS", "Custom SVG Logo", "GitHub Pages"],
    year: "2026",
    stageColor: "#E56A32",
    mainImg: "assets/preview-amitcreates.svg",
    stageNote: "Zero frameworks, instant load, runs on GitHub Pages or cPanel!",
    quote: "\"No heavy servers, no monthly hosting bills — just pure fast HTML, CSS, and JS.\"",
    briefHead: "One editorial home for engineering leadership, stories, graphics, and inquiries.",
    briefBody: "Hand-crafted in pure HTML, CSS, and JavaScript with custom SVG logo branding, downloadable resume PDF, custom domain CNAME support for GitHub Pages, and universal shared-hosting compatibility.",
    url: "#top",
    job: [
      ["Domain", "amitcreates.com"],
      ["Stack", "Pure HTML5 / CSS3 / JS"],
      ["Hosting", "GitHub Pages & Shared Host"],
      ["Features", "Resume, Filters, Desk, Modal"],
    ],
    scraps: [
      { img: "assets/preview-amitcreates.svg", cap: "Editorial portfolio UI" },
      { img: "assets/youtube-banner.jpg", cap: "Channel identity banner" },
      { img: "assets/thumb-graphic.jpg", cap: "Custom graphic artwork" },
    ],
  },
};

// Open / Close Case Study Modal
const caseModal = document.getElementById("caseModal");
const caseClose = document.getElementById("caseClose");

function openCase(id) {
  const data = CASES[id];
  if (!data) return;

  document.getElementById("caseTag").textContent = data.tag;
  document.getElementById("caseTitle").textContent = data.title;
  document.getElementById("caseSubtitle").textContent = data.subtitle;
  document.getElementById("jobYear").textContent = data.year;

  document.getElementById("casePills").innerHTML = data.pills.map((p) => `<span>${p}</span>`).join("");
  document.getElementById("jobDetails").innerHTML = data.job.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("");

  const stage = document.getElementById("caseStage");
  stage.style.background = data.stageColor;
  const img = document.getElementById("caseMainImg");
  img.src = data.mainImg;
  img.alt = data.title;
  document.getElementById("caseStageNote").textContent = data.stageNote;

  document.getElementById("caseQuote").textContent = data.quote;
  document.getElementById("caseBriefHead").textContent = data.briefHead;
  document.getElementById("caseBriefBody").textContent = data.briefBody;

  const ext = document.getElementById("caseExternal");
  ext.href = data.url;
  ext.target = data.url.startsWith("#") ? "_self" : "_blank";

  document.getElementById("caseScraps").innerHTML = data.scraps
    .map((s) => `<div class="scrap-polaroid"><img src="${s.img}" alt="${s.cap}" /><span>${s.cap}</span></div>`)
    .join("");

  caseModal.classList.add("open");
  caseModal.setAttribute("aria-hidden", "false");
  caseModal.scrollTop = 0;
  document.body.style.overflow = "hidden";
}

function closeCase() {
  caseModal.classList.remove("open");
  caseModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.querySelectorAll("[data-case]").forEach((el) => {
  el.addEventListener("click", () => openCase(el.dataset.case));
});
caseClose.addEventListener("click", closeCase);
caseModal.addEventListener("click", (e) => {
  if (e.target === caseModal) closeCase();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && caseModal.classList.contains("open")) closeCase();
});

// Contact form
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
contactForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const service = document.getElementById("service").value;
  const message = document.getElementById("message").value.trim();
  const summary = `Hi Amit, I'm ${name}. Interested in: ${service} (via amitcreates.com).\n\nBrief:\n${message}`;
  try {
    await navigator.clipboard.writeText(summary);
    formStatus.textContent = "Copied to clipboard! Paste it into email (abamit89@gmail.com) or WhatsApp.";
  } catch {
    formStatus.textContent = `Thanks ${name}! Email abamit89@gmail.com directly to start.`;
  }
  contactForm.reset();
});
