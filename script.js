const projects = [
  {
    name: "E-commerce Store",
    category: "COMMERCE · STOREFRONT",
    mark: "SHOP",
    description: "A responsive storefront with searchable products, a persistent cart, and secure Stripe checkout. Built to make browsing and buying feel effortless.",
    tags: ["React", "Node", "MongoDB", "Stripe"],
    image: "https://images.unsplash.com/photo-1607082349566-187342175e2f?auto=format&fit=crop&w=1200&q=85",
    background: "linear-gradient(135deg, #17323b, #10131d 75%)",
    ink: "#a7edff",
    glow: "rgba(0,212,255,.55)"
  },
  {
    name: "Real-time Chat App",
    category: "COMMUNICATION · REAL-TIME",
    mark: "CHAT",
    description: "A live messaging app with Socket.io-powered rooms, typing indicators, and persistent conversation history. Designed to keep teams in sync.",
    tags: ["Socket.io", "MERN"],
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=85",
    background: "linear-gradient(135deg, #1d2b3c, #12121a 75%)",
    ink: "#b8dcff",
    glow: "rgba(80,160,255,.55)"
  },
  {
    name: "SaaS Dashboard",
    category: "SAAS · ANALYTICS",
    mark: "DATA",
    description: "A clean analytics workspace with at-a-glance KPIs, date filters, and responsive charts. MongoDB-backed views turn activity into useful insight.",
    tags: ["Next.js", "MongoDB"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85",
    background: "linear-gradient(135deg, #242044, #12121b 75%)",
    ink: "#d4c3ff",
    glow: "rgba(124,58,237,.7)"
  },
  {
    name: "Blog CMS",
    category: "PUBLISHING · CONTENT",
    mark: "BLOG",
    description: "A full-stack publishing studio with Markdown authoring, live previews, and draft management. Built to make writing and publishing feel simple.",
    tags: ["MERN", "Markdown"],
    image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=85",
    background: "linear-gradient(135deg, #29362a, #101613 75%)",
    ink: "#c5e8bd",
    glow: "rgba(117,168,113,.6)"
  },
  {
    name: "Real Estate Platform",
    category: "PROPERTY · DISCOVERY",
    mark: "HOME",
    description: "A property discovery platform with map-based browsing, practical search filters, and detailed listing pages. Mapbox helps buyers find the right neighborhood.",
    tags: ["MERN", "Mapbox"],
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=85",
    background: "linear-gradient(135deg, #373022, #17140e 75%)",
    ink: "#ffdf94",
    glow: "rgba(238,180,69,.65)"
  },
  {
    name: "Task Manager",
    category: "PRODUCTIVITY · TASKS",
    mark: "TASK",
    description: "A focused task board with JWT-authenticated accounts, priorities, and due dates. Clear project views make it easier for small teams to stay on track.",
    tags: ["MERN", "JWT"],
    image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=1200&q=85",
    background: "linear-gradient(135deg, #1a3033, #111619 75%)",
    ink: "#9ce5df",
    glow: "rgba(0,212,190,.55)"
  }
];

const projectsGrid = document.querySelector("#projects-grid");
const projectCardTemplate = document.querySelector("#project-card-template");

projects.forEach((project, index) => {
  const card = projectCardTemplate.content.firstElementChild.cloneNode(true);
  card.style.setProperty("--project-bg", project.background);
  card.style.setProperty("--project-ink", project.ink);
  card.style.setProperty("--project-glow", project.glow);
  card.style.setProperty("--stagger-delay", `${index * 90}ms`);
  const image = card.querySelector(".project-image");
  image.src = project.image;
  image.alt = `Unsplash preview image for ${project.name}`;
  card.querySelector(".project-number").textContent = `${String(index + 1).padStart(2, "0")} / ${String(projects.length).padStart(2, "0")}`;
  card.querySelector(".project-mark").textContent = project.mark;
  card.querySelector(".project-category").textContent = project.category;
  card.querySelector(".project-title").textContent = project.name;
  card.querySelector(".project-description").textContent = project.description;

  const tagsContainer = card.querySelector(".project-tags");
  project.tags.forEach((tag) => {
    const tagElement = document.createElement("span");
    tagElement.textContent = tag;
    tagsContainer.append(tagElement);
  });

  const projectDemoLink = card.querySelector(".project-demo-link");
  if (project.demoUrl) {
    projectDemoLink.href = project.demoUrl;
    projectDemoLink.target = "_blank";
    projectDemoLink.rel = "noopener noreferrer";
    projectDemoLink.setAttribute("aria-label", `Open ${project.name} live demo`);
  } else {
    projectDemoLink.remove();
  }

  const projectSourceLink = card.querySelector(".project-source-link");
  if (project.sourceUrl) {
    projectSourceLink.href = project.sourceUrl;
    projectSourceLink.target = "_blank";
    projectSourceLink.rel = "noopener noreferrer";
    projectSourceLink.setAttribute("aria-label", `Open ${project.name} source code`);
  } else {
    projectSourceLink.remove();
  }
  if (!project.demoUrl && !project.sourceUrl) card.querySelector(".project-links").remove();
  projectsGrid.append(card);
});

const terminalForm = document.querySelector("#terminal-form");
const terminalInput = document.querySelector("#terminal-input");
const terminalOutput = document.querySelector("#terminal-output");
const terminalSkills = ["React", "Node.js", "Express", "MongoDB", "JavaScript", "Tailwind", "Git", "Next.js"];
const whatsappUrl = "https://wa.me/237681813154";

function appendTerminalLine(text, className = "terminal-line") {
  const line = document.createElement("p");
  line.className = className;
  line.textContent = text;
  terminalOutput.append(line);
  terminalOutput.scrollTop = terminalOutput.scrollHeight;
}

function appendTerminalLink(label, href) {
  const line = document.createElement("p");
  line.className = "terminal-line terminal-link-line";
  const link = document.createElement("a");
  link.href = href;
  link.textContent = label;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  line.append(link);
  terminalOutput.append(line);
  terminalOutput.scrollTop = terminalOutput.scrollHeight;
}

function runTerminalCommand(value) {
  const command = value.trim().toLowerCase();
  if (!command) return;

  appendTerminalLine(`visitor@mn:~$ ${command}`, "terminal-command");
  if (command === "clear") {
    terminalOutput.replaceChildren();
    return;
  }

  switch (command) {
    case "help":
      appendTerminalLine("Available commands: help, skills, projects, contact, clear, hire");
      break;
    case "skills":
      appendTerminalLine(terminalSkills.join(" · "));
      break;
    case "projects":
      projects.forEach((project) => appendTerminalLine(`• ${project.name} — ${project.description}`));
      break;
    case "contact":
      appendTerminalLine("Email: hello@example.com");
      appendTerminalLink("WhatsApp: start a chat ↗", whatsappUrl);
      break;
    case "hire":
      appendTerminalLine("Excellent choice. Let’s talk about your project:");
      appendTerminalLink("Open WhatsApp ↗", whatsappUrl);
      break;
    default:
      appendTerminalLine(`Command not found: ${command}. Type "help" to see available commands.`, "terminal-error");
  }
}

terminalForm.addEventListener("submit", (event) => {
  event.preventDefault();
  runTerminalCommand(terminalInput.value);
  terminalInput.value = "";
});

document.querySelectorAll(".terminal-shortcut").forEach((shortcut) => {
  shortcut.addEventListener("click", () => {
    runTerminalCommand(shortcut.dataset.command);
    terminalInput.focus();
  });
});

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const scrollProgress = document.createElement("div");
scrollProgress.className = "scroll-progress";
scrollProgress.setAttribute("aria-hidden", "true");
document.body.append(scrollProgress);

const desktopPointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const useGsapAnimations = Boolean(window.gsap && window.ScrollTrigger) && !prefersReducedMotion.matches;
const themeToggle = document.querySelector("#theme-toggle");
const themeIcon = themeToggle.querySelector(".theme-toggle-icon");
const themeColorMeta = document.querySelector("#theme-color-meta");

function updateThemeControl() {
  const isLight = document.documentElement.dataset.theme === "light";
  const nextTheme = isLight ? "dark" : "light";
  themeIcon.textContent = isLight ? "☾" : "☼";
  themeToggle.setAttribute("aria-label", `Switch to ${nextTheme} theme`);
  themeToggle.setAttribute("aria-pressed", String(isLight));
  themeToggle.title = `Switch to ${nextTheme} theme`;
  themeColorMeta.content = isLight ? "#f5f6fa" : "#0a0a0b";
}

updateThemeControl();
themeToggle.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "light" ? "dark" : "light";
  document.documentElement.dataset.theme = nextTheme;
  updateThemeControl();
  try {
    window.localStorage.setItem("portfolio-theme", nextTheme);
  } catch (error) {
    console.warn("Theme preference could not be saved in this browser.", error);
  }
});

