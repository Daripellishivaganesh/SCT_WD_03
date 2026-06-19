# Folder Structure

```text
src/
  assets/
  components/
    AchievementBadge.jsx
    Footer.jsx
    LeaderboardTable.jsx
    Navbar.jsx
    ProgressBar.jsx
    QuizCard.jsx
    QuestionCard.jsx
    ResultCard.jsx
    ThemeToggle.jsx
    Timer.jsx
  context/
    QuizContext.jsx
    ThemeContext.jsx
  data/
    aptitudeQuestions.js
    categoryMeta.js
    gkQuestions.js
    javascriptQuestions.js
    questionBanks.js
    questionFactory.js
    reactQuestions.js
    scienceQuestions.js
    webQuestions.js
  hooks/
    useKeyboard.js
    useLocalStorage.js
    useTimer.js
  pages/
    Categories.jsx
    Dashboard.jsx
    Leaderboard.jsx
    Login.jsx
    Profile.jsx
    Quiz.jsx
    Register.jsx
    Results.jsx
    Settings.jsx
    Home.jsx
  routes/
    AppRoutes.jsx
  utils/
    achievementEngine.js
    questionRandomizer.js
    scoreCalculator.js
  App.jsx
  index.css
  main.jsx
```

## Notes

- The active quiz session and user progress are persisted in localStorage.
- The structure is organized so each concern is isolated and reusable.
