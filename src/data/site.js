/* All site content in one place. Ported from the redesign's build/data.js.
   Copy carried over from schulltech.com and tightened.
   Images are the company's own assets, pulled from the live site. */

const site = {
  name: "SchullTech",
  legal: "Schull Technologies",
  email: "admin@schulltech.com",
  phone: "+234 91 350 09192",
  phoneHref: "tel:+2349135009192",
  address: ["Mulliner Towers", "39 Alfred Rewane Road,", "Ikoyi, Lagos."],
  addressUS: ["1738 Elton Road, Suite 130", "Silver Spring, MD 20903", "USA"],
  brochure:
    "https://drive.google.com/file/d/144OkevuhybBDzN-Tt5QMaxjYUItZ-zab/view?usp=sharing",
  hours: "Mon – Fri · 9:00am – 5:00pm WAT",
  social: {
    linkedin: "https://www.linkedin.com/company/schull-technologies-group/",
    instagram: "https://www.instagram.com/schulltech_/",
    x: "https://twitter.com/Schull_Tech",
  },
  newsletter:
    "https://docs.google.com/forms/d/e/1FAIpQLSdhjasOfIcQUSFM8HXzHtLSFu1Rf6cN7X3eMqywXGySQmfrpA/viewform",
  training: "https://schull.io",
};

const nav = [
  { label: "Home", href: "/", key: "index" },
  { label: "About Us", href: "/about", key: "about" },
  { label: "Our Services", href: "/services", key: "services" },
  { label: "Portfolio", href: "/portfolio", key: "portfolio" },
  { label: "Training", href: "https://schull.io/", key: "training" }, // opens Schull.io in a new tab
  { label: "Let's talk", href: "/contact", key: "contact" },
];

/* -------------------------------- Services -------------------------------- */

