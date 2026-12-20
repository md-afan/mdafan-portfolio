"use strict";

// Add a project by copying an entry. Use null if the project has no live demo.
// The fourth entry automatically enables category filters.
const projects = [
  {
    name: "QuizGen AI",
    category: "AI",
    image: "assets/project-1.png",
    thumbnail: "assets/thumb-1.webp",
    alt: "QuizGen AI document upload homepage with supported file types and quiz generation options",
    summary: "Students can turn a PDF, DOCX or text file into practice questions without writing each one by hand.",
    stack: ["React", "Node.js", "Gemini API"],
    problem: "Writing practice questions from lecture notes takes time away from revision.",
    solution: "I connected a React interface to a Gemini-powered workflow that generates quiz questions from the student’s own material.",
    features: ["Upload PDF, DOCX and TXT study materials", "Generate questions from the uploaded content", "Practice with an interactive quiz"],
    github: "https://github.com/md-afan/QuizGen_AI",
    demo: "https://quizgenai-afan.vercel.app/"
  },
  {
    name: "LearnCode",
    category: "Learning",
    image: "assets/project-2.png",
    thumbnail: "assets/thumb-2.webp",
    alt: "LearnCode homepage showing the course catalogue link and Browse Courses button",
    summary: "Learners can read a coding lesson, try a hands-on exercise and check their understanding with a quiz in one place.",
    stack: ["JavaScript", "Express.js", "MongoDB"],
    problem: "Switching between tutorials and separate practice sites can interrupt a coding lesson.",
    solution: "I built a learning platform that brings course navigation, lesson content and practice together, with Express.js and MongoDB on the backend.",
    features: ["Browse programming courses", "Work through guided lessons", "Practice with exercises and quizzes"],
    github: "https://github.com/md-afan/LearnCode-E-Learning-Platform",
    demo: null
  },
  {
    name: "ApplyFlow AI",
    category: "AI",
    image: "assets/applyai.png",
    thumbnail: "assets/apply1.png",
    alt: "ApplyFlow AI dashboard displaying job applications, AI skill analysis, interviews and application statistics",

    summary: "An AI-powered full-stack platform that helps students and job seekers track applications, analyze skill gaps, manage interviews and monitor career progress.",

    stack: [
        "Next.js",
        "React",
        "Tailwind CSS",
        "Node.js",
        "Express.js",
        "Supabase",
        "PostgreSQL",
        "OpenRouter",
        "Inngest",
        "Playwright"
    ],

    problem: "Managing job and internship applications across spreadsheets, emails and multiple platforms makes it difficult to track deadlines, interviews, required skills and application progress.",

    solution: "I developed a centralized application tracking platform using REST APIs, Supabase PostgreSQL, AI-powered job analysis and scheduled background processing to simplify the entire job application journey.",

    features: [
        "Track job and internship applications",
        "AI-powered job description and skill gap analysis",
        "Secure authentication using Supabase Auth",
        "Application dashboard and progress analytics",
        "Interview scheduling and tracking",
        "Deadline and follow-up reminders",
        "Scheduled background jobs using Inngest",
        "Downloadable PDF reports using Playwright"
    ],

    github: "https://github.com/md-afan/applyflow-ai",
    demo: "https://applyflow-ai-theta.vercel.app/"
  },
  {
    name: "AI Decision Flow",
    category: "AI",
    image: "assets/ai_decision.png",
    thumbnail: "assets/ai_decision.png",

    alt: "AI Decision Flow visual workflow editor with AI decision nodes, YES/NO branches and execution logs",

    summary: "An AI-powered visual workflow automation platform that dynamically executes decision-based workflows using AI models and event-driven backend processing.",

    stack: [
        "React",
        "Vite",
        "React Flow",
        "Shadcn UI",
        "CSS",
        "Node.js",
        "Express.js",
        "Inngest",
        "OpenAI SDK",
        "OpenRouter"
    ],

    problem: "Traditional rule-based automation systems struggle to understand natural language inputs and make intelligent decisions in dynamic workflows.",

    solution: "I developed a visual workflow automation system that integrates AI-powered decision nodes with backend REST APIs and Inngest for event-driven execution, allowing workflows to dynamically follow YES/NO branches based on AI responses.",

    features: [
        "Interactive visual workflow builder using React Flow",
        "Create and configure AI decision nodes",
        "Edit AI decision prompts directly within nodes",
        "Connect workflow nodes through YES/NO branches",
        "Process real-world customer messages using AI",
        "AI-powered decision making through OpenRouter",
        "Event-driven workflow execution using Inngest",
        "Automatic conditional workflow routing",
        "Step-by-step workflow execution",
        "Detailed execution history and logs",
        "Backend REST API integration using Express.js"
    ],

    github: "https://github.com/md-afan/be-09-ai-decision-flow",
    demo: ""
  },

  {
    name: "RAG-Based AI Knowledge Assistant",
    category: "AI",
    image: "assets/rag.png",
    thumbnail: "assets/rag.png",

    alt: "RAG-based AI Knowledge Assistant interface displaying document uploads, AI-generated answers and retrieved source references",

    summary: "An AI-powered document question-answering system that uses Retrieval-Augmented Generation (RAG) to retrieve relevant information and generate context-aware answers from uploaded documents.",

    stack: [
        "Python",
        "FastAPI",
        "ChromaDB",
        "Sentence Transformers",
        "Gemini API",
        "HTML",
        "CSS",
        "JavaScript"
    ],

    problem: "Manually searching through lengthy documents is time-consuming, while traditional AI chatbots may generate inaccurate answers without relevant document context.",

    solution: "I developed a RAG-based knowledge assistant that extracts and chunks document content, generates vector embeddings, stores them in ChromaDB, and retrieves relevant information to produce grounded answers using Google Gemini.",

    features: [
        "PDF and TXT document upload up to 15 MB by default",
        "Automatic text extraction and document chunking",
        "Local vector embedding generation using Sentence Transformers",
        "Persistent vector storage using ChromaDB",
        "Semantic search and relevant context retrieval",
        "Gemini-powered context-aware answer generation",
        "Retrieval-only mode without an API key",
        "Source filename and document chunk references",
        "Indexed document listing and deletion",
        "REST API development using FastAPI",
        "Interactive Swagger API documentation",
        "Responsive browser-based user interface"
    ],

    github: "https://github.com/md-afan/RAG-Based-AI-Knowledge-Assistant",
    demo: ""
  },

  {
    name: "Stack Web",
    category: "Backend",
    image: "assets/api2.png",
    thumbnail: "assets/api.png",

    alt: "Stack Web frontend interface demonstrating Node.js and Express backend API communication",

    summary: "A full-stack web application demonstrating frontend-backend communication through REST APIs, asynchronous JavaScript and server-side processing.",

    stack: [
        "HTML5",
        "CSS3",
        "JavaScript",
        "Node.js",
        "Express.js",
        "REST API"
    ],

    problem: "Understanding how frontend applications communicate with backend servers and dynamically retrieve data through APIs.",

    solution: "I developed a lightweight full-stack application using Node.js and Express.js to handle HTTP requests, return JSON responses and dynamically display server data on the frontend using JavaScript.",

    features: [
        "REST API development using Node.js and Express.js",
        "Frontend and backend integration",
        "Asynchronous data fetching using Fetch API",
        "HTTP request and response handling",
        "JSON-based data exchange",
        "Dynamic frontend content rendering",
        "Lightweight client-server architecture"
    ],

    github: "https://github.com/md-afan/stack-web",
    demo: ""
  },

  {
    name: "Voice Command Calculator",
    category: "Utilities",
    image: "assets/project-3.png",
    thumbnail: "assets/thumb-3.webp",
    alt: "Voice Command Calculator with separate areas for spoken input and the calculated result",
    summary: "A hands-free calculator that turns spoken arithmetic into a displayed calculation and reads the result aloud.",
    stack: ["HTML/CSS", "JavaScript", "Web Speech API"],
    problem: "Typing a calculation can be awkward when your hands are busy.",
    solution: "I used the Web Speech API to capture speech, show the recognised expression and announce the result. Voice input needs a compatible browser and microphone permission.",
    features: ["Recognise a spoken calculation", "Display the input and calculated output separately", "Read results using speech synthesis"],
    github: "https://github.com/md-afan/Voice_Command_Calculator",
    demo: "https://md-afan94.netlify.app/"
  }
];

