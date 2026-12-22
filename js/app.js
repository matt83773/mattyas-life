
/* =====================================
   MATTYAS LIFE — MAIN APPLICATION
   ===================================== */

const MattyasApp = {

  init() {
    this.render();
    this.updateDate();

    window.addEventListener("mattyas:navigate", (event) => {
      this.renderPage(event.detail.page);
    });
  },

  updateDate() {
    const date = document.getElementById("current-date");

    if (date) {
      date.textContent = new Intl.DateTimeFormat("fr-FR", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
      }).format(new Date());
    }
  },

  render() {
    document.getElementById("app").innerHTML = `
      <div class="app">

        <aside class="sidebar">

          <div class="logo">
            月 <span>MATTYAS</span> LIFE
          </div>

          <p class="nav-title">WORKSPACE</p>

          <nav>
            ${this.navLink("home", "⌂", "Dashboard")}
            ${this.navLink("agenda", "◷", "Agenda")}
            ${this.navLink("tasks", "✓", "Tasks")}
            ${this.navLink("habits", "↻", "Habits")}
            ${this.navLink("goals", "◇", "Goals")}
          </nav>

          <p class="nav-title">PERSONAL</p>

          <nav>
            ${this.navLink("journal", "▤", "Journal")}
            ${this.navLink("study", "⌑", "Study")}
            ${this.navLink("sport", "✧", "Sport")}
            ${this.navLink("projects", "▣", "Projects")}
            ${this.navLink("finances", "€", "Finances")}
          </nav>

          <div class="sidebar-bottom">
            ${this.navLink("settings", "⚙", "Settings")}
          </div>

        </aside>

        <main class="main">
          <header class="welcome">
            <p id="current-date"></p>
            <h1>Welcome back, <span>Mattyas.</span></h1>
            <p class="subtitle">
              Your life. Your space. Your rhythm.
            </p>
          </header>

          <section id="page-content"></section>
        </main>

      </div>
    `;

    this.renderPage("home");
    this.updateDate();
  },

  navLink(id, icon, label) {
    return `
      <a href="#${id}" class="nav-link"
         data-page="${id}">
        <span>${icon}</span> ${label}
      </a>
    `;
  },

  renderPage(page) {
    const content = document.getElementById("page-content");

    if (!content) return;

    document.querySelectorAll(".nav-link").forEach(link => {
      link.classList.toggle(
        "active",
        link.dataset.page === page
      );
    });

    const titles = {
      home: "Overview",
      agenda: "My Agenda",
      tasks: "My Tasks",
      habits: "My Habits",
      goals: "My Goals",
      journal: "My Journal",
      study: "My Studies",
      sport: "My Sport",
      projects: "My Projects",
      finances: "My Finances",
      settings: "Settings"
    };

    if (page === "home") {
      content.innerHTML = `
        <h2 class="section-title">Your overview</h2>

        <div class="dashboard-grid">

          <div class="card">
            <h2>◷ Today's agenda</h2>
            <p>No events planned yet.</p>
          </div>

          <div class="card">
            <h2>✓ Tasks</h2>
            <p>No tasks added yet.</p>
          </div>

          <div class="card">
            <h2>◇ Goals</h2>
            <p>Your ambitions start here.</p>
          </div>

          <div class="card">
            <h2>↻ Habits</h2>
            <p>Build your daily rhythm.</p>
          </div>

        </div>
      `;
    } else {
      content.innerHTML = `
        <h2 class="section-title">
          ${titles[page] || "My space"}
        </h2>
        <div class="card">
          <h2>Coming soon</h2>
          <p>This space is being prepared.</p>
        </div>
      `;
    }
  }

};

document.addEventListener("click", (event) => {
  const link = event.target.closest("[data-page]");

  if (!link) return;

  event.preventDefault();

  MattyasNavigation.navigate(link.dataset.page);
});

document.addEventListener("DOMContentLoaded", () => {
  MattyasApp.init();

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js")
      .then(() => console.log("MATTYAS LIFE: Offline ready"))
      .catch(error => console.error("Service Worker:", error));
  }
});
