// Mobile navigation toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });
}

// Optional: Fetch live GitHub star count when hosted on GitHub Pages
async function updateGitHubStars() {
  const starEl = document.getElementById('starCount');
  if (!starEl) return;
  try {
    const res = await fetch('https://api.github.com/repos/chalo-travel/app');
    if (res.ok) {
      const data = await res.json();
      if (typeof data.stargazers_count === 'number') {
        starEl.textContent = data.stargazers_count.toLocaleString('en-IN');
      }
    }
  } catch (_) {
    // Keep default placeholder count silently
  }
}
updateGitHubStars();
