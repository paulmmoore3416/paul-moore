/* Paul Moore — landing page. Plain JS, no build step. */
(() => {
"use strict";
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = matchMedia("(pointer: fine)").matches;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const GH = "https://github.com/paulmmoore3416/";
const PAGES = "https://paulmmoore3416.github.io/";

/* ---------------- DATA ---------------- */
const ROLES = [
  "Director of Plant Operations",
  "Handle With Care Instructor",
  "Veteran Peer Support Specialist",
  "Systems Administrator",
  "AI Developer",
  "U.S. Marine Corps Veteran",
  "Linux Ninja",
];

const TECH = ["Linux", "Rust", "Kotlin", "Python", "TypeScript", "C++ / Qt 6", "Go", "React", "Jetpack Compose", "Ollama", "Whisper", "MCP", "Kubernetes", "Podman", "Docker", "eBPF", "Cisco", "UniFi", "SonicWALL", "Suricata", "PostgreSQL", "Supabase", "Terraform", "Oracle Cloud", "Azure", "Databricks", "IBM Z", "Tailscale", "Hyprland / Omarchy", "OSHA", "NFPA Life Safety", "Six Sigma"];

const JOBS = [
  { title: "Director of Plant Operations", co: "ArchVista Behavioral Health", when: "Oct 2026 – Present", where: "St. Louis, MO · On-site", current: true,
    tag: "Plant operations and plant management for a behavioral health hospital, where the environment is part of the treatment plan.",
    pts: [
      "Lead plant operations, preventive maintenance, life-safety and NFPA inspection schedules, EOC rounds and survey readiness",
      "Certified Handle With Care (HWC) instructor; teach behavioral crisis de-escalation and safe physical intervention",
      "Certified in CPR/AED, BLS, Heartsaver First Aid and DOT Regulated Medical Waste handling",
      "Authored a staff proposal for a VA-funded, 25-bed veteran behavioral health stabilization unit, with a financial model, implementation plan and briefing deck",
      "Built the HWC Trainer Suite: an invite-only training CRM with signed certificates, rosters, incident tracking and compliance reporting",
      "Built a veteran resource binder and step-by-step intake guide (49 procedures, door-to-floor) used by clinical staff",
    ],
    tags: ["Plant Ops", "Life Safety", "HWC", "Veteran Services", "Compliance"] },
  { title: "Environment, Health & Safety Manager", co: "Responsible Container, LLC", when: "May 2026 – Sep 2026", where: "St. Louis, MO · On-site",
    tag: "Regulatory compliance, hazardous waste and worker safety for industrial drum, IBC and tote washing and repurposing.",
    pts: [
      "Kept operations compliant with OSHA, EPA (RCRA, Clean Water Act, Clean Air Act) and DOT hazardous-materials transport rules",
      "Managed wastewater discharge permits, chemical residue disposal and hazardous waste manifests; passed DNR and OSHA audits and lifted a cease-and-desist discharge order",
      "Ran facility safety audits, industrial hygiene monitoring, confined-space entry and PPE enforcement",
      "Led root-cause investigations of near misses and exposures; delivered HazCom, LOTO and chemical-handling training",
      "Built an AI vision item-detection system, AI-integrated QR tracking, and PostgreSQL + ChromaDB back ends",
      "Deployed an on-site AI server with a 12-user Claude agent network, and installed 14 4K smart cameras",
    ],
    tags: ["EHS", "OSHA", "EPA / RCRA", "DOT Hazmat", "AI Vision"] },
  { title: "Network Engineer", co: "M3 Communications and Technology", when: "Feb 2025 – May 2026", where: "St. Louis, MO · Hybrid",
    tag: "Client networks, firewalls and systems, plus a run of AI and infrastructure builds.",
    pts: [
      "Administered Cisco, UniFi and SonicWALL networks and firewalls across client sites",
      "Structured cabling, rack-and-stack, Linux and Windows systems administration",
      "Built Kraken Cloud Control, Sentinel-MCP, Inspector Rabbit, CorePulse AI and ResumeRoast & Refine",
      "Installed and configured locally hosted AI models and LLMs for clients",
      "Earned IBM Dev Day: Bob Edition certification and a lablab.ai hackathon certificate",
    ],
    tags: ["Cisco", "UniFi", "SonicWALL", "Linux", "Local LLMs"] },
  { title: "Director of Maintenance", co: "Maple Grove Wellness · St. Louis Altenheim · Hillside Rehab", when: "Jun 2024 – Feb 2025", where: "St. Louis region",
    tag: "Led maintenance for three skilled nursing and rehabilitation facilities.",
    pts: [
      "Oversaw facility operations, state inspections and compliance prep, including fire-safety audits",
      "Directed facility upgrades, preventive maintenance and equipment repair programs",
      "Managed facility projects, vendor relations and onboarding",
      "Trained and mentored staff on safety, operations and technical procedures",
    ],
    tags: ["Healthcare Facilities", "Fire Safety", "State Survey", "Vendors"] },
  { title: "Maintenance Supervisor", co: "Allied Medical Limited", when: "Sep 2023 – Jun 2024", where: "Medical device manufacturing",
    tag: "Kept a regulated medical manufacturing plant inspection-ready.",
    pts: [
      "Prepared the facility for ISO, UL, DNR, EPA, FDA and OSHA inspections",
      "Managed machine validation reports and arc-flash safety protocols",
      "Oversaw facility and production equipment operations",
    ],
    tags: ["ISO", "FDA", "Arc Flash", "Validation"] },
  { title: "Project Manager", co: "CR Solar", when: "Dec 2022 – Sep 2023", where: "Solar installation",
    tag: "Ran residential solar installation projects end to end.",
    pts: [
      "Managed installation projects and customer communications",
      "Used Salesforce, IronRidge and Wattmonk for data entry, design and scheduling",
      "Led training and documentation for crew operations",
    ],
    tags: ["Project Management", "Salesforce", "Solar"] },
  { title: "Lead Network Technician", co: "M4 Communications and Technology", when: "May 2018 – Dec 2022", where: "St. Charles, MO · Contract",
    tag: "Multi-site network, camera and digital signage rollouts for national brands.",
    pts: [
      "Refreshed Cisco access points and servers across 12 JCPenney sites",
      "Installed network cabling in 8 Walmart locations",
      "Installed and networked NEC digital menu systems across multiple Burger King locations; repaired 25 drive-up menus and upgraded their cabling",
      "Led a Ricoh printer rollout at Wells Fargo Advisors",
      "Installed and configured 12 business IP camera systems",
    ],
    tags: ["Cisco", "Structured Cabling", "IP Cameras", "Rollouts"] },
  { title: "Maintenance Technician", co: "TG Missouri", when: "Nov 2017 – May 2018", where: "Automotive manufacturing",
    tag: "Kept a 46-machine injection molding floor running.",
    pts: [
      "Maintained and repaired 46 injection molding machines",
      "Installed 16 new machines and helped manage a facility relocation",
      "Ran daily equipment checks and inventory management",
    ],
    tags: ["Industrial Maintenance", "PM"] },
  { title: "CTO & AWS Solutions Architect", co: "South American Gold Corp", when: "2016 – 2017", where: "Remote",
    tag: "Led technology strategy and cloud infrastructure.",
    pts: [
      "Set the technology vision and roadmap; directed the PotCircles and CannaPeep platform projects",
      "Architected and deployed 45 AWS EC2 instances on Linux for cryptocurrency mining, with monitoring and automation",
      "Managed cloud costs and secure wallet infrastructure",
    ],
    tags: ["Leadership", "AWS", "Linux"] },
  { title: "IT Field Technician", co: "Work Market", when: "May 2010 – Nov 2017", where: "On-site, nationwide",
    tag: "Seven years of field IT across airports, cities and enterprises.",
    pts: [
      "Phone and communications infrastructure at St. Louis Lambert Airport",
      "City traffic camera decommissioning and installs in Cape Girardeau and St. Louis",
      "Full network rollouts, rack-and-stack and point-to-point antenna installs",
    ],
    tags: ["Field IT", "Networking", "Telecom"] },
  { title: "Motor Transport / RF Systems Specialist", co: "United States Marine Corps", when: "Jan 2003 – Mar 2010", where: "Active duty",
    tag: "Seven years of service. Mission first, Marines always.",
    pts: [
      "Installed and maintained 35 RF counter-IED disrupter systems on tactical vehicles",
      "MCMAP 2nd-degree black belt instructor; trained 500+ Marines in marksmanship",
      "MEU licensing officer; licensed 1,000+ Marines on tactical vehicle operations",
    ],
    tags: ["USMC", "RF Systems", "Leadership", "Instruction"] },
];

const FEATURED = [
  { glyph: "🛡️", kicker: "Rust · Linux security", name: "Vigil", desc: "Microsoft's endpoint security toolbox rebuilt for Linux in Rust: Process Explorer, Sysmon, Defender ASR, Sentinel SIEM and LAPS equivalents, mapped to MITRE ATT&CK.", repo: "vigil", site: PAGES + "vigil/" },
  { glyph: "🧪", kicker: "Android · Offline AI", name: "BlackLab", desc: "A private all-in-one Android workspace with an offline desktop AI: assistant, meeting transcription, facility-ops tools, remote terminal with Claude Code, PDF signing and more. No backend, no analytics.", repo: "BlackLab", site: PAGES + "BlackLab/" },
  { glyph: "🏥", kicker: "Behavioral health · CRM", name: "HWC Trainer Suite", desc: "Invite-only training CRM for Handle With Care instructors: student profiles, signed certificates, digital badges, rosters, training-incident tracking and compliance reporting.", repo: "hwc-trainer-suite", site: PAGES + "hwc-trainer-suite/" },
];

const PROJECTS = [
  { i: "🦠", n: "Aegis Security", c: ["security", "mobile"], l: "Showcase", d: "Antivirus and security for a Linux computer and paired Android phones. In private development.", site: PAGES + "aegis-security/", repo: "aegis-security" },
  { i: "🛡️", n: "Vigil", c: ["security"], l: "Rust", d: "Sysmon, ASR, SIEM and LAPS equivalents for Linux, built on fanotify and netlink.", repo: "vigil", site: PAGES + "vigil/" },
  { i: "🐇", n: "Inspector Rabbit", c: ["security"], l: "Python", d: "OSINT suite: username, domain, email, IP, phone, cert transparency, metadata, pastes, graph and timeline.", repo: "inspector-rabbit" },
  { i: "🩺", n: "Sentinel-MCP", c: ["ai", "infra"], l: "Rust", d: "Autonomous infrastructure repair agent bridging monitoring alerts to remediation over MCP.", repo: "Sentinel-MCP" },
  { i: "🐙", n: "Kraken Cloud Control", c: ["infra", "ai"], l: "TypeScript", d: "Sovereign Kubernetes platform with eBPF telemetry, AI-driven incident response and FinOps cost optimization.", repo: "kcc" },
  { i: "🖥️", n: "zLab", c: ["infra"], l: "Python", d: "A mainframe you can break: MVS 3.8J on Hercules, z/OSMF + Zowe, 14 labs and auto-graded incident scenarios.", repo: "zlab" },
  { i: "🧪", n: "BlackLab", c: ["mobile", "ai"], l: "Kotlin", d: "All-in-one private Android workspace with offline desktop AI, Whisper transcription and facility tools.", repo: "BlackLab", site: PAGES + "BlackLab/" },
  { i: "🧠", n: "OMNIX AI Desktop", c: ["ai"], l: "Rust", d: "Local-first AI desktop assistant (Tauri 2 + SvelteKit 5) with a policy engine, native approvals and a tamper-evident audit log.", repo: "omnix-ai-desktop" },
  { i: "📋", n: "Compliance LLM", c: ["ai", "health"], l: "Python", d: "Audit-ready SOP generator for medical device compliance: QLoRA fine-tune of Llama 3.1 70B on AMD MI300X.", repo: "compliance-llm" },
  { i: "⚡", n: "HeteroFlow AI", c: ["ai", "infra"], l: "Python", d: "Heterogeneous compute orchestration for local LLM inference on split-architecture hardware.", repo: "heteroflow-ai" },
  { i: "🔧", n: "MCP Forge", c: ["ai"], l: "Python", d: "Administration and development suite for building and managing Model Context Protocol servers.", repo: "MCP-Forge" },
  { i: "🎨", n: "Lumina Studio", c: ["ai", "web"], l: "JavaScript", d: "AI multimodal creative platform for storytelling and design, built for an AI Builders challenge.", repo: "lumina-studio", site: PAGES + "lumina-studio/" },
  { i: "📐", n: "Plumbline", c: ["mobile"], l: "Kotlin", d: "Free all-in-one Android app for contractors: AR measuring, estimates, invoicing, job costing, routes and permits. Offline, no account.", repo: "plumbline", site: PAGES + "plumbline/" },
  { i: "🌊", n: "Tidemark", c: ["mobile"], l: "C++ / Qt", d: "Local-first journal and scheduler for desktop and Android with encrypted P2P sync and an auto-planner.", repo: "tidemark", site: PAGES + "tidemark/" },
  { i: "🏭", n: "Manufacturing KPI Calculator", c: ["mobile"], l: "Python", d: "OEE, quality, operations and supply-chain KPIs in a mobile-ready Kivy app.", repo: "manufacturing-kpi-calculator" },
  { i: "🏥", n: "HWC Trainer Suite", c: ["health", "web"], l: "TypeScript", d: "Training CRM for Handle With Care instructors with certificates, rosters and compliance reports.", repo: "hwc-trainer-suite", site: PAGES + "hwc-trainer-suite/" },
  { i: "🎖️", n: "Veteran Stabilization Proposal", c: ["health"], l: "Proposal", d: "Business case for a VA-funded, 25-bed veteran behavioral health unit: memo, funding guide, financial model and deck.", repo: "archvista-veteran-services-proposal", site: PAGES + "archvista-veteran-services-proposal/" },
  { i: "🗺️", n: "STL Veteran Resource Hub", c: ["health", "web"], l: "HTML", d: "Crisis, PTSD, housing, employment, substance-use and family resources for St. Louis veterans in one place.", repo: "stl-veteran-hub", site: "https://www.stlveteranshub.com" },
  { i: "✝️", n: "Faith Forward", c: ["health", "web"], l: "TypeScript", d: "Faith-based veteran outreach program platform.", repo: "faith-forward" },
  { i: "✅", n: "Quality & Compliance QMS", c: ["health", "web"], l: "TypeScript", d: "Quality management system for medical device manufacturing: ISO 13485, ISO 14971 and 21 CFR 820.", repo: "qualityandcomplianceapp" },
  { i: "🌭", n: "Buttered Sausages", c: ["infra"], l: "Shell", d: "Give a headless Linux box a browser you can view from anywhere, with one script.", repo: "butteredsausages" },
  { i: "🎛️", n: "Omarchy Command Center", c: ["infra"], l: "Showcase", d: "Technical overview of a desktop command center for the Omarchy Linux distribution.", repo: "omarchy-command-center-showcase", site: PAGES + "omarchy-command-center-showcase/" },
  { i: "📊", n: "AEGIS BISuite", c: ["web"], l: "Showcase", d: "Self-hosted business intelligence suite with analytics, reporting and visualization.", repo: "aegis-bisuite-showcase", site: PAGES + "aegis-bisuite-showcase" },
  { i: "⚙️", n: "Moore Core Technologies", c: ["web"], l: "HTML", d: "My consulting brand: services, showcase and booking for St. Louis and remote clients.", repo: "moorecoretech", site: PAGES + "moorecoretech" },
];
const PCATS = { all: "All", security: "Security", ai: "AI & agents", mobile: "Apps & mobile", infra: "Infrastructure", health: "Health & veterans", web: "Web" };
const LANGC = { Rust: "#dea584", Python: "#3572A5", TypeScript: "#3178c6", JavaScript: "#f1e05a", Kotlin: "#A97BFF", "C++ / Qt": "#f34b7d", "C++": "#f34b7d", HTML: "#e34c26", Shell: "#89e051", Java: "#b07219", Go: "#00ADD8", CSS: "#563d7c", Showcase: "#ffb547", Proposal: "#4cf08a" };

const CERTS = [
  // Behavioral health & veterans
  ["Caregiver Recognition Award", "PsychArmor", "2026", "health"],
  ["Peer Specialist: Homeless & Veteran Justice", "University of South Florida", "2026", "health"],
  ["The Academy for Inclusive Care", "Elizabeth Dole Foundation", "2026", "health"],
  ["The Academy for Inclusive Care: Non-Physicians", "PsychArmor", "2026", "health"],
  ["Crisis Response Plan: Non-Physicians", "PsychArmor", "2026", "health"],
  ["Handle With Care Instructor", "Handle With Care", "2026", "health"],
  ["Explorations into Mindfulness", "IBM", "2026", "health"],
  // Safety & facilities
  ["CPR & AED", "Certified", "", "safety"],
  ["Basic Life Support (BLS)", "Certified", "", "safety"],
  ["Heartsaver First Aid", "Certified", "", "safety"],
  ["DOT Regulated Medical Waste", "Certified", "", "safety"],
  ["OSHA 30: General Industry", "OSHA / USDOL", "", "safety"],
  ["OSHA 10: General Industry", "OSHA / USDOL", "", "safety"],
  ["Six Sigma Yellow Belt", "CSSC", "2026", "safety"],
  ["Six Sigma White Belt", "CSSC", "2024", "safety"],
  ["Scissor Lift Operator", "Certified", "", "safety"],
  ["Forklift Operator", "Certified", "", "safety"],
  // AI
  ["Deploying Claude Enterprise with Confidence", "Anthropic", "2026", "ai"],
  ["AI Fluency: Framework & Foundations", "Anthropic", "2026", "ai"],
  ["Claude Code in Action", "Anthropic", "2026", "ai"],
  ["AI Literacy", "IBM", "2026", "ai"],
  ["Introduction to Modern AI", "Cisco Networking Academy", "2026", "ai"],
  ["IBM Dev Day: Bob Edition", "IBM", "", "ai"],
  ["AI Hackathon Certificate", "lablab.ai", "", "ai"],
  ["OCI Generative AI Professional", "Oracle", "2025", "ai"],
  ["AI Agent Fundamentals", "Databricks", "2025", "ai"],
  ["Advanced Machine Learning Operations", "Databricks", "2025", "ai"],
  ["Azure AI Agent", "Microsoft", "", "ai"],
  ["Building Smart Business Assistants with IBM Watson", "Coursera", "2025", "ai"],
  ["Innovating with Google Cloud AI", "Google", "2024", "ai"],
  ["AI Fundamentals: Foundations for Understanding AI", "LinkedIn Learning", "", "ai"],
  ["Apply AI: Analyze Customer Reviews", "LinkedIn Learning", "", "ai"],
  // Cloud & data
  ["OCI Multicloud Architect Professional", "Oracle", "2025", "cloud"],
  ["Introduction to Oracle Cloud Essentials", "Oracle", "2025", "cloud"],
  ["Azure Databricks Platform Architect", "Databricks", "2025", "cloud"],
  ["Databricks Fundamentals", "Databricks", "2025", "cloud"],
  ["AI/BI for Data Analysts", "Databricks", "2025", "cloud"],
  ["Terraform Fundamentals", "Google", "2025", "cloud"],
  ["Introduction to GitHub Actions", "Duke University", "2025", "cloud"],
  ["Getting Started with Azure DevOps Boards", "Coursera", "2025", "cloud"],
  ["Cloud Operations and Troubleshooting", "Packt", "2025", "cloud"],
  ["Cloud Deployment", "Packt", "2025", "cloud"],
  ["Foundations of Red Hat Cloud-native Development", "Red Hat", "2025", "cloud"],
  ["IBM Data Topology", "IBM", "2025", "cloud"],
  // Linux & mainframe
  ["Fundamentals of Red Hat Enterprise Linux", "Red Hat", "2025", "linux"],
  ["Linux System Administration with IBM Power Systems", "IBM", "2025", "linux"],
  ["Linux & Private Cloud Administration on IBM Power", "IBM", "2025", "linux"],
  ["Linux on IBM LinuxONE", "IBM", "2025", "linux"],
  ["Linux on LinuxONE: Technical Sales Intermediate", "IBM", "", "linux"],
  ["IBM z/OS Mainframe Practitioner", "IBM", "2025", "linux"],
  ["Architecting Applications with IBM Z", "IBM", "", "linux"],
  ["TCP/IP on z/OS Essentials: Level 1", "IBM", "", "linux"],
  ["Node-RED Con 2025", "The Linux Foundation", "2025", "linux"],
  // Networking & security
  ["CompTIA Network+ (N10-008)", "Packt", "2025", "net"],
  ["Network Implementations and Operations", "Packt", "2025", "net"],
  ["Cisco Endpoint Security", "Cisco Networking Academy", "2026", "net"],
  ["Introduction to Secure Networking", "Microsoft", "2025", "net"],
  ["Wireshark for Beginners: Capture Packets", "Coursera", "2025", "net"],
  ["Operating System Basics", "Cisco", "2025", "net"],
  ["Computer Hardware Basics", "Cisco", "2025", "net"],
  // Business & design
  ["Enterprise Design Thinking Practitioner", "IBM", "", "biz"],
  ["Enterprise Design Thinking Team Essentials", "IBM", "", "biz"],
  ["Business Analysis & Process Management", "Coursera", "2025", "biz"],
  ["Intro to Business Analysis Using Spreadsheets", "Coursera", "2025", "biz"],
  ["Relationship Management & Business Development", "Starweaver", "2025", "biz"],
];
const CCATS = { all: ["All", ""], health: ["Behavioral health", "#ff5c9a"], safety: ["Safety & facilities", "#ffb547"], ai: ["AI", "#8b7bff"], cloud: ["Cloud & data", "#38e1ff"], linux: ["Linux & mainframe", "#4cf08a"], net: ["Networking & security", "#5aa9ff"], biz: ["Business & design", "#c9a7ff"] };

const SKILLS = [
  ["🏭", "Facilities & plant ops", ["Plant Management", "Preventive Maintenance", "NFPA / Life Safety", "EOC Rounds", "State Survey Prep", "Vendor Management", "Arc Flash", "Machine Validation", "Fire Safety Audits"]],
  ["🦺", "EHS & compliance", ["OSHA", "EPA RCRA", "Clean Water Act", "DOT Hazmat", "DNR Permits", "ISO 13485", "FDA 21 CFR 820", "HazCom", "LOTO", "Root Cause Analysis", "Six Sigma"]],
  ["🤝", "Behavioral health & veterans", ["Handle With Care", "Peer Support", "Crisis Response", "VJO / HCHV", "De-escalation", "Trauma-Informed Care", "VA Programs", "CPR / BLS"]],
  ["🐧", "Systems & networking", ["Linux (Arch, RHEL, Ubuntu)", "Windows Server", "Cisco", "UniFi", "SonicWALL", "Structured Cabling", "Tailscale", "Podman / Docker", "Kubernetes", "IBM Z"]],
  ["🛡️", "Security", ["Endpoint Security", "SIEM", "Suricata", "CrowdSec", "YARA / ClamAV", "OSINT", "Honeypots", "Wireshark", "MITRE ATT&CK"]],
  ["🤖", "AI & development", ["Ollama", "Whisper", "Claude Code", "MCP", "QLoRA", "RAG / ChromaDB", "Rust", "Kotlin", "Python", "TypeScript", "C++ / Qt 6", "React", "PostgreSQL"]],
];

/* ---------------- BOOT ---------------- */
const boot = $("#boot");
const bootLines = [
  "[ <span class='ok'>OK</span> ] Mounting /home/paul ...",
  "[ <span class='ok'>OK</span> ] Loading semper-fi.service",
  "[ <span class='ok'>OK</span> ] Starting plant-operations.target",
  "[ <span class='ok'>OK</span> ] Starting peer-support.socket",
  "[ <span class='ok'>OK</span> ] Linking 24 projects, " + CERTS.length + " certifications",
  "[ <span class='ok'>OK</span> ] Reached target: Professional Profile",
  "",
  "Welcome. ▍",
];
function endBoot() { boot.classList.add("done"); document.body.style.overflow = ""; startTyping(); }
if (reduce || sessionStorage.getItem("booted")) { boot.remove(); setTimeout(startTyping, 200); }
else {
  sessionStorage.setItem("booted", "1");
  document.body.style.overflow = "hidden";
  const log = $("#bootlog"); let i = 0;
  const tick = () => { if (i < bootLines.length) { log.innerHTML += bootLines[i++] + "\n"; setTimeout(tick, 150 + Math.random() * 120); } else setTimeout(endBoot, 450); };
  setTimeout(tick, 200);
  $("#bootskip").onclick = endBoot;
  addEventListener("keydown", e => { if (!boot.classList.contains("done") && e.key === "Escape") endBoot(); });
}

/* ---------------- TYPED ROLES ---------------- */
let typingStarted = false;
function startTyping() {
  if (typingStarted) return; typingStarted = true;
  const el = $("#typed"); let r = 0, c = 0, del = false;
  if (reduce) { el.textContent = ROLES.join(" · "); return; }
  (function loop() {
    const w = ROLES[r];
    el.textContent = w.slice(0, c);
    if (!del && c < w.length) { c++; setTimeout(loop, 55 + Math.random() * 40); }
    else if (!del) { del = true; setTimeout(loop, 1700); }
    else if (c > 0) { c--; setTimeout(loop, 26); }
    else { del = false; r = (r + 1) % ROLES.length; setTimeout(loop, 300); }
  })();
}

/* ---------------- RENDER ---------------- */
$("#techTrack").innerHTML = [...TECH, ...TECH].map(t => `<span>${esc(t)}</span>`).join("");

const tl = $("#timeline");
JOBS.forEach((j, idx) => {
  const d = document.createElement("article");
  d.className = "job reveal" + (j.current ? " current open" : "");
  d.tabIndex = 0;
  d.innerHTML = `<div class="job-top"><div><h3>${esc(j.title)}${j.current ? '<span class="now">NOW</span>' : ""}</h3><div class="co">${esc(j.co)}</div></div><div class="when">${esc(j.when)}</div></div>
    <p class="tagline">${esc(j.tag)} <span class="m">· ${esc(j.where)}</span></p>
    <ul>${j.pts.map(p => `<li>${esc(p)}</li>`).join("")}</ul>
    <div class="chipsm">${j.tags.map(t => `<span>${esc(t)}</span>`).join("")}</div>
    <span class="more">+ ${j.pts.length} highlights, click to expand</span>`;
  const toggle = () => d.classList.toggle("open");
  d.addEventListener("click", toggle);
  d.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } });
  tl.appendChild(d);
});