if (desktopPointer && !prefersReducedMotion.matches) {
  document.querySelectorAll(".project-card").forEach((card) => {
    const glow = document.createElement("div");
    glow.className = "project-card-glow";
    glow.setAttribute("aria-hidden", "true");
    card.append(glow);

    card.addEventListener("pointermove", (event) => {
      if (event.pointerType !== "mouse") return;
      const bounds = card.getBoundingClientRect();
      const relativeX = Math.max(0, Math.min(bounds.width, event.clientX - bounds.left));
      const relativeY = Math.max(0, Math.min(bounds.height, event.clientY - bounds.top));
      const tiltX = (0.5 - relativeY / bounds.height) * 8;
      const tiltY = (relativeX / bounds.width - 0.5) * 8;

      card.style.setProperty("--pointer-x", `${relativeX}px`);
      card.style.setProperty("--pointer-y", `${relativeY}px`);
      card.style.setProperty("--tilt-x", `${tiltX}deg`);
      card.style.setProperty("--tilt-y", `${tiltY}deg`);
      card.classList.add("is-pointer-over");
    });

    card.addEventListener("pointerleave", () => {
      card.style.setProperty("--tilt-x", "0deg");
      card.style.setProperty("--tilt-y", "0deg");
      card.classList.remove("is-pointer-over");
    });
  });
}

