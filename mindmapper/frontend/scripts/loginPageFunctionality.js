const handleLogin = (event) => {
    // Get variables
    const usernameField = document.getElementById("username-input");
    const passwordField = document.getElementById("password-input");
    const errorTextBox = document.getElementById("error-text-box");
    errorTextBox.innerHTML = "";
    if (usernameField.value === "" || passwordField.value === ""){

        // Prevent submission
        event.preventDefault();

        // Show error message
        errorTextBox.innerHTML = "Neither field can be blank";

        //Reset values
        usernameField.value = "";
        passwordField.value = "";
    }
}
