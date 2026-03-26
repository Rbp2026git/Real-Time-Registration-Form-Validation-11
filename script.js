let nameInput = document.getElementById("name");
let emailInput = document.getElementById("email");
let passInput = document.getElementById("password");
let outputBox = document.querySelector(".output");
let myForm = document.querySelector(".myForm");

let updatedNameInputValue;
let updatedEmailInputValue;
let updatedPasswordInputValue;

function updateOutputBox(){
  outputBox.innerHTML = `
  <p><strong>Name : </strong> ${updatedNameInputValue || ""}</p>
  <p><strong>Email : </strong> ${updatedEmailInputValue || ""}</p>
  <p><strong>Password : </strong> ${updatedPasswordInputValue || ""}</p>`;
};

// Input Event (Live Check)

nameInput.addEventListener("input", (e)=>{
    updatedNameInputValue = e.target.value;
    updateOutputBox();
});
emailInput.addEventListener("input", (e)=>{
    updatedEmailInputValue = e.target.value;
    updateOutputBox();
});
passInput.addEventListener("input", (e)=>{
    updatedPasswordInputValue = e.target.value;
    updateOutputBox();
});
let nameError = document.getElementById("nameError");
let emailError = document.getElementById("emailError");
let passError = document.getElementById("passError");

// Helper Function

function showError(input, errorId){
  input.classList.add("error");
  input.classList.remove("success");
  errorId.style.visibility = "visible";
};
function showSuccess(input, errorId){
  input.classList.add("success");
  input.classList.remove("error");
  errorId.style.visibility = "hidden";
};


nameInput.addEventListener("input", ()=>{
  if(nameInput.value === ""){
    showError(nameInput, nameError);
  }else{
    showSuccess(nameInput, nameError);
  }
});
emailInput.addEventListener("input", ()=>{
  if(emailInput.validity.typeMismatch || emailInput.value === ""){
    showError(emailInput, emailError);
  }else{
    showSuccess(emailInput, emailError);
  }
});
passInput.addEventListener("input", ()=>{
  if(passInput.value.length < 6){
    showError(passInput, passError);
  }else{
    showSuccess(passInput, passError);
  }
});

// focus Input &  blur Input

[nameInput, emailInput, passInput].forEach((ex)=>{
  ex.addEventListener("focus", ()=>{
    ex.style.backgroundColor = "#eef";
  });

  ex.addEventListener("blur", ()=>{
    ex.style.backgroundColor = "green";
  });
});

// submit Event

myForm.addEventListener("submit", (e)=>{
  e.preventDefault();
  if(nameInput.value !== "" && emailInput.validity.valid && passInput.value.length >= 6){
    alert("Registration Successfull");
  }else{
    alert("Please Enter correct details");
  }
});