$("#featured").innerHTML = FEATURED.map(f => `
  <div class="feat reveal tilt"><div class="feat-in spot">
    <div class="glyph">${f.glyph}</div><span class="kicker">${esc(f.kicker)}</span>
    <h3>${esc(f.name)}</h3><p>${esc(f.desc)}</p>
    <div class="links"><a href="${f.site}" target="_blank" rel="noopener">Live site ↗</a><a href="${GH + f.repo}" target="_blank" rel="noopener">Source ↗</a></div>
  </div></div>`).join("");

function chipBar(el, cats, items, key, onPick) {
  el.innerHTML = Object.entries(cats).map(([k, v]) => {
    const label = Array.isArray(v) ? v[0] : v;
    const n = k === "all" ? items.length : items.filter(x => key(x).includes(k)).length;
    return `<button type="button" data-k="${k}" class="${k === "all" ? "on" : ""}">${esc(label)}<em>${n}</em></button>`;
  }).join("");
  el.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    $$("button", el).forEach(x => x.classList.toggle("on", x === b));
    onPick(b.dataset.k);
  });
}

const pg = $("#projGrid");
pg.innerHTML = PROJECTS.map(p => `
  <article class="proj spot tilt reveal" data-c="${p.c.join(" ")}">
    <div class="ptop"><span class="pico">${p.i}</span><span class="lang"><i style="background:${LANGC[p.l] || "#888"}"></i>${esc(p.l)}</span></div>
    <h3>${esc(p.n)}</h3><p>${esc(p.d)}</p>
    <div class="links">${p.site ? `<a href="${p.site}" target="_blank" rel="noopener">Live ↗</a>` : ""}<a href="${GH + p.repo}" target="_blank" rel="noopener">Code ↗</a></div>
  </article>`).join("");
