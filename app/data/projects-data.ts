export interface ProjectData {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  category: "Robotics & Hardware" | "Blockchain" | "AI/ML" | "Systems & Tools" | "Cybersecurity & IoT";
  thumbnail: string;
  summary: string;
  description: string;
  techStack: string[];
  highlights: string[];
  themeColor: string;
  githubUrl?: string;
  liveUrl?: string;
}

export const projectsData: ProjectData[] = [
  {
    id: "1",
    slug: "chaser",
    title: "Chaser",
    tagline: "Autonomous Object Chasing Robotic System",
    category: "Robotics & Hardware",
    thumbnail: "/projects/chaser.png",
    summary: "A robotic system engineered to autonomously detect and pursue moving targets using OpenCV computer vision and embedded sensor tracking.",
    description: `As part of a group project, we developed an Object Chasing Machine, a robotic system designed to autonomously detect and follow a moving object using computer vision and sensor-based tracking techniques. The project combined Raspberry Pi for image processing and Arduino for motor control, enabling real-time tracking and movement.

Our team implemented OpenCV with Raspberry Pi's Camera Module to process live video feeds and detect objects based on color and shape recognition. The Raspberry Pi analyzed the object's position and communicated movement commands to the Arduino via serial communication (UART). The Arduino then controlled the motors through an L298N Motor Driver, allowing the robot to move in the correct direction.

To enhance functionality, we integrated an ultrasonic sensor for obstacle detection and avoidance, ensuring smooth navigation. This project introduced us to robotics, embedded systems, and real-time image processing, strengthening our skills in Python, C++, OpenCV, and microcontroller programming.

Through this collaborative effort, I gained valuable experience in teamwork, problem-solving, and hardware-software integration, making it a significant learning experience in the field of embedded systems and automation.`,
    techStack: ["OpenCV", "Python", "Raspberry Pi", "Arduino", "C++", "UART", "L298N Motor Driver", "Ultrasonic Sensors"],
    highlights: [
      "Real-time object detection using OpenCV & Raspberry Pi Camera",
      "UART serial communication between Raspberry Pi and Arduino",
      "L298N Motor Driver integration for omni-directional movement",
      "Obstacle detection and avoidance via ultrasonic telemetry"
    ],
    themeColor: "#4285F4"
  },
  {
    id: "2",
    slug: "vittasutra",
    title: "VittaSutra",
    tagline: "Blockchain-Powered Government Spending Transparency",
    category: "Blockchain",
    thumbnail: "/projects/vittasutra.png",
    summary: "An immutable, bilingual expenditure ledger on the Ethereum blockchain that solves public fund corruption and provides civic transparency.",
    description: `VittaSutra: Solving Government Transparency Issues

Problems Addressed:
• Lack of Financial Transparency: Traditional government spending systems operate in silos with limited public visibility into fund allocation and utilization.
• Corruption Vulnerabilities: Opaque financial systems create opportunities for misappropriation and diversion of public funds.
• Limited Accountability: Without transparent tracking, officials can avoid responsibility for project failures or delays.
• Trust Deficit: Citizens remain skeptical about government claims regarding development initiatives when they cannot verify expenditures.

Our Solution:
VittaSutra leverages blockchain technology to create an immutable ledger of all government expenditures. The platform:
1. Records every transaction on the Ethereum blockchain, making records tamper-proof.
2. Provides bilingual (Hindi/English) interfaces for broad accessibility across demographics.
3. Allows citizens to track project progress, allocated budgets, and actual spending.
4. Enables officials to securely document expenditures with cryptographic verification.
5. Includes mechanisms for citizens to report discrepancies or file verified complaints.
6. Automatically tracks fund utilization rates and flags unusual transaction patterns.

By making financial data public and immutable, VittaSutra significantly reduces corruption opportunities while building citizen trust through verified transparency.`,
    techStack: ["Ethereum", "Solidity", "Smart Contracts", "Web3.js", "Next.js", "Cryptographic Verification", "i18n (Hindi/English)"],
    highlights: [
      "Tamper-proof immutable expenditure ledger on Ethereum",
      "Bilingual accessible interface (Hindi / English)",
      "Automated fund utilization analytics & anomaly detection",
      "Citizen grievance & discrepancy verification mechanism"
    ],
    themeColor: "#EA4335"
  },
  {
    id: "3",
    slug: "optimal-power-flow",
    title: "Optimal Power Flow",
    tagline: "Unsupervised Graph Neural Networks for Grid Optimization",
    category: "AI/ML",
    thumbnail: "/projects/optimal-power-flow.jpeg",
    summary: "Solving complex electrical grid Optimal Power Flow constraints in near real-time using unsupervised Graph Neural Networks (GNNs).",
    description: `Our project focuses on solving the Optimal Power Flow (OPF) problem using Graph Neural Networks (GNNs) in an unsupervised manner.

The model learns to minimize electrical generation costs and voltage deviations while strictly respecting transmission grid physical constraints. Compared to traditional iterative non-linear optimization methods that suffer from computational bottlenecks during peak loads, our GNN architecture achieves near real-time, highly scalable, and cost-effective dispatch solutions suitable for modern smart grids with intermittent renewable energy inputs.`,
    techStack: ["PyTorch Geometric", "Graph Neural Networks (GNNs)", "Python", "Unsupervised Learning", "Power Systems Analysis", "NumPy / SciPy"],
    highlights: [
      "Unsupervised training minimizing generation cost without labeled optimal points",
      "Strict physical grid constraints enforcement (voltage & thermal limits)",
      "Near real-time inference compared to legacy non-linear solvers",
      "Scales seamlessly to large-scale transmission topologies"
    ],
    themeColor: "#FBBC05"
  },
  {
    id: "4",
    slug: "nextos",
    title: "NextOS",
    tagline: "Graphical Arch Linux Customizer & Bootable ISO Builder",
    category: "Systems & Tools",
    thumbnail: "/projects/next-os.jpeg",
    summary: "An intuitive graphical wizard that packages bespoke Arch Linux configurations into personalized, bootable installation ISOs.",
    description: `NextOS is a powerful yet simple graphical tool that empowers you to craft your perfect Arch Linux operating system.

Through an intuitive step-by-step wizard, you can visually select your preferred desktop environment, essential applications, drivers, and custom system configurations without ever touching a command line. NextOS then builds and packages your unique configuration into a personalized, bootable ISO image, giving you a bespoke Arch Linux experience that’s ready to install right from the start.

It delivers all the legendary power, flexibility, and bleeding-edge packages of Arch Linux, with none of the installation complexity.`,
    techStack: ["Arch Linux", "Bash / Shell", "Linux Kernel", "ISO Packaging (Archiso)", "Systemd", "GUI Wizard", "Desktop Environments (GNOME/KDE/Hyprland)"],
    highlights: [
      "No-command-line step-by-step OS configuration wizard",
      "Automated dependency resolution and desktop environment bundling",
      "Custom bootable ISO compilation pipeline",
      "Personalized default configurations, themes, and pre-installed toolsets"
    ],
    themeColor: "#34A853"
  },
  {
    id: "5",
    slug: "prism-ai",
    title: "PRISM.ai",
    tagline: "Product Route Intelligence & Supply Mapping with Gemini Agents",
    category: "AI/ML",
    thumbnail: "/projects/prism-ai.jpeg",
    summary: "An enterprise supply chain intelligence platform combining real-time digital twins with autonomous multi-agent AI for disruption simulation.",
    description: `PRISM.ai – Product Route Intelligence and Supply Mapping is an AI-powered supply chain intelligence platform designed to help businesses identify, predict, and respond to supply chain disruptions before they cause significant impact.

The platform combines a real-time digital twin of the supply chain with autonomous AI agents, allowing users to visualize suppliers, factories, warehouses, distributors, retailers, and their transportation routes in an interactive environment.

Built using Google Gemini 2.5 Flash and Google Agentic Development Kit (ADK), PRISM.ai uses a multi-agent architecture where specialized AI agents handle intelligence gathering, forecasting, disruption scenarios, impact assessment, strategy planning, route optimization, and execution tracking. Autonomous agents continuously monitor global news and weather conditions, correlate emerging threats with specific supply-chain nodes, and generate relevant alerts and risk assessments.

The platform also features a chaos and simulation engine that allows users to model events such as port closures, supplier failures, natural disasters, price spikes, and transportation disruptions. Users can observe cascading failures across the supply-chain network and evaluate AI-generated mitigation strategies before implementing them in the real world.

PRISM.ai further provides a centralized News Room and analytics dashboard for monitoring geopolitical threats, weather events, live supply-chain news, risk scores, notifications, and historical activity. Its persistent memory and trend-analysis capabilities allow the system to compare current risks with historical disruptions and identify recurring vulnerabilities over time.

The application is built with Next.js, TypeScript, Google ADK, Gemini, Supabase, React Flow, Leaflet, Recharts, D3.js, CopilotKit, Mem0, and Docker, and is deployed using Google Cloud Run for scalable production infrastructure.`,
    techStack: ["Google Gemini 2.5 Flash", "Google ADK", "Next.js", "TypeScript", "Supabase", "React Flow", "Leaflet", "Recharts", "D3.js", "Docker", "Google Cloud Run"],
    highlights: [
      "Autonomous Multi-Agent architecture using Google ADK & Gemini 2.5 Flash",
      "Interactive Digital Twin visualizing end-to-end global supply networks",
      "Chaos & Disruption simulation engine modeling port closures & climate threats",
      "Live News Room with persistent memory & automated mitigation strategies"
    ],
    themeColor: "#4285F4"
  },
  {
    id: "6",
    slug: "conservation-geofencing",
    title: "Conservation Geofencing",
    tagline: "Virtual Boundaries & GPS Telemetry for Wildlife Protection",
    category: "Cybersecurity & IoT",
    thumbnail: "/projects/geofencing.png",
    summary: "A non-physical, technology-driven wildlife monitoring platform utilizing virtual fences, GPS telemetry, and stimulus-based boundary deterrence.",
    description: `Conservation Geofencing System is a real-time wildlife monitoring and protection platform designed to create virtual fences around protected or sensitive areas and monitor animal movement using GPS telemetry.

Instead of relying on physical barriers that disrupt natural migration and require expensive maintenance, the system creates configurable geofenced zones on an interactive map and continuously tracks animals to determine whether they are safely inside the designated area or approaching/crossing its boundary.

When an animal moves toward or beyond a virtual fence, the system detects the boundary transition in real time and generates an appropriate response. The project explores the use of stimulus-based mechanisms, such as audio or haptic feedback, to discourage animals from approaching restricted boundaries and guide them back toward safe zones.

The backend is designed to communicate with future ESP32, GPS, and LoRa-enabled collars, allowing these stimuli to be triggered automatically based on the animal's location.

The platform also includes a live operations dashboard for creating geofences, viewing animal locations, monitoring telemetry, simulating movement routes, and observing boundary events in real time. This provides a foundation for a non-physical, technology-driven approach to wildlife conservation and human-wildlife conflict mitigation.`,
    techStack: ["ESP32", "LoRa Telemetry", "GPS Modules", "Interactive GIS Maps", "Real-Time Telemetry", "Embedded C++", "Next.js Dashboard", "Stimulus Control"],
    highlights: [
      "Virtual boundary polygon creation on live interactive GIS map",
      "Real-time GPS telemetry tracking & boundary transition detection",
      "Stimulus-based deterrent mechanism (audio/haptic) for safe return",
      "Long-range low-power LoRa & ESP32 communication architecture"
    ],
    themeColor: "#34A853"
  }
];

