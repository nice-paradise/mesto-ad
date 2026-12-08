const showInputError = (formElement, inputElement, errorMessage, validationSettings) => {
  const errorElement = formElement.querySelector(`#${inputElement.id}-error`);
  
  if (errorElement) {
    inputElement.classList.add(validationSettings.inputErrorClass);
    errorElement.textContent = errorMessage;
    errorElement.classList.add(validationSettings.errorClass);
  }
};

const hideInputError = (formElement, inputElement, validationSettings) => {
  const errorElement = formElement.querySelector(`#${inputElement.id}-error`);
  
  if (errorElement) {
    inputElement.classList.remove(validationSettings.inputErrorClass);
    errorElement.textContent = '';
    errorElement.classList.remove(validationSettings.errorClass);
  }
};

const checkInputValidity = (formElement, inputElement, validationSettings) => {
  
  if (inputElement.validity.patternMismatch) {
    showInputError(
      formElement,
      inputElement,
      inputElement.dataset.errorMessage,
      validationSettings
    );
  } else if (!inputElement.validity.valid) {
    showInputError(
      formElement,
      inputElement,
      inputElement.validationMessage,
      validationSettings
    );
  } else {
    hideInputError(formElement, inputElement, validationSettings);
  }
};

const hasInvalidInput = (inputElements) => {
  return Array.from(inputElements).some((inputElement) => !inputElement.validity.valid);
};

const disableSubmitButton = (buttonElement, validationSettings) => {
  buttonElement.classList.add(validationSettings.inactiveButtonClass);
  buttonElement.disabled = true;
};

const enableSubmitButton = (buttonElement, validationSettings) => {
  buttonElement.classList.remove(validationSettings.inactiveButtonClass);
  buttonElement.disabled = false;

};

const toggleButtonState = (inputElements, buttonElement, validationSettings) => {
  
  if (hasInvalidInput(inputElements)) {
    disableSubmitButton(buttonElement, validationSettings);
  } else {
    enableSubmitButton(buttonElement, validationSettings);
  }


};

const setEventListeners = (formElement, validationSettings) => {
  const inputElements = formElement.querySelectorAll(validationSettings.inputSelector);
  const buttonElement = formElement.querySelector(validationSettings.submitButtonSelector);

  inputElements.forEach((inputElement) => {
    inputElement.addEventListener('input', () => {
      checkInputValidity(formElement, inputElement, validationSettings);
      toggleButtonState(inputElements, buttonElement, validationSettings);
    });
  });
};

export const clearValidation = (formElement, validationSettings) => {
  const inputElements = formElement.querySelectorAll(validationSettings.inputSelector);
  const buttonElement = formElement.querySelector(validationSettings.submitButtonSelector);

  inputElements.forEach((inputElement) => {
    hideInputError(formElement, inputElement, validationSettings);
  });
  disableSubmitButton(buttonElement, validationSettings);
};

export const enableValidation = (validationSettings) => {
  const formElements = document.querySelectorAll(validationSettings.formSelector);
  formElements.forEach((formElement) => {
    formElement.addEventListener('submit', (evt) => {
      evt.preventDefault();
    });
    setEventListeners(formElement, validationSettings);
  });

};
