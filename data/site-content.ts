export const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export const cinematicStats = [
  { label: "Projects Supported", value: "30+" },
  { label: "Live / Recorded Events", value: "120+" },
  { label: "Avg. Crew Footprint", value: "12-40" },
  { label: "Delivery Standard", value: "Broadcast-ready" },
];

export const featuredFilmContributions = [
  {
    title: "Athena Saves Christmas",
    image: "/images/athena-saves-christmas.jpg",
    role: "Production Support",
    description:
      "Worked on set for Athena Saves Christmas, assisting the director and supporting in-person casting to ensure smooth production and talent coordination.",
    impact:
      "Strengthened day-of execution by bridging direction, scheduling, and talent logistics.",
  },
  {
    title: "Love Me Dead",
    image: "/images/love-me-dead.jpg",
    role: "Editorial Collaboration",
    description:
      "Collaborated on Love Me Dead by providing editing notes for the director and editor, offering detailed feedback to refine the final cut.",
    impact:
      "Improved narrative pacing through scene-level feedback and continuity-focused notes.",
  },
  {
    title: "Kenosha Burning",
    image: "/images/kenosha-burning.png",
    role: "Research Contributor",
    description:
      "Contributed to the documentary Kenosha Burning by analyzing records and interviews, then conducting in-depth event research to support story development.",
    impact:
      "Expanded story accuracy and context with rigorously structured source material.",
  },
];

export const pilotSeries = [
  {
    title: "Drop Dead Trailer",
    image: "https://picsum.photos/seed/drop-dead-trailer/1200/700",
    link: "https://youtu.be/mNg9MfCsh_A",
    phase: "Development + Trailer Build",
    description:
      "Theme: Drama and dark comedy. A young high school student, Tommy, loses a friend to an overdose and struggles to find meaning in life. He encounters Death and forms a unique bond, ultimately restoring hope for the future.",
  },
  {
    title: "Drop Dead Pilot",
    image: "https://picsum.photos/seed/drop-dead-pilot/1200/700",
    link: "https://youtu.be/HsNIFHfJFD4",
    phase: "Pilot Episode Production",
    description:
      "Served as the producer for the pilot episode of Drop Dead, overseeing cast and crew coordination, production schedules, and creative execution from prep through delivery.",
  },
];

export const videoProjects = [
  {
    title: "marINSANITY Episode 55",
    thumb: "https://picsum.photos/seed/marinsanity/1200/675",
    youtube: "https://youtu.be/4WeyDqIa8mQ",
    description:
      "Operated as the switcher for the live audience recording of marINSANITY, managing real-time camera transitions and ensuring seamless live production.",
  },
  {
    title: "Alpha Xi Delta Recruitment Video",
    thumb: "https://picsum.photos/seed/alphaxi/1200/675",
    youtube: "https://youtu.be/ZqgC3DsZiXU",
    description:
      "Served as producer for the Alpha Xi Delta recruitment video, leading execution and post-production to deliver a polished, high-energy piece.",
  },
  {
    title: "Rachel and Matthew's Wedding Video",
    thumb: "https://picsum.photos/seed/wedding-rachel-matthew/1200/675",
    youtube: "https://youtu.be/GoM-a5nHePY",
    description:
      "Produced this wedding film as a freelance project, handling process, direction, filming, edit, and sound for a personalized final video.",
  },
  {
    title: "Archie Williams Graduation",
    thumb: "https://picsum.photos/seed/archie-grad/1200/675",
    youtube: "https://youtu.be/32nznpOfcF8",
    description:
      "Served as videographer for the Archie Williams High School graduation, capturing key moments and delivering a clear, cinematic event recap.",
  },
  {
    title: "Religious Studies Video",
    thumb: "https://picsum.photos/seed/religious-studies/1200/675",
    youtube: "https://youtu.be/D6tK63s3QnM",
    description:
      "Created an educational classroom feature with a documentary-style approach, balancing interviews, coverage, and narrative clarity.",
  },
];

// Bio paragraphs as styled segments. `bold` / `italic` mirror Emily's own
// emphasis from her written bio (project titles are bold + italic).
export type BioSegment = { text: string; bold?: boolean; italic?: boolean };

export const bioParagraphs: BioSegment[][] = [
  [
    { text: "I'm a dedicated television production graduate with a " },
    {
      text: "BA in Television Production and a Minor in Business Management",
      bold: true,
    },
    {
      text: " from California State University, Northridge. I bring creativity and technical expertise to every project, with experience in film production, social media management, and storytelling.",
    },
  ],
  [
    { text: "As Communications Vice President of " },
    { text: "Alpha Xi Delta", bold: true },
    {
      text: ", I managed social platforms, led a team, and earned awards for social media engagement and public relations.",
    },
  ],
  [
    { text: "I've contributed to projects such as " },
    { text: "Between the Lines", bold: true, italic: true },
    {
      text: ", a short film where I served as Creator, Writer, and Director. For ",
    },
    { text: "Drop Dead", bold: true, italic: true },
    {
      text: ", I managed all stages of production while running its social media channels to boost visibility and engage audiences.",
    },
  ],
  [
    {
      text: "In addition, I've gained valuable experience through roles such as Station Associate at the ",
    },
    { text: "Community Media Center of Marin", bold: true },
    { text: " and Box Office Representative for the " },
    { text: "Mill Valley Film Festival.", bold: true },
  ],
  [
    { text: "Earlier in my career, internships at " },
    { text: "Webber Studios", bold: true },
    { text: " and " },
    { text: "Lunar Door", bold: true },
    {
      text: " cultivated my skills in client relations, script development, editing, and technical operations.",
    },
  ],
];

