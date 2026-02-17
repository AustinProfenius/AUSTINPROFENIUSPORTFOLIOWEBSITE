(function() {
  try {
    var theme = localStorage.getItem('theme');
    if (theme === 'light') {
      document.documentElement.classList.remove('dark');
    } else if (theme === 'dark' || !theme) {
      document.documentElement.classList.add('dark');
    }
  } catch(e) {}
})();
