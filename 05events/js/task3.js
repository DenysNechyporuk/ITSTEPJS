let lights = document.querySelectorAll(".light");
let colors = ["red", "yellow", "green"];
let current = 0;

lights[current].classList.add(colors[current]);

document.querySelector("#next").addEventListener("click", () => {
    lights[current].classList.remove(colors[current]);
    current = (current + 1) % lights.length;
    lights[current].classList.add(colors[current]);
});
