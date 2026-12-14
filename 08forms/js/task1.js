// get form by name
const form = document.forms.messageForm;
const messages = document.querySelector('#messages');

form.onsubmit = (event) => {
    event.preventDefault();

    const message = document.createElement('div');
    message.className = 'message';

    const author = document.createElement('h3');
    author.textContent = form.elements.author.value;

    const text = document.createElement('p');
    text.textContent = form.elements.text.value;

    message.append(author, text);
    messages.append(message);

    form.reset();
}
