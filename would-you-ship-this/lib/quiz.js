window.QuizEngine = {
  createQuickRound() {
    const shuffled = Utils.shuffle(window.SCENARIOS);
    return shuffled.slice(0, 5);
  },

  createCategoryRound(category) {
    const filtered = window.SCENARIOS.filter(item => item.category === category);
    return Utils.shuffle(filtered).slice(0, 5);
  }
};