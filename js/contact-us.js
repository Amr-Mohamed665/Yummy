var nameInput = document.getElementById("name");
var emailInput = document.getElementById("email");
var phoneInput = document.getElementById("phone");
var ageInput = document.getElementById("age");
var passInput = document.getElementById("password");
var repassInput = document.getElementById("repassword");
var submitBtn = document.getElementById("submitBtn");

var nameRegex = /^[A-Za-z ]{3,20}$/;
var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
var phoneRegex = /^\d{10,12}$/;
var ageRegex = /^([1-9][0-9]?)$/;
var passRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;

function validateInput(regex, input) {
  var errorElement = input.nextElementSibling;
  if (regex.test(input.value)) {
    errorElement.classList.add("d-none");
  } else {
    errorElement.classList.remove("d-none");
  }
}

function validateRepassword() {
  var errorElement = repassInput.nextElementSibling;
  if (repassInput.value === passInput.value && repassInput.value !== "") {
    errorElement.classList.add("d-none");
  } else {
    errorElement.classList.remove("d-none");
  }
}

nameInput.addEventListener("input", function () {
  validateInput(nameRegex, nameInput);
});

emailInput.addEventListener("input", function () {
  validateInput(emailRegex, emailInput);
});

phoneInput.addEventListener("input", function () {
  validateInput(phoneRegex, phoneInput);
});

ageInput.addEventListener("input", function () {
  validateInput(ageRegex, ageInput);
});

passInput.addEventListener("input", function () {
  validateInput(passRegex, passInput);
});

repassInput.addEventListener("input", function () {
  validateRepassword();
});

submitBtn.addEventListener("click", function () {
  validateInput(nameRegex, nameInput);
  validateInput(emailRegex, emailInput);
  validateInput(phoneRegex, phoneInput);
  validateInput(ageRegex, ageInput);
  validateInput(passRegex, passInput);
  validateRepassword();

  var errors = document.querySelectorAll(".errorMsg:not(.d-none)");

  if (errors.length === 0) {
    Swal.fire({
      position: "center",
      icon: "success",
      title: "Form Submitted Successfully",
      showConfirmButton: false,
      timer: 1500,
    });
  } else {
    Swal.fire({
      icon: "error",
      text: "Please fix the errors before Submitting!",
    });
  }
});