const $ = (selector) => document.querySelector(selector);
const root = document.documentElement;
const theme = $("#theme");
const nav = $("#navigation");
const menu = $("#menu");
const compact = matchMedia("(max-width: 69rem)");
const links = [...nav.querySelectorAll("a")];
const sections = links.map(link => $(link.hash));
$("#year").textContent = new Date().getFullYear();

// Preserve colour preferences independently for each layout.
const designButton = $("#design-button");
const designList = $("#design-list");
const picker = $(".style-picker");
const choices = [...designList.querySelectorAll("button")];

function remember(key, value) {
  try { localStorage.setItem("mdafan-v2-" + key, value); } catch { /* Private mode */ }
}
function updateTheme() {
  const dark = root.dataset.theme === "dark";
  theme.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
  theme.title = theme.getAttribute("aria-label");
  $('meta[name="theme-color"]').content = getComputedStyle(root).getPropertyValue("--page").trim();
  choices.forEach(choice => {
    const current = choice.dataset.choice === root.dataset.design;
    choice.setAttribute("aria-pressed", String(current));
    if (current) {
      const label = choice.querySelector("strong").textContent;
      designButton.setAttribute("aria-label", "Change design, current design " + label);
      designButton.title = "Design · " + label;
    }
  });
}
function setPicker(open) {
  designList.hidden = !open;
  designButton.setAttribute("aria-expanded", String(open));
  if (open) {
    setMenu(false);
    designList.querySelector('[aria-pressed="true"]').focus({preventScroll:true});
  }
}
designButton.addEventListener("click", () => setPicker(designList.hidden));
choices.forEach(choice => {
  choice.addEventListener("click", () => {
    const section = sections.find(section => section.getBoundingClientRect().bottom > innerHeight * .34);
    const oldTop = section?.getBoundingClientRect().top;
    const design = choice.dataset.choice;
    root.dataset.design = design;
    root.dataset.theme = initialMode(design);
    remember("design", design);
    updateTheme();
    setPicker(false);
    designButton.focus({preventScroll:true});
    // Keep the current section in view when the heights above it change.
    if (section && section !== sections[0]) {
      const change = section.getBoundingClientRect().top - oldTop;
      window.scrollBy({ top: change, behavior: "instant" });
    }
    renderScroll();
  });
});
picker.addEventListener("keydown", event => {
  if (event.key === "Escape" && !designList.hidden) {
    setPicker(false);
    designButton.focus();
  }
  if (!["ArrowDown","ArrowUp","Home","End"].includes(event.key)) return;
  event.preventDefault();
  if (designList.hidden) return setPicker(true);
  const step = event.key === "ArrowDown" ? 1 : -1;
  let index = (choices.indexOf(document.activeElement) + choices.length + step) % choices.length;
  if (event.key === "Home") index = 0;
  if (event.key === "End") index = choices.length - 1;
  choices[index].focus();
});
for (const event of ["click","focusin"]) {
  document.addEventListener(event, e => {
    if (!picker.contains(e.target)) setPicker(false);
  });
}
theme.addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  remember(root.dataset.design, root.dataset.theme);
  updateTheme();
});
updateTheme();

