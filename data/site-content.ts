export const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Work", href: "/work" },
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
    title: "Dog Patrol",
    image: "/images/posters/dog-patrol.jpg",
    role: "Producer",
    description:
      "Worked on set for Dog Patrol, assisting the director and supporting in-person casting to ensure smooth production and talent coordination.",
    impact:
      "Strengthened day-of execution by bridging direction, scheduling, and talent logistics.",
  },
  {
    title: "Love Me Dead",
    image: "/images/love-me-dead.jpg",
    role: "Editor",
    description:
      "Collaborated on Love Me Dead by providing editing notes for the director and editor, offering detailed feedback to refine the final cut.",
    impact:
      "Improved narrative pacing through scene-level feedback and continuity-focused notes.",
  },
  {
    title: "Kenosha Burning",
    image: "/images/kenosha-burning.png",
    role: "Researcher",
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
      "A young high school student, Tommy, loses a friend to an overdose and struggles to find meaning in life. He encounters Death and forms a unique bond, ultimately restoring hope for the future.",
  },
  {
    title: "Drop Dead Pilot",
    image: "https://picsum.photos/seed/drop-dead-pilot/1200/700",
    link: "https://youtu.be/HsNIFHfJFD4",
    phase: "Pilot Episode Production",
    description:
      "Served as the producer for the pilot episode of Drop Dead, overseeing all aspects of production, including coordinating the cast and crew, managing schedules, and ensuring the creative vision was executed successfully.",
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
    {
      text: "I am a Television Production graduate from California State University, Northridge (BA in Television Production, Minor in Business Management), where I also served as Communications Vice President for Alpha Xi Delta—leading PR strategy and brand presence. My passion for visual storytelling began in high school within a Digital Media Communications program, where I first learned to write, film, edit, and collaborate on short film projects.",
    },
  ],
  [
    {
      text: "Over the years, I’ve built a versatile background spanning physical production, post-production, performance, and digital media. My creative credits include writing, directing, and producing short films like Between the Lines and Drop Dead, alongside formal scene study and technique training at the Beverly Hills Playhouse. My experience also includes operational roles with the Mill Valley Film Festival and the Community Media Center of Marin, early internships at Webber Studios and Lunar Door, and freelance production work with companies like Crazy Legs Productions and FloSports.",
    },
  ],
  [
    {
      text: "Currently, I work in Production at Industrial Light & Magic (ILM), helping bring world-class television series, feature films, and immersive experiences to life. Whether guiding a vision behind the camera as a director and producer, or bringing characters to life on screen as an actor, I am driven by projects that combine bold creative storytelling with meaningful collaboration.",
    },
  ],
];

// Concrete roles Emily leads/owns — distinct from the broader Skills list.
export const capabilities = {
  leads: ["Writing", "Acting", "Crew Direction", "Casting", "Dailies Management"],
  note: "Available for freelance and hands-on production support across film, TV, and digital media.",
};

export const skills = [
  "Film & Television Production",
  "Script Coverage & Story Development",
  "Project & Team Management",
  "Video Editing (Avid Media Composer) & Cinematography",
  "Dailies Management & ShotGrid Workflows",
  "Social Media Marketing & Branding",
];

export const currentFocus =
  "Story Development • Production Management • On-Camera Performance • Creative Direction";

export const futureGoals =
  "I aim to direct and produce impactful media projects that blend compelling, character-driven storytelling with strategic outreach—fostering collaborative teams and inspiring audiences.";

export const companiesWorkedWith = [
  {
    name: "Industrial Light & Magic",
    logo: "/images/companies-worked-with/ilm.jpg",
    role: "Production Assistant",
  },
  {
    name: "Mill Valley Film Festival",
    logo: "/images/companies-worked-with/mill valley film festival.png",
    role: "Box Office Team",
  },
  {
    name: "Community Media Center of Marin",
    logo: "/images/companies-worked-with/cmcm.jpg",
    role: "Station Associate",
  },
  {
    name: "Crazy Leg Productions",
    logo: "/images/companies-worked-with/crazy legs.jpg",
    role: "",
  },
  {
    name: "Webber Studios",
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
  {
    title: "The End of Oak Street",
    image: "/images/posters/end-of-oak-street.jpg",
    role: "Production Assistant",
    studio: "Industrial Light & Magic",
  },
];

export const aboutHighlights = [
  {
    label: "Core Focus",
    value: "Story Development • Production Management • On-Camera Performance • Creative Direction",
  },
  {
    label: "Roles",
    value: "Director, Actor, Writer, Producer, Caster & Editor",
  },
  {
    label: "Strengths",
    value: "Script Analysis, Scene Work, Production Management, Post-Production & Digital Editing",
  },
];

// NOTE: years are best-guess placeholders — adjust to Emily's actual dates.
export const timeline = [
  {
    year: "2021",
    title: "Wrote & Directed Between the Lines",
    detail:
      "Created, wrote, and directed the short film Between the Lines — directing crew and actors across auditions, budgeting, shot lists, storyboards, script breakdown, production design, location scouting, editing, and sound.",
  },
  {
    year: "2022",
    title: "Produced Drop Dead & Graduated from CSUN",
    detail:
      "Produced the pilot Drop Dead (financing, fundraising, and overseeing all stages of production) and graduated from CSUN with a BA in Television Production and a Minor in Business Management.",
  },
  {
    year: "2022–2023",
    title: "Personal Assistant & Film Internships at Webber Studios and Lunar Door",
    detail:
      "At Webber Studios, shadowed directors on set, assisted with casting, and delivered script coverage and editorial input on feature films through early 2023. At Lunar Door, supported story development with script coverage, pitch materials, actor research, and story and character research.",
  },
  {
    year: "2024",
    title: "Local Media: CMCM, Mill Valley & Crazy Leg",
    detail:
      "Joined the Community Media Center of Marin (CMCM) as a Station Associate, Editor & Videographer, worked on the Box Office Team for the Mill Valley Film Festival, and served as a Set Personal Assistant for Crazy Leg Productions.",
  },
  {
    year: "Now",
    title: "Production Assistant at Industrial Light & Magic",
    detail:
      "Supporting major studio productions at ILM, including F1, Spider-Man Noir, Jumanji, Whalefall, and The End of Oak Street.",
  },
];