const cursorDot = document.querySelector(".cursor-dot");
const cursorOutline = document.querySelector(".cursor-outline");

if (desktopPointer) {
  let outlineX = 0;
  let outlineY = 0;
  let targetX = 0;
  let targetY = 0;
  let cursorFrame = 0;

  function moveCursorOutline() {
    outlineX += (targetX - outlineX) * 0.2;
    outlineY += (targetY - outlineY) * 0.2;
    cursorOutline.style.left = `${outlineX}px`;
    cursorOutline.style.top = `${outlineY}px`;
    if (Math.abs(targetX - outlineX) + Math.abs(targetY - outlineY) > 0.2) {
      cursorFrame = window.requestAnimationFrame(moveCursorOutline);
    } else {
      cursorFrame = 0;
    }
  }

  document.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse") return;
    targetX = event.clientX;
    targetY = event.clientY;
    cursorDot.style.left = `${targetX}px`;
    cursorDot.style.top = `${targetY}px`;
    cursorOutline.classList.add("is-visible");
    cursorDot.classList.add("is-visible");
    if (!cursorFrame) cursorFrame = window.requestAnimationFrame(moveCursorOutline);
  });

  document.addEventListener("pointerover", (event) => {
    if (event.target instanceof Element && event.target.closest("a, button")) {
      cursorOutline.classList.add("is-hovering");
    }
  });
  document.addEventListener("pointerout", (event) => {
    if (!(event.target instanceof Element)) return;
    const interactive = event.target.closest("a, button");
    if (interactive && (!event.relatedTarget || !interactive.contains(event.relatedTarget))) {
      cursorOutline.classList.remove("is-hovering");
    }
  });
  document.documentElement.addEventListener("pointerleave", () => {
    cursorDot.classList.remove("is-visible");
    cursorOutline.classList.remove("is-visible");
  });
  window.addEventListener("blur", () => {
    cursorDot.classList.remove("is-visible");
    cursorOutline.classList.remove("is-visible");
  });
}

const loader = document.querySelector(".loader");
window.setTimeout(() => loader.classList.add("is-hidden"), 1000);
window.addEventListener("load", () => loader.classList.add("is-hidden"), { once: true });

const typedWord = document.querySelector(".typed-word");
const fullTypedText = typedWord.textContent;
if (prefersReducedMotion.matches) {
  typedWord.textContent = fullTypedText;
} else {
  typedWord.textContent = "";
  let typedCharacters = 0;
  const typeNextCharacter = () => {
    typedCharacters += 1;
    typedWord.textContent = fullTypedText.slice(0, typedCharacters);
    if (typedCharacters < fullTypedText.length) window.setTimeout(typeNextCharacter, 72);
  };
  window.setTimeout(typeNextCharacter, 1150);
}

