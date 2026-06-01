let email = document.querySelector("#email");
let password = document.querySelector("#password");
let form = document.querySelector("#form");

form.addEventListener("submit", function (dets) {
  dets.preventDefault();

  document.querySelector("#emailError").textContent = "";
  document.querySelector("#passwordError").textContent = "";

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;

  let emailans = emailRegex.test(email.value);  // test(eamil.value) checks if the email matches the regex and returns true or false
  let passwordans = passwordRegex.test(password.value); //  test(password.value) checks if the password matches the regex and returns true or false

  let isValid = true;

  if (!emailans) {
    document.querySelector("#emailError").textContent = "Email is incorrect";
    document.querySelector("#emailError").style.display = "initial";
    isValid = false;
  }

  if (!passwordans) {
    document.querySelector("#passwordError").textContent = "Password is incorrect";
    document.querySelector("#passwordError").style.display = "initial";
    isValid = false;
  }

  if (isValid) {
    document.querySelector("#resultMessage").textContent = "Everything is correct";
    document.querySelector("#resultMessage").style.color = "green";
  }
else {
    document.querySelector("#resultMessage").textContent = "Something is incorrect";
    document.querySelector("#resultMessage").style.color = "red";
}
});