chipBar($("#filters"), PCATS, PROJECTS, p => p.c, k => {
  $$(".proj", pg).forEach((el, i) => {
    const show = k === "all" || el.dataset.c.split(" ").includes(k);
    el.classList.toggle("hide", !show);
    if (show) { el.classList.remove("pop"); void el.offsetWidth; el.style.animationDelay = (i % 8) * 40 + "ms"; el.classList.add("pop", "in"); }
  });
});

const cg = $("#certGrid");
const initials = s => s.replace(/[^A-Za-z0-9 ]/g, "").split(" ").filter(Boolean).slice(0, 2).map(w => w[0]).join("").toUpperCase();
cg.innerHTML = CERTS.map(([n, iss, yr, cat]) => `
  <div class="cert spot reveal" data-c="${cat}">
    <div class="seal" style="background:${CCATS[cat][1]}">${esc(initials(iss))}</div>
    <div><h4>${esc(n)}</h4><p>${esc(iss)}${yr ? " · " + yr : ""}</p></div>
  </div>`).join("");
$("#certCount").textContent = CERTS.length;
$("#certStat").dataset.count = CERTS.length;
chipBar($("#certFilters"), CCATS, CERTS, c => [c[3]], k => {
  $$(".cert", cg).forEach((el, i) => {
    const show = k === "all" || el.dataset.c === k;
    el.classList.toggle("hide", !show);
    if (show) { el.classList.remove("pop"); void el.offsetWidth; el.style.animationDelay = (i % 12) * 25 + "ms"; el.classList.add("pop", "in"); }
  });
});

