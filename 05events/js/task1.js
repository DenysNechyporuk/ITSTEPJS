let modal = document.querySelector("#modal");

document.querySelector("#open").addEventListener("click", () => {
    modal.classList.add("show");
});

document.querySelector("#close").addEventListener("click", () => {
    modal.classList.remove("show");
});
