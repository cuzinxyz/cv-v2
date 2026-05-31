function setLang(lang) {
    document.body.classList.toggle("vi", lang === "vi");
    document.querySelectorAll(".lang-btn").forEach((btn, i) => {
        btn.classList.toggle(
            "active",
            (i === 0 && lang === "en") ||
                (i === 1 && lang === "vi"),
        );
    });
}