export interface DomainInfo {
  id: string;
  domain: string;
  iconType: "globe" | "smartphone" | "brain" | "blocks" | "palette" | "design" | "code" | "megaphone" | "shield" | "video";
  color: string;
  accentColor: string;
  tagline: string;
  desc: string;
  skills: string[];
}

export const domainsData: DomainInfo[] = [
  {
    id: "web-dev",
    domain: "Web Development",
    iconType: "globe",
    color: "border-[#4285F4]",
    accentColor: "#4285F4",
    tagline: "High-Performance Full-Stack Web Ecosystems",
    desc: "Building scalable, accessible, and ultra-fast web architectures using Next.js, React, TypeScript, server actions, and cloud microservices.",
    skills: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "REST / GraphQL", "SSR / ISR"]
  },
  {
    id: "app-dev",
    domain: "App Development",
    iconType: "smartphone",
    color: "border-[#EA4335]",
    accentColor: "#EA4335",
    tagline: "Cross-Platform Mobile Engineering",
    desc: "Crafting fluid, native-feel mobile applications with Flutter, React Native, Kotlin, and Firebase for Android and iOS devices.",
    skills: ["Flutter", "Dart", "React Native", "Firebase", "Android SDK", "State Management", "Offline Sync"]
  },
  {
    id: "ai-ml",
    domain: "AI / ML",
    iconType: "brain",
    color: "border-[#FBBC05]",
    accentColor: "#FBBC05",
    tagline: "Intelligent Agentic Systems & Deep Learning",
    desc: "Designing neural networks, computer vision pipelines, multi-agent frameworks with Google Gemini ADK, and graph machine learning models.",
    skills: ["PyTorch", "TensorFlow", "Google Gemini ADK", "LLMs & RAG", "Computer Vision", "GNNs", "LangChain"]
  },
  {
    id: "blockchain",
    domain: "Blockchain",
    iconType: "blocks",
    color: "border-[#34A853]",
    accentColor: "#34A853",
    tagline: "Decentralized Protocols & Smart Contracts",
    desc: "Developing verifiable Web3 protocols, Ethereum smart contracts, and dApps for transparent civic governance and asset tracking.",
    skills: ["Ethereum", "Solidity", "Smart Contracts", "Web3.js / Ethers", "DeFi", "Hardhat", "Zero Knowledge"]
  },
  {
    id: "ui-ux",
    domain: "UI / UX",
    iconType: "palette",
    color: "border-[#4285F4]",
    accentColor: "#4285F4",
    tagline: "Human-Centered Product Design",
    desc: "Transforming complex logic into intuitive interfaces through user research, Figma design systems, wireframing, and usability testing.",
    skills: ["Figma", "Design Systems", "User Research", "Wireframing", "Micro-Interactions", "Accessibility (a11y)"]
  },
  {
    id: "design",
    domain: "Design",
    iconType: "design",
    color: "border-[#FBBC05]",
    accentColor: "#FBBC05",
    tagline: "Visual Identity, Graphic & 3D Brand Design",
    desc: "Creating striking visual assets, 3D renders, event identities, posters, banners, vectors, and creative marketing collateral.",
    skills: ["Adobe Photoshop", "Illustrator", "Blender 3D", "Brand Identity", "Typography", "Vector Art"]
  },
  {
    id: "dsa",
    domain: "DSA",
    iconType: "code",
    color: "border-[#EA4335]",
    accentColor: "#EA4335",
    tagline: "Algorithms & Competitive Programming",
    desc: "Honing algorithmic mastery, graph algorithms, dynamic programming, and computational efficiency for premier coding arenas.",
    skills: ["C++", "Competitive Programming", "Graph Theory", "Dynamic Programming", "Trees & Heaps", "Codeforces / LeetCode"]
  },
  {
    id: "pr-media",
    domain: "PR & Media",
    iconType: "megaphone",
    color: "border-[#4285F4]",
    accentColor: "#4285F4",
    tagline: "Community Outreach & Brand Storytelling",
    desc: "Leading GDG chapter brand advocacy, technical writing, public relations, sponsorship relations, and developer community engagement.",
    skills: ["Brand Strategy", "Technical Writing", "Public Relations", "Event Management", "Community Growth", "Podcasts"]
  },
  {
    id: "cybersecurity",
    domain: "Cybersecurity",
    iconType: "shield",
    color: "border-[#34A853]",
    accentColor: "#34A853",
    tagline: "Threat Intelligence, Defense & CTF",
    desc: "Safeguarding digital infrastructure through vulnerability audits, penetration testing, cryptography, binary analysis, and Capture The Flag competitions.",
    skills: ["CTF (Capture The Flag)", "Network Defense", "Cryptography", "Reverse Engineering", "Web Exploitation", "Pen Testing"]
  },
  {
    id: "video-editing",
    domain: "Video Editing",
    iconType: "video",
    color: "border-[#EA4335]",
    accentColor: "#EA4335",
    tagline: "Motion Graphics, Cinematic VFX & Post-Production",
    desc: "Crafting captivating chapter trailers, event aftermovies, developer tutorials, 3D motion graphics, and high-impact visual narratives.",
    skills: ["Adobe Premiere Pro", "After Effects", "DaVinci Resolve", "Color Grading", "Motion Graphics", "Sound Design", "3D VFX"]
  }
];
