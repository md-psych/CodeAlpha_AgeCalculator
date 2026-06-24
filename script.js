const calculateBtn = document.getElementById("calculateBtn");

calculateBtn.addEventListener("click", calculateAge);

function calculateAge() {
    const dobInput = document.getElementById("dob").value;

    const yearsElement = document.getElementById("years");
    const monthsElement = document.getElementById("months");
    const daysElement = document.getElementById("days");
    const message = document.getElementById("message");

    message.textContent = "";

    if (dobInput === "") {
        message.textContent = "Please select your Date of Birth.";
        resetValues();
        return;
    }

    const birthDate = new Date(dobInput);
    const today = new Date();

    if (birthDate > today) {
        message.textContent = "Date of Birth cannot be in the future.";
        resetValues();
        return;
    }

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if (days < 0) {
        months--;

        const previousMonth = new Date(
            today.getFullYear(),
            today.getMonth(),
            0
        );

        days += previousMonth.getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    yearsElement.textContent = years;
    monthsElement.textContent = months;
    daysElement.textContent = days;
}

function resetValues() {
    document.getElementById("years").textContent = "0";
    document.getElementById("months").textContent = "0";
    document.getElementById("days").textContent = "0";
}