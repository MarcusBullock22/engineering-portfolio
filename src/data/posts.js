export const posts = [
  {
    title: "What I Learned Shipping a Streamlit Tool",
    date: "2025-11-02",
    tags: ["Python", "Streamlit", "DevOps"],
    excerpt:
      "The app felt fast on my machine. A new user opening it after a quiet afternoon had a different experience.",
    action: "Read about cold starts and sign-in",
    content: `
      I kept testing the app the way I used it. My session was already active, the app was warm, and the first screen loaded quickly. That hid two problems people ran into on their first visit.
      The first was startup time. A refresh told me how quickly the app could redraw a page, but it skipped the work of starting the service. I added a warm-up request and measured the time until the first screen appeared. That first render got about 30% faster.
      The second was authentication. Streamlit reruns the script when a widget changes. Reusing the signed-in user’s session across those runs cut down on failed requests. I also moved deployment secrets into environment variables.
      If you’re shipping a similar tool, try opening a fresh browser session after the app has been idle. Sign in, change a filter, and check what happens when the session expires. Those few steps cover the parts of the experience that a refresh in a warm session can hide.`,
  },
  {
    title: "Interpretable Credit Default Prediction",
    date: "2026-12",
    tags: ["M.S. Capstone", "R", "Python", "Logistic Regression"],
    excerpt:
      "My SNHU capstone model flagged 46 of 55 defaults, along with 58 borrowers who repaid. I revisited the analysis in Python to see how changing the cutoff affects the workload for human reviewers.",
    href: "/documents/Bullock_Credit_Risk_Capstone.pdf",
    action: "Read the capstone (PDF)",
  },
];
