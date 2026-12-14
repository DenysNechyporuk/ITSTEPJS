const form = document.forms.testForm;
const result = document.querySelector('#result');

form.onsubmit = (event) => {
    event.preventDefault();

    // value "1" marks the correct answer
    let correct = 0;
    const questions = ['q1', 'q2', 'q3', 'q4'];
    questions.forEach(name => {
        if (form.elements[name].value == '1')
            correct++;
    });

    result.textContent = `Correct answers: ${correct} of ${questions.length}`;
}
