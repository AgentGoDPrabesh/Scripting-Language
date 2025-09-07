// scripts.js

document.addEventListener("DOMContentLoaded", function () {
    const form = document.querySelector("form");

    form.addEventListener("submit", function (e) {
        e.preventDefault(); // prevent form from submitting until validation passes
        let isValid = true;

        // First Name validation
        const firstName = document.getElementById("firstName");
        if (firstName.value.trim() === "") {
            alert("First Name is required!");
            firstName.focus();
            isValid = false;
            return;
        }

        // Last Name validation
        const lastName = document.getElementById("lastName");
        if (lastName.value.trim() === "") {
            alert("Last Name is required!");
            lastName.focus();
            isValid = false;
            return;
        }

        // Address validation
        const address = document.getElementById("address");
        if (address.value.trim().length < 10) {
            alert("Address must be at least 10 characters long!");
            address.focus();
            isValid = false;
            return;
        }

        // Email validation
        const email = document.getElementById("email");
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email.value)) {
            alert("Enter a valid email address!");
            email.focus();
            isValid = false;
            return;
        }

        // Phone validation (10 digits)
        const phone = document.getElementById("phone");
        const phonePattern = /^[0-9]{10}$/;
        if (!phonePattern.test(phone.value)) {
            alert("Enter a valid 10-digit phone number!");
            phone.focus();
            isValid = false;
            return;
        }

        // Gender validation
        const gender = document.querySelector('input[name="gender"]:checked');
        if (!gender) {
            alert("Please select your gender!");
            isValid = false;
            return;
        }

        // Semester validation
        const semester = document.getElementById("semester");
        if (semester.value === "") {
            alert("Please select a semester!");
            semester.focus();
            isValid = false;
            return;
        }

        // If all validations pass
        if (isValid) {
            alert("Form submitted successfully!");
            form.submit(); // now allow submission
        }
    });
});
