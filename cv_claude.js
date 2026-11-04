function setLang(lang) {
    document.body.classList.toggle("vi", lang === "vi");
    document.querySelectorAll(".lang-btn").forEach((btn, i) => {
        btn.classList.toggle(
            "active",
            (i === 0 && lang === "en") ||
                (i === 1 && lang === "vi"),
        );
    });
    // Print-to-PDF uses the page title as the suggested file name.
    const base = document.body.dataset.filename;
    if (base) document.title = base + "_" + lang.toUpperCase();
}

// Allow ?lang=vi to open the page in Vietnamese (used for PDF export).
const initialLang = new URLSearchParams(location.search).get("lang");
if (initialLang === "vi" || initialLang === "en") setLang(initialLang);
else if (document.body.dataset.filename) setLang("en");