const codeBody = document.querySelector(".code-body");
if (!prefersReducedMotion.matches) {
  codeBody.classList.add("is-typing");
  const typingCursor = codeBody.querySelector(".code-cursor");
  if (typingCursor) typingCursor.remove();

  const typedLines = [...codeBody.querySelectorAll(".code-line")].map((line) => {
    const code = line.querySelector("code");
    const screenReaderText = code.textContent.replace(/\s+/g, " ").trim();
    code.setAttribute("aria-label", screenReaderText);
    const walker = document.createTreeWalker(code, NodeFilter.SHOW_TEXT);
    const textNodes = [];
    while (walker.nextNode()) textNodes.push(walker.currentNode);

    const characters = [];
    textNodes.forEach((textNode) => {
      const fragment = document.createDocumentFragment();
      Array.from(textNode.textContent).forEach((character) => {
        const characterElement = document.createElement("span");
        characterElement.className = "code-char";
        characterElement.setAttribute("aria-hidden", "true");
        characterElement.textContent = character;
        characters.push(characterElement);
        fragment.append(characterElement);
      });
      textNode.replaceWith(fragment);
    });
    return { line, characters };
  });

  const cursor = document.createElement("span");
  cursor.className = "code-cursor";
  cursor.setAttribute("aria-hidden", "true");
  let currentLine = 0;
  let currentCharacter = 0;

  function typeNextCodeCharacter() {
    if (currentLine >= typedLines.length) return;
    const activeLine = typedLines[currentLine];
    if (currentCharacter === 0) activeLine.line.classList.add("is-current");

    if (currentCharacter < activeLine.characters.length) {
      const character = activeLine.characters[currentCharacter];
      character.classList.add("is-typed");
      character.after(cursor);
      currentCharacter += 1;
      window.setTimeout(typeNextCodeCharacter, 22);
      return;
    }

    activeLine.line.classList.remove("is-current");
    activeLine.line.classList.add("is-complete");
    currentLine += 1;
    currentCharacter = 0;
    if (currentLine < typedLines.length) window.setTimeout(typeNextCodeCharacter, 70);
  }

  window.setTimeout(typeNextCodeCharacter, 1250);
}

const particleCanvas = document.querySelector("#particles");
const particleContext = particleCanvas.getContext("2d");
if (particleContext) {
  const hero = document.querySelector(".hero");
  const particles = [];
  const particleCount = 80;
  const connectionDistance = 122;
  const pointer = { x: -1000, y: -1000 };
  const animateParticles = !prefersReducedMotion.matches;
  let canvasWidth = 0;
  let canvasHeight = 0;
  let pixelRatio = 1;
  let heroIsVisible = true;
  let particleFrame = 0;

  function resizeParticleCanvas() {
    const bounds = hero.getBoundingClientRect();
    canvasWidth = Math.max(1, bounds.width);
    canvasHeight = Math.max(1, bounds.height);
    pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
    particleCanvas.width = Math.round(canvasWidth * pixelRatio);
    particleCanvas.height = Math.round(canvasHeight * pixelRatio);
    particleContext.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

    if (particles.length === 0) {
      for (let index = 0; index < particleCount; index += 1) {
        particles.push({
          x: Math.random() * canvasWidth,
          y: Math.random() * canvasHeight,
          velocityX: (Math.random() - 0.5) * 0.32,
          velocityY: (Math.random() - 0.5) * 0.32,
          radius: Math.random() * 1.2 + 0.8,
          purple: Math.random() > 0.72
        });
      }
    } else {
      particles.forEach((particle) => {
        particle.x = Math.min(particle.x, canvasWidth);
        particle.y = Math.min(particle.y, canvasHeight);
      });
    }
    requestParticleFrame();
  }

  function drawParticles() {
    particleFrame = 0;
    if (!heroIsVisible || document.hidden) return;
    particleContext.clearRect(0, 0, canvasWidth, canvasHeight);

    particles.forEach((particle) => {
      if (animateParticles) {
        const deltaX = particle.x - pointer.x;
        const deltaY = particle.y - pointer.y;
        const pointerDistance = Math.hypot(deltaX, deltaY);
        if (pointerDistance > 0 && pointerDistance < 140) {
          const force = (1 - pointerDistance / 140) * 0.045;
          particle.velocityX += (deltaX / pointerDistance) * force;
          particle.velocityY += (deltaY / pointerDistance) * force;
        }

        particle.velocityX = Math.max(-0.45, Math.min(0.45, particle.velocityX));
        particle.velocityY = Math.max(-0.45, Math.min(0.45, particle.velocityY));
        particle.velocityX *= 0.995;
        particle.velocityY *= 0.995;
        particle.x += particle.velocityX;
        particle.y += particle.velocityY;
        if (particle.x < 0 || particle.x > canvasWidth) particle.velocityX *= -1;
        if (particle.y < 0 || particle.y > canvasHeight) particle.velocityY *= -1;
        particle.x = Math.max(0, Math.min(canvasWidth, particle.x));
        particle.y = Math.max(0, Math.min(canvasHeight, particle.y));
      }

      particleContext.beginPath();
      particleContext.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      particleContext.fillStyle = particle.purple ? "rgba(124,58,237,.76)" : "rgba(0,212,255,.8)";
      particleContext.fill();
    });

    for (let first = 0; first < particles.length; first += 1) {
      for (let second = first + 1; second < particles.length; second += 1) {
        const deltaX = particles[first].x - particles[second].x;
        const deltaY = particles[first].y - particles[second].y;
        const distance = Math.hypot(deltaX, deltaY);
        if (distance >= connectionDistance) continue;

        particleContext.beginPath();
        particleContext.moveTo(particles[first].x, particles[first].y);
        particleContext.lineTo(particles[second].x, particles[second].y);
        particleContext.strokeStyle = `rgba(0,212,255,${(1 - distance / connectionDistance) * 0.16})`;
        particleContext.lineWidth = 0.65;
        particleContext.stroke();
      }
    }

    if (animateParticles) particleFrame = window.requestAnimationFrame(drawParticles);
  }

  function requestParticleFrame() {
    if (!particleFrame && heroIsVisible && !document.hidden) {
      particleFrame = window.requestAnimationFrame(drawParticles);
    }
  }

  if (animateParticles) {
    hero.addEventListener("pointermove", (event) => {
      if (event.pointerType !== "mouse") return;
      const bounds = hero.getBoundingClientRect();
      pointer.x = event.clientX - bounds.left;
      pointer.y = event.clientY - bounds.top;
    });
    hero.addEventListener("pointerleave", () => {
      pointer.x = -1000;
      pointer.y = -1000;
    });
  }

  window.addEventListener("resize", resizeParticleCanvas, { passive: true });
  document.addEventListener("visibilitychange", requestParticleFrame);
  const particleObserver = new IntersectionObserver((entries) => {
    heroIsVisible = entries[0].isIntersecting;
    if (heroIsVisible) requestParticleFrame();
  });
  particleObserver.observe(hero);
  resizeParticleCanvas();
} else {
  console.warn("Canvas particles are unavailable in this browser.");
}

