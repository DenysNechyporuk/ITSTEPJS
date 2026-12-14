document.querySelector("#tree").addEventListener("click", (e) => {
    if (e.target.tagName != "SPAN")
        return;

    let item = e.target.parentElement;
    if (item.querySelector("ul"))
        item.classList.toggle("closed");
});
