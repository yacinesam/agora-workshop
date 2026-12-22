/* ============================================================================
   AGORA 2027 — site configuration and behaviour
   ----------------------------------------------------------------------------
   EDIT THIS BLOCK to update the site. Everything below CONFIG is generic
   rendering/interaction logic and rarely needs changing.

   Source of all content: the workshop proposal "AGORA 2027: International
   Workshop on Architectures, Governance, Orchestration and Reasoning for the
   Agentic Web" (WWW 2027 workshop proposal).

   Anything that is NOT in the proposal is left empty ("") or set to TODO and
   is shown on the page with a visible « À COMPLÉTER » marker. Do not replace
   these with invented values: fill them in only from confirmed sources.

   Not displayed in the current index.html (kept for later use; each renders
   automatically if its container is put back): audience/expectedParticipation
   (#audience-list), program (#program-list), keynotes (#keynotes),
   organizers' bios (#organizers-list), diversityNote. organizers[] is still
   used by the Contact section.
   ============================================================================ */

const TODO = "À COMPLÉTER";

const CONFIG = {
  /* ---- Core identity -------------------------------------------------- */
  shortName: "AGORA 2027",
  fullTitle: "International Workshop on Architectures, Governance, Orchestration and Reasoning for the Agentic Web",
  heldWith: "Workshop at The Web Conference 2027 (WWW ’27)",
  venue: "Dublin, Ireland — May 10, 2027",
  year: "2027",

  /* ---- Key external links (empty url => « À COMPLÉTER » marker) ------- */
  links: {
    submission: { url: "https://openreview.net/group?id=ACM.org/TheWebConf/2027/Workshop/AGORA", label: "Submit" },          // EasyChair URL not in the proposal
    www2027:    { url: "https://www2027.thewebconf.org/", label: "The Web Conference 2027" },
    template:   { url: "https://www.acm.org/publications/proceedings-template", label: "ACM Primary Article Template (acmart)" },
    cfpPdf:     { url: "", label: "Call for Papers (PDF)" }           // optional: "" => button scrolls to #call
  },

  /* ---- Contact ------------------------------------------------------- */
  contactEmail: "agora@univ-tours.fr",

  /* ---- Important dates ------------------------------------------------
     display: text shown on the page. iso: used by the countdown.
     Time zone: WWW 2027 Call for Workshops ("All submission deadlines are
     end-of-day in Anywhere on Earth (AoE) time zone"). */
  dates: [
    { label: "Paper submission deadline",  display: "January 4, 2027",   iso: "2027-01-04" },
    { label: "Notification of acceptance", display: "February 1, 2027",  iso: "2027-02-01" },
    { label: "Camera-ready submission",    display: "February 16, 2027", iso: "2027-02-16" },
    { label: "Workshop date",              display: "May 10, 2027",      iso: "2027-05-10" }
  ],
  timeZone: "end-of-day, Anywhere on Earth (AoE)",

  // Countdown to the paper submission deadline: end of day AoE (UTC−12).
  // Set to "" to hide the countdown.
  countdownTargetIso: "2027-01-04T23:59:59-12:00",

  /* ---- Overview: objectives ----------------------------------------- */
  objectives: [
    "Explore the architectural foundations of Web-integrated AI systems, emphasizing interoperable and trustworthy designs that enable intelligent components to perceive, reason, and act across interconnected Web environments.",
    "Investigate emerging AI agent architectures, APIs, and lightweight connector protocols (e.g., MCP-like approaches) that allow models to access, exchange, and operate on distributed data and services.",
    "Analyze mechanisms for function calling, tool use, and workflow orchestration among autonomous agents and Web-based applications.",
    "Address challenges related to trust, governance, and the ethical deployment of AI systems operating within open and data-rich Web ecosystems.",
    "Examine service-oriented computing principles (composition, discovery, and quality-of-service) as a foundation for engineering agents as governed, composable services on the Web.",
    "Develop evaluation methodologies for agent reasoning and decision quality, and study mechanisms for human oversight and control of agent behavior.",
    "Consider the economic, incentive, and sustainability dimensions that underpin the long-term operation of large-scale agent ecosystems."
  ],

  /* ---- Target audience ---------------------------------------------- */
  audience: [
    "Researchers in AI agents, service-oriented and distributed systems, Web intelligence, and multi-agent systems.",
    "Industry and academic experts interested in Web standards for AI connectivity and AI agents interoperability.",
    "Developers of LLM-based agents, Web APIs, and semantic technologies.",
    "Practitioners and startups building connected AI platforms and services.",
    "Researchers in agent governance, economics, and evaluation methodologies for large-scale, human-facing agent ecosystems."
  ],
  expectedParticipation: "We expect between 15 and 20 participants from academia and industry, fostering interdisciplinary discussions and future collaborations.",

  /* ---- Topics (icon names: see ICONS below) -------------------------- */
  topics: [
    { icon: "layers", title: "Architectures and Standards for the Agentic Web",
      items: [
        "Architectural models and design principles for AI systems operating on the Web, encompassing service-oriented and event-driven paradigms, as well as mechanisms for function calling, tool use, and workflow orchestration across heterogeneous environments.",
        "Web protocols, open standards, and lightweight connector frameworks (e.g., REST, GraphQL, gRPC, OpenAPI, JSON-LD, W3C Web of Things, MCP, A2A) enabling secure, interoperable, and standardized communication between agents, language models, services, data sources, and tools.",
        "Strategies for security, authentication, and sandboxing in Web-integrated AI ecosystems.",
        "Agent identity, credentials, and lifecycle management spanning registration, deployment, and retirement phases."
      ] },
    { icon: "puzzle", title: "Service-Oriented Foundations for Agentic Systems",
      items: [
        "Service composition and orchestration for agentic workflows, including intent-driven and multi-agent API composition.",
        "Service discovery, selection, and catalog design for agent and tool ecosystems (e.g., registries, capability descriptors, tool catalogs).",
        "Quality-of-service (QoS) and resource-aware execution of agentic services under latency, cost, energy, and reliability constraints.",
        "Agent-as-a-Service and related as-a-service paradigms extending service-oriented computing to agentic ecosystems.",
        "Service contracts, usage policies, and delegation semantics for governed, composable agent services.",
        "Agent platform and operating-system abstractions built on service-oriented and cloud-service primitives."
      ] },
    { icon: "chat", title: "Language Models and Agentic Communication",
      items: [
        "Integration of large language models (LLM) with Web data and APIs for contextual reasoning and decision-making.",
        "Communication, negotiation, and cooperation among language agents operating on shared Web resources.",
        "Adaptation to live, streaming, and multimodal Web content with reliability, transparency, and controllability.",
        "Human–agent interaction and control mechanisms, including oversight, intervention, and collaborative decision-making.",
        "Trust and reputation mechanisms for agent interaction, including robustness to adversarial manipulation."
      ] },
    { icon: "scale", title: "Data Access, Governance, and Economic Sustainability",
      items: [
        "Distributed and federated data integration supporting continuous learning and knowledge evolution.",
        "Provenance and versioning in agent-mediated data workflows.",
        "Privacy, compliance, and ethical considerations for AI systems acting on open and dynamic Web data.",
        "Governance frameworks for ensuring trustworthy and explainable Web intelligence.",
        "Accountability, evaluation, and runtime policy enforcement for agent ecosystems and agent-mediated services at population scale.",
        "Economic and incentive mechanisms for sustainable agent interaction, including knowledge/data pricing models and value-sharing schemes.",
        "Transaction protocols and marketplace infrastructures for agent-mediated exchange of data, services, and computational resources."
      ] },
    { icon: "target", title: "Applications and Evaluation",
      items: [
        "AI assistants and autonomous agents applied to software engineering, science, education, and business domains.",
        "Cross-domain orchestration among agents, Web services, IoT systems, and edge computing environments.",
        "Smart Web ecosystems encompassing digital twins and adaptive knowledge networks.",
        "Benchmarks, reproducibility studies, and reference implementations assessing interoperability, latency, security, privacy, and fault tolerance in connected AI systems.",
        "Evaluation methodologies for agent reasoning, decision quality, and human-agent collaboration outcomes."
      ] }
  ],

  /* ---- Submission categories ----------------------------------------- */
  submissionTypes: [
    { key: "F", title: "Full Papers",  pages: "8 pages + up to 4 extra pages for references and appendices only",
      goal: "Mature and original contributions presenting substantial results." },
    { key: "S", title: "Short Papers", pages: "4 pages + up to 4 extra pages for references and appendices only",
      goal: "Early-stage or visionary ideas encouraging discussion (position papers), as well as practical case studies, tools, or system demonstrations (industry / demo papers)." },
    { key: "K", title: "Keynote Talks", pages: "2 pages for all content, including speaker bio; no extra pages",
      goal: "Abstract of a keynote talk, together with the speaker’s biography." }
  ],
  minReviewers: 3,

  /* ---- Program (tentative, from the proposal) ------------------------
     The proposal gives durations only; clock times are not yet fixed. */
  program: [
    { duration: "15 min", item: "Opening & Welcome" },
    { duration: "45 min", item: "Keynote 1", note: "incl. Q&A" },
    { duration: "60 min", item: "Paper Session 1", note: "3–4 paper presentations" },
    { duration: "15 min", item: "Coffee Break", pause: true },
    { duration: "45 min", item: "Keynote 2", note: "incl. Q&A" },
    { duration: "60 min", item: "Panel Discussion 1", note: "depending on submissions/interest" },
    { duration: "60 min", item: "Lunch Break", pause: true },
    { duration: "60 min", item: "Paper Session 2", note: "3–4 paper presentations" },
    { duration: "15 min", item: "Coffee Break", pause: true },
    { duration: "45 min", item: "Panel Discussion 2", note: "depending on submissions/interest" },
    { duration: "45 min", item: "Breakout / Discussion Session", note: "small-group discussion on future directions" },
    { duration: "15 min", item: "Closing & Wrap-up" }
  ],

  /* ---- Invited speakers ----------------------------------------------
     The proposal names a TENTATIVE speaker for Keynote 1 (not yet
     confirmed). Names are hidden until showTentativeSpeakers is true. */
  showTentativeSpeakers: false,
  keynotes: [
    { title: "Invited Talk 1", confirmed: false,
      name: "Prof. Fabio Casati", affiliation: "University of Trento, Italy, and ServiceNow AI Research",
      bio: "A distinguished researcher combining workflow automation with advanced Web and data integration technologies. This expertise makes him particularly well-suited to discuss the convergence of Web standards, intelligent services, and agentic architectures." },
    { title: "Invited Talk 2", confirmed: false, name: "", affiliation: "", bio: "" }
  ],
  keynotesNote: "The invited speakers have not yet confirmed participation; formal invitations will be sent following the acceptance of the workshop.",

  /* ---- Organizers ---------------------------------------------------- */
  organizers: [
    { name: "Amin Beheshti", title: "Prof.", affiliation: "Macquarie University", location: "Sydney, Australia",
      email: "amin.beheshti@mq.edu.au",
      short: "Full Professor of Data Science at Macquarie University, interim Head of the School of Computing, Founder and Director of the Centre for Applied Artificial Intelligence, Founder and Head of the Data Science Lab, and Founder and CEO of Collective Learning AI. Named “AI Academic/Researcher of the Year” at the inaugural Australian National AI Awards 2024.",
      bio: [
        "Prof. Amin Beheshti is a Full Professor of Data Science at Macquarie University, Sydney, Australia. Amin is the interim Head of School of Computing, the Founder and Director of the Centre for Applied Artificial Intelligence, the Founder and Head of the Data Science Lab, and the Founder and Chair of the Big Data Society at Macquarie University, Sydney, Australia. In addition, he is the Founder and CEO of Collective Learning AI.",
        "Amin completed his PhD and Postdoc in Computer Science and Engineering at UNSW Sydney, and holds a Master’s and Bachelor’s degree in Computer Science, both with First Class Honours. Before starting his PhD in 2009, Amin had over a decade of industry experience as a founder and CEO, consultant, and Solution Architect in national and international organizations. Alongside his teaching activities, Amin has made significant contributions to research projects and successfully secured 70+ research projects (over $51 million in research funding). Amin received prestigious awards, including the Australian National AI Award (AI Academic/Researcher of the Year), Excellence Award (Macquarie University, 2023), Excellence in Research Innovation, Partnership Entrepreneurship (Macquarie University, 2022 and 2025), National Security Impact Award (D2D CRC, 2016 and 2017), Recognition Award (D2D CRC, 2016 and 2017), Australian Postgraduate Award (APA 2009–2012), and several Best Paper awards.",
        "In 2021, due to his outstanding performance, Amin was promoted from Senior Lecturer to Full Professor at Macquarie University. As a distinguished researcher in Data and AI Science, Amin has been invited to serve as a Keynote Speaker, General-Chair, PC-Chair, Organisation-Chair, and program committee member of top international conferences. He is also a leading author of several authored books in data, social, and process analytics, co-authored with other high-profile researchers. Amin has been invited to serve as a Distinguished Jury member for prestigious awards, including the Aegis Graham Bell Award, recognizing his leadership in AI and significant contributions and involvement in commercialization efforts. Amin has been honored with the prestigious “AI Academic/Researcher of the Year” award at the inaugural Australian National AI Awards 2024. In the same year, he was also named a finalist in two additional categories: AI Leader of the Year – Enterprise and AI Rising Star of the Year – Enterprise. In 2025, Amin was again recognised as a finalist for AI Leader of the Year – Enterprise. The Centre for Applied AI, founded and led by Professor Beheshti, was also named a finalist in the Australian Financial Review’s 2025 Most Innovative Companies awards in the Government, Education and Not-for-Profit category. Amin’s long-standing vision has been to shift the focus of AI from being a tool with endless theoretical potential to one that is actively and intentionally applied to solve meaningful, real-world problems."
      ] },
    { name: "Boualem Benatallah", title: "Prof.", affiliation: "Dublin City University (DCU)", location: "Dublin, Ireland",
      email: "boualem.benatallah@dcu.ie",
      short: "Full Professor of Computing at Dublin City University since January 2022 and Fellow of the IEEE. His research covers Web services middleware, business process automation, crowdsourcing, and AI-augmented and conversational cognitive services. More than 350 refereed papers; member of the steering committees of BPM and ICSOC.",
      bio: [
        "Prof. Boualem Benatallah is a full professor of computing at Dublin City University (DCU, Ireland) since Jan 2022. He is a fellow of the IEEE. His main research interests are developing fundamental concepts and techniques in service Web services middleware, business process automation, quality control in crowdsourcing services, automated and crowdsourced training data curation, intelligent and AI-augmented services, conversational cognitive services, context aware and compositional task-oriented conversational services. He has published more than 350 refereed papers including more than 90 journal papers. His work is highly cited (over 27,500 citations, h-Index: 74, according to Google Scholar). Most of his papers appeared in very selective and reputable conferences and journals. He is frequently invited to give keynotes and seminars at international conferences, workshops and PhD schools. Prof. Benatallah has been general and PC chair of a number of international conferences. He has been guest editor of several special issues for reputable international journals. He is a member of the steering committee of BPM (Business Process Management) and ICSOC (Int. Conference on Service Oriented Computing) conferences. He is member of the editorial board of numerous international journals including ACM Transactions on Web and IEEE Transactions on Services Computing. He was a member of the Executive Committee of IEEE Computer Society’s Technical Committee on Business Informatics and Systems. He has built a strong set of international relationships with leading researchers and practitioners in his field, and multiple productive collaborations with internal universities, industry and government organizations.",
        "He supervised over 38 research (33 PhD and 5 Masters by Research) students to completion as principal or joint supervisor. He was also associate supervisor of several research students. Professor Benatallah has had over 21 years as a senior lecturer, associate professor, professor and then Scientia professor at UNSW Sydney (Australia) before joining DCU. Earlier in his academic career, he was also an academic at Queensland University of Technology and James Cook University (Australia). He was a member of the team (comprising multiple university, government, and industry partners) that constructed the successful bid for the Smart Services CRC (Cooperative Research Centre, Australia, 2008–2013). He was research leader of the data curation foundry research stream at the Data to Decisions CRC (Australia). His research attracted a large amount of competitive grant income, including ARC (Australian Research Council) Discovery Projects, ARC Linkage Projects and ARC Linkage, Infrastructure, Equipment and Facilities, ARC International Awards and several other Australian government and European Union competitive grants and networks. He held visiting professor positions at several prestigious research institutes and universities including INRIA-LORIA, Trento University (Italy), Clermont Ferrand, University of Lyon, Paris Dauphine University (France). He obtained a PhD in computer science from Grenoble University (France)."
      ] },
    { name: "Sahraoui Dhelim", title: "Dr.", affiliation: "Dublin City University (DCU)", location: "Dublin, Ireland",
      email: "sahraoui.dhelim@dcu.ie",
      short: "Assistant Professor in the School of Computing at Dublin City University, previously Senior Postdoctoral Researcher at University College Dublin (2021–2024). PhD from the University of Science and Technology Beijing (2020). Research interests: data analytics, machine learning, deep learning, IoT, and intelligent transportation systems.",
      bio: [
        "Dr. Sahraoui Dhelim is an Assistant Professor in the School of Computing at Dublin City University. Previously, he served as a Senior Postdoctoral Researcher at University College Dublin from 2021 to 2024 and was a Visiting Researcher at Ulster University from 2020 to 2021. He earned his Ph.D. in Computer Science and Technology from the University of Science and Technology Beijing, China, in 2020. He also holds a Master’s degree in Networking and Distributed Systems from the University of Laghouat, Algeria, obtained in 2014, and a Bachelor’s degree in Computer Science from the University of Djelfa, Algeria, obtained in 2012. He serves as an editor in AI and Autonomous Systems Journal, and guest editor for several reputable journals. He served as General Executive Chair of CBDCom 2026, Program Chair of CBDCom 2025, Lead Program Chair of Digital Twin 2024. His research interests encompass Data Analytics, Machine Learning, Deep Learning, IoT, and Intelligent Transportation Systems."
      ] },
    { name: "Yacine Sam", title: "Dr.", affiliation: "University of Tours", location: "Tours, France",
      email: "yacine.sam@univ-tours.fr",
      short: "Associate Professor of Computer Science at the University of Tours, working on Web-scale intelligent systems: knowledge-driven interoperability, semantic data and applications integration, and reasoning-based automation across distributed and service-oriented Web environments.",
      bio: [
        "Dr. Yacine Sam is an Associate Professor of Computer Science at the University of Tours, France. His research focuses on Web-scale intelligent systems. He works on knowledge-driven interoperability, semantic data and applications integration, and reasoning-based automation across distributed and service-oriented Web environments. His recent projects explore Web of Things architectures and AI agent orchestrations on the Web. Dr. Sam has held visiting research positions in Canada and Australia. He has published numerous papers in the domains of Web intelligence and service-oriented systems. He co-organized FAAW 2026, the first WWW workshop on Foundations and Architectures for the Agentic Web, and is co-editing a special issue on the Agentic Web for ACM Transactions on the Web (TWEB). He also chairs the DCAI4IA@ICSOC 2025 workshop and is co-organizing SOC4IA 2026 (ICSOC 2026) on service-oriented computing for intelligent agents, contributing broadly to international initiatives on data-centric, service-oriented, and agentic Web systems."
      ] },
    { name: "Sabrina Senatore", title: "Prof.", affiliation: "University of Salerno", location: "Salerno, Italy",
      email: "ssenatore@unisa.it",
      short: "Full Professor of Computer Science at the University of Salerno and Senior Member of the IEEE. Co-Editor-in-Chief of Information Sciences (Elsevier) and Associate Editor of IEEE Transactions on Cybernetics; Vice Chair (Chair 2018–2023) of the IEEE CIS Task Force on Intelligent Agents.",
      bio: [
        "Prof. Sabrina Senatore (Senior Member, IEEE) is Full Professor of Computer Science at the University of Salerno, Italy. She is co-Editor-in-Chief of Information Sciences (Elsevier), where she has served on the editorial board since 2017, and Associate Editor of IEEE Transactions on Cybernetics; she previously served as Senior Editor of Expert Systems with Applications and on the editorial boards of Applied Intelligence. She chaired the IEEE CIS Task Force on Intelligent Agents from 2018 to 2023 and currently serves as Vice Chair. Her research focuses on intelligent systems integrating Computational Intelligence, Artificial Intelligence, Knowledge Graphs, Information Retrieval, Semantic Web and Intelligent Agents, with applications to environmental and remote-sensing monitoring, precision agriculture, healthcare, and digital humanities. She has served as a local leader of national PRIN projects and has contributed to EU (FP7), PON, and PNRR initiatives, as well as to collaborative research with industry. She has held key organizational roles in numerous international conferences, including Program Chair, Technical Program Chair, and Session/Symposium Chair, and has authored over 130 publications in international journals, books, and conference proceedings."
      ] }
  ],
  diversityNote: "The organizing team spans four countries and two continents (Australia, Ireland, France, Italy), combining academic institutions of different sizes and research interests. The same principle applies when finalizing the Program Committee and invited speakers, actively seeking balance across gender, institution, career stage, and geography, including academia-industry perspectives.",

  /* ---- Related initiatives (references cited in the proposal) -------- */
  related: [
    { name: "FAAW 2026", desc: "First WWW workshop on Foundations and Architectures for the Agentic Web, co-organized by Boualem Benatallah, Yacine Sam, and Sabrina Senatore.", url: "https://faaw.univ-tours.fr/" },
    { name: "ACM TWEB special issue on the Agentic Web", desc: "Special issue of ACM Transactions on the Web co-edited by Boualem Benatallah and Yacine Sam.", url: "https://dl.acm.org/pb-assets/static_journal_pages/tweb/pdf/ACM-TWEB-CfP-SI-Agentic-Web.pdf" },
    { name: "DCAI4IA@ICSOC 2025", desc: "Workshop at the International Conference on Service-Oriented Computing, with Yacine Sam and Sabrina Senatore on the organizing committee.", url: "https://dcai4ia.univ-tours.fr/" },
    { name: "SOC4IA 2026", desc: "2026 edition at ICSOC, co-organized by Boualem Benatallah, Yacine Sam, and Sahraoui Dhelim.", url: "https://soc4ia.univ-tours.fr/" }
  ],

  /* ---- Program Committee (tentative, as listed in the proposal) -------
     Sorted alphabetically by family name (last word) at render time. */
  programCommittee: [
    { name: "Abderrahim Ait Wakrime", affiliation: "UM5R, Morocco" },
    { name: "Antonio Luca Alfeo", affiliation: "eCampus University, Italy" },
    { name: "Abdelkader Belkhir", affiliation: "USTHB, Algeria" },
    { name: "Auday Berro", affiliation: "École Supérieure d’Ingénieurs Léonard-de-Vinci, France" },
    { name: "Zhicheng Cai", affiliation: "Nanjing University of Science and Technology, China" },
    { name: "Guanjie Cheng", affiliation: "Zhejiang University, China" },
    { name: "Nasredine Cheniki", affiliation: "University of Tours, France" },
    { name: "Mario G. C. A. Cimino", affiliation: "University of Pisa, Italy" },
    { name: "Indika Weerasingha Dewage", affiliation: "Tilburg University, Netherlands" },
    { name: "Xiaodong Fu", affiliation: "Kunming University of Science and Technology, China" },
    { name: "Yacine Gaci", affiliation: "Plus que PRO, France" },
    { name: "Juan Carlos González", affiliation: "University of Granada, Spain" },
    { name: "Youcef Hammal", affiliation: "USTHB, Algeria" },
    { name: "Peng Hou", affiliation: "Soochow University, China" },
    { name: "Yuze Huang", affiliation: "Chongqing Jiaotong University, China" },
    { name: "Rapael Kalandadze", affiliation: "Wandero AI, USA" },
    { name: "Amar Khelloufi", affiliation: "Shenzhen University of Information Technology, China" },
    { name: "Abderrahmane Lakas", affiliation: "United Arab Emirates University" },
    { name: "Saba Latif", affiliation: "Sapienza University of Rome, Italy" },
    { name: "Peng Liang", affiliation: "Wuhan University, China" },
    { name: "Rongheng Lin", affiliation: "Beijing University of Posts and Telecommunications, China" },
    { name: "Chunhong Liu", affiliation: "Henan Normal University, China" },
    { name: "Zhizhong Liu", affiliation: "Harbin Institute of Technology, China" },
    { name: "Abderrahmane Maaradji", affiliation: "University of Doha for Science and Technology, Qatar" },
    { name: "Tapan Manaktala", affiliation: "Meta Platforms Inc., California, USA" },
    { name: "Lara Mauri", affiliation: "Università degli Studi di Milano, Italy" },
    { name: "Nizar Messai", affiliation: "University of Tours, France" },
    { name: "Joshua Owotogbe", affiliation: "Tilburg University / JADS, Netherlands" },
    { name: "Weifeng Pan", affiliation: "Zhejiang Gongshang University, China" },
    { name: "Maria Angela Pellegrino", affiliation: "University of Salerno, Italy" },
    { name: "Diego Rincon Yanez", affiliation: "WU Vienna, Austria" },
    { name: "Giada Simonato", affiliation: "University of Pisa, Italy" },
    { name: "Wei Song", affiliation: "Nanjing University of Science and Technology, China" },
    { name: "Jian Wang", affiliation: "Wuhan University, China" },
    { name: "Yan Wang", affiliation: "Inner Mongolia University, China" },
    { name: "Hanchuan Xu", affiliation: "Harbin Institute of Technology, China" },
    { name: "Yueshen Xu", affiliation: "Xidian University, China" },
    { name: "Hailiang Zhao", affiliation: "Zhejiang University, China" }
  ],
  pcNote: "Tentative Program Committee, reflecting diversity in geography, gender, and expertise, with members from both academia and industry. The list is being finalized."
};

