const themeBtn = document.getElementById('theme-btn');

if (localStorage.getItem('theme') === 'light') {
    document.body.classList.add('light-mode');
}

if (themeBtn) {
    themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');

        if (document.body.classList.contains('light-mode')) {
            localStorage.setItem('theme', 'light');
        } else {
            localStorage.setItem('theme', 'dark');
        }
    });
}
