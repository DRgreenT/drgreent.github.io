// Keep the copyright year up to date.
document.getElementById('year').textContent = new Date().getFullYear();


// Open external links in a new tab; keep internal navigation unchanged.
document.querySelectorAll("a[href]").forEach(link => {
    if (["http:", "https:"].includes(link.protocol) &&
        link.origin !== window.location.origin) {
        link.target = "_blank";
        link.relList.add("noopener", "noreferrer");
    }
});