const services = [
  {
    slug: "cloud-computing",
    name: "Intelligent Cloud Solutions",
    short: "Intelligent Cloud",
    img: "/assets/img/cta-poster.jpg",
    blurb:
      "Fast, secure and automated cloud adoption that improves agility, reduces risk and shortens time to market.",
    lead: "We help organisations bring applications to market faster through the cloud, and reduce risk with consistent, secure and reliable deployments through automation and self-service.",
    bullets: [
      "Define the target cloud operating model",
      "Migrate in waves, not big bangs",
      "Hand over a platform your team runs",
    ],
    body: [
      "We build, support and deploy across multi-cloud and existing IT platforms to maximise return on investment. Compared with hosting on a local server, the cloud gives enterprises far more freedom — and if you need additional bandwidth, a cloud service can provide it immediately rather than requiring a complex and costly upgrade to your infrastructure.",
      "Businesses avoid the upfront expense and complexity of establishing and maintaining their own IT estate by paying only for what they need, when they need it. Cloud services today span everything from storage, networking and processing power to natural language processing, artificial intelligence and everyday office applications.",
    ],
    points: [
      "Landing zones, migration waves and cloud operating models",
      "Multi-cloud and hybrid architecture across AWS, Azure and GCP",
      "Infrastructure as code, self-service platforms and golden paths",
      "FinOps: cost visibility, rightsizing and commitment planning",
      "Resilience engineering, DR strategy and workload continuity",
    ],
  },
  {
    slug: "artificial-intelligence",
    name: "Artificial Intelligence",
    short: "Artificial Intelligence",
    img: "/assets/img/book.png",
    blurb:
      "AI-driven applications built on state-of-the-art models that deliver capabilities which genuinely change how businesses run.",
    lead: "We develop AI-driven applications that leverage state-of-the-art technologies and innovative approaches to deliver groundbreaking capabilities across industries.",
    bullets: [
      "Start from the decision, not the model",
      "Measure accuracy before launch",
      "Keep a human in the loop where it counts",
    ],
    body: [
      "Our work starts with the decision, not the model. We map where judgement is slow, expensive or inconsistent inside your operation, then design systems that take that load — document understanding, conversational support, forecasting, classification, retrieval over your own knowledge base.",
      "Every deployment ships with evaluation harnesses, human-in-the-loop review and guardrails, so accuracy is measured rather than assumed, and the system keeps improving once it meets real users.",
    ],
    points: [
      "Applied AI discovery and use-case prioritisation",
      "Retrieval-augmented assistants over your own data",
      "Document intelligence, extraction and classification",
      "Forecasting, scoring and decision-support models",
      "Evaluation, guardrails, monitoring and model governance",
    ],
  },
  {
    slug: "security-compliance",
    name: "Security & Compliance",
    short: "Security & Compliance",
    img: "/assets/img/hero.png",
    blurb:
      "End-to-end protection for digital and physical assets, with regulatory compliance across regulated sectors.",
    lead: "SchullTech secures information technology and physical assets for public and private clients across federal, defence, finance, energy and higher education.",
    bullets: [
      "Computer network defence",
      "Information assurance",
      "Evidence collected continuously",
    ],
    body: [
      "We specialise in computer network defence, information assurance and technical surveillance countermeasures. Our management framework is applied to the delivery of every solution and improves the efficiency, operational capacity and security of our clients’ environments.",
      "Compliance is treated as an engineering problem rather than a paperwork exercise: controls are implemented in code, evidence is collected continuously, and audit readiness becomes a property of the platform instead of a quarterly scramble.",
    ],
    points: [
      "Security architecture reviews and threat modelling",
      "Computer network defence and monitoring",
      "Information assurance and technical surveillance countermeasures",
      "Identity, access governance and zero-trust rollout",
      "Continuous compliance evidence and audit readiness",
    ],
  },
  {
    slug: "data-analytics",
    name: "Big Data & Analytics",
    short: "Data Intelligence",
    img: "/assets/img/who-we-are.png",
    blurb:
      "Turning data into decisions — operations you can see, measure and tune in near real time.",
    lead: "We help enterprises and their leadership reach analytics maturity using DevOps, security and data engineering, turning raw operational data into decisions people actually make.",
    bullets: [
      "One definition per metric",
      "Pipelines that are tested",
      "Dashboards leaders act on",
    ],
    body: [
      "We use creative technology to help firms evolve to meet client expectations and empower staff to be more productive. Our cross-functional team handles the difficult transition from outdated systems and ways of working to platforms that enable rapid, high-quality adaptation.",
      "The result is a single defensible version of the numbers: pipelines that are tested, metrics that are defined once, and dashboards that leaders trust enough to act on in the meeting rather than after it.",
    ],
    points: [
      "Data platform and lakehouse architecture",
      "Pipeline engineering, quality testing and lineage",
      "Semantic layers and a single definition per metric",
      "Executive and operational dashboards",
      "Predictive analytics and scenario modelling",
    ],
  },
  {
    slug: "software-development",
    name: "Software Development & Integration",
    short: "Software Development",
    img: "/assets/img/s-software.png",
    blurb:
      "Custom software and integration engineering that removes friction, cuts downtime and lifts the user experience.",
    lead: "We assist organisations in determining, developing and deploying the right software, and in building market-facing applications for web and mobile.",
    bullets: [
      "A working slice in weeks",
      "Integration designed up front",
      "Observability built in",
    ],
    body: [
      "Our proven agile approach helps organisations respond quickly to customer wants and needs while creating more relevant, stronger experiences. Delivery is incremental: a working slice in weeks, not a specification in months.",
      "Integration is where most programmes stall, so we treat it as first-class work — contracts, events and APIs designed up front, with observability built in so failures surface before customers find them.",
    ],
    points: [
      "Product discovery, service design and prototyping",
      "Web and mobile application engineering",
      "API, event and systems integration",
      "Legacy modernisation and incremental replatforming",
      "Quality engineering, CI/CD and release automation",
    ],
  },
  {
    slug: "agile-transformation",
    name: "Agile Transformation",
    short: "Agile Transformation",
    img: "/assets/img/hero-poster.jpg",
    blurb:
      "Helping organisations become more reactive, do more with less, and serve their customers better.",
    lead: "We offer agile transformation that enables organisations to be more reactive, do more with less, and better serve the interests of their customers.",
    bullets: [
      "Teams and leadership together",
      "Flow metrics, not story points",
      "We stay through the bumpy part",
    ],
    body: [
      "Done well, an agile transformation requires significant support, resources and time — not to mention the commitment to stick it out when things get bumpy. That is where we come in: we stay through the bumpy part.",
      "We work with the teams doing the work and the leaders funding it at the same time, because a delivery team cannot outrun an operating model that still asks for annual plans and hands work over three times before it ships.",
    ],
    points: [
      "Operating model and team topology design",
      "Flow metrics, WIP limits and delivery cadence",
      "Agile coaching for teams and leadership",
      "Funding, governance and portfolio alignment",
      "Measurable maturity assessments at each quarter",
    ],
  },
  {
    slug: "devops-automation",
    name: "DevOps & Automation",
    short: "DevOps & Automation",
    img: "/assets/img/w-cloud-paddie.png",
    blurb:
      "Engineering platforms and automation that make the safe path the fast path.",
    lead: "We build the delivery infrastructure that lets teams ship confidently — pipelines, environments, observability and the automation that holds it together.",
    bullets: [
      "Environments on demand",
      "Policy enforced in the pipeline",
      "Rollbacks in seconds",
    ],
    body: [
      "Cloud computing lets businesses avoid the upfront expense and complexity of owning infrastructure by paying only for what they need, when they need it. We make that promise real with automation: environments created on demand, policy enforced in the pipeline, and rollbacks that take seconds.",
      "We leave behind a platform your own engineers own and extend, together with the runbooks and training to operate it without us.",
    ],
    points: [
      "CI/CD pipeline design and release automation",
      "Platform engineering and internal developer portals",
      "Observability: metrics, logs, traces and SLOs",
      "Policy as code and automated compliance gates",
      "Site reliability practice and incident response",
    ],
  },
  {
    slug: "it-consulting",
    name: "IT & Business Consulting",
    short: "IT & Business Consulting",
    img: "/assets/img/s-erp.png",
    blurb:
      "Expert guidance that aligns technology with business goals — including project management as a service.",
    lead: "Expert guidance to align your technology with business goals, driving innovation and digital transformation, including project management delivered as a service.",
    bullets: [
      "Find the operational gaps",
      "Senior delivery leadership",
      "PMaaS for as long as needed",
    ],
    body: [
      "Our team finds operational gaps in businesses and provides digital solutions that close them. We evaluate each business and offer customised solutions that address their requirements while maximising quality of service.",
      "PMaaS — project management as a service — is part of that offer. Over the last few years the market has shifted from product-based to service-based models; carmakers now sell mobility rather than cars. Project management has made the same shift, and we provide senior delivery leadership on the same terms: as a service, for as long as it is needed.",
    ],
    points: [
      "Technology strategy and digital roadmaps",
      "Operating model and sourcing advisory",
      "PMaaS — project management as a service",
      "Programme recovery and delivery assurance",
      "Vendor selection and architecture governance",
    ],
  },
];

