const formState = {
    email: "",
    message: ""
};

const form = document.querySelector('.feedback-form');
const emailInput = document.querySelector('.email-input');
const textarea = document.querySelector(".textarea-text");

form.addEventListener('input', () => {
    formState.email = emailInput.value;
    formState.message = textarea.value;
    localStorage.setItem('feedback-form-state', JSON.stringify(formState));
});

const localInfo = localStorage.getItem('feedback-form-state');
if (localInfo) {
    const savedData = JSON.parse(localInfo);
    formState.email = savedData.email;
    formState.message = savedData.message;
    emailInput.value = savedData.email;
    textarea.value = savedData.message;
};


form.addEventListener('submit', (event) => {
    event.preventDefault();
    if(emailInput.value.trim() === '' || textarea.value.trim() ==='') {
    alert ('Fill please all fields')
} else {
        console.log(formState);
        localStorage.removeItem('feedback-form-state');
        formState.email = '';
        formState.message = '';
        form.reset();
    }
});



