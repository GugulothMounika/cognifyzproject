    window.onload = function () {
      document.getElementById("contactform").addEventListener("submit", function (event) {
        event.preventDefault();

        let name = document.getElementById("name");
        let email = document.getElementById("email");
        let password = document.getElementById("password");
        let message = document.getElementById("message");

        let valid = true;
        clearErrors();

        if (name.value.trim() === "") {
          showError(name, "Name is required");
          valid = false;
        }

        if (email.value.trim() === "") {
          showError(email, "Email is required");
          valid = false;
        } else if (!validateEmail(email.value)) {
          showError(email, "Email is not valid");
          valid = false;
        }

        if (password.value.trim() === "") {
          showError(password, "Password is required");
          valid = false;
        } else if (password.value.length < 6) {
          showError(password, "Password must be at least 6 characters");
          valid = false;
        }

        if (message.value.trim() === "") {
          showError(message, "Message is required");
          valid = false;
        }

        if (valid) {
          alert("Form submitted successfully!");
          this.reset();
        }
      });

      function showError(input, message) {
        let error = input.nextElementSibling;
        if (error && error.classList.contains("error-message")) {
          error.innerText = message;
          error.style.display = "block";
          input.style.borderColor = "red";
        }
      }

      function clearErrors() {
        document.querySelectorAll(".error-message").forEach((error) => {
          error.innerText = "";
          error.style.display = "none";
        });

        document.querySelectorAll("input, textarea").forEach((field) => {
          field.style.borderColor = "black";
        });
      }

      function validateEmail(email) {
        let re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email.toLowerCase());
      }
    };