$("#skills-grid").innerHTML = SKILLS.map(([ico, h, tags]) => `
  <div class="skillbox reveal spot"><h3><span>${ico}</span>${esc(h)}</h3><div class="tags">${tags.map(t => `<span>${esc(t)}</span>`).join("")}</div></div>`).join("");

/* ---------------- REVEAL + COUNTERS ---------------- */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12, rootMargin: "0px 0px -40px 0px" });
$$(".reveal").forEach(el => io.observe(el));

function countUp(el) {
  const to = +el.dataset.count, suf = el.dataset.suffix || "";
  if (reduce) { el.textContent = to + suf; return; }
  const t0 = performance.now(), dur = 1600;
  (function f(t) { const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3); el.textContent = Math.round(to * e) + suf; if (p < 1) requestAnimationFrame(f); })(t0);
}
const cio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { countUp(e.target); cio.unobserve(e.target); } }), { threshold: .6 });
$$("[data-count]").forEach(el => cio.observe(el));

/* ---------------- SCROLL: progress, nav, timeline ---------------- */
const nav = $("#nav"), prog = $("#progress"), fill = $("#tlFill"), totop = $(".totop");
const links = $$("#nav nav a"), secs = links.map(a => $(a.getAttribute("href")));
function onScroll() {
  const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
  prog.style.width = (y / h * 100) + "%";
  nav.classList.toggle("scrolled", y > 30);
  totop.classList.toggle("show", y > 900);
  const r = tl.getBoundingClientRect();
  const p = Math.min(1, Math.max(0, (innerHeight * .6 - r.top) / r.height));
  fill.style.height = p * 100 + "%";
  let cur = 0; secs.forEach((s, i) => { if (s && s.getBoundingClientRect().top < innerHeight * .35) cur = i; });
  links.forEach((a, i) => a.classList.toggle("active", i === cur && y > innerHeight * .5));
}
addEventListener("scroll", onScroll, { passive: true }); onScroll();
$("#menubtn").onclick = () => $("#nav nav").classList.toggle("open");
links.forEach(a => a.addEventListener("click", () => $("#nav nav").classList.remove("open")));