/* ============================================================================
   Rendering + interaction (generic)
   ============================================================================ */
(function () {
  "use strict";

  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"']/g, c =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* Visible marker for missing information; also highlights TODO inside text */
  const todo = (hint) => `<span class="todo" lang="fr"${hint ? ` title="${esc(hint)}"` : ""}>${TODO}</span>`;
  const txt = (s) => esc(s).split(esc(TODO)).join(todo());

  /* Inline SVG icon set (no external icon font) */
  const ICONS = {
    layers: '<path d="M12 3 3 8l9 5 9-5-9-5Z"/><path d="m3 13 9 5 9-5"/>',
    puzzle: '<path d="M10 4h4v3a1.5 1.5 0 1 0 3 0V4h3v6h-3a1.5 1.5 0 1 0 0 3h3v7h-6v-3a1.5 1.5 0 1 0-3 0v3H4v-7h3a1.5 1.5 0 1 0 0-3H4V4h6Z"/>',
    chat:   '<path d="M4 5h11v8H9l-3 3v-3H4Z"/><path d="M15 9h5v8h-2v3l-3-3h-4v-2"/>',
    scale:  '<path d="M12 4v16M7 20h10M5 7h14"/><path d="m5 7-3 6h6Zm14 0-3 6h6Z"/>',
    target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1"/>'
  };
  const icon = (n) => `<svg viewBox="0 0 24 24" width="26" height="26" stroke="currentColor" stroke-width="1.7" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n] || ""}</svg>`;

  /* Returns a link if url is set, else the « À COMPLÉTER » marker */
  function linkOrTodo(l, cls) {
    return l.url
      ? `<a class="${cls || ""}" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`
      : `${esc(l.label)} ${todo(l.label + " — link not yet available")}`;
  }

  document.addEventListener("DOMContentLoaded", function () {
    /* ---- Text identity ---- */
    ["shortName", "fullTitle", "heldWith", "venue", "year", "expectedParticipation", "keynotesNote", "diversityNote", "pcNote"]
      .forEach(k => $$(`[data-cfg='${k}']`).forEach(e => e.textContent = CONFIG[k]));

    /* ---- Buttons ---- */
    $$("[data-cfg='submitBtn']").forEach(btn => {
      if (CONFIG.links.submission.url) {
        btn.href = CONFIG.links.submission.url; btn.target = "_blank"; btn.rel = "noopener";
      } else {
        btn.href = "#call"; btn.title = "Submission link: " + TODO;
      }
    });
    $$("[data-cfg='cfpBtn']").forEach(btn => {
      if (CONFIG.links.cfpPdf.url) { btn.href = CONFIG.links.cfpPdf.url; btn.target = "_blank"; btn.rel = "noopener"; }
      else { btn.href = "#call"; }
    });

    /* ---- Inline links ---- */
    ["submission", "www2027", "template", "cfpPdf"].forEach(k =>
      $$(`[data-link='${k}']`).forEach(el => el.innerHTML = linkOrTodo(CONFIG.links[k], "link-inline")));

    /* ---- Lists ---- */
    fill("#objectives-list", CONFIG.objectives.map(o => `<li>${esc(o)}</li>`));
    fill("#audience-list", CONFIG.audience.map(a => `<li>${esc(a)}</li>`));

    fill("#topics-grid", CONFIG.topics.map((t, i) => `
      <article class="card topic-card">
        <div class="topic-head"><span class="topic-icon">${icon(t.icon)}</span>
          <h3><span class="topic-num">${i + 1}</span> ${esc(t.title)}</h3></div>
        <ul>${t.items.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
      </article>`));

    fill("#dates-list", CONFIG.dates.map(d => `
      <li class="date-row">
        <span class="date-chip"><time${d.iso ? ` datetime="${esc(d.iso)}"` : ""}>${esc(d.display)}</time></span>
        <p class="date-label">${esc(d.label)}</p>
      </li>`));
    const tz = $("#tz-note");
    if (tz) tz.innerHTML = CONFIG.timeZone
      ? `All deadlines are <strong>${esc(CONFIG.timeZone)}</strong>.`
      : `Deadline time zone: ${todo("Not specified in the proposal")} <span class="muted">(the countdown assumes end of day, Anywhere on Earth).</span>`;

    fill("#submission-cards", CONFIG.submissionTypes.map(s => `
      <article class="card sub-card">
        <div class="sub-head">
          <span class="sub-badge" aria-hidden="true">${esc(s.key)}</span>
          <div><h3>${esc(s.title)}</h3><p class="sub-pages">${esc(s.pages)}</p></div>
        </div>
        <p class="sub-goal">${esc(s.goal)}</p>
      </article>`));
    $$("[data-cfg='minReviewers']").forEach(e => e.textContent = CONFIG.minReviewers);

    fill("#program-list", CONFIG.program.map(p => `
      <li class="prog-row${p.pause ? " is-break" : ""}">
        <span class="prog-time">${esc(p.duration)}</span>
        <span><strong>${esc(p.item)}</strong>${p.note ? ` <span class="muted">— ${esc(p.note)}</span>` : ""}</span>
      </li>`));

    fill("#keynotes", CONFIG.keynotes.map(k => {
      const named = k.name && (k.confirmed || CONFIG.showTentativeSpeakers);
      return `<article class="card keynote">
        <p class="keynote-title">${esc(k.title)}</p>
        ${named
          ? `<h3>${esc(k.name)}${k.confirmed ? "" : ' <span class="pill-tba">tentative</span>'}</h3>
             <p class="muted">${esc(k.affiliation)}</p><p>${esc(k.bio)}</p>`
          : `<h3>Speaker to be confirmed</h3>`}
      </article>`;
    }));

    fill("#organizers-list", CONFIG.organizers.map(o => `
      <article class="card organizer">
        <div class="org-head">
          <span class="avatar" aria-hidden="true">${esc(initials(o.name))}</span>
          <div>
            <h3>${esc(o.title)} ${esc(o.name)}</h3>
            <p class="org-aff">${esc(o.affiliation)}<br><span class="muted">${esc(o.location)}</span></p>
          </div>
        </div>
        <p>${txt(o.short)}</p>
        <details><summary>Full biography</summary>${o.bio.map(p => `<p>${txt(p)}</p>`).join("")}</details>
      </article>`));

    fill("#related-list", CONFIG.related.map(r => `
      <li><a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.name)}</a> — ${esc(r.desc)}</li>`));

    const pc = CONFIG.programCommittee.slice().sort((a, b) => familyName(a.name).localeCompare(familyName(b.name)));
    fill("#pc-list", pc.map(m => `<li class="member"><strong>${esc(m.name)}</strong><span>${esc(m.affiliation)}</span></li>`));

    /* ---- Contact ---- */
    $$("[data-cfg='contact']").forEach(el => el.innerHTML = CONFIG.contactEmail
      ? `<a class="contact-main" href="mailto:${esc(CONFIG.contactEmail)}">${esc(CONFIG.contactEmail)}</a>`
      : `Workshop e-mail address: ${todo("Not provided in the proposal")}`);
    fill("#contact-list", CONFIG.organizers.map(o => `
      <li><strong>${esc(o.name)}</strong><br><span class="muted">${esc(o.affiliation)}</span><br>
        <a href="mailto:${esc(o.email)}">${esc(o.email)}</a></li>`));

    initCountdown();
    initNav();
  });

  function fill(sel, parts) { const el = $(sel); if (el) el.innerHTML = parts.join(""); }
  function familyName(full) { const p = full.trim().split(/\s+/); return p[p.length - 1]; }
  function initials(full) { const p = full.trim().split(/\s+/); return (p[0][0] + p[p.length - 1][0]).toUpperCase(); }

  /* ---- Countdown ---- */
  function initCountdown() {
    const box = document.getElementById("countdown");
    if (!box) return;
    const target = new Date(CONFIG.countdownTargetIso).getTime();
    if (!CONFIG.countdownTargetIso || isNaN(target)) {
      box.innerHTML = '<p class="countdown-tba">Deadline to be announced.</p>';
      return;
    }
    const units = [["days", "Days"], ["hours", "Hours"], ["minutes", "Minutes"], ["seconds", "Seconds"]];
    box.innerHTML = '<div class="cd-grid" role="timer" aria-live="off">' + units.map(u =>
      `<div class="cd-cell"><span id="cd-${u[0]}">--</span><small>${u[1]}</small></div>`).join("") + "</div>";
    const pad = n => String(n).padStart(2, "0");
    let t;
    function tick() {
      const gap = target - Date.now();
      if (gap < 0) { box.innerHTML = '<p class="countdown-tba">The submission deadline has passed.</p>'; clearInterval(t); return; }
      const v = { days: Math.floor(gap / 864e5), hours: Math.floor(gap % 864e5 / 36e5),
                  minutes: Math.floor(gap % 36e5 / 6e4), seconds: Math.floor(gap % 6e4 / 1e3) };
      Object.keys(v).forEach(k => { const e = document.getElementById("cd-" + k); if (e) e.textContent = pad(v[k]); });
    }
    tick(); t = setInterval(tick, 1000);
  }

  /* ---- Navigation: mobile toggle, active link, back-to-top ---- */
  function initNav() {
    const btn = document.getElementById("menu-toggle");
    const menu = document.getElementById("mobile-menu");
    if (btn && menu) {
      const close = () => { menu.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); };
      btn.addEventListener("click", () => btn.setAttribute("aria-expanded", String(menu.classList.toggle("open"))));
      menu.querySelectorAll("a").forEach(a => a.addEventListener("click", close));
      document.addEventListener("keydown", e => { if (e.key === "Escape" && menu.classList.contains("open")) { close(); btn.focus(); } });
    }

    const top = document.getElementById("to-top");
    if (top) {
      window.addEventListener("scroll", () => top.classList.toggle("show", window.scrollY > 320), { passive: true });
      top.addEventListener("click", () => { window.scrollTo({ top: 0, behavior: "smooth" }); document.querySelector(".brand").focus(); });
    }

    const sections = $$("main section[id]");
    const navLinks = $$(".nav-links a[href^='#']");
    if ("IntersectionObserver" in window && sections.length) {
      const obs = new IntersectionObserver(entries => {
        entries.forEach(en => {
          if (!en.isIntersecting) return;
          navLinks.forEach(l => {
            const on = l.getAttribute("href") === "#" + en.target.id;
            l.classList.toggle("active", on);
            if (on) l.setAttribute("aria-current", "true"); else l.removeAttribute("aria-current");
          });
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      sections.forEach(s => obs.observe(s));
    }
  }
})();
