/**
 * Portfolio Data Source of Truth for Amal Sudhakar
 * Grounded strictly in confirmed facts, verified links, and the Master Prompt instructions.
 * No fabricated metrics, interviews, or phantom outcomes.
 */

export interface ProjectCaseStudy {
  id: string;
  slug: string;
  number: string;
  title: string;
  tagline: string;
  domain: string;
  confirmedRole: string;
  timeline?: string;
  status: string;
  collaboration?: string;
  coverImage?: string;
  coverId?: string;
  coverFileName?: string;
  coverImageAlt?: string;
  coverObjectPosition?: 'top' | 'center';
  needsScreenshotUpload?: boolean;
  missingAssetNote?: string;
  overview: string;
  theChallenge: string;
  constraintsAndContext?: string[];
  myContribution: string[];
  cardBullets?: string[];
  keyDesignDecisions: {
    title: string;
    description: string;
    details?: string;
  }[];
  finalExperienceHighlights?: string[];
  outcome: string;
  whatIdMeasure?: string;
  reflection: string;
  confidentialityNote: string;
}

export interface WorkExperience {
  company: string;
  role: string;
  period: string;
  location: string;
  logoUrl: string;
  description: string;
  responsibilities: string[];
  flaggedNote?: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  location: string;
}

export const PERSONAL_INFO = {
  name: "Amal Sudhakar",
  positioning: "Product Designer",
  officialTitle: "UI/UX Designer",
  location: "Bengaluru, Karnataka, India",
  timezone: "Asia/Kolkata",
  statusBadge: "Open to new opportunities",
  heroHeading: "I’m a self-taught designer turning complex problems into intuitive experiences.",
  heroSubheading:
    "Product designer focused on UX problem-solving, interaction design, and thoughtful UI craft. I translate product requirements into intuitive user journeys and scalable interfaces, balancing user needs, business goals, and usability.",
  aboutParagraphs: [
    "I’m a UI/UX Designer working across product experiences, from complex user flows and interaction design to polished, scalable interfaces. I enjoy turning product requirements into clear, intuitive experiences in collaboration with product and engineering teams.",
    "I enjoy simplifying ambiguity through product thinking, interaction design, and strong visual craft. Whether building new experiences or improving existing ones, I focus on creating solutions that are intuitive for users, scalable for teams, and aligned with business goals.",
  ],
  resumeUrl: "/assets/Amal-Sudhakar-Resume.pdf",
  portraitUrl: "/assets/portrait.jpg",
  ogImageUrl: "https://framerusercontent.com/images/udnQP5Fu40tIJEK5bWai999soaI.png",
  email: "amalsudhakar52@gmail.com",
  phone: "+91 8606127321",
  phoneRaw: "8606127321",
  linkedInUrl: "https://www.linkedin.com/in/amal-sudhakar/",
  linkedInHandle: "/in/amal-sudhakar/",
};

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: "ai-learning-assistant",
    slug: "ai-powered-learning-assistant",
    number: "01",
    title: "Designing AINA, an AI Mentor for Students",
    tagline: "Text, voice, and photo help for students, from an AI that knows when to bring in a human expert.",
    domain: "AI · Conversational UX · Voice · EdTech",
    confirmedRole: "UI/UX Designer",
    status: "",
    coverImage: "/assets/ai-cover.png",
    coverId: "ai-cover",
    coverFileName: "ai-cover.png",
    coverImageAlt: "The Meet AINA introduction screen, with a personalised insights chat on the left and a step-by-step doubt solution on the right.",
    coverObjectPosition: "center",
    needsScreenshotUpload: false,
    overview:
      "AINA is an AI mentor inside the Infinity Learn app. Students can chat with AINA by text or voice to understand their study habits, get personalised insights, solve doubts with step-by-step answers, and book a session with an academic expert. I designed the chat and voice experiences, the doubt-solving flow, and how AINA's answers are structured. The product was built for mobile and web; this case study shows mobile.",
    theChallenge:
      "An AI mentor sounds open-ended, but this one had clear boundaries. AINA could only help with studies, some features were limited for free users, and the business wanted conversations to lead to a session with an academic expert. The challenge was to make AINA feel helpful and human, while working within these limits and never feeling like a sales pitch.",
    constraintsAndContext: [
      "Study-only scope: AINA answers academic questions only. Off-topic questions needed a friendly redirect, not an error.",
      "Limited free access: Voice conversations have a usage limit, and asking doubts needs a paid subscription.",
      "A clear next step: Conversations should naturally lead students to book a session with an academic expert.",
      "Two ways to talk: Students can type, tap, or speak, in more than one language, and AINA can speak back.",
    ],
    myContribution: [
      "Designed the chat UI: message bubbles, answer chips, insight and confirmation cards, and the input bar.",
      "Designed the diagnostic conversation: 7 quick questions that lead to personalised insights and a session booking.",
      "Designed how AINA handles off-topic questions.",
      "Designed the voice experience: listening state, voice notes with transcription, and two-way audio where AINA speaks back.",
      "Designed the doubt-solving flow: photo capture, cropping, subject selection, and the step-by-step answer layout.",
      "Designed the limit states for voice and doubts.",
      "Worked with product managers and engineers through handoff and UAT.",
      "AINA's avatar was created by the branding team. I designed the experience around it.",
    ],
    cardBullets: [
      "A guided 7-question chat that turns study habits into personalised insights",
      "Voice conversations where students speak, and AINA speaks back",
      "Photo-to-answer doubt solving with step-by-step solutions",
    ],
    keyDesignDecisions: [
      {
        title: "AINA Starts the Conversation",
        description:
          "An empty chat box is intimidating, especially for students unsure what to ask. AINA opens with a short welcome and asks 7 quick questions, with answers as tap-to-select chips. Students can still type or speak if they prefer.",
      },
      {
        title: "Saying No Without Shutting the Door",
        description:
          "When a student asks something outside studies, AINA responds with a light, friendly line, then brings the conversation back to the quiz. No error messages, no dead ends.",
      },
      {
        title: "Value Before the Ask",
        description:
          "Students first get personalised insights based on their answers. Only then does AINA suggest a session with an expert, booked right inside the chat with day and time chips, a confirmation card, and a WhatsApp reminder.",
      },
      {
        title: "Answers Built for Studying",
        description:
          "Doubt answers are split into a Solution Steps card and a final Solution card, so students can follow the reasoning, not just copy the answer. If a doubt isn't resolved, students can tell AINA what went wrong with one tap.",
      },
      {
        title: "Voice That Works Both Ways",
        description:
          "A clear listening state shows AINA is hearing the student. Voice notes include a transcription, so students can check what AINA understood. In two-way audio, AINA speaks back with her avatar on screen.",
      },
      {
        title: "Limits as a Next Step",
        description:
          "When students reach the voice limit, or try to ask doubts without a subscription, a clear message explains why and offers a way forward: talk to an academic expert.",
      },
    ],
    outcome:
      "AINA shipped as part of the Infinity Learn student app.",
    whatIdMeasure:
      "How many students finish the 7-question diagnosis, how often insights lead to a booked session, how many doubts get marked as unresolved and why, and how students split between text and voice.",
    reflection:
      "Designing an AI mentor isn't only about good answers. It's about making the limits feel clear and fair, so students always know what AINA can do and where to go next.",
    confidentialityNote:
      "Some flows have been simplified for this case study. Student names and content shown are illustrative.",
  },
  {
    id: "student-onboarding",
    slug: "onboarding-experience",
    number: "02",
    title: "Designing a Smoother Student Onboarding Experience",
    tagline: "Collecting profile details in small steps, without stopping students from reaching learning.",
    domain: "Growth · Activation · Multi-step Onboarding",
    confirmedRole: "UI/UX Designer",
    status: "",
    coverImage: "/assets/onb-cover.png",
    coverId: "onb-cover",
    coverFileName: "onb-cover.png",
    coverImageAlt: "Student onboarding flow showing the welcome screen, parent details step, and completion screen.",
    needsScreenshotUpload: false,
    overview:
      "As the platform introduced paid plans, it needed more details from each student: grade, personal information, a parent's contact, and location. There was no flow in the product to collect them.\n\nThe obvious place was sign-up, but adding a long form there would slow students down at the moment they were most likely to leave. So we moved it out of sign-up. After login, students see a short guided onboarding flow they can finish right away or skip. The same details also live in the Profile section, so students can complete or update them anytime.\n\nMy role was to design this flow: three short steps that collect what the business needs without getting in the way of learning.",
    theChallenge:
      "The platform needed details from three areas: the student, their parent, and their location. Asking for all of it at once, on one long form, risked students dropping off before they ever saw a class.",
    constraintsAndContext: [
      "Student details: Name, grade, email, gender, date of birth.",
      "Parent details: A guardian's name, relation, and phone number for progress updates.",
      "Location: Pincode, city, and state, structured so it could extend to other regions later.",
      "Activation first: Profile completion could not block access to learning.",
    ],
    myContribution: [
      "Planned the step-by-step flow and decided what to ask at each step.",
      "Grouped fields into small sections so each screen fits on a phone without long scrolling.",
      "Designed progress tracking, so students always know how much is left.",
      "Designed the skip behaviour, so students can leave at any step and finish later from the Profile section.",
      "Worked with developers on field behaviour and transitions between steps.",
    ],
    keyDesignDecisions: [
      {
        title: "Three short steps instead of one long form",
        description:
          "Fields are split into Personal, Parent, and Location. A progress bar and a \"steps left\" count show how close the student is to finishing.",
      },
      {
        title: "Skip without losing progress",
        description:
          "Every step has a \"Skip for now\" option. Students who skip land on a completion screen that shows what is done, what is missing, and that they can finish it anytime from the Profile section. Students who finish every step get a clear end point instead.",
      },
      {
        title: "Less typing on mobile",
        description:
          "Dropdowns for grade and gender, a date picker for birthdate, a one-tap option to reuse the student's phone number, and location auto-fill. Each one saves the student from typing.",
      },
      {
        title: "Location that is quick now and can grow later",
        description:
          "\"Use current location\" comes first because it is the fastest path. The manual fields are kept simple, so they can change for other regions without redesigning the screen.",
      },
    ],
    outcome:
      "Introduced a guided profile flow after login, with the same details editable from the Profile section, prepared for launch across platforms.",
    reflection:
      "Onboarding is not only about collecting information. It also needs to account for the effort users are willing to invest upfront, and give them a way to continue when they are not ready to finish every step.",
    confidentialityNote:
      "To respect product confidentiality, visuals and details have been recreated and simplified. No unverified numbers are claimed.",
  },
  {
    id: "subscription-experience",
    slug: "subscription-experience",
    number: "03",
    title: "Designing a Subscription Experience from Zero to One",
    tagline: "Structuring a clear course purchase journey, with a cart for students who aren't ready to buy yet.",
    domain: "Subscriptions · Commerce · Cart Journey",
    confirmedRole: "UI/UX Designer",
    status: "",
    coverImage: "/assets/sub-cover.png",
    coverId: "sub-cover",
    coverFileName: "sub-cover.png",
    coverImageAlt: "Subscription Experience placeholder preview",
    coverObjectPosition: "center",
    needsScreenshotUpload: false,
    overview:
      "I designed a subscription experience from the ground up, taking full ownership of the design flow. The solution enabled students to explore courses, compare plans, and enroll directly, or add courses to a cart and come back to them later.\n\nStudents usually buy with a parent's help. A student might find a course when a parent isn't around, or leave midway through checkout. The cart had to hold their choice until they were ready.",
    theChallenge:
      "Starting from business requirements and field specifications, I needed to structure the entire purchase journey from scratch: how course information should be grouped, how plans and pricing should be understood, and how direct enrollment and the cart should coexist without confusion.",
    constraintsAndContext: [
      "0-to-1 scope: No purchase flow existed. UX patterns had to be built from raw requirements.",
      "Two purchase paths: \"Enroll Now\" for students ready to buy, and \"Add to Cart\" for those who want to come back later.",
      "Information density: Plans, validity, features, savings, and prices needed to stay clear on a small mobile screen.",
      "Different checkout needs: Some courses needed only a billing address, while others also needed a shipping address for physical material.",
    ],
    myContribution: [
      "Took full ownership of the end-to-end design flow, from PRD review to handoff.",
      "Structured the user journey across course listing, plan selection, cart, review order, and payment.",
      "Decided the information hierarchy: pricing, savings, validity, and plan features.",
      "Designed cart interactions, item selection, address entry, discount codes, and the price breakdown.",
      "Collaborated closely with developers during implementation and conducted User Acceptance Testing (UAT).",
    ],
    keyDesignDecisions: [
      {
        title: "Structuring the Purchase Journey",
        description:
          "\"Enroll Now\" is the primary action, because the goal is to help students buy. \"Add to Cart\" stays secondary, as a fallback for students who aren't ready yet. The path from course to payment is predictable: choose a plan, review the order, pay.",
      },
      {
        title: "Information Classification & Grouping",
        description:
          "Each course shows its key features, validity, and price with savings. Plans open in a drawer with the most popular one highlighted, and features can be expanded only when needed, so the list stays easy to scan.",
      },
      {
        title: "Integrated Cart Functionality",
        description:
          "The cart works as a \"save for later\" space. Students can select which courses to buy now and keep the rest. If they go back from checkout, the course stays in the cart, so nothing is lost while they wait for a parent or decide later.",
      },
      {
        title: "Dev Handoff & UAT",
        description:
          "Reviewed edge cases with engineers before launch: courses that stop being available after being added to the cart, removing items with undo, empty states, failed payments, and address validation for different countries.",
      },
    ],
    outcome:
      "Established the foundational purchase and cart experience for online subscriptions, verified through design QA, developer handoff, and UAT.",
    reflection:
      "This project gave me the opportunity to own a subscription experience from zero to one—from understanding raw requirements and structuring the journey to reviewing the implemented experience in production.",
    confidentialityNote:
      "Product names, commercial terms, and partner integrations have been omitted or generalized to preserve business confidentiality. Prices and personal details shown in the screens are illustrative.",
  },
  {
    id: "meta-jr-visual-redesign",
    slug: "kids-learning-platform",
    number: "04",
    title: "Refreshing the Visual Experience of Meta Jr",
    tagline: "Turning a dated learning app into a playful, character-guided experience for K–5 learners.",
    domain: "Visual Design · Character Systems · Product UI · K–5",
    confirmedRole: "UI/UX Designer",
    status: "",
    coverImage: "/assets/kid-cover.png",
    coverId: "kid-cover",
    coverFileName: "kid-cover.png",
    coverImageAlt: "The refreshed Meta Jr home screen with the Learn and Homework modules behind it and two kid mascots in front.",
    coverObjectPosition: "center",
    needsScreenshotUpload: false,
    overview:
      "Meta Jr is a learning app for K–5 students, bringing lessons, tests, homework, and activities into one experience on desktop and mobile. I led its visual refresh: the mascots, subject icons, the colour identity of each module, and UI refinement. Another designer supported me in completing the flows.",
    theChallenge:
      "The existing app had become visually dated and relied on conventional UI patterns that didn't connect with young children. The goal was to make it playful, approachable, and easy to navigate, without changing the backend, the timeline, or the navigation structure.",
    constraintsAndContext: [
      "Young learners: Children with developing reading skills, who rely on pictures and colour more than text.",
      "Small hands: Developing motor skills that need large, forgiving tap targets.",
      "Same system underneath: The refresh had to fit existing content and APIs, with no backend rewrites.",
    ],
    myContribution: [
      "Led the visual refresh across Home, Learn, Tests, Homework, Activities, and Reports.",
      "Refreshed the existing mascots using AI-assisted generation (Gemini), keeping them recognisable while giving them a softer, more expressive cartoon style, then curated, refined, and integrated them across each module.",
      "Designed a set of 11 subject icons. I explored ideas with AI, then drew and refined each one as vectors so the set feels consistent.",
      "Assigned each module a distinct colour from our existing colour library.",
      "Refined UI components, buttons, and cards for touch, with larger targets and less clutter.",
      "Worked closely with front-end developers during asset implementation.",
    ],
    keyDesignDecisions: [
      {
        title: "Character-Guided Module Identities",
        description:
          "Each area has a familiar guide: the Owl for Learn, the Boy for Tests, the Girl for Homework, and both kids for Activities. Children learn where they are by who they see. I used the original mascots as the reference, so returning kids would still recognise their guides.",
      },
      {
        title: "Recognition Through Visual Cues",
        description:
          "Young children recognise pictures and colour faster than words. Each subject has its own icon, from an open book for English to a globe for EVS, and language subjects use their own script letter, so kids can find a subject without reading its name. Each module also has a distinct colour from our existing colour library, so kids instantly know where they are.",
      },
      {
        title: "Touch-Friendly Hierarchy",
        description:
          "Larger tap targets, less dense layouts, and visual cards instead of lists. Test questions use picture prompts and big answer buttons, so children can work independently.",
      },
      {
        title: "Celebrating Progress, Not Just Scores",
        description:
          "The old report used a pie chart that young children couldn't read. The new one shows correct, incorrect, and unattempted answers as big, simple icons, with a cheerful message and the owl, so finishing a test feels like an achievement.",
      },
    ],
    outcome:
      "The refreshed experience launched in the Meta Jr app, and its Play Store rating improved after release, with positive feedback from users.",
    reflection:
      "Meta Jr brought together my visual design background and product UI work. Designing for young children taught me to design for how they recognise things, not how adults read.",
    confidentialityNote:
      "Some visuals have been simplified for portfolio presentation. Student names and data shown are illustrative.",
  },
];

