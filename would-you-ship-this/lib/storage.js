window.StorageAPI = {
  async getStats() {
    const result = await chrome.storage.local.get(["wyst_stats"]);
    return result.wyst_stats || {
      roundsPlayed: 0,
      questionsAnswered: 0,
      correctAnswers: 0,
      categoryStats: {}
    };
  },

  async saveStats(stats) {
    await chrome.storage.local.set({ wyst_stats: stats });
  },

  async updateAfterRound(roundState) {
    const stats = await this.getStats();
    stats.roundsPlayed += 1;
    stats.questionsAnswered += roundState.totalQuestions;
    stats.correctAnswers += roundState.score;

    for (const item of roundState.results) {
      if (!stats.categoryStats[item.category]) {
        stats.categoryStats[item.category] = { answered: 0, correct: 0 };
      }

      stats.categoryStats[item.category].answered += 1;
      if (item.correct) {
        stats.categoryStats[item.category].correct += 1;
      }
    }

    await this.saveStats(stats);
  }
};