
/* =====================================
   MATTYAS LIFE — DASHBOARD V2
   ===================================== */

const MattyasApp = {

  init() {
    this.render();
    this.updateClock();

    setInterval(() => this.updateClock(), 1000);

    window.addEventListener("mattyas:navigate", (event) => {
      this.renderPage(event.detail.page);
    });
  },

  updateClock() {
    const clock = document.getElementById("clock");
    const date = document.getElementById("current-date");

    const now = new Date();

    if (clock) {
      clock.textContent = now.toLocaleTimeString("fr-FR", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
      });
    }

    if (date) {
      date.textContent = now.toLocaleDateString("fr-FR", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
      });
    }
  },

  navLink(id, icon, label) {
    return `
      <a href="#${id}" class="nav-link"
         data-page="${id}">
        <span>${icon}</span> ${label}
      </a>
    `;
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

          <header class="topbar">
            <div>
              <p id="current-date"></p>
              <h1>Welcome back, <span>Mattyas.</span></h1>
              <p class="subtitle">
                Your life. Your space. Your rhythm.
              </p>
            </div>

            <div class="clock-card">
              <span class="clock-label">LOCAL TIME</span>
              <div id="clock">00:00:00</div>
            </div>
          </header>

          <section id="page-content"></section>

        </main>
      </div>
    `;

    this.renderPage("home");
    this.updateClock();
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

    if (page === "tasks") {
      this.renderTasks(content);
      return;
    }

   if (page === "habits") {
     this.renderHabits(content);
     return;
    }

    if (page === "home") {
      this.renderDashboard(content);
      return;
    }

    const titles = {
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

    content.innerHTML = `
      <div class="page-heading">
        <p class="eyebrow">MATTYAS LIFE / PERSONAL SPACE</p>
        <h2>${titles[page] || "My space"}</h2>
      </div>

      <div class="card">
        <h3>${titles[page] || "My space"}</h3>
        <p>This space is being prepared.</p>
      </div>
    `;
  },


  renderTasks(content) {
    const tasks = MattyasStorage.get("tasks", []);

    content.innerHTML = `
      <div class="page-heading">
        <p class="eyebrow">MATTYAS LIFE / WORKSPACE</p>
        <h2>My Tasks <span>✦</span></h2>
        <p class="subtitle">Organize your mind. One task at a time.</p>
      </div>

      <div class="card">
        <h3>Create a new task</h3>

        <form id="task-form">
          <input
            id="task-title"
            type="text"
            placeholder="What needs to be done?"
            required
          >

          <select id="task-priority">
            <option value="low">Low priority</option>
            <option value="medium" selected>Medium priority</option>
            <option value="high">High priority</option>
          </select>

          <button type="submit">+ Add task</button>
        </form>
      </div>

      <div class="card" style="margin-top:20px">
        <h3>Your task list (${tasks.length})</h3>

        <div id="task-list">
          ${tasks.map((task, index) => `
            <div class="task-item">
              <label>
                <input type="checkbox" data-complete="${index}"
                  ${task.completed ? "checked" : ""}>
                <span>${this.escapeHTML(task.title)}</span>
              </label>
              <span>${task.priority}</span>
              <button type="button" data-delete="${index}">Delete</button>
            </div>
          `).join("") || "<p>No tasks yet.</p>"}
        </div>
      </div>
    `;

    document.getElementById("task-form").addEventListener("submit", (event) => {
      event.preventDefault();

      const title = document.getElementById("task-title").value.trim();
      const priority = document.getElementById("task-priority").value;

      if (!title) return;

      tasks.push({
        id: Date.now(),
        title,
        priority,
        completed: false
      });

      MattyasStorage.save("tasks", tasks);
      this.renderTasks(content);
    });

    content.querySelectorAll("[data-complete]").forEach(input => {
      input.addEventListener("change", () => {
        tasks[Number(input.dataset.complete)].completed = input.checked;
        MattyasStorage.save("tasks", tasks);
        this.renderTasks(content);
      });
    });

    content.querySelectorAll("[data-delete]").forEach(button => {
      button.addEventListener("click", () => {
        tasks.splice(Number(button.dataset.delete), 1);
        MattyasStorage.save("tasks", tasks);
        this.renderTasks(content);
      });
    });
  },

  escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[char]);
  },


  renderHabits(content) {
    const habits = MattyasStorage.get("habits", []);
    const today = new Date().toLocaleDateString("fr-CA");

    content.innerHTML = `
      <div class="page-heading">
        <p class="eyebrow">MATTYAS LIFE / DAILY ROUTINE</p>
        <h2>My Habits ✦</h2>
        <p>Small actions. Consistent progress.</p>
      </div>

      <section class="task-panel">
        <h3>Create a new habit</h3>
        <form id="habit-form">
          <input
            id="habit-name"
            type="text"
            placeholder="e.g. Read for 15 minutes"
            required
          >
          <button type="submit">+ Add habit</button>
        </form>
      </section>

      <section class="task-panel">
        <h3>Your daily habits (${habits.length})</h3>
        <div id="habit-list">
          ${habits.length === 0
            ? "<p>No habits yet.</p>"
            : habits.map((habit, index) => `
              <div class="task-item">
                <label>
                  <input
                    type="checkbox"
                    data-index="${index}"
                    ${habit.completedDates.includes(today) ? "checked" : ""}
                  >
                  ${this.escapeHTML(habit.name)}
                </label>
                <button data-delete="${index}" type="button">Delete</button>
              </div>
            `).join("")
          }
        </div>
      </section>
    `;

    document.getElementById("habit-form").addEventListener("submit", event => {
      event.preventDefault();

      const name = document.getElementById("habit-name").value.trim();
      if (!name) return;

      habits.push({
        name,
        completedDates: []
      });

      MattyasStorage.save("habits", habits);
      this.renderHabits(content);
    });

    content.querySelectorAll("[data-index]").forEach(checkbox => {
      checkbox.addEventListener("change", () => {
        const habit = habits[Number(checkbox.dataset.index)];

        if (checkbox.checked) {
          if (!habit.completedDates.includes(today)) {
            habit.completedDates.push(today);
          }
        } else {
          habit.completedDates = habit.completedDates.filter(date => date !== today);
        }

        MattyasStorage.save("habits", habits);
        this.renderHabits(content);
      });
    });

    content.querySelectorAll("[data-delete]").forEach(button => {
      button.addEventListener("click", () => {
        habits.splice(Number(button.dataset.delete), 1);
        MattyasStorage.save("habits", habits);
        this.renderHabits(content);
      });
    });
  },

  renderDashboard(content) {
    const tasks = MattyasStorage.get("tasks", []);
    const completed = tasks.filter(task => task.completed).length;
    const total = tasks.length;

    const progress = total
      ? Math.round((completed / total) * 100)
      : 0;

    content.innerHTML = `
      <div class="page-heading">
        <p class="eyebrow">YOUR PERSONAL SPACE</p>
        <h2>Overview <span>✦</span></h2>
      </div>

      <section class="welcome-banner">
        <div>
          <p class="eyebrow">A NEW DAY, A NEW CHAPTER</p>
          <h2>Make today <span>count.</span></h2>
          <p>Take your time. Stay focused. Keep moving forward.</p>
        </div>
        <div class="moon-decoration">☾</div>
      </section>

      <section class="stats-grid">

        <div class="stat-card">
          <span class="stat-icon">✓</span>
          <p>COMPLETED TASKS</p>
          <h3>${completed}<small> / ${total}</small></h3>
        </div>

        <div class="stat-card">
          <span class="stat-icon">◇</span>
          <p>DAILY PROGRESS</p>
          <h3>${progress}%</h3>
        </div>

        <div class="stat-card">
          <span class="stat-icon">◷</span>
          <p>UPCOMING EVENTS</p>
          <h3>0</h3>
        </div>

      </section>

      <section class="dashboard-grid">

        <div class="card">
          <div class="card-heading">
            <h3>◷ Today's agenda</h3>
            <span>01</span>
          </div>
          <p>No events planned yet.</p>
        </div>

        <div class="card">
          <div class="card-heading">
            <h3>✓ My tasks</h3>
            <span>02</span>
          </div>
          <p>${total} tasks created.</p>
          <div class="progress-track">
            <div class="progress-fill"
                 style="width: ${progress}%"></div>
          </div>
          <small>${progress}% completed</small>
        </div>

        <div class="card">
          <div class="card-heading">
            <h3>◇ My goals</h3>
            <span>03</span>
          </div>
          <p>Your ambitions start here.</p>
        </div>

        <div class="card">
          <div class="card-heading">
            <h3>↻ My habits</h3>
            <span>04</span>
          </div>
          <p>Build your daily rhythm.</p>
        </div>

      </section>
    `;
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
      .catch(error => console.error(error));
  }
});