// Keep the tab order consistent with the visible header.
function setMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  nav.classList.toggle("visible", open);
}
function layoutMenu() {
  setMenu(false);
  if (compact.matches) $(".controls").after(nav);
  else $(".controls").before(nav);
}
compact.addEventListener("change", layoutMenu);
layoutMenu();
menu.addEventListener("click", () => setMenu(!nav.classList.contains("visible")));
nav.addEventListener("click", event => {
  const link = event.target.closest("a");
  if (!link) return;
  setMenu(false);
  const destination = $(link.hash);
  destination.tabIndex = -1;
  destination.focus({ preventScroll: true });
});
document.addEventListener("click", event => {
  if (!nav.contains(event.target) && !menu.contains(event.target)) setMenu(false);
});
document.addEventListener("focusin", event => {
  if (!nav.contains(event.target) && event.target !== menu) setMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && nav.classList.contains("visible")) {
    setMenu(false);
    menu.focus();
  }
});

let active = -1;
function renderScroll() {
  const distance = Math.max(root.scrollHeight - innerHeight, 1);
  const progress = Math.max(0, Math.min(1, scrollY / distance));
  let current = 0;
  sections.forEach((section, i) => {
    if (section.getBoundingClientRect().top <= Math.max(104, innerHeight * .34)) current = i;
  });
  if (distance - scrollY < 3) current = sections.length - 1;
  if (current !== active) {
    links.forEach((link, i) => {
      if (i === current) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
    active = current;
  }
  $("#progress").style.transform = "scaleX(" + progress + ")";
  const hideUp = scrollY < innerHeight * .75 || distance - scrollY < 110;
  if ($("#up").hidden !== hideUp) $("#up").hidden = hideUp;
}
// Use the scroll event directly. Hash changes also cover keyboard jumps
// and restored positions in browsers that defer animation frames.
window.addEventListener("scroll", renderScroll, { passive: true });
window.addEventListener("hashchange", renderScroll);
window.addEventListener("resize", renderScroll);
window.addEventListener("pageshow", renderScroll);

if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const reveal = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("enter");
        reveal.unobserve(entry.target);
      }
    });
  }, { rootMargin: "0px 0px -30px" });
  document.querySelectorAll(".reveal").forEach(item => reveal.observe(item));
}

