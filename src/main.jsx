import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const STORAGE_KEY = "portfolioAppProjects";

const initialProjects = [
  {
    id: crypto.randomUUID(),
    title: "Telegram Bot Example",
    category: "Telegram Bot",
    description: "Простой Python-бот с командами /start, /help и echo-ответами.",
    githubUrl: "https://github.com/Dimayatut/telegram-bot-example",
    demoUrl: "",
  },
  {
    id: crypto.randomUUID(),
    title: "Unity 2D Animation",
    category: "Unity",
    description: "Учебный проект для 2D-анимации и игровых ассетов.",
    githubUrl: "https://github.com/Dimayatut/Unity2DAnimation",
    demoUrl: "",
  },
  {
    id: crypto.randomUUID(),
    title: "Portfolio Admin Site",
    category: "Web",
    description: "Сайт-портфолио с учебной админкой на localStorage.",
    githubUrl: "https://github.com/Dimayatut/portfolio-admin-site",
    demoUrl: "https://dimayatut.github.io/portfolio-admin-site/",
  },
  {
    id: crypto.randomUUID(),
    title: "Unreal Example",
    category: "Unreal",
    description: "Проект Unreal с базовой структурой и GitHub-репозиторием.",
    githubUrl: "https://github.com/Dimayatut/Unreal",
    demoUrl: "",
  },
];

const categories = ["Все", "Unity", "Unreal", "Telegram Bot", "Web", "AI"];

function loadProjects() {
  const savedProjects = localStorage.getItem(STORAGE_KEY);

  if (!savedProjects) {
    return initialProjects;
  }

  try {
    return JSON.parse(savedProjects);
  } catch {
    return initialProjects;
  }
}

function saveProjects(projects) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
}

function createDesktopHtml(projects) {
  const cards = projects
    .map(
      (project) => `
        <article class="card">
          <span>${project.category}</span>
          <h2>${project.title}</h2>
          <p>${project.description}</p>
          <a href="${project.githubUrl}">GitHub</a>
        </article>
      `,
    )
    .join("");

  return `<!doctype html>
<html lang="ru">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Моё портфолио</title>
  <style>
    body { margin: 0; font-family: Arial, sans-serif; background: #0f172a; color: #e5e7eb; }
    main { max-width: 960px; margin: 0 auto; padding: 40px 20px; }
    h1 { font-size: 48px; margin-bottom: 12px; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; }
    .card { padding: 20px; border: 1px solid #334155; border-radius: 20px; background: #111827; }
    span { color: #38bdf8; font-weight: 700; }
    a { color: #7dd3fc; }
  </style>
</head>
<body>
  <main>
    <h1>Моё портфолио</h1>
    <p>Локальная HTML-копия проектов.</p>
    <section class="grid">${cards}</section>
  </main>
</body>
</html>`;
}

function App() {
  const [projects, setProjects] = useState(loadProjects);
  const [activeCategory, setActiveCategory] = useState("Все");
  const [form, setForm] = useState({
    title: "",
    category: "Web",
    description: "",
    githubUrl: "",
    demoUrl: "",
  });

  const filteredProjects = useMemo(() => {
    if (activeCategory === "Все") {
      return projects;
    }

    return projects.filter((project) => project.category === activeCategory);
  }, [activeCategory, projects]);

  function updateProjects(nextProjects) {
    setProjects(nextProjects);
    saveProjects(nextProjects);
  }

  function handleSubmit(event) {
    event.preventDefault();

    const nextProject = {
      id: crypto.randomUUID(),
      title: form.title.trim(),
      category: form.category,
      description: form.description.trim(),
      githubUrl: form.githubUrl.trim(),
      demoUrl: form.demoUrl.trim(),
    };

    updateProjects([nextProject, ...projects]);
    setForm({ title: "", category: "Web", description: "", githubUrl: "", demoUrl: "" });
  }

  function handleDownload() {
    const html = createDesktopHtml(projects);
    const blob = new Blob([html], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "portfolio.html";
    link.click();
    URL.revokeObjectURL(url);
  }

  function handleReset() {
    updateProjects(initialProjects);
    setActiveCategory("Все");
  }

  return (
    <main className="page">
      <section className="hero">
        <div>
          <p className="eyebrow">AI/Game Portfolio App</p>
          <h1>Портфолио проектов</h1>
          <p className="heroText">
            React-приложение для проектов: фильтры, карточки, ссылки, добавление новых работ и
            скачивание HTML-копии на компьютер.
          </p>
        </div>
        <button className="downloadButton" type="button" onClick={handleDownload}>
          Скачать на десктоп
        </button>
      </section>

      <section className="toolbar">
        {categories.map((category) => (
          <button
            className={activeCategory === category ? "chip active" : "chip"}
            key={category}
            type="button"
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </section>

      <section className="grid">
        {filteredProjects.map((project) => (
          <article className="projectCard" key={project.id}>
            <span className="badge">{project.category}</span>
            <h2>{project.title}</h2>
            <p>{project.description}</p>
            <div className="cardLinks">
              {project.githubUrl && (
                <a href={project.githubUrl} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              )}
              {project.demoUrl && (
                <a href={project.demoUrl} target="_blank" rel="noreferrer">
                  Demo
                </a>
              )}
            </div>
          </article>
        ))}
      </section>

      <section className="panel">
        <div>
          <p className="eyebrow">Добавить проект</p>
          <h2>Новая карточка</h2>
        </div>

        <form className="form" onSubmit={handleSubmit}>
          <input
            required
            placeholder="Название проекта"
            value={form.title}
            onChange={(event) => setForm({ ...form, title: event.target.value })}
          />

          <select
            value={form.category}
            onChange={(event) => setForm({ ...form, category: event.target.value })}
          >
            {categories
              .filter((category) => category !== "Все")
              .map((category) => (
                <option key={category}>{category}</option>
              ))}
          </select>

          <textarea
            required
            placeholder="Описание"
            rows="4"
            value={form.description}
            onChange={(event) => setForm({ ...form, description: event.target.value })}
          />

          <input
            placeholder="GitHub ссылка"
            type="url"
            value={form.githubUrl}
            onChange={(event) => setForm({ ...form, githubUrl: event.target.value })}
          />

          <input
            placeholder="Demo ссылка"
            type="url"
            value={form.demoUrl}
            onChange={(event) => setForm({ ...form, demoUrl: event.target.value })}
          />

          <div className="formActions">
            <button className="primaryButton" type="submit">
              Добавить
            </button>
            <button className="secondaryButton" type="button" onClick={handleReset}>
              Сбросить демо
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
