const formData = {
    email: "",
    message: ""
};

const form = document.querySelector('.feedback-form');
const emailInput = document.querySelector('[name="email"]');
const textarea = document.querySelector('[name="message"]');

form.addEventListener('input', () => {
    formData.email = emailInput.value;
    formData.message = textarea.value;
    localStorage.setItem('feedback-form-Data', JSON.stringify(formData));
});

const localInfo = localStorage.getItem('feedback-form-Data');
if (localInfo) {
    const savedData = JSON.parse(localInfo);
    formData.email = savedData.email;
    formData.message = savedData.message;
    emailInput.value = savedData.email;
    textarea.value = savedData.message;
};


form.addEventListener('submit', (event) => {
    event.preventDefault();
    if(emailInput.value.trim() === '' || textarea.value.trim() ==='') {
    alert ('Fill please all fields')
} else {
        console.log(formData);
        localStorage.removeItem('feedback-form-Data');
        formData.email = '';
        formData.message = '';
        form.reset();
    }
});



