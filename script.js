const themeButton = document.getElementById("themeButton");

themeButton.addEventListener("click", function () {
    document.body.classList.toggle("dark-theme");

    if (document.body.classList.contains("dark-theme")) {
        themeButton.textContent = "Change to Light Theme";
    } else {
        themeButton.textContent = "Change to Dark Theme";
    }
});
