export interface CaseStudy {
  id: string;
  title: string;
  metrics: {
    highlight: string;
    label: string;
  }[];
  description: string;
  method: string;
}

export interface SkillTag {
  name: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "gav-farming",
    title: "GAV Farming",
    metrics: [
      { highlight: "₹3,00,000", label: "In Sales" },
      { highlight: "200+", label: "Mango Boxes Sold" }
    ],
    description: "Successfully scaled seasonal direct-to-consumer sales for premium farm produce within a highly compressed timeframe.",
    method: "Refined the brand's direct-to-consumer messaging, leveraged local community groups and micro-channels for hyper-targeted reach, and structured a friction-free pre-order pipeline that secured high-volume commitments before harvest."
  },
  {
    id: "chanikya-high-school",
    title: "Chanikya High School",
    metrics: [
      { highlight: "200+", label: "Admissions Increase YoY" }
    ],
    description: "Re-engineered the local positioning and digital outreach for an established educational institution to reverse stagnation.",
    method: "Created a localized community-first social campaign focused on student success stories, modernized the digital brand messaging to align with parent aspirations, and trained staff on systematic execution and follow-ups."
  }
];

export const SKILL_TAGS: string[] = [
  "Positioning",
  "Social Strategy",
  "Brand Messaging",
  "Hands-on Execution",
  "AI-assisted Workflows"
];
