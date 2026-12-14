let links = document.querySelectorAll("#links a");

links.forEach(link => {
    let href = link.getAttribute("href");
    if (href.startsWith("http://") || href.startsWith("https://"))
        link.classList.add("external");
});