const headings = [...document.querySelectorAll(".section-heading h2, .contact-copy h2")];
headings.forEach((heading) => {
  const accessibleClone = heading.cloneNode(true);
  accessibleClone.querySelectorAll("br").forEach((lineBreak) => lineBreak.replaceWith(" "));
  const accessibleText = accessibleClone.textContent.replace(/\s+/g, " ").trim();
  heading.setAttribute("aria-label", accessibleText);
  if (!useGsapAnimations) {
    heading.classList.add("split-heading");

    const textWalker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
    const textNodes = [];
    while (textWalker.nextNode()) textNodes.push(textWalker.currentNode);

    let characterIndex = 0;
    textNodes.forEach((textNode) => {
      const fragment = document.createDocumentFragment();
      Array.from(textNode.textContent).forEach((character) => {
        const letter = document.createElement("span");
        letter.className = "heading-char";
        letter.setAttribute("aria-hidden", "true");
        letter.style.setProperty("--char-delay", `${Math.min(characterIndex * 18, 540)}ms`);
        letter.textContent = character;
        fragment.append(letter);
        characterIndex += 1;
      });
      textNode.replaceWith(fragment);
    });
  }
});

const header = document.querySelector(".site-header");
const navLinks = [...document.querySelectorAll(".nav-link")];
const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-links");
const hireButton = document.querySelector(".nav-contact");
hireButton.classList.add("magnetic-button");

if (desktopPointer && !prefersReducedMotion.matches) {
  hireButton.addEventListener("pointermove", (event) => {
    const bounds = hireButton.getBoundingClientRect();
    const offsetX = (event.clientX - bounds.left - bounds.width / 2) * 0.14;
    const offsetY = (event.clientY - bounds.top - bounds.height / 2) * 0.14;
    hireButton.style.transform = `translate3d(${Math.max(-5, Math.min(5, offsetX))}px, ${Math.max(-4, Math.min(4, offsetY))}px, 0)`;
  });
  hireButton.addEventListener("pointerleave", () => {
    hireButton.style.transform = "";
  });

  const primaryButtons = document.querySelectorAll(".btn-primary, .button-primary");
  primaryButtons.forEach((button) => {
    button.classList.add("magnetic-button");
  });

  document.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse") return;
    primaryButtons.forEach((button) => {
      const bounds = button.getBoundingClientRect();
      const centerX = bounds.left + bounds.width / 2;
      const centerY = bounds.top + bounds.height / 2;
      const offsetX = event.clientX - centerX;
      const offsetY = event.clientY - centerY;
      const distance = Math.hypot(offsetX, offsetY);

      if (distance <= 100) {
        button.style.setProperty("--magnetic-x", `${offsetX * 0.1}px`);
        button.style.setProperty("--magnetic-y", `${offsetY * 0.1}px`);
        button.classList.add("is-magnetic");
      } else {
        button.classList.remove("is-magnetic");
        button.style.setProperty("--magnetic-x", "0px");
        button.style.setProperty("--magnetic-y", "0px");
      }
    });
  });

  const heroVisual = document.querySelector(".hero-visual");
  const codeWindow = document.querySelector(".code-window");
  let targetTiltX = 0;
  let targetTiltY = 0;
  let tiltX = 0;
  let tiltY = 0;
  let parallaxFrame = 0;

  function updateParallax() {
    tiltX += (targetTiltX - tiltX) * 0.12;
    tiltY += (targetTiltY - tiltY) * 0.12;
    codeWindow.style.transform = `perspective(1200px) translate3d(${tiltX * 8}px, ${tiltY * 7}px, 0) rotateY(${tiltX * 3 - 5}deg) rotateX(${2 - tiltY * 3}deg)`;
    if (Math.abs(targetTiltX - tiltX) + Math.abs(targetTiltY - tiltY) > 0.01) {
      parallaxFrame = window.requestAnimationFrame(updateParallax);
    } else {
      parallaxFrame = 0;
    }
  }

  heroVisual.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse") return;
    const bounds = heroVisual.getBoundingClientRect();
    targetTiltX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
    targetTiltY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
    if (!parallaxFrame) parallaxFrame = window.requestAnimationFrame(updateParallax);
  });
  heroVisual.addEventListener("pointerleave", () => {
    targetTiltX = 0;
    targetTiltY = 0;
    if (!parallaxFrame) parallaxFrame = window.requestAnimationFrame(updateParallax);
  });
}

