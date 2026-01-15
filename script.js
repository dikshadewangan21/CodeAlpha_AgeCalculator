document.getElementById('ageForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const birthDateInput = document.getElementById('birthDate').value;
    if (!birthDateInput) {
        alert('Please select your birth date!');
        return;
    }
    
    const birthDate = new Date(birthDateInput);
    const today = new Date();
    
    // Validate future date
    if (birthDate > today) {
        alert('Birth date cannot be in the future!');
        return;
    }
    
    const age = calculateAge(birthDate, today);
    displayAge(age);
});

function calculateAge(birthDate, today) {
    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();
    
    // Adjust if birthday hasn't occurred this year
    if (months < 0 || (months === 0 && days < 0)) {
        years--;
        months += 12;
    }
    
    // Adjust days if birthday hasn't passed this month
    if (days < 0) {
        const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
        days += lastMonth.getDate();
        months--;
    }
    
    // Adjust months
    if (months < 0) {
        years--;
        months += 12;
    }
    
    return { years, months, days };
}

function displayAge({ years, months, days }) {
    document.getElementById('years').textContent = years;
    document.getElementById('months').textContent = months;
    document.getElementById('days').textContent = days;
    
    document.getElementById('result').classList.remove('hidden');
    document.getElementById('result').scrollIntoView({ behavior: 'smooth' });
}
