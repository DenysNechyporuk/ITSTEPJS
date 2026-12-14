document.querySelector("#tree").addEventListener("click", (e) => {
    if (e.target.tagName != "SPAN")
        return;

    let item = e.target.parentElement;
    // only folders that have a nested list can be collapsed
    if (item.querySelector("ul"))
        item.classList.toggle("closed");
});