/* ---------------- POINTER EFFECTS ---------------- */
const glow = $("#cursorglow");
if (fine && !reduce) {
  addEventListener("pointermove", e => { glow.style.left = e.clientX + "px"; glow.style.top = e.clientY + "px"; }, { passive: true });
  document.addEventListener("pointermove", e => {
    const s = e.target.closest(".spot"); if (s) { const r = s.getBoundingClientRect(); s.style.setProperty("--mx", e.clientX - r.left + "px"); s.style.setProperty("--my", e.clientY - r.top + "px"); }
    const t = e.target.closest(".tilt"); if (t) { const r = t.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; t.style.transform = `perspective(900px) rotateX(${-y * 7}deg) rotateY(${x * 9}deg) translateY(-4px)`; }
  }, { passive: true });
  document.addEventListener("pointerout", e => { const t = e.target.closest(".tilt"); if (t && !t.contains(e.relatedTarget)) t.style.transform = ""; });
  $$(".magnetic").forEach(b => {
    b.addEventListener("pointermove", e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px,${(e.clientY - r.top - r.height / 2) * .35}px)`; });
    b.addEventListener("pointerleave", () => b.style.transform = "");
  });
} else glow.style.display = "none";

/* ---------------- HERO NETWORK CANVAS ---------------- */
(function net() {
  const cv = $("#net"), ctx = cv.getContext("2d"); let W, H, pts = [], mouse = { x: -999, y: -999 };
  const DPR = Math.min(devicePixelRatio || 1, 2);
  function size() {
    W = cv.offsetWidth; H = cv.offsetHeight; cv.width = W * DPR; cv.height = H * DPR; ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    const n = Math.min(110, Math.floor(W * H / 14000));
    pts = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, r: Math.random() * 1.6 + .6 }));
  }
  size(); addEventListener("resize", size);
  cv.parentElement.addEventListener("pointermove", e => { const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
  cv.parentElement.addEventListener("pointerleave", () => mouse.x = mouse.y = -999);
  let visible = true; new IntersectionObserver(([e]) => visible = e.isIntersecting).observe(cv);
  function frame() {
    if (visible) {
      ctx.clearRect(0, 0, W, H);
      for (const p of pts) {
        if (!reduce) { p.x += p.vx; p.y += p.vy; }
        if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1;
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
        if (d < 140) { p.x += dx / d * 1.2; p.y += dy / d * 1.2; }
      }
      for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
        const a = pts[i], b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 130) { ctx.strokeStyle = `rgba(56,225,255,${(1 - d / 130) * .22})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
      }
      for (const p of pts) {
        const d = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        ctx.fillStyle = d < 180 ? "rgba(255,181,71,.95)" : "rgba(139,123,255,.75)";
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill();
      }
      if (mouse.x > 0) for (const p of pts) { const d = Math.hypot(p.x - mouse.x, p.y - mouse.y); if (d < 180) { ctx.strokeStyle = `rgba(255,181,71,${(1 - d / 180) * .35})`; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); } }
    }
    if (!reduce) requestAnimationFrame(frame);
  }
  frame();
})();

