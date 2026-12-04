/* Shared behavior for the multi-page portfolio */
(function () {
    const clock = document.getElementById("clock");
    const year = document.getElementById("year");

    function updateClock() {
        if (!clock) return;
        const now = new Date();
        const day = now.toLocaleDateString("en-US", { weekday: "short" }).toUpperCase();
        const time = now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
        clock.textContent = day + " · " + time;
    }

    updateClock();
    window.setInterval(updateClock, 60000);

    if (year) year.textContent = new Date().getFullYear();

    // Brief visual feedback on navigation clicks while the browser loads the next page.
    document.querySelectorAll(".top-nav a, .side-app, .dock-app, .text-link, .shortcuts-card a, .primary-btn")
        .forEach(function (link) {
            link.addEventListener("click", function () {
                link.style.transform = "translateY(-2px)";
            });
        });
})();