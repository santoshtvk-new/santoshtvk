const portfolioData = {
  projects: [
    {
      index: "01", title: "py4quality", subtitle: "Python package · Browser automation",
      summary: "I built a Python library that drives Chromium directly through the Chrome DevTools Protocol.",
      highlights: ["Install with pip install py4quality and import pyquality", "Use tap and write or familiar click and fill aliases", "Run without a Selenium or Playwright runtime"],
      tags: ["automation", "platform"], href: "https://pypi.org/project/py4quality/",
      source: "https://github.com/santoshtvk-new/Pyquality"
    },
    {
      index: "02", title: "MMM", subtitle: "Monthly Money Management",
      summary: "A Flask and SQLAlchemy app for tracking salary cycles, loans and investments.",
      highlights: ["Import CSV transactions and review dashboard trends", "Manage accounts with encrypted financial fields"],
      tags: ["platform"], href: "https://github.com/santoshtvk-new/MMM"
    },
    {
      index: "03",
      title: "Pynfinity",
      subtitle: "Founder & solo developer",
      summary:
        "I built a Flask knowledge platform with 200+ technical posts and 6+ developer tools.",
      highlights: [
        "Architected a developer resource hub using Python and practical web technologies",
        "Integrated interactive learning tools and automation-friendly reference modules",
        "Evolving the platform toward AI-ready support utilities",
      ],
      tags: ["platform", "ai", "mobile"],
      href: "https://pynfinity.com",
    },
    {
      index: "04",
      title: "Custom Interaction Engine",
      subtitle: "Automation Innovation",
      summary:
        "A browser interaction recorder and replay engine built to capture complex flows for repeatable testing and reliable debugging.",
      highlights: [
        "Reduced bug reproduction friction across agile teams",
        "Focused on replay fidelity and autonomous testing potential",
        "Demonstrates product thinking beyond standard tooling",
      ],
      tags: ["automation", "platform"],
    },
    {
      index: "05",
      title: "Regex Lab & Evaluation Portal",
      subtitle: "Full-Stack Utility",
      summary:
        "A dual-purpose utility for regular-expression debugging and technical evaluation with dynamic scoring and structured question flows.",
      highlights: [
        "Real-time regex visualization and feedback",
        "JSON-driven coding and MCQ assessments",
        "Useful for interview workflows and developer education",
      ],
      tags: ["platform", "automation"],
    },
    {
      index: "06",
      title: "REST Architecture Showcase",
      subtitle: "Backend Engineering",
      summary:
        "A Python and Flask sandbox demonstrating sound API design, request handling, and online code execution patterns.",
      highlights: [
        "Secure multi-method API handling",
        "Integrated Python experimentation patterns",
        "Useful as a blueprint for scalable utility development",
      ],
      tags: ["platform", "automation"],
    },
    {
      index: "07",
      title: "Career Atlas",
      subtitle: "Interactive career map",
      summary: "Explore my engineering work in 11 chapters, from wind turbines to Python developer tools.",
      highlights: ["Choose any of five destinations", "Take a guided 60-second tour"],
      tags: ["platform", "automation", "ai"],
      href: "santosh_tvk_automation_quest/index.html",
    },
  ],
  skills: [
    {
      title: "Automation Architecture",
      summary:
        "End-to-end framework design across UI, API, and database layers in mission-critical environments.",
      example: "Run the same financial validation across many datasets with Pytest and SQL.",
      items: [
        { name: "Python Automation" },
        { name: "Robot Framework" },
        { name: "Pytest & SQL" },
        { name: "CI/CD" },
      ],
    },
    {
      title: "Backend and Tooling",
      summary:
        "Developer-centric software and robust internal tools built with practical architectural choices.",
      example: "Check request handling and response codes in the Flask REST showcase.",
      items: [
        { name: "Flask & REST APIs" },
        { name: "GraphQL & Postman" },
        { name: "Docker & Linux" },
        { name: "Product Design" },
      ],
    },
    {
      title: "Data & AI Insights",
      summary:
        "Using data analysis and AI awareness to drive stronger automation and smarter engineering decisions.",
      example: "Explore patterns in a dataset with Pandas before choosing a visualization or model.",
      items: [
        { name: "Pandas & NumPy" },
        { name: "Data Visualization" },
        { name: "ML Models" },
        { name: "Agentic AI / NLP" },
      ],
    },
    {
      title: "Embedded & Systems",
      summary:
        "A foundation grounded in hardware-software co-design, simulation, and system integrity.",
      example: "Trace timing issues across hardware and RTOS tasks in an embedded application.",
      items: [
        { name: "Embedded C/C++" },
        { name: "RTOS Concepts" },
        { name: "FPGA & Simulators" },
        { name: "Security Curiosity" },
      ],
    },
  ],
  experience: [
    {
      company: "S&P Global",
      role: "Senior QA Automation Engineer",
      period: "2024 - Present",
      summary:
        "Leading automation strategy for internal ratings applications across dynamic financial environments.",
      highlights: [
        "Modernized automation with Python, SQL, Azure Key Vaults, and Databricks",
        "Automated critical end-to-end financial projects with document and Oracle validation",
        "Built 7+ Python utilities that reduced manual testing effort by 35%","Mentored 25+ QA engineers in framework design and reusable Python libraries",
      ],
    },
    {
      company: "Signant Health",
      role: "Software Automation Engineer",
      period: "2021 - 2023",
      summary:
        "Designed and delivered 6+ end-to-end automation frameworks for clinical trials.",
      highlights: [
        "Built full-stack automation with Robot Framework, Python, and Azure Cosmos DB",
        "Integrated REST and GraphQL flows into CI/CD pipelines",
        "Improved reporting through Jira, Teams, and email automation",
      ],
    },
    {
      company: "Qualcomm / Votary Softech Solutions",
      role: "Software Engineer",
      period: "2019 - 2021",
      summary:
        "Worked on multimedia validation and Linux/Android IoT target reliability with Python-led automation.",
      highlights: [
        "Validated playback, recording, and voice latency behavior",
        "Automated Android targets using Python and Android-JDK integrations",
        "Supported sound-quality and speech-data analysis work",
      ],
    },
    {
      company: "DRDL (Aerospace / Defense)",
      role: "Embedded / Project Engineer",
      period: "2016 - 2019",
      summary:
        "Contributed to real-time flight simulation and embedded engineering work for defense applications.",
      highlights: [
        "Supported 6-DOF simulation-unit development using Python, Embedded C, and Qt",
        "Worked with FPGA-oriented tooling and aerospace analysis workflows",
        "Built utilities for telemetry and engineering visibility",
      ],
    },
    {
      company: "Galada Power & Telecommunication", role: "Executive Engineer", period: "2015 - 2016",
      summary: "Supervised a cross-functional team of 25–30 people in Silvassa.",
      highlights: ["Coordinated production targets and resolved technical issues to reduce plant downtime"]
    },
  ],
  education: [
    {
      institution: "BITS Pilani (WILP)",
      degree: "M.Tech in Embedded Engineering",
      period: "2018 - 2020",
      description:
        "Thesis on acoustic noise and echo cancellation for smart-assistance devices using the LMS algorithm in Simulink.",
    },
    {
      institution: "GMRIT (JNTUK)",
      degree: "Bachelor's in Electrical and Electronics Engineering",
      period: "2010 - 2014",
      description:
        "Project on a horizontal-axis wind turbine with monopole structure and multi-generator system.",
    },
  ],
};