document.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;
  const button = event.target.closest("button, .button");
  if (!button) return;

  const bounds = button.getBoundingClientRect();
  const ripple = document.createElement("span");
  const clickX = event.detail ? event.clientX - bounds.left : bounds.width / 2;
  const clickY = event.detail ? event.clientY - bounds.top : bounds.height / 2;
  const diameter = Math.hypot(
    Math.max(clickX, bounds.width - clickX),
    Math.max(clickY, bounds.height - clickY)
  ) * 2;

  ripple.className = "button-ripple";
  ripple.setAttribute("aria-hidden", "true");
  ripple.style.width = `${diameter}px`;
  ripple.style.height = `${diameter}px`;
  ripple.style.left = `${clickX}px`;
  ripple.style.top = `${clickY}px`;
  button.classList.add("ripple-host");
  button.append(ripple);
  ripple.addEventListener("animationend", () => ripple.remove(), { once: true });
});

function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
  navMenu.classList.remove("is-open");
}

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation menu" : "Close navigation menu");
  navMenu.classList.toggle("is-open", !isExpanded);
});

navLinks.forEach((link) => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const sectionId = entry.target.id;
    if (!navLinks.some((link) => link.getAttribute("href") === `#${sectionId}`)) return;
    navLinks.forEach((link) => {
      const active = link.getAttribute("href") === `#${sectionId}`;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  });
}, { rootMargin: "-25% 0px -65% 0px", threshold: 0 });

document.querySelectorAll("main section[id]").forEach((section) => sectionObserver.observe(section));

if (useGsapAnimations) {
  const { gsap, ScrollTrigger } = window;
  gsap.registerPlugin(ScrollTrigger);

  const headingTargets = [...document.querySelectorAll(".section-heading, .contact-copy h2")];
  headingTargets.forEach((heading) => {
    heading.classList.remove("reveal");
    gsap.from(heading, {
      x: -58,
      y: 12,
      autoAlpha: 0,
      duration: 0.85,
      ease: "power3.out",
      scrollTrigger: {
        trigger: heading,
        start: "top 84%",
        toggleActions: "play none none none"
      }
    });
  });

  const skillsGrid = document.querySelector(".skills-grid");
  const skillCards = [...skillsGrid.querySelectorAll(".skill-card")];
  skillCards.forEach((card) => card.classList.remove("reveal"));
  gsap.from(skillCards, {
    y: 48,
    autoAlpha: 0,
    duration: 0.7,
    stagger: 0.1,
    ease: "power3.out",
    scrollTrigger: {
      trigger: skillsGrid,
      start: "top 82%",
      toggleActions: "play none none none"
    }
  });

  const portraitCard = document.querySelector(".portrait-card");
  portraitCard.classList.remove("reveal");
  gsap.set(portraitCard, { autoAlpha: 1, y: 0 });

  const pinMedia = gsap.matchMedia();
  pinMedia.add("(min-width: 900px)", () => {
    const pinTrigger = ScrollTrigger.create({
      trigger: ".about-copy",
      start: "top 140px",
      end: "bottom 140px",
      pin: portraitCard,
      pinSpacing: false,
      anticipatePin: 1,
      invalidateOnRefresh: true
    });
    return () => pinTrigger.kill();
  });

  gsap.to(".hero-particles", {
    yPercent: 14,
    ease: "none",
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "bottom top",
      scrub: 0.6
    }
  });

  window.addEventListener("load", () => ScrollTrigger.refresh(), { once: true });
}

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("is-visible");
    entry.target.querySelectorAll(".split-heading").forEach((heading) => heading.classList.add("is-split-visible"));
    if (entry.target.matches(".split-heading")) entry.target.classList.add("is-split-visible");
    observer.unobserve(entry.target);
  });
}, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

