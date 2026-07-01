// formData.js
// All form content lives here — header info, sections, and questions.
// Edit this file to change form text without touching the UI logic.

export const formHeader = {
  // Cover/banner image shown above the header card, like a Google Form with
  // a header image attached. Swap this URL for your own image.
  coverImage:
    "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1200&h=300&fit=crop",
  title: "HERCareer 2.0 — Learning Readiness & Interest Assessment",
  description:
    "This assessment helps us understand your readiness to restart your career and which track best matches your interests. Please rate each statement honestly — there are no right or wrong answers.",
  // Free-text "About HERCareer 2.0" box rendered under the description,
  // styled like a Google Forms text block.
  aboutText:
    "HERCareer 2.0 is a returnship program designed for women restarting their careers after a break. Over the next few weeks, you'll explore in-demand AI-powered skill tracks, build confidence, and get matched to a path that fits your interests and goals.",
};

// Likert scale shown for every rating question.
// (Replaces the original 1–5 numeric score with labeled options.)
export const likertOptions = [
  "Strongly Disagree",
  "Disagree",
  "Neutral",
  "Agree",
  "Strongly Agree",
];

// Each section = one Google-Forms-style "card".
// type: "text"   -> open-ended paragraph question
// type: "likert" -> 5-point scale question using likertOptions above
export const formSections = [
  {
    id: "learning-readiness",
    title: "Learning Readiness",
    description: "Rate how much you agree with each statement below.",
    questions: [
      {
        id: "lr-1",
        type: "likert",
        text: "I am confident that I can restart my career successfully.",
        required: true,
      },
      {
        id: "lr-2",
        type: "likert",
        text: "I am ready to step outside my comfort zone.",
        required: true,
      },
      {
        id: "lr-3",
        type: "likert",
        text: "I am committed to completing a training program.",
        required: true,
      },
      {
        id: "lr-4",
        type: "likert",
        text: "I can dedicate time every day to learning.",
        required: true,
      },
      {
        id: "lr-5",
        type: "likert",
        text: "I can manage work and personal commitments effectively.",
        required: true,
      },
    ],
  },
  {
    id: "candidate-assessment",
    title: "Step 1: Candidate Assessment",
    description: "",
    questions: [
      {
        id: "ca-1",
        type: "text",
        text: "What brings you here to HERCareer 2.0?",
        required: true,
      },
    ],
  },
  {
    id: "ai-prompt-engineering",
    title: "AI in Prompt Engineering",
    description: "Rate how much you agree with each statement below.",
    questions: [
      {
        id: "ape-1",
        type: "likert",
        text: "I like using AI tools like ChatGPT to get answers or ideas.",
        required: true,
      },
      {
        id: "ape-2",
        type: "likert",
        text: "I enjoy asking AI the right questions to get better results.",
        required: true,
      },
      {
        id: "ape-3",
        type: "likert",
        text: "I like using AI to write, create images, or solve problems.",
        required: true,
      },
      {
        id: "ape-4",
        type: "likert",
        text: "I want to learn how AI can make work easier and faster.",
        required: true,
      },
      {
        id: "ape-5",
        type: "likert",
        text: "I would like to build a career using AI tools.",
        required: true,
      },
    ],
  },
  {
    id: "accounts",
    title: "Accounts (Accounting & Finance)",
    description: "Rate how much you agree with each statement below.",
    questions: [
      {
        id: "acc-1",
        type: "likert",
        text: "I like working with numbers.",
        required: true,
      },
      {
        id: "acc-2",
        type: "likert",
        text: "I enjoy keeping money and financial records organised.",
        required: true,
      },
      {
        id: "acc-3",
        type: "likert",
        text: "I like preparing bills, invoices, and expense records.",
        required: true,
      },
      {
        id: "acc-4",
        type: "likert",
        text: "I enjoy checking and managing money carefully.",
        required: true,
      },
      {
        id: "acc-5",
        type: "likert",
        text: "I would like to work in accounting, banking, or finance.",
        required: true,
      },
    ],
  },
  {
    id: "ai-digital-marketing",
    title: "AI in Digital Marketing",
    description: "Rate how much you agree with each statement below.",
    questions: [
      {
        id: "adm-1",
        type: "likert",
        text: "I like creating social media posts.",
        required: true,
      },
      {
        id: "adm-2",
        type: "likert",
        text: "I enjoy using AI to create content.",
        required: true,
      },
      {
        id: "adm-3",
        type: "likert",
        text: "I like learning about online trends.",
        required: true,
      },
      {
        id: "adm-4",
        type: "likert",
        text: "I enjoy promoting products online.",
        required: true,
      },
      {
        id: "adm-5",
        type: "likert",
        text: "I would like to work in AI Digital Marketing.",
        required: true,
      },
    ],
  },
  {
    id: "ai-full-stack",
    title: "AI in Full Stack Development",
    description: "Rate how much you agree with each statement below.",
    questions: [
      {
        id: "afs-1",
        type: "likert",
        text: "I like creating websites.",
        required: true,
      },
      {
        id: "afs-2",
        type: "likert",
        text: "I enjoy learning computer programming.",
        required: true,
      },
      {
        id: "afs-3",
        type: "likert",
        text: "I like solving coding problems.",
        required: true,
      },
      {
        id: "afs-4",
        type: "likert",
        text: "I enjoy building software and apps.",
        required: true,
      },
      {
        id: "afs-5",
        type: "likert",
        text: "I would like a career in AI Full Stack Development.",
        required: true,
      },
    ],
  },
  {
    id: "ai-video-editing",
    title: "AI in Video Editing",
    description: "Rate how much you agree with each statement below.",
    questions: [
      {
        id: "ave-1",
        type: "likert",
        text: "I like creating and editing videos.",
        required: true,
      },
      {
        id: "ave-2",
        type: "likert",
        text: "I enjoy making videos for YouTube or social media.",
        required: true,
      },
      {
        id: "ave-3",
        type: "likert",
        text: "I like using AI tools to edit videos.",
        required: true,
      },
      {
        id: "ave-4",
        type: "likert",
        text: "I enjoy adding music, effects, and text to videos.",
        required: true,
      },
      {
        id: "ave-5",
        type: "likert",
        text: "I would like a career in AI Video Editing.",
        required: true,
      },
    ],
  },
  {
    id: "ai-graphic-design",
    title: "AI in Graphic Designing",
    description: "Rate how much you agree with each statement below.",
    questions: [
      {
        id: "agd-1",
        type: "likert",
        text: "I enjoy creating logos, posters, or social media graphics.",
        required: true,
      },
      {
        id: "agd-2",
        type: "likert",
        text: "I have an interest in colours, layouts, and visual creativity.",
        required: true,
      },
      {
        id: "agd-3",
        type: "likert",
        text: "I enjoy using design software or AI tools to create artwork.",
        required: true,
      },
      {
        id: "agd-4",
        type: "likert",
        text: "I like expressing ideas through visual designs.",
        required: true,
      },
      {
        id: "agd-5",
        type: "likert",
        text: "I would enjoy designing branding materials, advertisements, or digital content.",
        required: true,
      },
    ],
  },
  {
    id: "english-msoffice-ai",
    title: "English Communication & MS Office With AI",
    description: "Rate how much you agree with each statement below.",
    questions: [
      {
        id: "ems-1",
        type: "likert",
        text: "I enjoy creating professional documents, presentations, or spreadsheets to organize and present information.",
        required: true,
      },
      {
        id: "ems-2",
        type: "likert",
        text: "I like communicating my ideas clearly through speaking, writing, or presentations.",
        required: true,
      },
      {
        id: "ems-3",
        type: "likert",
        text: "I am interested in using AI tools to improve my productivity, writing, and everyday work.",
        required: true,
      },
      {
        id: "ems-4",
        type: "likert",
        text: "I enjoy learning digital tools such as Microsoft Word, Excel, PowerPoint, and AI applications to solve real-world tasks.",
        required: true,
      },
      {
        id: "ems-5",
        type: "likert",
        text: "I would enjoy a career where I use communication, computer applications, and AI to support business, office, or professional work.",
        required: true,
      },
    ],
  },
];