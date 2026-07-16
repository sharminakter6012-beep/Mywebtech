document.getElementById("registrationForm").addEventListener("submit", function (event) {

    event.preventDefault();

    
    let firstName = document.getElementById("fname").value.trim();
    let lastName = document.getElementById("lname").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;
    let about = document.getElementById("about").value.trim();

     
    if (firstName === "") {
        alert("Please enter your first name.");
        return;
    }

     
    if (lastName === "") {
        alert("Please enter your last name.");
        return;
    }

    
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    
    if (password.length < 8) {
        alert("Password must be at least 8 characters long.");
        return;
    }

     
    let gender = document.querySelector('input[name="gender"]:checked');

    if (!gender) {
        alert("Please select your gender.");
        return;
    }

     
    let interests = document.querySelectorAll('input[type="checkbox"]:checked');

    if (interests.length === 0) {
        alert("Please select at least one interest.");
        return;
    }

    
    if (about === "") {
        alert("Please write something about yourself.");
        return;
    }

     
    alert("Registration Successful!");

     
    document.getElementById("registrationForm").reset();

});