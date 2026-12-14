/**
 * Central portfolio configuration for Abhimannyu V A.
 * Edit personal details, skills, projects, certifications, and links here.
 */
window.PORTFOLIO_DATA = {
  personal: {
    name: "Abhimannyu V A",
    initials: "AVA",
    handle: "abhimannyuva",
    location: "Wayanad, Kerala, India",
    title: "Aspiring Cybersecurity & SOC Analyst",
    animatedTitles: [
      "Aspiring Cybersecurity & SOC Analyst",
      "SOC Operations & Log Analysis Learner",
      "Vulnerability Assessment & Pentesting Lab Practitioner",
      "BCA Graduate · Offenso Hackers Academy",
    ],
    headline:
      "Exploring Threats. Understanding Vulnerabilities. Building Digital Resilience.",
    heroIntro:
      "Fresher with a Bachelor of Computer Applications (BCA) from Bangalore University and practical cybersecurity training at Offenso Hackers Academy. Focused on building real-world capability across SOC monitoring, log analysis, vulnerability assessment, and hands-on security testing.",
    availabilityStatus: "Open to Entry-Level SOC & Cybersecurity Opportunities",
    educationShort: "BCA · Izee Business School, Bangalore University (2025)",
    trainingShort: "OCSP · Offenso Hackers Academy, Kochi",
    languages: ["English", "Malayalam"],
  },

  links: {
    linkedin: "https://www.linkedin.com/in/abhimannyuva",
    github: "https://github.com/Abhimanyu-va",
    githubPlaceholderLabel: "Code, security labs & repositories",
    email: "abhimanyuva1234@gmail.com",
    emailPlaceholder: "your.email@example.com (Placeholder)",
    resumeUrl: "./assets/resume/Abhimannyu_VA_Resume.pdf",
    resumeUnavailableNote:
      "Resume PDF not yet uploaded — add your PDF to assets/resume/ and set links.resumeUrl in js/portfolio-data.js.",
  },

  about: {
    heading:
      "Grounded in computer applications. Driven by defensive and offensive curiosity.",
    paragraphs: [
      "I am a Computer Applications graduate (BCA, Bangalore University) from Wayanad, Kerala, currently building my foundation as an aspiring Cybersecurity and SOC Analyst. My interest in security started with wanting to understand not just how software is built, but how systems fail, leave traces, and get defended in practice.",
      "Through structured training at Offenso Hackers Academy and dedicated lab environments, I have worked hands-on with security monitoring in Splunk, network traffic inspection, Active Directory assessment techniques, web and Android vulnerability testing, and embedded CTF troubleshooting.",
      "As a fresher, I value honesty about where I am in my journey: I do not claim enterprise work history I have not yet lived. Instead, I bring disciplined analytical thinking, clear technical documentation habits, and genuine enthusiasm to contribute to a Security Operations Center or junior security engineering team.",
    ],
    principles: [
      {
        title: "Evidence Over Assumptions",
        detail:
          "Validating alerts, log timestamps, and packet captures methodically before drawing conclusions.",
      },
      {
        title: "Attacker & Defender Perspective",
        detail:
          "Practising offensive lab techniques to better recognise what malicious behaviour looks like in telemetry.",
      },
      {
        title: "Clear Documentation",
        detail:
          "Writing reproducible steps, impact explanations, and practical remediation notes for every lab.",
      },
    ],
  },

  careerInterests: [
    {
      title: "SOC Operations",
      description:
        "Alert triage, log correlation, baseline anomaly spotting, and structured incident escalation workflows.",
    },
    {
      title: "Threat Detection",
      description:
        "Writing and refining Splunk SPL searches to surface brute-force patterns, suspicious auth events, and web probes.",
    },
    {
      title: "Vulnerability Assessment",
      description:
        "Enumerating exposed services, reviewing misconfigurations, and prioritizing remediation clearly.",
    },
    {
      title: "Penetration Testing",
      description:
        "Controlled assessment across web apps, Active Directory environments, and mobile packages.",
    },
    {
      title: "Cybersecurity Foundations",
      description:
        "Continuous growth across Linux/Windows internals, networking protocols, and defensive hardening.",
    },
  ],

  skillCategories: [
    {
      id: "cybersecurity",
      title: "Cybersecurity",
      subtitle:
        "Core defensive, analytical, and assessment domains practiced in training labs",
      accent: "emerald",
      span: "half",
      items: [
        {
          name: "Network Security",
          proficiency: "Foundational & Lab Practice",
          context: "TCP/IP, port & service enumeration, traffic inspection",
        },
        {
          name: "Vulnerability Assessment",
          proficiency: "Hands-on Lab Experience",
          context: "Service discovery, misconfiguration review, risk notes",
        },
        {
          name: "Web Application Security",
          proficiency: "Hands-on Lab Experience",
          context: "OWASP Top 10 concepts: SQLi, XSS, IDOR, CSRF, traversal",
        },
        {
          name: "Active Directory Security",
          proficiency: "Hands-on Lab Experience",
          context: "Domain enumeration, ACL review, privilege paths",
        },
        {
          name: "Android Application Security",
          proficiency: "Training Lab Practice",
          context: "DIVA lab: insecure storage, hardcoded secrets, config checks",
        },
        {
          name: "SIEM and Log Analysis",
          proficiency: "Hands-on Lab Experience",
          context: "Splunk SPL queries, auth failure & web attack triage",
        },
        {
          name: "Digital Forensics Fundamentals",
          proficiency: "Foundational Knowledge",
          context: "Artifact concepts, log timelines, evidence preservation basics",
        },
      ],
    },
    {
      id: "tools",
      title: "Security Tools",
      subtitle:
        "Practical command-line and GUI toolsets used in controlled environments",
      accent: "blue",
      span: "half",
      items: [
        {
          name: "Nmap",
          proficiency: "Working Lab Knowledge",
          context: "Host discovery, service/version fingerprinting, NSE scripts",
        },
        {
          name: "Burp Suite",
          proficiency: "Working Lab Knowledge",
          context: "HTTP proxy interception, Repeater testing, request tampering",
        },
        {
          name: "Splunk",
          proficiency: "Working Lab Knowledge",
          context: "SPL search queries, log filtering, basic alert investigation",
        },
        {
          name: "Wireshark",
          proficiency: "Working Lab Knowledge",
          context: "Packet capture inspection, protocol filtering, stream following",
        },
        {
          name: "Metasploit",
          proficiency: "Foundational Lab Usage",
          context: "Controlled lab module validation and post-check workflows",
        },
        {
          name: "BloodHound",
          proficiency: "Foundational Lab Usage",
          context: "Mapping Active Directory permissions & attack paths in labs",
        },
        {
          name: "Impacket",
          proficiency: "Foundational Lab Usage",
          context: "Protocol interaction & AD lab enumeration exercises",
        },
        {
          name: "NetExec",
          proficiency: "Foundational Lab Usage",
          context: "SMB/WinRM enumeration & credential checks in AD labs",
        },
        {
          name: "Kali Linux",
          proficiency: "Comfortable Daily Lab Use",
          context: "Primary security testing distribution and CLI workflows",
        },
      ],
    },
    {
      id: "programming",
      title: "Programming & Development",
      subtitle:
        "Languages applied to scripting, academic software, and web fundamentals",
      accent: "emerald",
      span: "third",
      items: [
        {
          name: "Python",
          proficiency: "Academic & Scripting Use",
          context: "ML spam classifier project, Streamlit UI, basic automation",
        },
        {
          name: "SQL",
          proficiency: "Academic & Security Context",
          context: "Relational querying and understanding SQL injection mechanics",
        },
        {
          name: "HTML",
          proficiency: "Working Knowledge",
          context: "Web structure analysis & frontend markup",
        },
        {
          name: "CSS",
          proficiency: "Working Knowledge",
          context: "Responsive layout styling & UI fundamentals",
        },
      ],
    },
    {
      id: "analytics",
      title: "Data Analytics",
      subtitle: "Analytical reporting and introductory applied machine learning",
      accent: "blue",
      span: "third",
      items: [
        {
          name: "Power BI",
          proficiency: "Foundational Knowledge",
          context: "Data visualization and structured metric reporting",
        },
        {
          name: "Machine Learning Fundamentals",
          proficiency: "Academic Project Experience",
          context: "Text classification pipeline for academic spam detection",
        },
      ],
    },
    {
      id: "os",
      title: "Operating Systems",
      subtitle: "System environments administered and examined during labs",
      accent: "emerald",
      span: "third",
      items: [
        {
          name: "Linux",
          proficiency: "Comfortable Working Knowledge",
          context: "CLI navigation, permissions, logs, services, Kali/Ubuntu",
        },
        {
          name: "Windows",
          proficiency: "Comfortable Working Knowledge",
          context: "Event logs, filesystem structure, local security settings",
        },
        {
          name: "Windows Server",
          proficiency: "Lab Administration Basics",
          context: "Active Directory Domain Services & group policy lab setups",
        },
      ],
    },
  ],

  projectCategories: [
    "All",
    "Red Team & AD",
    "Blue Team & SOC",
    "Web AppSec",
    "Mobile & AppSec",
    "Data & ML",
    "Hardware & CTF",
  ],

  projects: [
    {
      slug: "active-directory-penetration-testing",
      title: "Active Directory Penetration Testing",
      shortTitle: "Active Directory Lab Assessment",
      category: "Red Team & AD",
      environment: "Authorised Training Lab Environment",
      summary:
        "Conducted an authorised Active Directory lab assessment involving domain enumeration, authentication weaknesses, excessive permissions, privilege escalation and security misconfigurations. Documented findings and remediation recommendations.",
      overview:
        "In an isolated, authorised Windows Server Active Directory lab environment, I performed a structured internal security assessment to understand how misconfigured identity permissions and weak authentication practices expose domain assets.",
      objective:
        "Identify identity misconfigurations, excessive ACL privileges, and authentication weaknesses across domain-joined hosts, then translate technical findings into clear defensive hardening guidance.",
      tools: [
        "BloodHound",
        "Impacket",
        "NetExec",
        "Nmap",
        "Kali Linux",
        "Windows Server",
      ],
      methodology: [
        "Performed initial host and service discovery across the lab subnet to identify Domain Controllers and member workstations.",
        "Collected domain object relationships, group memberships, and ACL metadata for graph-based path analysis.",
        "Reviewed authentication configurations and service account exposures within the authorised lab boundary.",
        "Validated privilege escalation paths caused by over-permissioned groups and misconfigured delegation/ACL settings.",
        "Compiled a structured assessment note pairing each observed weakness with practical remediation steps.",
      ],
      keyFindings: [
        "Excessive group and object-level permissions created unintended privilege escalation chains toward higher-tier domain roles.",
        "Authentication hygiene gaps and legacy configuration defaults increased lateral movement exposure in the lab.",
        "Lack of least-privilege separation made administrative boundaries easier to cross once an initial foothold existed.",
      ],
      skillsDemonstrated: [
        "Active Directory enumeration & ACL relationship analysis",
        "Privilege escalation path tracing",
        "Remediation-oriented technical documentation",
      ],
      lessonsLearned: [
        "Visualizing AD relationships with BloodHound reveals indirect permission paths that manual checks easily miss.",
        "Securing Active Directory relies as much on regular ACL hygiene and tiering as on patching individual hosts.",
      ],
      screenshots: [
        {
          id: "ad-graph",
          title: "Domain Permission Graph (Placeholder)",
          caption:
            "Sanitized BloodHound privilege path view from the authorised lab.",
          src: null,
          placeholderNote:
            "Add sanitized BloodHound lab screenshot to assets/projects/ad-graph.png",
        },
        {
          id: "ad-enum",
          title: "Service Enumeration Notes (Placeholder)",
          caption:
            "Controlled lab terminal output summarizing domain service checks.",
          src: null,
          placeholderNote:
            "Add sanitized enumeration screenshot to assets/projects/ad-enum.png",
        },
      ],
      githubUrl: null,
      reportUrl: null,
      accent: "emerald",
    },
    {
      slug: "soc-and-splunk-log-analysis",
      title: "SOC and Splunk Log Analysis",
      shortTitle: "SOC & Splunk Log Analysis",
      category: "Blue Team & SOC",
      environment: "SOC Monitoring & SIEM Practice Lab",
      summary:
        "Practised security log monitoring, suspicious activity detection, authentication failure analysis and web attack identification using Splunk and SPL queries.",
      overview:
        "A defensive monitoring practice initiative focused on using Splunk to ingest, filter, and investigate security telemetry—bridging the gap between raw event logs and actionable SOC triage.",
      objective:
        "Develop practical familiarity with Splunk Search Processing Language (SPL) to spot authentication anomalies, brute-force attempts, and web application attack signatures.",
      tools: [
        "Splunk",
        "SPL Queries",
        "Wireshark",
        "Linux Logs",
        "Windows Event Logs",
      ],
      methodology: [
        "Explored indexed log sources including authentication events, system logs, and web server access records.",
        "Authored SPL queries using stats, timechart, top, and filtering commands to establish normal vs. anomalous patterns.",
        "Investigated repeated authentication failures, unusual source IP spikes, and suspicious URI/payload patterns in HTTP logs.",
        "Correlated timeline events to distinguish noisy automated scanning from targeted suspicious activity.",
      ],
      keyFindings: [
        "Structured SPL aggregations quickly surface repeated failed login bursts and single-source scanning patterns.",
        "Inspecting HTTP status codes alongside URI query strings helps identify automated SQLi/XSS probing in web logs.",
        "Timestamp alignment across multiple log sources is essential when reconstructing a coherent incident timeline.",
      ],
      skillsDemonstrated: [
        "Splunk SPL query construction & event correlation",
        "Authentication failure & brute-force triage",
        "Web access log anomaly identification",
      ],
      lessonsLearned: [
        "Effective SOC analysis depends on asking clear investigative questions before writing a query.",
        "Knowing offensive request patterns directly improves the speed and accuracy of log triage.",
      ],
      screenshots: [
        {
          id: "splunk-search",
          title: "SPL Authentication Triage (Placeholder)",
          caption:
            "Splunk search query filtering failed login bursts across lab logs.",
          src: null,
          placeholderNote:
            "Add sanitized Splunk query screenshot to assets/projects/splunk-search.png",
        },
        {
          id: "splunk-web",
          title: "Web Log Attack Patterns (Placeholder)",
          caption:
            "HTTP access log analysis highlighting suspicious payload probes.",
          src: null,
          placeholderNote:
            "Add sanitized Splunk web log screenshot to assets/projects/splunk-web.png",
        },
      ],
      githubUrl: null,
      reportUrl: null,
      accent: "blue",
    },
    {
      slug: "web-application-penetration-testing",
      title: "Web Application Penetration Testing",
      shortTitle: "Web App Penetration Testing",
      category: "Web AppSec",
      environment: "Controlled Web Security Practice Labs",
      summary:
        "Completed practical security labs involving SQL injection, XSS, IDOR, CSRF, authentication weaknesses, path traversal and other common web vulnerabilities.",
      overview:
        "Hands-on offensive web security practice across dedicated training labs designed to build deep familiarity with how client-server trust boundaries fail and how developers remediate them.",
      objective:
        "Understand, safely reproduce, and document common web application vulnerabilities—from input validation flaws to broken access control—within controlled lab environments.",
      tools: ["Burp Suite", "Kali Linux", "SQL", "HTML", "Browser DevTools"],
      methodology: [
        "Mapped application endpoints, parameters, cookies, and authentication flows using Burp Suite proxy interception.",
        "Tested input handling paths manually using Burp Repeater for SQL injection, reflected/stored XSS, and path traversal.",
        "Evaluated authorization checks by manipulating object identifiers (IDOR) and testing state-changing requests for CSRF protections.",
        "Reviewed session handling and authentication error behavior for predictable weaknesses.",
      ],
      keyFindings: [
        "Lack of parameterized queries and weak server-side input handling enabled SQL injection and XSS test cases in lab targets.",
        "Missing object-level authorization checks allowed horizontal access via predictable resource IDs (IDOR).",
        "Absent anti-CSRF tokens and weak session validation created opportunities for unintended state-changing actions.",
      ],
      skillsDemonstrated: [
        "HTTP request/response analysis with Burp Suite",
        "Manual verification of OWASP-style vulnerability classes",
        "Understanding secure coding fixes (parameterization, output encoding, access checks)",
      ],
      lessonsLearned: [
        "Client-side checks never replace server-side authorization and validation.",
        "Manual testing with Burp Repeater builds far stronger intuition than relying blindly on automated scanners.",
      ],
      screenshots: [
        {
          id: "web-burp",
          title: "Burp Suite Repeater Testing (Placeholder)",
          caption:
            "Controlled lab HTTP request inspection and parameter testing.",
          src: null,
          placeholderNote:
            "Add sanitized Burp Suite lab screenshot to assets/projects/web-burp.png",
        },
      ],
      githubUrl: null,
      reportUrl: null,
      accent: "emerald",
    },
    {
      slug: "android-application-security-testing",
      title: "Android Application Security Testing",
      shortTitle: "Android Security (DIVA Lab)",
      category: "Mobile & AppSec",
      environment: "DIVA (Damn Insecure and Vulnerable App) Training Lab",
      summary:
        "Performed security testing in the DIVA Android training environment, identifying insecure data storage, application configuration weaknesses and hardcoded sensitive information.",
      overview:
        "Practical mobile application security exploration using the deliberately vulnerable DIVA Android application to learn how client-side mobile apps handle—and mishandle—local data and secrets.",
      objective:
        "Examine Android application storage mechanisms, logging behavior, configuration settings, and compiled code artifacts to uncover common mobile security flaws.",
      tools: ["DIVA Android Lab", "Linux", "Android Security Testing Basics"],
      methodology: [
        "Set up and exercised the DIVA training application in an isolated mobile testing environment.",
        "Checked local storage locations (shared preferences, SQLite, temporary files) for unencrypted sensitive entries.",
        "Reviewed application configuration attributes and debug/logging behavior exposed by test activities.",
        "Inspected application artifacts to locate hardcoded credentials and client-side secrets.",
      ],
      keyFindings: [
        "Sensitive test inputs were written in plaintext to local storage and system logs within the DIVA scenarios.",
        "Hardcoded keys/strings inside application code could be recovered during static inspection.",
        "Insecure configuration flags demonstrated how unintended component exposure occurs on Android.",
      ],
      skillsDemonstrated: [
        "Mobile local data storage security review",
        "Identifying hardcoded secrets in client artifacts",
        "Android app configuration weakness analysis",
      ],
      lessonsLearned: [
        "Secrets embedded in client-side mobile packages should always be treated as inspectable.",
        "Proper key storage, minimal logging, and secure configuration flags are critical baseline mobile controls.",
      ],
      screenshots: [
        {
          id: "android-diva",
          title: "DIVA Lab Assessment View (Placeholder)",
          caption:
            "Mobile security lab analysis of insecure local storage scenarios.",
          src: null,
          placeholderNote:
            "Add sanitized DIVA lab screenshot to assets/projects/android-diva.png",
        },
      ],
      githubUrl: null,
      reportUrl: null,
      accent: "blue",
    },
    {
      slug: "spam-detection-using-machine-learning",
      title: "Spam Detection Using Machine Learning",
      shortTitle: "Spam Detection Using ML",
      category: "Data & ML",
      environment: "Academic Capstone / BCA Project",
      summary:
        "Academic project focused on classifying messages as spam or legitimate using machine learning, Python and a Streamlit interface.",
      overview:
        "An academic software and applied machine learning project built during my BCA studies to automatically classify SMS/text messages as spam or legitimate (ham) through an interactive Streamlit web interface.",
      objective:
        "Design a clean text preprocessing and classification pipeline in Python and wrap it in a usable Streamlit interface so users can test messages in real time.",
      tools: [
        "Python",
        "Streamlit",
        "Machine Learning Fundamentals",
        "HTML/CSS",
      ],
      methodology: [
        "Prepared labeled message text data with normalization, tokenization, and stopword cleaning.",
        "Transformed text into numerical feature vectors suitable for supervised classification.",
        "Trained and evaluated a text classification model on split training/validation subsets.",
        "Built a lightweight Streamlit UI allowing live message input and instant classification feedback.",
      ],
      keyFindings: [
        "Consistent text preprocessing significantly reduces vocabulary noise in short-message classification.",
        "Packaging a model behind a clear Streamlit interface makes evaluation and demonstration straightforward.",
      ],
      skillsDemonstrated: [
        "Python scripting & text preprocessing pipelines",
        "Applied supervised ML classification fundamentals",
        "Interactive app prototyping with Streamlit",
      ],
      lessonsLearned: [
        "Understanding classification pipelines helps when thinking about phishing/spam filtering in security workflows.",
        "Clean data preparation matters just as much as the choice of classifier.",
      ],
      screenshots: [
        {
          id: "ml-streamlit",
          title: "Streamlit Classifier Interface (Placeholder)",
          caption:
            "Interactive Streamlit interface for testing spam vs. legitimate messages.",
          src: null,
          placeholderNote:
            "Add project UI screenshot to assets/projects/ml-streamlit.png",
        },
      ],
      githubUrl: null,
      reportUrl: null,
      accent: "emerald",
    },
    {
      slug: "hardware-ctf-esp8266-gateway",
      title: "Hardware CTF",
      shortTitle: "Hardware CTF (ESP8266)",
      category: "Hardware & CTF",
      environment: "Embedded / IoT Hardware CTF Challenge",
      summary:
        "Participated in a hardware security CTF involving an ESP8266-based smart home gateway and embedded device security analysis.",
      overview:
        "Hands-on Capture The Flag experience analyzing an ESP8266-based smart home gateway scenario, bridging traditional software security thinking with embedded hardware interfaces and firmware behavior.",
      objective:
        "Investigate the embedded gateway architecture, inspect exposed device behaviors/interfaces, and solve hardware-focused security challenges under CTF conditions.",
      tools: [
        "ESP8266 Smart Home Gateway",
        "Linux",
        "Wireshark",
        "Serial/Firmware Analysis Basics",
      ],
      methodology: [
        "Observed the ESP8266 gateway setup, network communications, and exposed interface points.",
        "Analyzed device traffic and embedded configuration behaviors to trace challenge clues.",
        "Applied structured problem-solving to uncover embedded secrets and verify challenge flags.",
      ],
      keyFindings: [
        "Embedded IoT devices often expose diagnostic interfaces, unencrypted local traffic, or hardcoded configuration artifacts.",
        "Hardware security requires combining network observation with an understanding of microcontroller constraints.",
      ],
      skillsDemonstrated: [
        "Embedded / IoT security curiosity & CTF troubleshooting",
        "Gateway communication & traffic observation",
        "Cross-domain analytical thinking under time constraints",
      ],
      lessonsLearned: [
        "IoT security starts at design time—secure provisioning and hardened interfaces are essential on constrained hardware.",
        "CTF challenges teach persistence when encountering unfamiliar architectures.",
      ],
      screenshots: [
        {
          id: "hw-ctf",
          title: "ESP8266 Gateway Analysis (Placeholder)",
          caption:
            "Hardware CTF challenge notes for the ESP8266 smart home gateway.",
          src: null,
          placeholderNote:
            "Add sanitized Hardware CTF photo/screenshot to assets/projects/hw-ctf.png",
        },
      ],
      githubUrl: null,
      reportUrl: null,
      accent: "blue",
    },
  ],

  timeline: [
    {
      id: "offenso",
      period: "July 2026 – Present",
      title: "OCSP — Cybersecurity Training",
      organization: "Offenso Hackers Academy",
      location: "Kochi, Kerala",
      type: "Training",
      description:
        "Practical training focused on network security, vulnerability assessment, Active Directory security, Splunk log analysis, web application testing, and Android security labs.",
      highlights: [
        "Active Directory lab assessment with BloodHound, Impacket, and NetExec",
        "SOC log monitoring and SPL search practice using Splunk",
        "Web vulnerability labs (SQLi, XSS, IDOR, CSRF, path traversal) via Burp Suite",
        "Android security testing in the DIVA training environment",
      ],
    },
    {
      id: "hardware-ctf",
      period: "Practical Challenge",
      title: "Hardware Security CTF Participation",
      organization: "ESP8266 Smart Home Gateway Challenge",
      location: "Hands-on CTF",
      type: "Hands-on Practice",
      description:
        "Participated in an embedded security CTF examining an ESP8266-based smart home gateway, practicing device-level investigation and network traffic inspection.",
      highlights: [
        "Embedded device security analysis on ESP8266 architecture",
        "Applied packet analysis and structured CTF problem-solving",
      ],
    },
    {
      id: "bca",
      period: "Graduated 2025",
      title: "Bachelor of Computer Applications (BCA)",
      organization: "Izee Business School · Bangalore University",
      location: "Bengaluru, India",
      type: "Education",
      description:
        "Built core computer science fundamentals across programming, relational databases, operating systems, networking concepts, and applied machine learning.",
      highlights: [
        "Completed academic Spam Detection Using Machine Learning project in Python & Streamlit",
        "Developed foundational skills in Python, SQL, HTML, CSS, and Power BI",
      ],
    },
  ],

  certifications: [
    {
      id: "cert-placeholder-1",
      title: "Certification Slot #1 (Editable Placeholder)",
      issuer: "e.g., CompTIA Security+ / Google Cybersecurity / ISC2 CC",
      status: "Placeholder — Add Completed Credential",
      note: "Replace this slot in js/portfolio-data.js once you complete and verify your credential.",
      credentialUrl: null,
    },
    {
      id: "cert-placeholder-2",
      title: "Certification Slot #2 (Editable Placeholder)",
      issuer: "e.g., Blue Team Level 1 (BTL1) / Splunk / TryHackMe / Hack The Box",
      status: "Target Learning Track",
      note: "No certifications are claimed prior to completion. Update status and verification URL when earned.",
      credentialUrl: null,
    },
  ],

  practicalLabs: [
    {
      id: "lab-ad",
      title: "Active Directory Assessment Lab",
      focus: "Identity & Windows Server",
      environment: "Isolated Windows Domain Lab",
      summary:
        "Domain enumeration, ACL permission mapping, authentication checks, and remediation documentation.",
      tools: ["BloodHound", "Impacket", "NetExec", "Windows Server"],
    },
    {
      id: "lab-soc",
      title: "Splunk SIEM & Threat Triage Lab",
      focus: "SOC Operations",
      environment: "Splunk Log Analysis Environment",
      summary:
        "Investigating failed authentication bursts, suspicious host events, and web attack probes via SPL.",
      tools: ["Splunk", "SPL", "Wireshark"],
    },
    {
      id: "lab-web",
      title: "Web Security Testing Labs",
      focus: "AppSec & OWASP",
      environment: "Controlled Vulnerable Web Apps",
      summary:
        "Manual testing for SQLi, XSS, IDOR, CSRF, authentication flaws, and path traversal.",
      tools: ["Burp Suite", "Kali Linux"],
    },
    {
      id: "lab-android",
      title: "DIVA Android Security Lab",
      focus: "Mobile Security",
      environment: "DIVA Training Environment",
      summary:
        "Analyzing insecure local storage, hardcoded secrets, and Android app configuration issues.",
      tools: ["DIVA", "Linux"],
    },
  ],
};