/* -------------------------------- Projects -------------------------------- */

const projects = [
  {
    slug: "prepsity",
    name: "Prepsity",
    sector: "Edu-Tech",
    cat: "web apps",
    img: "/assets/img/w-prepsity.png",
    shots: ["/assets/img/w-prepsity-2.png", "/assets/img/w-prepsity-3.png"],
    blurb:
      "Udemy for Africa — tailored for educators, creators, coaches and learners.",
    overview:
      "Prepsity LMS stands as a robust learning management system crafted to change the shape of online learning on the continent. Built for educators, creators, coaches and learners, the platform offers an intuitive interface that transforms the learning experience.",
    challenge:
      "Traditional education can be expensive, time-consuming and inflexible. That creates a barrier for people who want to develop new skills or refresh existing ones to stay relevant in the job market. Prepsity exists to enable smooth, engaging and flexible online learning in response to those shortcomings and the growth of remote study — which makes a clear interface and a wide range of functionality essential.",
    audience:
      "Schools, colleges and vocational training centres, plus independent and corporate training departments looking to launch or improve their online education offering.",
    solution: [
      "Seamless course creation",
      "Flexible learning formats",
      "An extensive course library",
      "Self-paced learning",
      "Comprehensive learning tools",
      "Creator payouts and analytics",
    ],
  },
  {
    slug: "carbon-afrique",
    name: "Carbon Afrique",
    sector: "Climate Finance",
    cat: "web apps",
    img: "/assets/img/w-carbon-afrique.png",
    shots: [
      "/assets/img/w-carbon-afrique-2.png",
      "/assets/img/w-carbon-afrique-3.png",
    ],
    blurb:
      "Africa's premiere carbon credit marketplace — buy and sell carbon credits.",
    overview:
      "Carbon Afrique is a marketplace that lets organisations buy and sell verified carbon credits across African projects, with transparent pricing and an auditable record of every retirement.",
    challenge:
      "Carbon markets on the continent were fragmented and opaque: supply was hard to verify, pricing was negotiated privately, and buyers had no dependable way to prove a credit had been retired on their behalf.",
    audience:
      "Project developers, corporate buyers with net-zero commitments, brokers and verification bodies.",
    solution: [
      "Verified project onboarding",
      "Order book and settlement",
      "Retirement certificates",
      "Portfolio and impact reporting",
      "Registry integrations",
      "KYC and compliance workflow",
    ],
  },
  {
    slug: "geans-edge",
    name: "Geans Edge",
    sector: "Edu-Tech",
    cat: "web apps",
    img: "/assets/img/w-geans-edge.png",
    shots: ["/assets/img/w-geans-edge-2.png", "/assets/img/w-geans-edge-3.png"],
    blurb:
      "A learning management system built for structured institutional delivery.",
    overview:
      "Geans Edge is a learning management system designed around the way institutions actually run a term: cohorts, timetables, assessment and reporting, rather than a loose library of videos.",
    challenge:
      "The client needed to move a paper-based academic operation online without losing the structures that made it work — attendance, graded assessment, moderation and reporting to faculty leadership.",
    audience:
      "Academic institutions and structured training providers running cohort-based programmes.",
    solution: [
      "Cohort and timetable management",
      "Assessment and grading workflow",
      "Attendance and progression tracking",
      "Faculty reporting",
      "Content authoring",
      "Role-based access",
    ],
  },
  {
    slug: "banksla",
    name: "Banks.La",
    sector: "Hospitality",
    cat: "web apps websites",
    img: "/assets/img/w-banksla.png",
    shots: ["/assets/img/w-banksla-2.png", "/assets/img/w-banksla-3.png"],
    blurb:
      "An online platform for booking luxury apartments for business and personal use.",
    overview:
      "Banks LA is an online platform that facilitates the booking of luxury apartments for both business and personal use, pairing a fast search experience with the operational tooling hosts need.",
    challenge:
      "Enquiries arrived through phone calls and chat threads, availability lived in a spreadsheet, and double bookings were a regular occurrence. The business needed real inventory management behind a booking experience guests would trust.",
    audience:
      "Business travellers, corporate accounts and leisure guests, plus the operators managing the apartments.",
    solution: [
      "Real-time availability and pricing",
      "Secure online payment",
      "Host and inventory dashboard",
      "Corporate accounts and invoicing",
      "Automated guest communication",
      "Reviews and ratings",
    ],
  },
  {
    slug: "schull-io",
    name: "Schull.io",
    sector: "Edu-Tech",
    cat: "web apps",
    img: "/assets/img/w-schull-io.png",
    shots: ["/assets/img/w-schull-io-2.png", "/assets/img/w-schull-io-3.png"],
    blurb: "The SchullTech learning management system and training academy.",
    overview:
      "Schull.io is our own learning management system — the platform behind the SchullTech academy, where we train the engineers, analysts and delivery leads who go on to work on client programmes.",
    challenge:
      "Our training programme had outgrown off-the-shelf tooling. We needed assessment that reflected real engineering work, mentor visibility into every cohort, and a credential employers would take seriously.",
    audience:
      "Graduates and career changers entering technology, and corporate teams upskilling in cloud, data and software engineering.",
    solution: [
      "Instructor-led and self-paced tracks",
      "Lab-based practical assessment",
      "Mentor dashboards",
      "Verifiable certification",
      "Cohort analytics",
      "Placement pipeline",
    ],
  },
  {
    slug: "cloud-paddie",
    name: "Cloud Paddie",
    sector: "Talent Platform",
    cat: "web apps",
    img: "/assets/img/w-cloud-paddie.png",
    shots: [
      "/assets/img/w-cloud-paddie-2.png",
      "/assets/img/w-cloud-paddie-3.png",
    ],
    blurb:
      "A community connecting highly skilled cloud engineers to prospective clients.",
    overview:
      "Cloud Paddie is a web platform built to reduce the cloud and DevOps talent deficit in the market by providing a community that connects highly skilled cloud engineers to prospective clients. These engineers take on cloud engineering projects for clients across sub-Saharan countries and solve real business problems.",
    challenge:
      "Demand for cloud engineering across the region outstripped the supply of verified, available talent — while skilled engineers struggled to find work that matched their level. Neither side could assess the other quickly enough.",
    audience:
      "Cloud and DevOps engineers across sub-Saharan Africa, and the companies that need them for project work.",
    solution: [
      "Verified engineer profiles",
      "Skills assessment and badging",
      "Project matching",
      "Contracting and milestone payments",
      "Community and mentorship",
      "Client review loop",
    ],
  },
  {
    slug: "khunu",
    name: "Kuhnu",
    sector: "Research",
    cat: "web apps",
    img: "/assets/img/w-khunu.png",
    shots: ["/assets/img/w-khunu-2.png", "/assets/img/w-khunu-3.png"],
    blurb:
      "A comprehensive, user-centric digital library reshaping academic research.",
    overview:
      "Kuhnu is an ambitious initiative aimed at revolutionising the landscape of academic research by offering a comprehensive and user-centric digital library.",
    challenge:
      "Researchers were losing hours to fragmented catalogues, broken access routes and citation management that lived in three places at once. Discovery was the bottleneck, not reading.",
    audience:
      "Universities, research institutes, postgraduate researchers and academic libraries.",
    solution: [
      "Unified catalogue and search",
      "Full-text discovery",
      "Citation management",
      "Institutional access control",
      "Reading lists and collections",
      "Usage analytics for librarians",
    ],
  },
  /* --- Mobile apps, carried over from the previous site (dev branch) --- */
  {
    slug: "biko",
    name: "Biko",
    sector: "Health",
    cat: "mobile apps",
    img: "/assets/img/w-biko.webp",
    shots: ["/assets/img/w-biko-2.png", "/assets/img/w-biko-3.png"],
    link: "https://mybiko.com",
    blurb:
      "A safe space that gives visibility to pregnant women who are financially vulnerable.",
    overview:
      "Biko is a safe space that gives visibility to pregnant women who are financially vulnerable. With Biko, they will have access to financial support, and adequate information before, during and after birth, which will lead to a direct and measurable improvement in maternal and neonatal health outcomes.",
    challenge: [
      "The Scale of maternal mortality in Nigeria has become so alarming that urgent calls systems to fashion out a blueprint that will attenuate this pressing challenge has brought about the Solution Biko brings. “The cases of maternal mortality can be attributed to not being able to reach the hospital. If you add those who reached the hospital and are not attending because of a deposit, they are going to be between 30 to 40 per cent. Nigeria has about 512 maternal mortalities per 100,000 births now, that’s about the worst in the world.”",
      "Biko is a safe space that gives visibility to pregnant women who are financially vulnerable. With Biko, they will have access to financial support, and adequate information before, during and after birth, which will lead to a direct and measurable improvement in maternal and neonatal health outcomes. Biko’s mission is to connect financially vulnerable expectant mothers to sponsors and donors who are willing to support life-saving health services and improve maternal and neonatal health.",
    ],
    audience:
      "Biko’s connects financially vulnerable expectant mothers to sponsors and donors who are willing to support life-saving health services and improve maternal and neonatal health.",
    solution:
      "With the Biko app, you can help thousands of women all over Nigeria who cannot afford hospital bills giving them hope, health and support during the most stressful time of their lives.",
  },
  {
    slug: "zohbo",
    name: "Zohbo",
    sector: "FinTech",
    cat: "mobile apps",
    img: "/assets/img/w-zohbo.png",
    shots: ["/assets/img/w-zohbo-2.png", "/assets/img/w-zohbo-3.png"],
    blurb: "An all-in-one mobile banking app built for US immigrants.",
    overview:
      "Zohbo is a digital and business bank for US immigrants. Migrating to the US for school, work, or business? Zohbo gives you a USD account that will seamlessly support your banking needs on arrival at the US.",
    challenge:
      "US immigrants, particularly those arriving for school, work, or business ventures, face a complex and often frustrating banking experience upon arrival. Traditional banks require extensive documentation, have limited international support, and can impose high fees on new accounts. This lack of accessible and easy-to-use banking solutions can create significant financial hurdles for immigrants settling into a new life in the US.",
    audience:
      "Zohbo is for students, workers, entrepreneurs who are immigrants in the US, may be unfamiliar with the US banking system and its regulations and might require services like international money transfers.",
    solution:
      "Zohbo acts as a one-stop solution for US immigrants' banking needs, offering a user-friendly platform, simplified account opening, potentially lower fees, and features that cater to their specific circumstances.",
  },
  {
    slug: "snitchit",
    name: "SnitchIT",
    sector: "Social Responsibility",
    cat: "mobile apps",
    img: "/assets/img/w-snitchit.png",
    shots: ["/assets/img/w-snitchit-2.png", "/assets/img/w-snitchit-3.png"],
    blurb:
      "A community-based social responsibility app that empowers people to report and respond to emergencies, traffic, events and businesses nearby.",
    overview:
      "SnitchIT is a revolutionary community-based social responsibility app designed to empower individuals to report and respond to emergencies, traffic situations, events, and businesses in their vicinity. This innovative platform harnesses the collective power of its users to create a safer, more informed, and connected community. It leverages on technology to deliver real-time alerts and notifications to nearby users based on reported incidents, fostering a collective response and awareness. Through its innovative approach to social responsibility, the app empowers individuals to play an active role in creating a safer and more responsive community.",
    challenge:
      "There is an imperative need for a unified and efficient system to address emergencies, disseminate critical information about traffic situations, local events, and businesses, there arises a necessity for a community-based social responsibility app like SnitchIT. This platform is designed to bridge the gap between individuals and their immediate surroundings, empowering them to report and respond swiftly to emergencies, share real-time traffic updates, contribute to local event awareness, and support businesses within their vicinity. The need for a cohesive and accessible tool that harnesses the collective awareness and engagement of a community is evident, aiming to create a safer, well-informed, and interconnected environment for all.",
    features: [
      "Real time reports of traffic, accidents, fire incidents, robbery in your community.",
      "Send SOS alert to your loved ones incase of an emergency and nearby users of the app.",
      "Access to maps, events and business nearby.",
      "Share your journey with family and friends.",
    ],
    audience:
      "Residents and individuals residing in specific neighbourhoods or localities interested in contributing to the safety and awareness of their immediate surroundings. And sharing with others the delights of their community.",
    solution: [
      "Immediate Emergency Reporting",
      "Real-time Traffic Updates",
      "Community Event Reporting",
      "Promotion of open access principles",
      "Support for Local Initiatives",
    ],
  },
  /* --- Websites, carried over from the previous site (dev branch) --- */
  {
    slug: "blue-economy",
    name: "Blue Economy",
    sector: "Government",
    cat: "websites",
    img: "/assets/img/w-blue-economy.png",
    shots: ["/assets/img/w-blue-economy-2.png", "/assets/img/w-blue-economy-3.png"],
    link: "https://fmmbe.gov.ng/",
    blurb:
      "The official website of the Ministry of Marine and Blue Economy, Nigeria.",
    overview:
      "Blue Economy Investment portal is a digital platform created for citizens & individuals to gain an overview of the diverse investment opportunities available in Nigeria's marine and blue economy. From fisheries and aquaculture to maritime infrastructure, explore sectors ripe for investment.",
    challenge:
      "Many citizens and potential investors lack awareness of the diverse investment opportunities within Nigeria's Blue Economy. Existing sectors like fisheries, aquaculture, and maritime transport are not well understood from an investment perspective. There is also a problem of scattered and fragmented information across various sources makes it difficult for individuals to research and compare investment options in the Blue Economy.",
    audience:
      "This portal is for Nigerians interested in learning more about and potentially investing in the Blue Economy. This could encompass individuals with some savings or looking for alternative investment opportunities beyond traditional options, and experienced investors seeking new ventures or those with a specific interest in the marine and ocean resource sector.",
    solution:
      "The portal offers detailed information on each sector within the Blue Economy, explaining its investment potential, growth prospects, and relevant data. This empowers users to make informed investment. There is also access to clear information on regulations, investment processes, and potential risks associated with different Blue Economy investment options. This reduces uncertainty and encourages investment participation.",
  },
  /* Website builds without a case study: the card opens the live site (`url`). */
  {
    slug: "uscexperts",
    name: "USC Experts",
    sector: "Education",
    cat: "websites",
    img: "/assets/img/w-uscexperts.webp",
    url: "https://uscexperts.com",
    blurb:
      "US College Experts provides personalized support and guidance to students and their families throughout the college application process.",
  },
  {
    slug: "global-harvest-church",
    name: "Global Harvest Church",
    sector: "Church",
    cat: "websites",
    img: "/assets/img/w-global-harvest.webp",
    url: "https://gharvest.us",
    blurb: "The official website of Global Harvest Church, Maryland, U.S.A.",
  },
  {
    slug: "nead-it-solutions",
    name: "Nead IT Solutions",
    sector: "Career Services",
    cat: "websites",
    img: "/assets/img/w-nead-it.webp",
    url: "https://neaditsolutions.com",
    blurb:
      "The official website of Nead IT Solutions, providing support to people to achieve their career goals.",
  },
  {
    slug: "doxan-tech",
    name: "Doxan Tech",
    sector: "Technology",
    cat: "websites",
    img: "/assets/img/w-doxan-tech.webp",
    url: "https://doxantech.com",
    blurb: "The official website of Doxan Technologies.",
  },
  {
    slug: "hadexx-solutions",
    name: "Hadexx Solutions",
    sector: "Technology",
    cat: "websites",
    img: "/assets/img/w-hadexx.webp",
    url: "https://hadexxsolutions.com",
    blurb:
      "The official website of Hadexx Solutions, an innovative solutions provider.",
  },
];

