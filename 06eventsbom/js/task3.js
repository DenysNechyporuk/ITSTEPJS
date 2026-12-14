let books = document.querySelector("#books");
let items = [...books.querySelectorAll("li")];
let lastIndex = 0;

books.addEventListener("click", (e) => {
    if (e.target.tagName != "LI")
        return;

    let index = items.indexOf(e.target);

    if (e.ctrlKey) {
        e.target.classList.toggle("selected");
    }
    else if (e.shiftKey) {
        let start = Math.min(lastIndex, index);
        let end = Math.max(lastIndex, index);
        for (let i = start; i <= end; i++)
            items[i].classList.add("selected");
    }
    else {
        items.forEach(item => item.classList.remove("selected"));
        e.target.classList.add("selected");
    }

    lastIndex = index;
});
