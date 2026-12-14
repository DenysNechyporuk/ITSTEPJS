const form = document.forms.styleForm;
const output = document.querySelector('#output');

form.onsubmit = (event) => {
    event.preventDefault();

    const elements = form.elements;
    output.textContent = elements.text.value;
    output.style.color = elements.color.value;
    output.style.fontSize = elements.size.value + 'px';
    output.style.fontFamily = elements.font.value;
    output.style.fontWeight = elements.bold.checked ? 'bold' : 'normal';
    output.style.fontStyle = elements.italic.checked ? 'italic' : 'normal';
    output.style.textDecoration = elements.underline.checked ? 'underline' : 'none';
    output.style.textAlign = elements.align.value;
}