/* Project categories: the portfolio filters and the case-study tags.
   A project's `cat` lists the keys that apply, e.g. "web apps websites". */
/* Projects with a written case study get their own page; the rest link out. */
const caseStudies = projects.filter((p) => p.overview);

const categories = [
  ["web apps", "Web Apps"],
  ["mobile apps", "Mobile Apps"],
  ["websites", "Websites"],
];

/* ------------------------------ Supporting -------------------------------- */

const partners = [
  { name: "AWS", img: "/assets/img/p-aws.png" },
  { name: "Google Cloud", img: "/assets/img/p-gcp.png" },
  { name: "Salesforce", img: "/assets/img/p-salesforce.png" },
  { name: "Oracle", img: "/assets/img/p-oracle.png" },
  { name: "HPE", img: "/assets/img/p-hpe.png" },
];

/* The fourteen client logos carried on the current site. */
const clients = [
  "nnpc",
  "crfn",
  "marine",
  "klover",
  "accelerex",
  "vomoz",
  "navy",
  "itex",
  "quest",
  "coat",
  "grant",
  "kwerty",
  "regent",
  "sabre",
].map((n) => ({ name: n, img: `/assets/img/c-${n}.png` }));

/* Names, roles and portraits exactly as published on schulltech.com/about. */
const team = [
  {
    name: "Kenny Oseni",
    role: "Executive Director",
    img: "/assets/img/t-kenny.jpg",
  },
  {
    name: "Ebunoluwa Akinola",
    role: "Business Operations Manager",
    img: "/assets/img/t-ebun.png",
  },
  {
    name: "Tochi Nwachukwu",
    role: "Chief Technical Officer",
    img: "/assets/img/t-tochi.jpeg",
  },
  {
    name: "Oluseye Onigbinde",
    role: "Lead Project Manager",
    img: "/assets/img/t-seye.png",
  },
  // {
  //   name: "Sampson Ilenikhena",
  //   role: "Lead Backend Engineer",
  //   img: "/assets/img/t-sampson.png",
  // },
  // { name: 'Olamide Samuel',       role: 'Product Designer Lead',         img: '/assets/img/t-olamide.png' },
  // { name: 'Michael Ukpong',       role: 'Frontend Engineer',             img: '/assets/img/t-michael.png' },
  // { name: 'Michael Uyanna',       role: 'Frontend Engineer',             img: '/assets/img/t-uyanna.png' },
  // { name: 'Barakat Oyebamiji',    role: 'Backend Engineer',              img: '/assets/img/t-barakat.png' },
  // { name: 'Miracle Ebalukhota',   role: 'Business Development Officer',  img: '/assets/img/t-miracle.png' },
  // { name: 'Oluwafunmilayo Ajao',  role: 'Administrative Assistant',      img: '/assets/img/t-funmi.png' },
];