// Concrete roles Emily leads/owns — distinct from the broader Skills list.
export const capabilities = {
  leads: ["Directing a Crew", "Writing", "Acting", "Casting", "Dailies"],
  note: "Plus freelance, hands-on production support across a range of projects.",
};

export const skills = [
  "Film and Television Production",
  "Social Media Marketing and Branding",
  "Script Coverage and Story Development",
  "Editing and Cinematography",
  "Project and Team Management",
];

export const currentFocus =
  "I'm focused on advancing my career in television, film, digital storytelling, and social media marketing. Where I can combine my creative and strategic abilities to connect with audiences and bring compelling stories to life.";

export const futureGoals =
  "I aspire to lead impactful media projects that combine creative storytelling with strategic outreach, fostering collaboration and inspiring audiences.";

export const companiesWorkedWith = [
  {
    name: "Industrial Light & Magic",
    logo: "/images/companies-worked-with/ilm.jpg",
    role: "Production Assistant",
  },
  {
    name: "Mill Valley Film Festival",
    logo: "/images/companies-worked-with/mill valley film festival.png",
    role: "Box Office Representative",
  },
  {
    name: "Community Media Center of Marin",
    logo: "/images/companies-worked-with/cmcm.jpg",
    role: "Station Associate",
  },
  {
    name: "Crazy Legs Productions",
    logo: "/images/companies-worked-with/crazy legs.jpg",
    role: "",
  },
  {
    name: "Webber Films",
    logo: "/images/companies-worked-with/webber films.png",
    role: "",
  },
  {
    name: "Lunar Door",
    logo: "/images/companies-worked-with/lunar door.jpg",
    role: "",
  },
];

export const ilmCredits = [
  {
    title: "F1",
    image: "/images/posters/f1.jpg",
    role: "Production Assistant",
    studio: "Industrial Light & Magic",
  },
  {
    title: "Spider-Man Noir",
    image: "/images/posters/spiderman-noir.jpg",
    role: "Production Assistant",
    studio: "Industrial Light & Magic",
  },
  {
    title: "Jumanji",
    image: "/images/posters/jumanji-open-world.jpg",
    role: "Production Assistant",
    studio: "Industrial Light & Magic",
  },
  {
    title: "Whalefall",
    image: "/images/posters/whalefall.jpg",
    role: "Production Assistant",
    studio: "Industrial Light & Magic",
  },
];

export const aboutHighlights = [
  {
    label: "Core Focus",
    value: "Film, TV, Digital Storytelling & Social Media",
  },
  {
    label: "Roles",
    value: "Creator, Writer, Director & Producer",
  },
  {
    label: "Strengths",
    value: "Story Development, Editing & Team Management",
  },
];

// NOTE: years are best-guess placeholders — adjust to Emily's actual dates.
export const timeline = [
  {
    year: "2021",
    title: "Internships at Webber Studios & Lunar Door",
    detail:
      "Built foundational skills in client relations, script development, editing, and technical operations.",
  },
  {
    year: "2022",
    title: "BA in Television Production, CSUN",
    detail:
      "Graduated from California State University, Northridge with a Minor in Business Management, and served as Communications VP of Alpha Xi Delta.",
  },
  {
    year: "2023",
    title: "Wrote, Directed & Produced Her Own Work",
    detail:
      "Created, wrote, and directed the short film Between the Lines, and produced Drop Dead — managing all stages of production and its social media.",
  },
  {
    year: "2024",
    title: "Local Media: CMC of Marin & Mill Valley Film Festival",
    detail:
      "Worked as a Station Associate at the Community Media Center of Marin and a Box Office Representative for the Mill Valley Film Festival.",
  },
  {
    year: "Now",
    title: "Production Assistant at Industrial Light & Magic",
    detail:
      "Supporting major studio productions at ILM, including F1, Spider-Man Noir, Jumanji, and Whalefall.",
  },
];

export const services = [
  {
    title: "Development Producing",
    list: [
      "Concept shaping and treatment support",
      "Deck and package refinement",
      "Pilot or short-form planning",
    ],
  },
  {
    title: "Production Management",
    list: [
      "Crew and talent coordination",
      "Production schedules and call flows",
      "Set-day continuity and risk handling",
    ],
  },
  {
    title: "Post + Delivery Oversight",
    list: [
      "Editorial note rounds",
      "Creative continuity and story polish",
      "Platform delivery and rollout support",
    ],
  },
];

export const faq = [
  {
    question: "What kind of projects are the best fit?",
    answer:
      "Narrative shorts, pilots, documentary segments, and branded video where story quality and production discipline both matter.",
  },
  {
    question: "Can Emily work with pre-existing teams?",
    answer:
      "Yes. She can plug into established creative teams and run producing operations without disrupting your process.",
  },
  {
    question: "Do you support social cut-downs after launch?",
    answer:
      "Yes. Social adaptations and supporting deliverables can be scoped into post-production planning.",
  },
];
