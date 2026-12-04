function generateForm(){
    const bookingForm = document.querySelector('#bookingForm');
    const nameInput = document.querySelector('#name');
    const emailInput = document.querySelector('#email');
    const TextInput = document.querySelector('#problemText');

    bookingForm.addEventListener('submit', (event) => {
        
        event.preventDefault();
        let isValid = true;
        
        const nameValue = nameInput.value.trim();
        const nameError = document.querySelector('#name-error');

        if (nameValue.length < 2) {
            nameError.textContent = "Lūdzu, ievadiet korektu vārdu (vismaz 2 burti).";
            nameInput.classList.add('input-error');
            isValid = false;
        } else {
            nameError.textContent = "";
            nameInput.classList.remove('input-error');
        }
        
        const emailValue = emailInput.value.trim();
        const emailError = document.querySelector('#email-error');
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(emailValue)) {
            emailError.textContent = "Lūdzu, ievadiet derīgu e-pasta adresi.";
            emailInput.classList.add('input-error');
            isValid = false;
        } else {
            emailError.textContent = "";
            emailInput.classList.remove('input-error');
        }
        const textValue = TextInput.value.trim();
        const TextError = document.querySelector('#text-error')
        const onlySpacesPattern = /^\s*$/;

        if (textValue.length < 2) {
            TextError.textContent = "Lūdzu, aprakstiet savu problēmu (nevar ievadīt tikai atstarpes).";
            TextInput.classList.add('input-error');
            isValid = false;
        } else {
            TextError.textContent = "";
            TextInput.classList.remove('input-error');
        }
        if (isValid) {
            bookingForm.reset();
        }
    });
}