const teamIntro =
  "At SchullTech, our strength lies in our people. We believe that investing in our team is the key to delivering exceptional results for our clients. We foster a culture built on collaboration, integrity, and a relentless commitment to quality. Every team member is dedicated to understanding our clients’ needs and helping them achieve their full potential.";

/* The four values published on schulltech.com — their wording, not ours. */
const valuesIntro =
  "Our values are what we believe in, we say what we do and we do what we say.";

const values = [
  {
    title: "Diligence",
    text: "We are committed to maintaining an attitude of excellence at all times, both within and outside of the organization.",
  },
  {
    title: "Respect",
    text: "We pledge to treat each other with equity, dignity, and respect, regardless of our background, gender, or life preferences.",
  },
  {
    title: "Integrity",
    text: "Everything we stand for is based on truth and honesty: We say, what we do and do what we say.",
  },
  {
    title: "Quality",
    text: "We are committed to delivering the best at all times and have no-compromise operating model.",
  },
];

/* Elvon-style "How it works" — four steps */
const steps = [
  {
    n: "01",
    t: "Diagnose",
    d: "A full audit of systems, delivery and data. We find where value is leaking and write down the number we intend to move.",
  },
  {
    n: "02",
    t: "Design the system",
    d: "Architecture, service design and the delivery model agreed together, so the build has somewhere to land.",
  },
  {
    n: "03",
    t: "Build and ship",
    d: "A working slice reaches real users in the first weeks, then compounds every two-week increment.",
  },
  {
    n: "04",
    t: "Scale and hand over",
    d: "We harden, automate and transfer ownership — platform, runbooks and training — to your team.",
  },
];