function updateScrollUI() {
  header.classList.toggle("scrolled", window.scrollY > 24);
  const scrollableDistance = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollableDistance > 0 ? Math.min(window.scrollY / scrollableDistance, 1) : 0;
  scrollProgress.style.transform = `scaleX(${progress})`;
}
window.addEventListener("scroll", updateScrollUI, { passive: true });
window.addEventListener("resize", updateScrollUI);
updateScrollUI();

document.querySelector("#current-year").textContent = new Date().getFullYear();

const konamiCode = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
const secretModal = document.querySelector("#secret-modal");
let konamiIndex = 0;

document.addEventListener("keydown", (event) => {
  if (event.target instanceof HTMLElement && (event.target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName))) return;
  const expectedKey = konamiCode[konamiIndex];
  const pressedKey = expectedKey.length === 1 ? event.key.toLowerCase() : event.key;
  if (pressedKey === expectedKey) {
    konamiIndex += 1;
    if (konamiIndex !== konamiCode.length) return;

    konamiIndex = 0;
    secretModal.showModal();
    if (typeof window.confetti === "function") {
      window.confetti({ particleCount: 150, spread: 85, origin: { y: 0.65 }, colors: ["#00d4ff", "#7c3aed", "#64e6ac", "#f5f5f7"] });
    } else {
      console.warn("Secret confetti could not load; check the canvas-confetti CDN connection.");
    }
    return;
  }
  konamiIndex = pressedKey === konamiCode[0] ? 1 : 0;
});

document.querySelector("#secret-modal-close").addEventListener("click", () => secretModal.close());
document.querySelector("#secret-modal-dismiss").addEventListener("click", () => secretModal.close());
secretModal.addEventListener("click", (event) => {
  if (event.target === secretModal) secretModal.close();
});

if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
  navigator.serviceWorker.register("./service-worker.js").catch((error) => {
    console.warn("Service worker registration failed.", error);
  });
}

document.querySelector("#download-cv").addEventListener("click", (event) => {
  event.preventDefault();
  const cvHtml = `<!doctype html>
<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>MN — Full-Stack Developer CV</title>
<style>
  *{box-sizing:border-box}body{margin:0;padding:64px 24px;background:#f4f5f7;color:#18181b;font:15px/1.65 Arial,sans-serif}
  main{max-width:760px;margin:auto;padding:56px 64px;background:#fff;box-shadow:0 12px 50px #17172512}
  header{padding-bottom:26px;border-bottom:2px solid #17171b}h1{margin:0;font-size:38px;letter-spacing:-1.8px}
  .role{margin:5px 0;color:#575766;font-size:16px}.contact{margin-top:12px;color:#666;font-size:12px}
  h2{margin:30px 0 9px;font-size:12px;letter-spacing:1.4px;text-transform:uppercase;color:#56516c}
  p{margin:0 0 10px;color:#41414b}.stats,.skills{display:flex;flex-wrap:wrap;gap:10px}
  .stats span,.skills span{padding:7px 10px;border:1px solid #e6e5ec;border-radius:4px;font-size:12px}
  .stats strong{color:#5d43bb}.note{margin-top:32px;padding-top:12px;border-top:1px solid #e6e5ec;color:#777;font-size:10px}
  @media print{body{padding:0;background:#fff}main{box-shadow:none;padding:36px 44px}}
</style></head><body><main>
  <header><h1>MN</h1><p class="role">Full-Stack MERN Developer</p><p class="contact">Lagos, Nigeria &nbsp;·&nbsp; hello@example.com</p></header>
  <section><h2>Profile</h2><p>Full-stack developer building thoughtful, scalable web applications. Experienced across the MERN stack, with a focus on clean architecture, accessible interfaces, and products that solve real problems.</p></section>
  <section><h2>Experience at a glance</h2><div class="stats"><span><strong>2+ years</strong> experience</span><span><strong>20+ projects</strong> built</span><span><strong>10+ clients</strong> served</span></div></section>
  <section><h2>Technical skills</h2><div class="skills"><span>React</span><span>Node.js</span><span>Express</span><span>MongoDB</span><span>JavaScript</span><span>Tailwind CSS</span><span>Git</span><span>Next.js</span></div></section>
  <p class="note">Portfolio CV starter — replace MN and hello@example.com with your details. Use your browser’s Print command to save this page as a PDF.</p>
</main></body></html>`;
  const downloadUrl = URL.createObjectURL(new Blob([cvHtml], { type: "text/html" }));
  const downloadLink = document.createElement("a");
  downloadLink.href = downloadUrl;
  downloadLink.download = "MN-Full-Stack-Developer-CV.html";
  downloadLink.click();
  URL.revokeObjectURL(downloadUrl);
});

