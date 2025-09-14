function validateAll() {
    console.log("buttonnya dipencet!");
    const form = document.getElementById("login-form");
    const name = document.getElementById("name");
    const email = document.getElementById("Email");
    const number = document.getElementById("Number");
    const password = document.getElementById("Pass");
    const confirm_pass = document.getElementById("confirm");

    if (name.value.length < 2) {
        alert("Input your name correctly!");
        return;
    }

    if (!emailValidation(email.value)) {
        alert("Email must end with @gmail.com");
        return;
    }

    if (!phoneValidation(number.value)) {
        alert("Input your phone number correctly!");
        return;
    }

    if(password.value!=confirm_pass.value){
        alert("Re-input your password confirmation correctly!");
        return;
    }

    form.submit();

    function phoneValidation(number) {
        if (number.length < 8 || number.length > 13) {
            return false;
        }
        for (let i = 0; i < number.length; i++) {
            if (!(number[i] >= "0" && number[i] <= "9")) {
                return false;
            }
        }
        return true;
    }

    function emailValidation(email) {
        return email.endsWith("@gmail.com");
    }



}