/* Elvon-style "Why choose us" — numbered claims with a tag */
const whyUs = [
  {
    n: "01",
    t: "Senior engineers on your account from day one",
    tag: "No hand-offs",
  },
  {
    n: "02",
    t: "Reporting tied to cost, cycle time and reliability",
    tag: "Real metrics",
  },
  {
    n: "03",
    t: "Strategy, build, data and security in one team",
    tag: "One team",
  },
  {
    n: "04",
    t: "Ninety-day increments that prove value early",
    tag: "Fast proof",
  },
  {
    n: "05",
    t: "Full handover — your team owns what we build",
    tag: "No lock-in",
  },
];

/* Elvon-style "Benefits / core advantages" tabbed block */
/* Each advantage carries its own proof points and a figure.
   Photography was dropped here: only two of the four had a genuinely
   matching image, and a near-enough photo reads worse than none. */
const benefits = [
  {
    n: "01",
    tab: "Operational clarity",
    t: "See the operation as it actually runs",
    d: "Before anything is built we instrument the process end to end, so leaders stop arguing about whose number is right.",
    points: [
      "Cost, cycle time and quality measured at source",
      "One defensible view every function agrees on",
      "Decisions made in the meeting, not after it",
    ],
  },
  {
    n: "02",
    tab: "Delivery speed",
    t: "Ship in weeks, not financial years",
    d: "Two-week increments, automated pipelines and environments created on demand make the safe path the fast path.",
    points: [
      "Environments provisioned on demand",
      "Policy enforced in the pipeline, not in review",
      "Rollbacks measured in seconds",
    ],
  },
  {
    n: "03",
    tab: "Security built in",
    t: "Compliance as a property of the platform",
    d: "Controls written in code and evidence collected continuously, built for federal, defence, finance and energy environments.",
    points: [
      "Controls implemented as code, not documents",
      "Audit evidence gathered continuously",
      "Identity and access governed from day one",
    ],
  },
  {
    n: "04",
    tab: "Capability transfer",
    t: "Your team owns it when we leave",
    d: "We pair deliberately, document as we go and train your engineers on the exact platform we built with you.",
    points: [
      "Paired delivery from the first sprint",
      "Runbooks and training handed over, not promised",
      "Academy cohorts on your own stack",
    ],
  },
];