/* ---------------- LIVE GITHUB ---------------- */
(async function github() {
  const recent = $("#recentList");
  try {
    const [u, repos] = await Promise.all([
      fetch("https://api.github.com/users/paulmmoore3416").then(r => { if (!r.ok) throw 0; return r.json(); }),
      fetch("https://api.github.com/users/paulmmoore3416/repos?per_page=100&sort=pushed").then(r => { if (!r.ok) throw 0; return r.json(); }),
    ]);
    const own = repos.filter(r => !r.fork);
    $("#ghRepos").textContent = u.public_repos; $("#ghFollowers").textContent = u.followers;
    $("#ghSince").textContent = new Date(u.created_at).getFullYear();
    $("#ghStars").textContent = own.reduce((s, r) => s + r.stargazers_count, 0);
    const rc = $("#repoCount"); rc.dataset.count = u.public_repos;
    const langs = {}; own.forEach(r => { if (r.language) langs[r.language] = (langs[r.language] || 0) + 1; });
    renderLangs(langs);
    const fmt = d => { const days = Math.round((Date.now() - new Date(d)) / 864e5); return days < 1 ? "today" : days === 1 ? "yesterday" : days < 30 ? days + "d ago" : Math.round(days / 30) + "mo ago"; };
    recent.innerHTML = own.slice(0, 6).map(r => `<li><a href="${esc(r.html_url)}" target="_blank" rel="noopener"><span>${esc(r.name)}</span><small>${fmt(r.pushed_at)}</small></a></li>`).join("");
  } catch {
    renderLangs({ Python: 11, TypeScript: 6, Kotlin: 3, Rust: 3, HTML: 6, JavaScript: 2, "C++": 1, Shell: 1, Java: 1 });
    recent.innerHTML = ["vigil", "aegis-security", "plumbline", "tidemark", "BlackLab", "hwc-trainer-suite"].map(n => `<li><a href="${GH + n}" target="_blank" rel="noopener"><span>${n}</span><small>recent</small></a></li>`).join("");
  }
  function renderLangs(langs) {
    const tot = Object.values(langs).reduce((a, b) => a + b, 0);
    const arr = Object.entries(langs).sort((a, b) => b[1] - a[1]).slice(0, 8);
    $("#langBar").innerHTML = arr.map(([l]) => `<span style="background:${LANGC[l] || "#888"}" title="${esc(l)}"></span>`).join("");
    $("#langList").innerHTML = arr.map(([l, n]) => `<li><i style="background:${LANGC[l] || "#888"}"></i>${esc(l)}<b>${Math.round(n / tot * 100)}%</b></li>`).join("");
    const go = () => $$("#langBar span").forEach((s, i) => s.style.width = arr[i][1] / tot * 100 + "%");
    new IntersectionObserver(([e], o) => { if (e.isIntersecting) { setTimeout(go, 150); o.disconnect(); } }).observe($("#langBar"));
  }
})();

