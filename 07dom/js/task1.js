let blocks = document.querySelector("#blocks");

function randomColor() {
    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}

document.querySelector("#add").addEventListener("click", () => {
    let block = document.createElement("div");
    block.className = "block";
    block.style.backgroundColor = randomColor();
    blocks.append(block);
});

blocks.addEventListener("dblclick", (e) => {
    if (e.target.classList.contains("block"))
        e.target.remove();
});
