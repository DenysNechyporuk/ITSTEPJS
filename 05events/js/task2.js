let field = document.querySelector("#field");
let ball = document.querySelector("#ball");

field.addEventListener("click", (e) => {
    let size = ball.offsetWidth;
    // center of the ball goes to the click point, but the ball stays inside the field
    let x = e.clientX - size / 2;
    let y = e.clientY - size / 2;
    x = Math.max(0, Math.min(x, field.clientWidth - size));
    y = Math.max(0, Math.min(y, field.clientHeight - size));
    ball.style.left = x + "px";
    ball.style.top = y + "px";
});
