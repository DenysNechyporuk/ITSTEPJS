let books = document.querySelector("#books");

books.addEventListener("click", (e) => {
    if (e.target.tagName != "LI")
        return;

    let selected = books.querySelector(".selected");
    if (selected)
        selected.classList.remove("selected");

    e.target.classList.add("selected");
});