// Project rendering uses only the local, developer-edited data above.
const cards = $("#cards");
const filters = $("#filters");
const dialog = $("#detail");
const icon = name => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"></use></svg>`;
const list = items => items.map(item => `<li>${item}</li>`).join("");

function projectLinks(project) {
  const link = (url, symbol, label) => url ?
    `<a href="${url}" target="_blank" rel="noopener noreferrer" aria-label="${label} for ${project.name}">${icon(symbol)}${label}</a>` : "";
  return `<div class="project-links">${link(project.github,"github","GitHub")}${link(project.demo,"globe","Live Demo")}</div>`;
}

function showDetails(project) {
  $("#detail-body").innerHTML = `
    <h2 id="project-title">${project.name}</h2>
    <img src="${project.image}" alt="${project.alt}">
    <h3>The problem</h3><p>${project.problem}</p>
    <h3>How I built it</h3><p>${project.solution}</p>
    <h3>Key features</h3><ul class="bullets">${list(project.features)}</ul>
    <ul class="tags" aria-label="Technologies">${list(project.stack)}</ul>
    ${projectLinks(project)}`;
  dialog.showModal();
  dialog.scrollTop = 0;
}
$("#dismiss").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});

function renderProjects(category = "All") {
  cards.replaceChildren();
  projects.forEach(project => {
    if (category !== "All" && category !== project.category) return;
    const card = document.createElement("article");
    card.className = "project-card";
    card.innerHTML = `
      <img src="${project.thumbnail || project.image}" alt="${project.alt}" width="960" height="455" loading="lazy" decoding="async">
      <div class="project-content">
        <h3>${project.name}</h3>
        <p>${project.summary}</p>
        <ul class="tags" aria-label="Technologies">${list(project.stack)}</ul>
        ${projectLinks(project)}
        <button class="button secondary" aria-haspopup="dialog" aria-label="View Details for ${project.name}">View Details</button>
      </div>`;
    card.querySelector("button").addEventListener("click", () => showDetails(project));
    cards.append(card);
  });
  renderScroll();
}
if (projects.length > 3) {
  filters.hidden = false;
  const categories = new Set(["All", ...projects.map(project => project.category)]);
  categories.forEach(category => {
    const button = document.createElement("button");
    button.textContent = category;
    button.setAttribute("aria-pressed", String(category === "All"));
    button.addEventListener("click", () => {
      for (const item of filters.children) item.setAttribute("aria-pressed", String(item === button));
      renderProjects(category);
    });
    filters.append(button);
  });
}
renderProjects();

// Clipboard permissions vary between browsers and local files.
let copyTimer;
$("#copy").addEventListener("click", async () => {
  const email = $(".email-row a");
  const result = $("#copy-message");
  clearTimeout(copyTimer);
  try {
    await navigator.clipboard.writeText(email.textContent.trim());
    result.textContent = "Email copied.";
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(email);
    selection.removeAllRanges();
    selection.addRange(range);
    result.textContent = "Email selected. Use your device’s Copy command.";
  }
  copyTimer = setTimeout(() => { result.textContent = ""; }, 4500);
});

const form = $("#message-form");
const responseText = $("#response");
const submitButton = form.querySelector("button");
for (const field of form.querySelectorAll("[required]")) {
  field.addEventListener("input", () => {
    field.setCustomValidity(field.value && !field.value.trim() ? "Please enter text here." : "");
    if (!submitButton.disabled) responseText.textContent = "";
  });
}

form.addEventListener("submit", async event => {
  event.preventDefault();
  if (submitButton.disabled || !form.reportValidity()) return;
  submitButton.disabled = true;
  form.setAttribute("aria-busy", "true");
  submitButton.querySelector("span").textContent = "Sending…";
  responseText.textContent = "";
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 18000);
  try {
    const response = await fetch(form.action, {
      method: "POST", body: new FormData(form),
      headers: { Accept: "application/json" }, signal: controller.signal
    });
    const data = await response.json();
    if (!response.ok || data.ok === false || data.errors?.length || data.error) throw new Error("Submission rejected");
    form.reset();
    responseText.dataset.result = "success";
    responseText.textContent = "Thanks for getting in touch. Your message was sent.";
  } catch {
    responseText.dataset.result = "error";
    responseText.textContent = "I couldn’t confirm delivery. Your message is still here. Please try again or use the email link.";
  } finally {
    clearTimeout(timer);
    form.removeAttribute("aria-busy");
    submitButton.disabled = false;
    submitButton.querySelector("span").textContent = "Send Message";
  }
});
