// Each project card uses a self-contained SVG, with no third-party image requests.
function illustration(title, labels, color) {
  const nodes = labels.map((label, index) => {
    const x = 115 + 185 * index;
    return '<rect x="' + (x - 73) + '" y="161" width="146" height="62" rx="14" fill="#15213b" stroke="' + color + '"/><text x="' + x + '" y="199" fill="white" font-size="19" text-anchor="middle">' + label + '</text>';
  }).join('');
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 320" font-family="sans-serif"><rect width="600" height="320" fill="#0b1226"/><text x="300" y="113" font-size="29" font-weight="bold" text-anchor="middle" fill="' + color + '">' + title + '</text><path d="M115 192H485" stroke="' + color + '" stroke-width="3"/>' + nodes + '</svg>';
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

export const projectsData = [
  {
    id: 1,
    title: "College Q&A",
    description: "Built a FastAPI service that answers routine questions directly and searches college information with ChromaDB before generating local responses with Ollama.",
    tags: ["Python","FastAPI","ChromaDB","Ollama"],
    githubLink: "https://github.com/Krishna-arjuna/AI-Chatbot-for-college-administration-website",
    demoLink: "",
    imageUrl: illustration("POST /chat", ["Question","Search","Answer"], "#63e3cb")
  },
  {
    id: 2,
    title: "Subscription Tracker",
    description: "Built an Express API that links subscriptions to signed-in users and schedules email reminders 7, 5, 2 and 1 day before renewal.",
    tags: ["Node.js","Express","MongoDB","JWT"],
    githubLink: "https://github.com/Krishna-arjuna/Subscription-tracker",
    demoLink: "",
    imageUrl: illustration("Renewal reminders", ["7 &amp; 5 days","2 days","1 day"], "#b7a0ff")
  },
  {
    id: 3,
    title: "Agent Management",
    description: "Built an admin dashboard with role-based API access. A round-robin demo distributes five sample contacts across active agents.",
    tags: ["React","Node.js","MongoDB","JWT"],
    githubLink: "https://github.com/Krishna-arjuna/Agent-mangament",
    demoLink: "",
    imageUrl: illustration("Contact assignment", ["5 leads","Agent A","Agent B"], "#ffbd83")
  }
];