/* ---------------- TERMINAL ---------------- */
const out = $("#termOut"), inp = $("#termInput"), body = $("#termBody");
const hist = []; let hi = 0;
const say = (html, cls = "") => { const d = document.createElement("div"); if (cls) d.className = cls; d.innerHTML = html; out.appendChild(d); body.scrollTop = body.scrollHeight; };
const CMDS = {
  help: () => say(`<span class="y">Available commands</span>
  <span class="c">whoami</span>       who is Paul?
  <span class="c">experience</span>   work history
  <span class="c">projects</span>     things I've built
  <span class="c">certs</span>        certification summary
  <span class="c">education</span>    degrees and training
  <span class="c">skills</span>       the toolbox
  <span class="c">contact</span>      how to reach me
  <span class="c">open</span> &lt;name&gt;  open a project's repo (e.g. open vigil)
  <span class="c">neofetch</span>     system info
  <span class="c">sudo hire-paul</span>
  <span class="c">clear</span>        clear the screen`),
  whoami: () => say(`<span class="g">Paul Moore</span>: Director of Plant Operations at ArchVista Behavioral Health, HWC Instructor,
Veteran Peer Support Specialist, systems administrator and AI developer. USMC veteran. St. Louis, MO.`),
  experience: () => JOBS.forEach(j => say(`<span class="y">${esc(j.when.padEnd(22))}</span> ${esc(j.title)} <span class="m">@ ${esc(j.co)}</span>`)),
  projects: () => { PROJECTS.forEach(p => say(`${p.i} <span class="c">${esc(p.repo.padEnd(36))}</span><span class="m">${esc(p.n)}</span>`)); say(`<span class="m">Tip: open &lt;repo&gt; to view one on GitHub.</span>`); },
  certs: () => { Object.entries(CCATS).slice(1).forEach(([k, [lbl]]) => say(`<span class="y">${String(CERTS.filter(c => c[3] === k).length).padStart(3)}</span>  ${esc(lbl)}`)); say(`<span class="g">${CERTS.length} total</span>`); },
  education: () => say(`🎓 B.S. Computational Science, Colorado Technical University (2013–2017)
☁️  Cloud & Security Specialist, Centriq Training
🤝 Peer Specialist: Homeless & Veteran Justice, University of South Florida (2026)
🥋 MCMAP 2nd-degree black belt instructor, USMC`),
  skills: () => SKILLS.forEach(([i, h, t]) => say(`${i} <span class="c">${esc(h)}</span>: <span class="m">${esc(t.join(", "))}</span>`)),
  contact: () => say(`✉️  <a href="mailto:paulmmoore3416@gmail.com">paulmmoore3416@gmail.com</a>
💼 <a href="https://www.linkedin.com/in/paulmooretux" target="_blank" rel="noopener">linkedin.com/in/paulmooretux</a>
🐙 <a href="https://github.com/paulmmoore3416" target="_blank" rel="noopener">github.com/paulmmoore3416</a>`),
  neofetch: () => say(`<span class="c">       .--.      </span>  <span class="g">paul</span>@<span class="g">omarchy</span>
<span class="c">      |o_o |     </span>  ----------------
<span class="c">      |:_/ |     </span>  <span class="y">OS</span>: Arch Linux (Omarchy) · Hyprland
<span class="c">     //   \\ \\    </span>  <span class="y">Uptime</span>: 20+ years in the field
<span class="c">    (|     | )   </span>  <span class="y">Shell</span>: bash, Claude Code
<span class="c">   /'\\_   _/\`\\   </span>  <span class="y">Service</span>: USMC 2003–2010
<span class="c">   \\___)=(___/   </span>  <span class="y">Repos</span>: ${$("#ghRepos").textContent} public · <span class="y">Certs</span>: ${CERTS.length}`),
  "sudo hire-paul": () => { say(`[sudo] password for recruiter: ********`, "m"); setTimeout(() => say(`<span class="g">✔ Access granted.</span> Opening a direct line…`), 500); setTimeout(() => { location.hash = "#contact"; }, 1300); },
  sudo: () => say(`<span class="p">Nice try.</span> Try <span class="c">sudo hire-paul</span>.`),
  ls: () => say(`about/  experience/  projects/  certs/  education/  contact/  <span class="g">semper_fi.sh*</span>`),
  "./semper_fi.sh": () => say(`<span class="y">🦅 Semper Fidelis. Always faithful.</span>`),
  "rm -rf /": () => say(`<span class="p">Permission denied.</span> Vigil saw that. 👀`),
  exit: () => say(`There is no exit. Only more projects.`, "m"),
  clear: () => { out.innerHTML = ""; },
  matrix: () => matrix(),
};
function run(raw) {
  const cmd = raw.trim(); say(`<span class="g">paul@omarchy:~$</span> ${esc(cmd)}`);
  if (!cmd) return;
  hist.push(cmd); hi = hist.length;
  const lc = cmd.toLowerCase();
  if (lc.startsWith("open ")) {
    const q = lc.slice(5).trim(); const p = PROJECTS.find(p => p.repo.toLowerCase() === q || p.n.toLowerCase().includes(q));
    if (p) { say(`Opening <span class="c">${esc(p.repo)}</span>…`); window.open(GH + p.repo, "_blank", "noopener"); } else say(`No project matches "${esc(q)}". Try <span class="c">projects</span>.`, "p");
    return;
  }
  (CMDS[lc] || (() => say(`command not found: ${esc(cmd)}. Type <span class="c">help</span>.`, "p")))();
}
say(`<span class="c">Paul Moore OS</span> <span class="m">(tty1)</span>. Type <span class="y">help</span> to get started.`);
inp.addEventListener("keydown", e => {
  if (e.key === "Enter") { run(inp.value); inp.value = ""; }
  else if (e.key === "ArrowUp") { if (hi > 0) inp.value = hist[--hi]; e.preventDefault(); }
  else if (e.key === "ArrowDown") { inp.value = hi < hist.length - 1 ? hist[++hi] : (hi = hist.length, ""); e.preventDefault(); }
  else if (e.key === "Tab") { e.preventDefault(); const m = Object.keys(CMDS).filter(k => k.startsWith(inp.value)); if (m.length === 1) inp.value = m[0]; else if (m.length) say(m.join("  "), "m"); }
});
body.addEventListener("click", () => inp.focus({ preventScroll: true }));

