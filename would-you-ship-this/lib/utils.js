window.Utils = {
  shuffle(array) {
    const copy = [...array];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  },

  categoryLabel(category) {
    const labels = {
      web_mobile: "Web/Mobile",
      cloud_api: "Cloud/API",
      embedded_iot: "Embedded/IoT",
      automotive: "Automotive",
      ai_security: "AI Product Security"
    };
    return labels[category] || category;
  },

  verdictLabel(score, total) {
    const ratio = total === 0 ? 0 : score / total;

    if (ratio === 1) {
      return "Secure-by-design thinker";
    }
    if (ratio >= 0.8) {
      return "Cautious architect";
    }
    if (ratio >= 0.6) {
      return "Risk-aware ship reviewer";
    }
    return "You almost shipped a future incident";
  }
};