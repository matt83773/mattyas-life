
/* =================================
   MATTYAS LIFE — NAVIGATION SYSTEM
   ================================= */

const MattyasNavigation = {

  currentPage: "home",

  pages: [
    "home",
    "agenda",
    "tasks",
    "habits",
    "goals",
    "journal",
    "study",
    "sport",
    "projects",
    "finances",
    "settings"
  ],

  navigate(page) {
    if (!this.pages.includes(page)) {
      console.error("Page not found:", page);
      return;
    }

    this.currentPage = page;

    window.dispatchEvent(
      new CustomEvent("mattyas:navigate", {
        detail: { page }
      })
    );
  },

  getCurrentPage() {
    return this.currentPage;
  }

};