/* ---------------- COMMAND PALETTE ---------------- */
const pal = $("#palette"), pin = $("#palInput"), plist = $("#palList");
const ENTRIES = [
  ...$$("#nav nav a").map(a => ({ t: a.textContent, s: "section", go: () => location.hash = a.getAttribute("href") })),
  { t: "Toolbox / skills", s: "section", go: () => location.hash = "#skills" },
  ...PROJECTS.map(p => ({ t: p.n, s: "project", go: () => window.open(GH + p.repo, "_blank", "noopener") })),
  { t: "Copy email address", s: "action", go: copyEmail },
  { t: "Open LinkedIn", s: "link", go: () => window.open("https://www.linkedin.com/in/paulmooretux", "_blank", "noopener") },
  { t: "Open GitHub", s: "link", go: () => window.open("https://github.com/paulmmoore3416", "_blank", "noopener") },
  { t: "Enter the Matrix", s: "easter egg", go: matrix },
];
let sel = 0, shown = [];
function renderPal() {
  const q = pin.value.toLowerCase();
  shown = ENTRIES.filter(e => e.t.toLowerCase().includes(q)).slice(0, 12); sel = Math.min(sel, Math.max(0, shown.length - 1));
  plist.innerHTML = shown.map((e, i) => `<li class="${i === sel ? "sel" : ""}" data-i="${i}">${esc(e.t)}<small>${esc(e.s)}</small></li>`).join("") || `<li class="muted">No matches</li>`;
}
function openPal() { pal.hidden = false; pin.value = ""; sel = 0; renderPal(); pin.focus(); }
function closePal() { pal.hidden = true; }
$("#palettebtn").onclick = openPal;
addEventListener("keydown", e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); pal.hidden ? openPal() : closePal(); }
  else if (!pal.hidden) {
    if (e.key === "Escape") closePal();
    else if (e.key === "ArrowDown") { sel = Math.min(sel + 1, shown.length - 1); renderPal(); e.preventDefault(); }
    else if (e.key === "ArrowUp") { sel = Math.max(sel - 1, 0); renderPal(); e.preventDefault(); }
    else if (e.key === "Enter" && shown[sel]) { closePal(); shown[sel].go(); }
  }
});
pin.addEventListener("input", () => { sel = 0; renderPal(); });
plist.addEventListener("click", e => { const li = e.target.closest("li[data-i]"); if (li) { closePal(); shown[+li.dataset.i].go(); } });
pal.addEventListener("click", e => { if (e.target === pal) closePal(); });

/* ---------------- CONTACT / TOAST ---------------- */
const toast = $("#toast"); let tt;
function showToast(m) { toast.textContent = m; toast.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove("show"), 2400); }
async function copyEmail() {
  const em = "paulmmoore3416@gmail.com";
  try { await navigator.clipboard.writeText(em); showToast("📋 Email copied to clipboard"); $("#copyMsg").textContent = "Copied ✓"; }
  catch { location.href = "mailto:" + em; }
}
$("#copyEmail").onclick = copyEmail;
$("#year").textContent = new Date().getFullYear();

/* ---------------- KONAMI → MATRIX ---------------- */
const K = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"]; let kp = 0;
addEventListener("keydown", e => { kp = e.key === K[kp] ? kp + 1 : (e.key === K[0] ? 1 : 0); if (kp === K.length) { kp = 0; matrix(); } });
function matrix() {
  if (reduce) return showToast("🦅 Semper Fi");
  const cv = $("#matrix"), ctx = cv.getContext("2d");
  cv.width = innerWidth; cv.height = innerHeight; cv.classList.add("on");
  const cols = Math.floor(cv.width / 16), drops = Array(cols).fill(0).map(() => Math.random() * -50);
  const chars = "アカサタナハマヤラワ01SEMPERFIPAULMOORE<>{}#$";
  let t0 = performance.now();
  showToast("🟩 Wake up, recruiter…");
  (function f(t) {
    ctx.fillStyle = "rgba(5,7,11,.12)"; ctx.fillRect(0, 0, cv.width, cv.height);
    ctx.font = "15px JetBrains Mono, monospace";
    drops.forEach((y, i) => { ctx.fillStyle = Math.random() > .97 ? "#ffb547" : "#4cf08a"; ctx.fillText(chars[Math.random() * chars.length | 0], i * 16, y * 16); drops[i] = y * 16 > cv.height && Math.random() > .975 ? 0 : y + 1; });
    if (t - t0 < 5500) requestAnimationFrame(f); else { cv.classList.remove("on"); setTimeout(() => ctx.clearRect(0, 0, cv.width, cv.height), 700); }
  })(t0);
}

console.log("%cHey there, fellow dev 👋", "font:700 16px sans-serif;color:#38e1ff");
console.log("%cLike what you see? Let's talk: paulmmoore3416@gmail.com · Try the Konami code.", "color:#ffb547");
})();
