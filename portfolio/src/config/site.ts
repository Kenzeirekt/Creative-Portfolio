/**
 * ALL EDITABLE CONTENT LIVES HERE.
 * - Text beginning with "[Placeholder" is shown dimmed/italic so you can spot what is still unedited.
 * - Files: put them in public/assets/ and type just the file name (e.g. "resume.pdf").
 *   Full URLs (https://…, mailto:…) also work. Leave "" to show a clearly marked "not set" item.
 */
export type Link = { label: string; target: string };
export type Project = {
  slug: string;
  slot?: boolean; // true = empty placeholder slot
  title: string;
  category: string;
  status: string;
  summary: string;
  stack: string[];
  thumbnail: string; // file name in public/assets, or "" for generated placeholder
  links: Link[];
  note?: string;
  sections: { heading: string; body: string }[];
  contributions: string[];
  results: string[];
  gallery: string[]; // file names in public/assets; empty slots show placeholders
};

export const site = {
  handle: "Kenzeirekt",
  status: { show: true, text: "Currently building and learning." },
  hero: {
    eyebrow: "Technical portfolio",
    headline: "Building systems, exploring intelligence, and turning ideas into working software.",
    sub: "Computer Science student focused on AI/ML, software engineering, and data systems. I enjoy taking ideas from experimentation to implementation.",
  },
  links: {
    github: "https://github.com/Kenzeirekt",
    linkedin: "", // [CONFIG] LinkedIn URL
    email: "", // [CONFIG] e.g. "mailto:you@example.com"
    creative: "", // [CONFIG] separate art portfolio URL
    instagram: "", // [CONFIG] only if it links to your art portfolio
    resume: "", // [CONFIG] e.g. "resume.pdf" placed in public/assets
  },
  about: {
    paragraphs: [
      "[Placeholder] Write 2–3 honest sentences about how you got into computer science and what drives you.",
      "[Placeholder] Mention your interests: software engineering, machine learning, computer vision, data engineering, and building useful applications.",
      "[Placeholder] Optional: one sentence on your creative background in illustration and design, and how it shapes the tools you build.",
    ],
    facts: [
      { label: "Degree", value: "B.Tech. Computer Science and Engineering" },
      { label: "Specialisation", value: "Artificial Intelligence & Machine Learning" },
      { label: "Minor", value: "Computer Vision" },
      { label: "Institute", value: "Sikkim Manipal Institute of Technology" },
      { label: "Expected graduation", value: "May 2028" },
      { label: "CGPA", value: "7.8 / 10" },
    ],
    photo: "", // optional file name; "" shows a placeholder
  },
  // level: "Learning" | "Working" | "Familiar" — adjust honestly.
  skills: [
    { group: "Programming", items: [["Python", "Working"], ["SQL", "Working"], ["C", "Familiar"], ["C++", "Familiar"]] },
    { group: "Machine Learning / Computer Vision", items: [["PyTorch", "Working"], ["Vision Transformers", "Working"], ["Attention U-Net", "Familiar"], ["Image processing", "Working"], ["Computer vision", "Working"]] },
    { group: "Software Development", items: [["React", "Working"], ["TypeScript", "Working"], ["Tauri", "Learning"], ["Rust", "Learning"], ["Zustand", "Working"], ["Vite", "Working"]] },
    { group: "Databases", items: [["SQLite", "Working"], ["MySQL", "Working"], ["PostgreSQL", "Learning"]] },
    { group: "Tools", items: [["Git", "Working"], ["GitHub", "Working"], ["Docker", "Learning"], ["Linux / CLI", "Working"], ["VS Code", "Working"]] },
  ] as { group: string; items: [string, string][] }[],
  projects: [
    {
      slug: "asterix-studio",
      title: "Asterix Studio — Desktop Digital Art Workstation",
      category: "Independent Software Development / Desktop Application",
      status: "Working prototype / Ongoing",
      summary:
        "An independently developed desktop digital art workstation inspired by Krita and Clip Studio Paint, built for comics and manga workflows. AI-assisted colourisation is planned, not yet implemented.",
      stack: ["React", "TypeScript", "Tauri", "Rust", "Konva", "Zustand", "Vite"],
      thumbnail: "",
      links: [{ label: "GitHub repository", target: "https://github.com/Kenzeirekt/Asterix-studio-prototype-0" }],
      note: "The public repository is an older snapshot and may not reflect the newest working build.",
      sections: [
        { heading: "Problem", body: "[Placeholder] What gap or idea did this start from? (It began with a conversation with an academic mentor about comics and manga.)" },
        { heading: "Approach", body: "[Placeholder] How did you decide what to build first and how to structure the application?" },
        { heading: "Technical implementation", body: "[Placeholder] Canvas rendering with Konva, state management with Zustand, Tauri/Rust desktop shell, etc. Describe what you actually built." },
        { heading: "Planned direction", body: "Longer-term plan: integrate AI-assisted comic and manga colourisation, potentially supporting multiple models and configurable parameters. No AI models are implemented yet." },
      ],
      contributions: [
        "Independently designed and developed the application",
        "Current features: interactive drawing canvas, brush tools, colouring, layer management, colour controls, desktop build",
      ],
      results: ["[Placeholder] Add measurable outcomes only if you have them (e.g. what works, performance, user feedback)."],
      gallery: ["", "", ""],
    },
    {
      slug: "brain-mri",
      title: "AI-Based Brain Tumour Classification and Segmentation",
      category: "Academic Machine Learning / Computer Vision Project",
      status: "Academic team project",
      summary:
        "A brain MRI analysis prototype combining a four-class tumour classification pipeline (Vision Transformer) with a separate segmentation pipeline (Attention U-Net). A decision-support research prototype, not a clinically validated diagnostic product.",
      stack: ["PyTorch", "Vision Transformer", "Attention U-Net", "FastAPI", "React", "CLAHE"],
      thumbnail: "",
      links: [{ label: "Repository / report", target: "" }],
      sections: [
        { heading: "Problem", body: "[Placeholder] Describe the problem the team set out to address." },
        { heading: "Classification pipeline", body: "Vision Transformer (ViT) on the Kaggle Brain MRI dataset: 7,023 images across four classes — glioma, meningioma, pituitary tumour, and no tumour." },
        { heading: "Segmentation pipeline", body: "Attention U-Net on BraTS 2020: 369 patient volumes." },
        { heading: "System implementation", body: "Image preprocessing, brain-region cropping and CLAHE; model training and evaluation; saved weights with a reusable inference service; FastAPI backend and React dashboard." },
      ],
      contributions: [
        "My individual contribution: located and adapted an existing open-source Vision Transformer implementation, fine-tuned it and trained the model for MRI classification",
        "Introduced the BraTS dataset to support segmentation after limitations were found with the initial approach",
        "Contributed to experimentation, implementation, debugging and integration",
        "Not claimed: the ViT architecture itself, or personal implementation of the Attention U-Net",
      ],
      results: [
        "Team result — classification test accuracy: 87.3% (best reported: 88.0%)",
        "Team result — segmentation Dice 0.924, IoU 0.860",
        "These are team project results, not solely individual results.",
      ],
      gallery: ["", ""],
    },
    {
      slug: "valorant-warehouse",
      title: "VALORANT Esports Data Warehouse",
      category: "Data Engineering Project",
      status: "Planned / In development",
      summary:
        "A planned data engineering project using esports match and player statistics to practise ingestion, cleaning, validation, relational modelling, ETL and SQL analytics. Not yet complete.",
      stack: ["Python", "PostgreSQL", "SQL", "Docker", "Git", "pytest"],
      thumbnail: "",
      links: [{ label: "GitHub repository", target: "" }],
      sections: [
        { heading: "Concept", body: "Demonstrate data ingestion, data cleaning, data validation, relational database design, ETL pipelines, SQL analytics, data modelling, testing and reproducible execution." },
        { heading: "Data sources", body: "[Placeholder] Add the real data source(s) once chosen." },
        { heading: "Schema / architecture", body: "[Placeholder] Add your schema or pipeline diagram once designed." },
        { heading: "Progress log", body: "[Placeholder] Update this as development progresses." },
      ],
      contributions: ["[Placeholder] Describe what you have built so far."],
      results: ["[Placeholder] No results yet — add only real outcomes."],
      gallery: ["", ""],
    },
    // ---- EMPTY SLOTS: fill these in when your next two projects are ready (set slot: false) ----
    {
      slug: "project-4", slot: true,
      title: "[Placeholder] Project 4 title", category: "[Placeholder] Category", status: "[Placeholder] Status",
      summary: "[Placeholder] Two-sentence summary of the project.",
      stack: ["[Tech 1]", "[Tech 2]"], thumbnail: "", links: [{ label: "[Placeholder] Link label", target: "" }],
      sections: [
        { heading: "Problem", body: "[Placeholder] What problem does it solve?" },
        { heading: "Approach", body: "[Placeholder] How did you approach it?" },
        { heading: "Technical implementation", body: "[Placeholder] What did you build and how?" },
      ],
      contributions: ["[Placeholder] Your contribution"], results: ["[Placeholder] Results, if any"], gallery: ["", ""],
    },
    {
      slug: "project-5", slot: true,
      title: "[Placeholder] Project 5 title", category: "[Placeholder] Category", status: "[Placeholder] Status",
      summary: "[Placeholder] Two-sentence summary of the project.",
      stack: ["[Tech 1]", "[Tech 2]"], thumbnail: "", links: [{ label: "[Placeholder] Link label", target: "" }],
      sections: [
        { heading: "Problem", body: "[Placeholder] What problem does it solve?" },
        { heading: "Approach", body: "[Placeholder] How did you approach it?" },
        { heading: "Technical implementation", body: "[Placeholder] What did you build and how?" },
      ],
      contributions: ["[Placeholder] Your contribution"], results: ["[Placeholder] Results, if any"], gallery: ["", ""],
    },
  ] as Project[],
  research: {
    intro: "[Placeholder] One or two sentences on your academic and research interests.",
    items: [
      { title: "AI-Based Brain Tumour Classification and Segmentation", tag: "Academic team project", text: "[Placeholder] One-line summary of the academic work.", project: "brain-mri" },
      { title: "AI-assisted colourisation of black-and-white cartoons", tag: "Planned research", text: "[Placeholder] Optional: describe the idea. No publication or formal research appointment is claimed.", project: "" },
    ],
  },
  experience: [
    { type: "Independent", title: "Asterix Studio development", text: "[Placeholder] What you learned and built while developing it independently." },
    { type: "Academic", title: "Mentorship and research collaboration", text: "[Placeholder] Describe the discussions or collaboration with your academic mentor." },
    { type: "Team", title: "Brain MRI team project", text: "[Placeholder] Your role and contributions within the team." },
    { type: "Planned", title: "Colourisation research / data engineering project", text: "[Placeholder] What you intend to explore next." },
  ],
  exploring: ["Data engineering", "Database architecture", "ETL pipelines", "Distributed data systems", "Machine learning engineering", "Software architecture"],
  contact: {
    intro: "[Placeholder] A short, friendly note about what you'd like people to reach out about.",
  },
};
