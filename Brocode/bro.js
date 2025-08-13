function Display(event) {
    event.preventDefault(); // Prevent form from reloading

    const day = parseInt(document.getElementById("day").value);
    const month = parseInt(document.getElementById("month").value) - 1; // 0-based months
    const year = parseInt(document.getElementById("year").value);

    const resday = document.getElementById("res-days");
    const resmonth = document.getElementById("res-month");
    const resyear = document.getElementById("res-year");

    // Validate inputs
    if (isNaN(day) || isNaN(month) || isNaN(year)) {
        alert("Enter valid date");
        return;
    }

    const birthDate = new Date(year, month, day);
    const today = new Date();

    // Check if date is in the future
    if (birthDate > today) {
        alert("Cannot be future");
        return;
    }

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    // Adjust if days are negative
    if (days < 0) {
        months--;
        const prevMonthDays = new Date(today.getFullYear(), today.getMonth(), 0).getDate();
        days += prevMonthDays;
    }

    // Adjust if months are negative
    if (months < 0) {
        years--;
        months += 12;
    }

    // Display results
    resday.textContent = days;
    resmonth.textContent = months;
    resyear.textContent = years;
}