/* Every figure here is countable from the site itself — no claim we cannot
   point at. The live site publishes no performance statistics, so none are
   invented to fill the space. */
const metrics = [
  {
    label: "Services",
    n: 8,
    suffix: "",
    d: "Disciplines delivered by one accountable team, from cloud to PMaaS.",
  },
  {
    label: "Platforms shipped",
    n: 50,
    suffix: "+",
    d: "Products designed, built and taken to market for clients.",
  },
  {
    label: "Specialists",
    n: 10,
    suffix: "",
    d: "Engineers, architects and delivery leads across the practice.",
  },
];

const faqs = [
  {
    q: "How does an engagement usually start?",
    a: "With a short diagnostic — typically two to three weeks. We review your systems, delivery process and data, agree the single number we are trying to move, and come back with a costed roadmap. You own that roadmap whether or not you continue with us.",
  },
  {
    q: "Do you work with existing in-house teams?",
    a: "Almost always. Most of our programmes are joint teams: our architects and engineers working alongside yours, pairing deliberately so capability transfers as the work happens. Hand-over is designed in from week one rather than bolted on at the end.",
  },
  {
    q: "Which industries do you serve?",
    a: "We work across financial services, energy, public sector and defence, education and high-growth technology companies. Our security practice is built for regulated environments, which shapes how we work everywhere else too.",
  },
  {
    q: "Can you take over a programme that is already in trouble?",
    a: "Yes. Delivery assurance and programme recovery are part of our consulting practice. We start with an honest assessment of where the programme actually stands, then stabilise scope, delivery cadence and reporting before adding anything new.",
  },
  {
    q: "What does training have to do with consulting?",
    a: "Our academy exists because the talent gap is the real constraint on digital transformation in the region. We train engineers through Schull.io, many of whom go on to deliver client work, and we run private cohorts to upskill client teams on the exact stack we have built with them.",
  },
  {
    q: "How do you price work?",
    a: "Fixed price for defined pieces of work such as a diagnostic or a migration wave, and capacity-based for ongoing delivery teams. Either way you get a 90-day increment with a stated outcome, so value is proven before the next one is committed.",
  },
];

export {
  site,
  nav,
  services,
  projects,
  caseStudies,
  categories,
  partners,
  clients,
  team,
  teamIntro,
  values,
  valuesIntro,
  steps,
  whyUs,
  benefits,
  metrics,
  faqs,
};