const contactForm = document.querySelector("#contact-form");
const formHint = document.querySelector("#form-hint");
const successModal = document.querySelector("#success-modal");
const confettiCanvas = document.querySelector("#confetti-canvas");
const confettiContext = confettiCanvas.getContext("2d");
const emailDraftLink = document.querySelector("#email-draft-link");
const submitButton = contactForm.querySelector('[type="submit"]');
let confettiFrame = 0;

function stopConfetti() {
  if (confettiFrame) {
    window.cancelAnimationFrame(confettiFrame);
    confettiFrame = 0;
  }
  if (confettiContext) {
    confettiContext.setTransform(1, 0, 0, 1, 0, 0);
    confettiContext.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  }
}

function playConfetti() {
  if (!confettiContext || prefersReducedMotion.matches) return;

  const bounds = successModal.getBoundingClientRect();
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  confettiCanvas.width = Math.round(bounds.width * pixelRatio);
  confettiCanvas.height = Math.round(bounds.height * pixelRatio);
  confettiContext.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

  const colors = ["#00d4ff", "#7c3aed", "#f5f5f7", "#64e6ac"];
  const particles = Array.from({ length: 68 }, () => ({
    x: bounds.width / 2 + (Math.random() - 0.5) * 70,
    y: -8 - Math.random() * 50,
    velocityX: (Math.random() - 0.5) * 5,
    velocityY: Math.random() * -5 - 2,
    rotation: Math.random() * Math.PI,
    rotationSpeed: (Math.random() - 0.5) * 0.18,
    width: Math.random() * 5 + 3,
    height: Math.random() * 8 + 4,
    color: colors[Math.floor(Math.random() * colors.length)]
  }));
  const startedAt = performance.now();

  function drawConfetti(now) {
    const elapsed = now - startedAt;
    confettiContext.clearRect(0, 0, bounds.width, bounds.height);
    particles.forEach((particle) => {
      particle.x += particle.velocityX;
      particle.y += particle.velocityY;
      particle.velocityY += 0.11;
      particle.rotation += particle.rotationSpeed;
      confettiContext.save();
      confettiContext.translate(particle.x, particle.y);
      confettiContext.rotate(particle.rotation);
      confettiContext.fillStyle = particle.color;
      confettiContext.fillRect(-particle.width / 2, -particle.height / 2, particle.width, particle.height);
      confettiContext.restore();
    });

    if (elapsed < 2400) {
      confettiFrame = window.requestAnimationFrame(drawConfetti);
    } else {
      stopConfetti();
    }
  }

  confettiFrame = window.requestAnimationFrame(drawConfetti);
}

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const fields = [...contactForm.querySelectorAll("input, textarea")];
  let valid = true;

  fields.forEach((field) => {
    const fieldIsValid = field.checkValidity() && field.value.trim().length > 0;
    field.setAttribute("aria-invalid", String(!fieldIsValid));
    if (!fieldIsValid) valid = false;
  });

  if (!valid) {
    formHint.textContent = "Please enter your name, a valid email address, and a message.";
    contactForm.querySelector('[aria-invalid="true"]').focus();
    return;
  }

  const formData = new FormData(contactForm);
  const subject = encodeURIComponent(`Portfolio enquiry from ${formData.get("name")}`);
  const body = encodeURIComponent(
    `Name: ${formData.get("name")}\nEmail: ${formData.get("email")}\n\n${formData.get("message")}`
  );
  emailDraftLink.href = `mailto:hello@example.com?subject=${subject}&body=${body}`;
  formHint.textContent = "Your draft is ready. Open it in your email app to send your message.";
  successModal.showModal();
  playConfetti();
});

contactForm.querySelectorAll("input, textarea").forEach((field) => {
  field.addEventListener("input", () => field.removeAttribute("aria-invalid"));
});

document.querySelector("#modal-close").addEventListener("click", () => successModal.close());
document.querySelector("#modal-dismiss").addEventListener("click", () => successModal.close());
emailDraftLink.addEventListener("click", () => successModal.close());
successModal.addEventListener("click", (event) => {
  if (event.target === successModal) successModal.close();
});
successModal.addEventListener("close", () => {
  stopConfetti();
  submitButton.focus();
});
