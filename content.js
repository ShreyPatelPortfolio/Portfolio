/* =====================================================================
   CONTENT.JS: everything written on your website lives here.
   ---------------------------------------------------------------------
   How to edit:
   - Change the text between the quotes "like this". Keep the quotes.
   - Each item in a list ends with a comma.
   - To add a new job, project, photo, etc., copy an existing block
     { ... }, paste it, and change the text.
   - Save, upload this file to GitHub, and the site updates in ~1 minute.
   ===================================================================== */

window.SITE = {

  /* ---------- Basics ---------- */
  name: "Shreyas Patel",
  email: "hello@shreyaspatel.ca",
  linkedin: "https://www.linkedin.com/in/shreyaspatel13/",
  // To update your resume: upload a new PDF with exactly this file name.
  resume: "ShreyasPatel_Resume.pdf",
  location: { place: "Ontario, Canada", note: "Near Niagara Falls" },

  /* ---------- Top of the page ---------- */
  hero: {
    line1: "Numbers talk.",
    line2: "I translate.",
    description: "Transforming data into <strong>risk and operational insight</strong>. Data Analytics at Niagara College · Computer Engineer.",
    currently: {
      title: "Data Analytics, Graduate Certificate",
      place: "Niagara College",
      next: "Next: <b>PL-300</b> · target Jan 2027"
    },
    stat: { value: "2,000+", label: "payment & fraud cases investigated in 5 months at Concentrix" },
    toolkit: ["SQL", "Python", "Power BI", "Power Query", "Excel", "Data ethics & governance"],
    alsoWorkedWith: ["Microsoft 365", "TeamDynamix (ITSM)", "Jira", "Entra ID / Azure AD", "Active Directory", "Dynamics", "Windows · macOS"]
  },

  /* ---------- The thread through my work ---------- */
  thread: {
    label: "The thread through my work",
    headline: "Data-first analyst who finds the signal, flags the risk, and turns it into action.",
    tags: ["Data", "Risk", "Operations"],
    points: [
      { tag: "01 / Data", title: "Start with the data",
        text: "I'm a computer engineer by training, now sharpening SQL, Python, Power BI, Power Query and Excel at Niagara College. Every good answer starts with clean data and the right question." },
      { tag: "02 / Risk", title: "Find what doesn't add up",
        text: "I spent months investigating payment discrepancies and fraud. Now I build that instinct into SQL rules and dashboards, with data ethics and governance in mind." },
      { tag: "03 / Operations", title: "Turn it into action",
        text: "Insight only matters when something changes. Spotting patterns across hundreds of cases helped cut repeat cases by 25-30%." }
    ],
    // Your personal philosophy, shown as a quote under the three cards. <i>...</i> = highlighted words
    philosophy: { quote: "Success comes to those who are willing to <i>outwork</i> and <i>outlearn</i> everyone.", label: "My philosophy" }
  },

  /* ---------- About: your photo + bio timeline (in order) ---------- */
  aboutPhoto: { img: "images/portrait.webp", caption: "Data Analytics · Niagara College" },
  about: [
    { icon: "🛠️", when: "2014 - 2019", title: "Engineer by training", text: "B.E. in Computer Engineering at Gujarat Technological University, India. Learned to think in systems, logic and edge cases." },
    { icon: "🍁", when: "2019 - 2021", title: "A new start in Canada", text: "Programmer Analyst diploma at Herzing College, Montréal, then straight into the working world." },
    { icon: "🔎", when: "2025 - 2026", title: "Up to 600 cases a month", text: "At Concentrix I investigated payment discrepancies and fraud. Every case was a data point." },
    { icon: "💡", highlight: true, title: "The aha moment", text: "“I look for what doesn't add up.” My best days weren't closing tickets. They were spotting the pattern across hundreds of them, and fixing the process." },
    { icon: "🎓", when: "2026 - 2027", title: "Going all in on data", text: "Data Analytics graduate certificate at Niagara College, Niagara Falls, Ontario. Newest skill: Power Query, for cleaning and shaping data before it reaches a dashboard.",
      chips: ["SQL", "Python", "Power BI", "Power Query", "Excel"] },
    { icon: "🚀", when: "Now", title: "What's next", text: "Building my capstone and preparing for PL-300. Open to any role where data drives the decision:",
      chips: ["Data Analyst", "Business Analyst", "BI Analyst", "Reporting", "Risk & Fraud"] }
  ],

  /* ---------- Experience (newest first) ----------
     type: "job" (normal card), "break" (dashed card), "featured" (card + number tiles)
     logo: optional image path; if the file is missing, the short "mono" text shows instead */
  experience: [
    {
      type: "job", current: true,
      org: "Niagara College", dates: "Sep 2026 - Present",
      logo: "images/logos/niagara-college.png", logoShape: "round", mono: "NC",
      role: "ITS Service Desk",
      bullets: [
        "First-line support for students, faculty and staff, triaging and documenting incidents in TeamDynamix (ITSM)",
        "Identity & access management (MFA, Active Directory, Entra ID): provisioning and protecting access to student and staff data, the frontline of data governance",
        "Troubleshooting Wi-Fi, VPN, DNS and authentication issues; maintaining classroom AV and computer labs"
      ],
      chips: ["TeamDynamix (ITSM)", "Active Directory", "Entra ID", "Networking"]
    },
    {
      type: "job",
      org: "Niagara College", dates: "Sep 2026 - Present",
      logo: "images/logos/niagara-college.png", logoShape: "round", mono: "NC",
      role: "Student Experience Representative",
      bullets: [
        "Monitoring and optimizing the student-experience chatbot, handling real-time inquiries",
        "Leading campus tours and representing the college at recruitment events, job fairs and open houses",
        "Point of contact at events and orientations for prospective and current students"
      ],
      chips: ["Chatbot operations", "Outreach", "Public speaking"]
    },
    {
      type: "break",
      dates: "Apr - Aug 2026",
      title: "Career break → <i>pivot into data</i>",
      text: "A deliberate step back to retrain, starting with IBM Data Fundamentals, then enrolling in Data Analytics at Niagara College."
    },
    {
      type: "featured",
      org: "Concentrix", dates: "Nov 2025 - Mar 2026",
      role: "Technical Advisor",
      subtitle: "Technical support & payment investigations for a global tech client · Remote / Welland, ON",
      bullets: [
        "<b>Up to 600 cases a month</b> across payment discrepancies, fraud and software issues",
        "<b>Cut repeat cases 25-30%</b> with troubleshooting checklists and resolution templates",
        "<b>Reduced escalations 15%</b> by tracing recurring bugs with Finance, IT and Dev",
        "<b>95%+ CSAT</b> while meeting every KPI and SLA"
      ],
      metrics: [
        { value: "2,000+", label: "payment & fraud cases investigated in 5 months" },
        { value: "25-30%", label: "fewer repeat follow-up cases" },
        { value: "15%", label: "fewer escalations" }
      ],
      note: { title: "🔒 Client-confidential platforms", text: "Proprietary case-management & payment-investigation systems (under NDA)" }
    }
  ],

  /* ---------- Projects (rotating strip) ----------
     thumb: "fintech" | "chicago" | an image path like "images/projects/x.png" | "" for an emoji
     link: leave "" to hide the "Read case study" button */
  projects: [
    {
      featured: true, badge: "Featured · SQL + Power BI",
      title: "Fintech Transaction Anomaly Detection",
      text: "I loaded 6.36M mobile-money transactions into MySQL, wrote SQL fraud rules, and built a 3-page Power BI risk dashboard to test them. Version 1 caught only half the fraud, so I studied the misses and rebuilt the rules.",
      stats: [{ value: "99.4%", label: "of fraud caught (was 49.8%)" }, { value: "142×", label: "fewer alerts" }],
      chips: ["MySQL", "CTEs", "Window functions (LAG)", "SQL views", "Power BI", "3-page dashboard"],
      // Card picture: your dashboard screenshot. If the file isn't uploaded yet, the drawn v1 → v2 chart shows instead.
      thumb: "images/projects/fintech-overview.png", fallback: "fintech",
      link: "fintech.html"
    },
    {
      badge: "Advanced Excel",
      title: "Chicago Crime Analytics",
      text: "500,000 Chicago police incidents (2024-2026) in one Excel workbook: a formula dashboard where every number is live, and a visual dashboard with 12 charts. Pick a crime type and year, and the whole workbook updates.",
      stats: [{ value: "1 in 11", label: "thefts end in an arrest" }, { value: "12", label: "formula-driven charts" }],
      chips: ["XLOOKUP", "COUNTIFS / SUMIFS", "INDIRECT", "OFFSET", "FILTER / SORT / UNIQUE", "Excel Tables", "Data validation", "Conditional formatting", "FREQUENCY histograms"],
      // Card picture: the visual dashboard. If the file is missing, the drawn chart shows instead.
      thumb: "images/projects/chicago-visual.png", fallback: "chicago",
      link: "chicago.html"
    },
    {
      badge: "Starts Jan 2027",
      title: "Niagara College Capstone",
      text: "My Data Analytics program capstone. Case study published when complete.",
      emoji: "🎓", thumb: "", link: ""
    },
    {
      badge: "Coming soon",
      title: "End-to-End on Synthetic Data",
      text: "From data model to dashboard, built on a dataset I generate myself.",
      chips: ["SQL", "Power BI"],
      emoji: "🧪", thumb: "", link: ""
    }
  ],

  /* ---------- Fintech case-study page (fintech.html) ----------
     Screenshots: upload them to images/projects/ with exactly these names.
     Any file that isn't uploaded yet is simply hidden.
     github: paste your repo link between the quotes to show the "View code" button. */
  fintechPage: {
    eyebrow: "Case study · SQL + Power BI",
    projectLink: "fintech.html",
    title: "Fintech Transaction Anomaly Detection",
    subtitle: "A SQL rule engine and a 3-page Power BI risk dashboard, built on 6,362,620 PaySim mobile-money transactions.",
    meta: ["Sep - Dec 2026", "MySQL · DBeaver · Power BI", "Personal project"],
    github: "",
    pdf: "images/projects/Fintech-Risk-Dashboard.pdf",
    embed: "",   // if you get a Power BI "Publish to web" link, paste it here to show the live dashboard
    numbers: [
      { value: "6.36M", label: "transactions screened" },
      { value: "49.8% → 99.4%", label: "of fraud caught, v1 → v2" },
      { value: "1.4M → 9,872", label: "alerts raised" },
      { value: "82.7%", label: "precision after iteration" }
    ],
    screens: [
      { img: "images/projects/fintech-overview.png", title: "Risk Overview", text: "Alerts, fraud caught and money flagged, with a gauge against all 8,213 fraud cases." },
      { img: "images/projects/fintech-rules.png", title: "Rule Performance", text: "Which rules earn their alerts: volume vs fraud caught vs money at stake." },
      { img: "images/projects/fintech-velocity.png", title: "Velocity & Balance", text: "Rapid repeat transfers and accounts drained to zero." }
    ],
    compare: {
      eyebrow: "The result", title: "Version 1 vs <i>version 2.</i>", cols: ["Version 1", "Version 2"],
      rows: [["Alerts raised", "1,403,976", "9,872"], ["Fraud caught", "4,094 (49.8%)", "8,166 (99.4%)"], ["Precision", "0.29%", "82.7%"]],
      bar: { label: "Fraud caught", before: 49.8, after: 99.4 }
    },
    storyTitle: "From noisy rules to <i>clear signals.</i>",
    story: [
      { tag: "01 / Problem", title: "Too many alerts, not enough fraud",
        text: "Payment teams drown in alerts. I wanted rules that catch real fraud without burying investigators in false positives, the same problem I saw first-hand investigating payment cases." },
      { tag: "02 / Data", title: "6.36M transactions, checked first",
        text: "I loaded the PaySim dataset into MySQL and ran data-quality checks for nulls, duplicates and balance logic before writing a single rule." },
      { tag: "03 / Version 1", title: "Three rules, half the fraud",
        text: "High-value transfers, balance mismatches and payments to unregistered accounts, plus a separate velocity check using LAG(). Version 1 raised 1,403,976 alerts and still caught only 49.8% of fraud." },
      { tag: "04 / Iteration", title: "Study the misses, rebuild the rules",
        text: "Measuring each rule exposed two bugs. The balance rule excluded transactions that emptied the account exactly, which is where the fraud was, and the best rule ran last, so noisier rules took its hits. Flipping one and reordering the rest caught 99.4% of fraud (8,166 of 8,213) with 142× fewer alerts." },
      { tag: "05 / Ethics", title: "Rules a person can explain",
        text: "Every alert can be traced to a plain rule, which matters when real customers are affected. The data is synthetic, so no personal data was used." }
    ]
  },

  /* ---------- Chicago case-study page (chicago.html) ---------- */
  chicagoPage: {
    eyebrow: "Case study · Advanced Excel",
    projectLink: "chicago.html",
    title: "Chicago Crime Analytics",
    subtitle: "500,000 Chicago police incidents from Aug 2024 to Sep 2026, analysed entirely in Excel: a live formula dashboard and a 12-chart visual dashboard.",
    meta: ["Nov - Dec 2026", "Excel 365", "Course project, extended"],
    github: "",
    pdf: "",
    embed: "",
    numbers: [
      { value: "500K", label: "incidents analysed" },
      { value: "31", label: "crime types compared" },
      { value: "15.5%", label: "of incidents ended in an arrest" },
      { value: "12", label: "charts, all driven by formulas" }
    ],
    screensTitle: "One workbook, <i>three sheets.</i>",
    screens: [
      { img: "images/projects/chicago-visual.png", title: "Visual Dashboard", text: "12 charts and 6 KPI tiles: top crimes, monthly trend, hour and weekday patterns, locations, districts and two histograms." },
      { img: "images/projects/chicago-dashboard.png", title: "Formula Dashboard", text: "Blue input cells with data validation drive every KPI: COUNTIFS, SUMIFS, MAXIFS, a live sentence and an IFS threat level." },
      { img: "images/projects/chicago-summary.png", title: "Crime Type Summary", text: "An Excel Table with structured references, five conditional formats and a top-N ranking built with OFFSET." }
    ],
    storyTitle: "Half a million rows, <i>answered in seconds.</i>",
    story: [
      { tag: "01 / Question", title: "What, when, where, and does it end in an arrest?",
        text: "Half a million rows is too much to read. The goal was a workbook that answers those four questions in seconds, for any crime type and year." },
      { tag: "02 / Build", title: "Every number is a live formula",
        text: "COUNTIFS and SUMIFS for the KPIs, XLOOKUP for a case search engine, INDIRECT to count any field, OFFSET for rolling averages and top-N ranges, and FILTER, SORT and UNIQUE for dynamic lists." },
      { tag: "03 / Findings", title: "Common doesn't mean solved",
        text: "Theft is the most common crime (113,827 incidents), yet only about 1 in 11 ends in an arrest. Narcotics cases end in an arrest 96% of the time. Friday is the busiest day, and 35% of incidents happen on streets, another 35% in homes." },
      { tag: "04 / Honesty", title: "Flag what the data can't tell you",
        text: "2024 and 2026 are partial years, so year-over-year compares incidents per day. Times logged as 00:00 inflate midnight. The loss column is simulated. All three are flagged in the workbook." }
    ]
  },

  /* ---------- Education & certifications ----------
     logo: optional image path; if the file is missing, the short "mono" text shows instead */
  education: [
    { when: "Sep 2026 - Apr 2027", title: "Data Analytics, Graduate Certificate", where: "Niagara College · Niagara Falls, ON", inProgress: true,
      logo: "images/logos/niagara-college.png", logoShape: "round", mono: "NC" },
    { when: "2019 - 2021", title: "Programmer Analyst, Post-Graduate Diploma", where: "Herzing College · Montréal, QC",
      logo: "images/logos/herzing-college.png", mono: "HC" },
    { when: "2014 - 2019", title: "B.E. Computer Engineering", where: "Gujarat Technological University · India",
      logo: "images/logos/gtu.png", mono: "GTU" }
  ],
  certifications: [
    { when: "Target Jan 2027", title: "PL-300: Power BI Data Analyst", where: "Microsoft", inProgress: true, mono: "MS" },
    { when: "Nov 2026", title: "Data Analytics Essentials", where: "Cisco Networking Academy", mono: "CI" },
    { when: "Apr 2026", title: "Data Fundamentals", where: "IBM", mono: "IBM" }
  ],

  /* ---------- When I'm offline (3 photos per string) ---------- */
  offline: [
    { img: "images/offline/pottery.jpg",   place: "Niagara Falls, ON",     caption: "Pottery night: having fun creating my “Stay Beer'd” mug." },
    { img: "images/offline/canoe.jpg",     place: "Near Shawinigan, QC",   caption: "Paddling Québec's lakes. No Wi-Fi, no dashboards." },
    { img: "images/offline/quebec.jpg",    place: "Montmorency Falls, QC", caption: "Bonjour, Québec! Chasing waterfalls." },
    { img: "images/offline/camping.jpg",   place: "Jacques-Cartier, QC",   caption: "Fall camping, string lights and all." },
    { img: "images/offline/butterfly.jpg", place: "Niagara Parks, ON",     caption: "Butterfly Conservatory: patience is a data skill too. Eventually, the butterfly lands." },
    { img: "images/offline/boat.jpg",      place: "Saona Island, DR",      caption: "Somewhere warm, far away from Canadian winter." }
  ],

  /* ---------- Contact ---------- */
  contact: {
    line1: "Got numbers that",
    line2: "don't add up?",
    text: "Hiring, collaborating, or just curious? Let's have a chat."
  }
};