const projectGrid = document.querySelector("#project-grid");
const projectSpotlight = document.querySelector("#projectSpotlight");
const skillGrid = document.querySelector("#skill-grid");
const timeline = document.querySelector("#timeline");
const educationGrid = document.querySelector("#education-grid");
const filterChips = Array.from(document.querySelectorAll(".filter-chip"));
const menuButton = document.querySelector(".menu-fab");
const offcanvas = document.querySelector("#heritageMenu");
const offcanvasBackdrop = document.querySelector(".offcanvas-backdrop");
const closeMenuButton = document.querySelector("[data-menu-close]");
const navLinks = Array.from(document.querySelectorAll('.sidebar-nav .nav-link, .mobile-nav .nav-link'));
const sections = Array.from(document.querySelectorAll("main section[id]"));

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) {
    element.className = className;
  }
  if (typeof text === "string") {
    element.textContent = text;
  }
  return element;
}

function createList(items, className) {
  const list = createElement("ul", className);
  items.forEach((item) => {
    list.appendChild(createElement("li", "", item));
  });
  return list;
}

function createTagList(tags, className) {
  const wrapper = createElement("div", className);
  tags.forEach((tag) => {
    wrapper.appendChild(createElement("span", "", tag));
  });
  return wrapper;
}

function createProjectLink(href, label, className) {
  if (!href) {
    return null;
  }

  const link = createElement("a", className, label);
  link.href = href;
  link.target = "_blank";
  link.rel = "noreferrer";
  return link;
}

