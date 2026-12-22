
/* =================================
   MATTYAS LIFE — STORAGE SYSTEM
   ================================= */

const MattyasStorage = {

  save(key, data) {
    try {
      localStorage.setItem(
        `mattyas_${key}`,
        JSON.stringify(data)
      );
      return true;
    } catch (error) {
      console.error("Save error:", error);
      return false;
    }
  },

  get(key, fallback = []) {
    try {
      const data = localStorage.getItem(`mattyas_${key}`);
      return data ? JSON.parse(data) : fallback;
    } catch (error) {
      console.error("Read error:", error);
      return fallback;
    }
  },

  remove(key) {
    localStorage.removeItem(`mattyas_${key}`);
  },

  clear() {
    Object.keys(localStorage)
      .filter(key => key.startsWith("mattyas_"))
      .forEach(key => localStorage.removeItem(key));
  }

};

