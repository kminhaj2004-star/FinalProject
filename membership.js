

function validateForm(event) {
    
    event.preventDefault();

    const form = document.getElementById("membershipForm");

    
    const errors = [];

    
    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const membershipType = document.getElementById("membershipType").value;
    const goals = document.getElementById("goals").value.trim();
    const age = document.getElementById("age").value.trim();
    const workoutTime = document.getElementById("workoutTime").value;
    const experience = document.getElementById("experience").value;

    
    const genderRadios = document.getElementsByName("gender");
    let genderValue = "";
    for (let i = 0; i < genderRadios.length; i++) {  
        if (genderRadios[i].checked) {
            genderValue = genderRadios[i].value;
            break;
        }
    }

    
    const paymentRadios = document.getElementsByName("payment");
    let paymentValue = "";
    for (let i = 0; i < paymentRadios.length; i++) { 
        if (paymentRadios[i].checked) {
            paymentValue = paymentRadios[i].value;
            break;
        }
    }

    
    if (fullName === "") {
        errors.push("Full name is required.");
    }

    if (email === "") {
        errors.push("Email address is required.");
    } else {
        
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            errors.push("Please enter a valid email address.");
        }
    }

    if (phone === "") {
        errors.push("Phone number is required.");
    } else {
        
        const phonePattern = /^\d{10}$/;
        if (!phonePattern.test(phone)) {
            errors.push("Phone number must be 10 digits (numbers only).");
        }
    }

    if (membershipType === "") {
        errors.push("Please select a membership type.");
    }

    if (goals === "") {
        errors.push("Please write your fitness goals.");
    }

    if (age === "") {
        errors.push("Age is required.");
    } else {
        const ageNumber = parseInt(age, 10);
        if (isNaN(ageNumber) || ageNumber < 16 || ageNumber > 80) {
            errors.push("Age must be a number between 16 and 80.");
        }
    }

    if (genderValue === "") {
        errors.push("Please choose a gender option.");
    }

    if (workoutTime === "") {
        errors.push("Please choose your preferred workout time.");
    }

    if (experience === "") {
        errors.push("Please select your experience level.");
    }

    if (paymentValue === "") {
        errors.push("Please choose a payment method.");
    }

    
    const errorBox = document.getElementById("errorBox");
    const errorList = document.getElementById("errorList");
    errorList.innerHTML = ""; 

    if (errors.length > 0) {
        errorBox.classList.remove("hidden");

        for (let i = 0; i < errors.length; i++) {
            const li = document.createElement("li");
            li.textContent = errors[i];
            errorList.appendChild(li);
        }
        
        return false;
    } else {
        
        errorBox.classList.add("hidden");
        alert("Thank you for joining Golds Gym! Your form has been submitted.");
        form.reset();
        return true;
    }
}


function clearForm() {
    const form = document.getElementById("membershipForm");
    form.reset();

    const errorBox = document.getElementById("errorBox");
    const errorList = document.getElementById("errorList");
    errorList.innerHTML = "";
    errorBox.classList.add("hidden");
}


document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("membershipForm");
    const resetBtn = document.getElementById("resetBtn");

    form.addEventListener("submit", validateForm);
    resetBtn.addEventListener("click", clearForm);
});
