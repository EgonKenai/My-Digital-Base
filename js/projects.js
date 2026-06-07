	function toggleDetails() {
    let details = document.getElementById("project-details");

    if (details.style.display === "none") {
        details.style.display = "block";
    } else {
        details.style.display = "none";
    }
}

const themeBtn = document.getElementById('theme-btn');

if (themeBtn) { // 确保按钮存在
    themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-mode'); // 名字和 CSS 对应
    });
}
