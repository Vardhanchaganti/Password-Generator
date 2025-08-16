const upperCaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerCaseChars = "abcdefghijklmnopqrstuvwxyz";
const numbers = "0123456789";
const symbols = "!@#$%^&*()~";
const length = document.getElementById("length");
const allowUpperCase = document.getElementById("allowUpperCase");
const allowLowerCase = document.getElementById("allowLowerCase");
const allowNumbers = document.getElementById("allowNumbers");
const allowSymbols = document.getElementById("allowSymbols");
const password = document.getElementById("password");

function generate(){

    let text = ""; 
    let passwordGenerated = "";

    if(Number(length.value) <= 0){
        password.textContent = `Password length should be greater than 0`;
        return;
    }

    if(allowLowerCase.checked == true){
        text += lowerCaseChars;
    }
    if(allowUpperCase.checked == true){
        text += upperCaseChars;
    }
    if(allowNumbers.checked == true){
        text += numbers;
    }
    if(allowSymbols.checked == true){
        text += symbols;
    }
    if(allowLowerCase.checked == false && allowUpperCase.checked == false && allowNumbers.checked == false && allowSymbols.checked == false){
        password.textContent = `Please select atleast one checkbox to generate the password`;
        return;
    }

    for(let i = 0; i < Number(length.value); i++){
        passwordGenerated += text[Math.floor(Math.random()*text.length)];
    }
    
    password.textContent = passwordGenerated;
}