export const WORK_EXPERIENCE: WorkExperience[] = [
  {
    company: "Infinity Learn",
    role: "UI/UX Designer",
    period: "June 2025 — Present",
    location: "Bengaluru, Karnataka, India",
    logoUrl: "/assets/infinity-learn.jpg",
    description:
      "Designing student, parent, and admin experiences across core learning products, onboarding, subscriptions, assessment reports, and AI-powered learning.",
    responsibilities: [
      "Translate product requirements and PRDs into comprehensive user flows, interaction models, and interface designs.",
      "Identify assumptions, technical dependencies, edge cases, and UX considerations while shaping solutions with Product Managers.",
      "Design interfaces and reusable pattern libraries with rigorous attention to usability, consistency, and visual polish.",
      "Collaborate directly with engineering teams through design handoff, implementation reviews, and User Acceptance Testing (UAT).",
    ],
  },
  {
    company: "Rightwaay Mobility Pvt. Ltd.",
    role: "Visual Designer & Digital Marketer",
    period: "December 2024 — May 2025",
    location: "Chennai, Tamil Nadu, India",
    logoUrl: "/assets/rightwaay.jpeg",
    description:
      "Worked across web design, visual communication, marketing assets, motion/video work, and digital web experiences while supporting campaigns.",
    responsibilities: [
      "Created visual assets and communication design for digital marketing and brand initiatives.",
      "Built and maintained responsive website interfaces using HTML, CSS, Bootstrap, and JavaScript.",
      "Supported digital marketing activities, organic SEO, and Meta advertising campaigns.",
    ],
  },
  {
    company: "OneVarsity",
    role: "UI/UX Designer",
    period: "May 2024 — December 2024",
    location: "Gurugram, Haryana, India",
    logoUrl: "/assets/onevarsity.svg",
    description:
      "First professional UI/UX design role. Led the end-to-end design of a 0-to-1 platform, owning the experience from initial wireframes to implementation support.",
    responsibilities: [
      "Owned user journeys from early wireframing and interaction architecture through high-fidelity design.",
      "Worked closely with developers to establish foundational UX patterns and improve interface usability.",
      "Conducted implementation reviews and handoff documentation for core platform modules.",
    ],
    flaggedNote:
      "Verification note: The live portfolio lists May 2024 — December 2024, whereas earlier resume notes indicated May 2024 — November 2024. Displayed per live portfolio source; flagged for confirmation.",
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: "T John College",
    degree: "Master of Computer Application (MCA)",
    period: "November 2021 — November 2023",
    location: "Bengaluru, Karnataka, India",
  },
  {
    institution: "IHRD College of Applied Science",
    degree: "Bachelor of Computer Application (BCA)",
    period: "June 2018 — March 2021",
    location: "Adoor, Kerala, India",
  },
];

export const SKILL_CLUSTERS = [
  {
    category: "Product & Interaction Design",
    skills: [
      "User flows & journey mapping",
      "Wireframing & interactive prototyping",
      "Multi-step onboarding architecture",
      "Conversational UI & voice interactions",
      "Cart & checkout purchase flows",
    ],
  },
  {
    category: "UI Craft & Systems",
    skills: [
      "Design systems & component libraries",
      "Information hierarchy & typography",
      "Responsive layout & edge-case design",
      "Character & thematic illustration",
      "Accessibility & touch target design",
    ],
  },
  {
    category: "Cross-Functional Execution",
    skills: [
      "PRD review & assumption mapping",
      "Developer handoff & design tokens",
      "User Acceptance Testing (UAT)",
      "Technical feasibility collaboration",
    ],
  },
  {
    category: "Technical Foundation",
    skills: [
      "HTML, CSS & Bootstrap",
      "JavaScript fundamentals",
      "Design QA & browser testing",
      "Digital marketing & SEO basics",
    ],
  },
];
