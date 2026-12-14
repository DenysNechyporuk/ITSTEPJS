const form = document.forms.orderForm;
const result = document.querySelector('#result');

form.onsubmit = (event) => {
    event.preventDefault();

    const elements = form.elements;
    const date = new Date(elements.date.value).toLocaleDateString('uk-UA');

    result.textContent = `${elements.customer.value}, дякуємо за замовлення. ` +
        `${elements.book.value} (${elements.count.value} шт.) буде доставлено ${date} за адресою ${elements.address.value}.`;
}