function renderSpotlight(project) {
  projectSpotlight.replaceChildren();

  projectSpotlight.appendChild(createElement("span", "spotlight-meta", project.index));
  projectSpotlight.appendChild(createElement("h3", "", project.title));
  projectSpotlight.appendChild(createElement("p", "spotlight-subtitle", project.subtitle));
  projectSpotlight.appendChild(createElement("p", "", project.summary));
  projectSpotlight.appendChild(createList(project.highlights, "project-highlights"));
  projectSpotlight.appendChild(createTagList(project.tags, "spotlight-tags"));

  const link = createProjectLink(project.href, "Visit project", "spotlight-link");
  if (link) {
    projectSpotlight.appendChild(link);
  }
}

function projectPreview(project) {
  const box = createElement("details", "preview");
  box.appendChild(createElement("summary", "", "Try a sample"));
  const output = createElement("pre", "");
  output.setAttribute("aria-live", "polite");
  const action = (name, callback) => {
    const button = createElement("button", "", name);
    button.onclick = callback;
    box.appendChild(button);
  };
  if (project.title === "py4quality") {
    action("Install", () => output.textContent = "pip install py4quality");
    action("Import", () => output.textContent = "from pyquality.browser import Browser");
  } else if (project.title === "MMM") {
    action("Sample budget", () => output.textContent = "Salary ₹60,000 − expenses ₹42,000 = ₹18,000 left");
  } else if (project.index === "03") {
    for (const [topic, snippet] of Object.entries({
      Lists: "squares = [x*x for x in range(4)]\n# [0, 1, 4, 9]",
      Pytest: "def test_total():\n    assert sum([2, 3]) == 5",
      Pandas: 'df.groupby("team").size()'
    })) action(topic, () => output.textContent = snippet);
  } else if (project.index === "04") {
    const log = [];
    for (const label of ["Open", "Search", "Save"]) action(label, () => {
      if (log.length < 8) log.push(label);
      output.textContent = log.join(" → ");
    });
    action("Replay", async () => {
      const snapshot = log.slice();
      box.querySelectorAll("button").forEach(b => b.disabled = true);
      output.textContent = snapshot.length ? "" : "Record a step first.";
      for (const step of snapshot) {
        output.textContent += "✓ " + step + "\n";
        await new Promise(resolve => setTimeout(resolve, 350));
      }
      box.querySelectorAll("button").forEach(b => b.disabled = false);
    });
    action("Clear", () => { log.length = 0; output.textContent = ""; });
  } else if (project.index === "05") {
    const input = document.createElement("input");
    input.setAttribute("aria-label", "Find numbers in text");
    input.maxLength = 120;
    input.value = "12 passed, 3 failed";
    input.oninput = () => output.textContent = "Matches for /\\d+/g\n" +
      (input.value.match(/\d+/g) || ["None"]).join(", ");
    input.oninput();
    box.appendChild(input);
  } else if (project.index === "06") {
    for (const id of [42,99]) action("GET /jobs/" + id, () => {
      output.textContent = id === 42 ? 'Mock 200 OK\n{"state":"done"}' : 'Mock 404\n{"error":"Unknown job"}';
    });
  } else {
    box.appendChild(createProjectLink(project.href, "Explore the map →", "project-link"));
  }
  box.appendChild(output);
  return box;
}

function renderProjects(filter = "all") {
  const filtered =
    filter === "all"
      ? portfolioData.projects
      : portfolioData.projects.filter((project) => project.tags.includes(filter));

  projectGrid.replaceChildren();
  renderSpotlight(filtered[0] || portfolioData.projects[0]);

  filtered.forEach((project) => {
    const column = createElement("div", "col-md-6");
    const article = createElement("article", "project-item reveal-up");

    article.appendChild(createElement("span", "project-index", project.index));
    article.appendChild(createElement("h3", "project-title", project.title));
    article.appendChild(createElement("p", "project-subtitle", project.subtitle));
    article.appendChild(createElement("p", "", project.summary));
    article.appendChild(createList(project.highlights, "project-highlights"));
    article.appendChild(createTagList(project.tags, "project-tags"));

    article.appendChild(projectPreview(project));
    if (project.source) article.appendChild(createProjectLink(project.source, "GitHub source ↗  ", "project-link"));
    const link = createProjectLink(project.href, "Open project", "project-link");
    if (link) {
      article.appendChild(link);
    }

    column.appendChild(article);
    projectGrid.appendChild(column);
  });

  observeReveal();
}

