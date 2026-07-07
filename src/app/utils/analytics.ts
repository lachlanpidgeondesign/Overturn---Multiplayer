// Google Analytics 4 tracking utilities
// Note: GA4 is initialized by Figma Make, so we just use the existing gtag function

// Declare gtag function for TypeScript
declare global {
  interface Window {
    gtag?: (
      command: string,
      targetId: string | 'consent' | 'config',
      config?: Record<string, any> | string
    ) => void;
  }
}

// Initialize consent mode with granted permissions
export const initializeConsent = () => {
  if (window.gtag) {
    // Set consent to granted for analytics
    window.gtag('consent', 'default', {
      'analytics_storage': 'granted',
      'ad_storage': 'denied',
      'ad_user_data': 'denied',
      'ad_personalization': 'denied'
    });
  }
};

// Track when a game ends with final scores and words played
export const trackGameEnd = (
  userScore: number, 
  aiScore: number, 
  winner: string,
  wordsPlayed: string[]
) => {
  if (window.gtag) {
    window.gtag('event', 'game_end', {
      user_score: userScore,
      ai_score: aiScore,
      winner: winner,
      score_difference: Math.abs(userScore - aiScore),
      words_played: wordsPlayed.join(', '),
      total_words: wordsPlayed.length
    });
  }
};