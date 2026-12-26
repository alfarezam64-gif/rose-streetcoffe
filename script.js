document.addEventListener("DOMContentLoaded", function () {
    if (window.Typed) {
        new Typed(".typing-text", {
            strings: [
                "Pengembangan Web",
                "Desain UI/UX",
                "Pengembangan Frontend",
                "Pengembangan Backend"
            ],
            loop: true,
            typeSpeed: 60,
            backSpeed: 30,
            backDelay: 1000
        });
    }

    if (window.particlesJS) {
        particlesJS("particles-js", {
            particles: {
                number: { value: 70, density: { enable: true, value_area: 800 } },
                color: { value: "#555555" },
                shape: { type: "circle" },
                opacity: { value: 0.4 },
                size: { value: 3, random: true },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: "#777777",
                    opacity: 0.35,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 2,
                    direction: "none",
                    out_mode: "out"
                }
            },
            interactivity: {
                events: {
                    onhover: { enable: true, mode: "grab" },
                    onclick: { enable: true, mode: "push" }
                }
            },
            retina_detect: true
        });
    }

    const navLinks = document.querySelectorAll(".navbar a");
    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.forEach(function (item) {
                item.classList.remove("active");
            });
            link.classList.add("active");
        });
    });

});