function renderSkills() {
  skillGrid.replaceChildren();

  portfolioData.skills.forEach((skill) => {
    const column = createElement("div", "col-lg-6");
    const article = createElement("article", "skill-item reveal-up");
    const bars = createElement("div", "skill-bars");

    article.appendChild(createElement("h3", "", skill.title));
    article.appendChild(createElement("p", "skill-summary", skill.summary));

    skill.items.forEach((item) => {
      bars.appendChild(createElement("span", "", item.name));
    });
    article.appendChild(bars);
    const details = document.createElement("details");
    details.appendChild(createElement("summary", "", "See an application"));
    details.appendChild(createElement("p", "", skill.example));
    article.appendChild(details);
    column.appendChild(article);
    skillGrid.appendChild(column);
  });
}

function renderTimeline() {
  timeline.replaceChildren();

  portfolioData.experience.forEach((item) => {
    const article = createElement("article", "timeline-item reveal-up");
    const meta = createElement("div", "timeline-meta");
    const body = createElement("div", "timeline-body");

    meta.appendChild(createElement("span", "", item.period));
    meta.appendChild(createElement("strong", "", item.company));
    body.appendChild(createElement("h3", "", item.role));
    body.appendChild(createElement("p", "", item.summary));
    body.appendChild(createList(item.highlights, "timeline-highlights"));

    article.appendChild(meta);
    article.appendChild(body);
    timeline.appendChild(article);
  });
}

function renderEducation() {
  educationGrid.replaceChildren();

  portfolioData.education.forEach((item) => {
    const column = createElement("div", "col-lg-6");
    const article = createElement("article", "education-item reveal-up");

    article.appendChild(createElement("h3", "", item.institution));
    article.appendChild(createElement("p", "project-subtitle", `${item.degree} | ${item.period}`));
    article.appendChild(createElement("p", "", item.description));

    column.appendChild(article);
    educationGrid.appendChild(column);
  });
}

function animateCounters() {
  document.querySelectorAll(".counter").forEach((counter) => {
    const target = Number(counter.dataset.target || "0");
    const startTime = performance.now();
    const duration = 1400;

    function tick(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      counter.textContent = String(Math.ceil(target * eased));

      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    }

    requestAnimationFrame(tick);
  });
}

let revealObserver;

function observeReveal() {
  const revealElements = document.querySelectorAll(".reveal-up");

  if (!("IntersectionObserver" in window)) {
    revealElements.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18 }
    );
  }

  revealElements.forEach((element) => {
    if (!element.classList.contains("is-visible")) {
      revealObserver.observe(element);
    }
  });
}

function setActiveNav(id) {
  navLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === `#${id}`;
    link.classList.toggle("active", isActive);
  });
}

function syncDesktopNav() {
  const scrollPosition = window.scrollY + 140;
  let activeId = sections[0] ? sections[0].id : "";

  sections.forEach((section) => {
    const top = section.offsetTop;
    const bottom = top + section.offsetHeight;

    if (scrollPosition >= top && scrollPosition < bottom) {
      activeId = section.id;
    }
  });

  if (activeId) {
    setActiveNav(activeId);
  }
}

function setMenuState(isOpen) {
  document.body.classList.toggle("offcanvas-open", isOpen);
  offcanvas.inert = !isOpen;
  offcanvas.classList.toggle("is-open", isOpen);
  offcanvas.setAttribute("aria-hidden", String(!isOpen));
  menuButton.setAttribute("aria-expanded", String(isOpen));
  offcanvasBackdrop.hidden = !isOpen;
}

function closeMenu() {
  if (offcanvas.contains(document.activeElement)) menuButton.focus();
  setMenuState(false);
}

function openMenu() {
  setMenuState(true);
  closeMenuButton.focus();
}

function bindEvents() {
  filterChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      filterChips.forEach((item) => item.classList.remove("is-active"));
      chip.classList.add("is-active");
      renderProjects(chip.dataset.filter || "all");
    });
  });

  window.addEventListener("scroll", syncDesktopNav, { passive: true });
  window.addEventListener("resize", () => {
    if (window.innerWidth >= 992) {
      closeMenu();
    }
  });

  menuButton.addEventListener("click", () => {
    const isOpen = offcanvas.classList.contains("is-open");
    if (isOpen) {
      closeMenu();
      return;
    }
    openMenu();
  });

  closeMenuButton.addEventListener("click", closeMenu);
  offcanvasBackdrop.addEventListener("click", closeMenu);

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth < 992) {
        closeMenu();
      }
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });
}

function init() {
  renderProjects();
  renderSkills();
  renderTimeline();
  renderEducation();
  observeReveal();
  animateCounters();

  syncDesktopNav();
  bindEvents();

  const currentYear = document.querySelector("#current-year");
  if (currentYear) {
    currentYear.textContent = String(new Date().getFullYear());
  }
}

document.addEventListener("DOMContentLoaded", init);


