function analyzePassword() {
    const password = document.getElementById("password").value;

    let score = 0;
    let suggestions = [];

    if (password.length >= 8) {
        score++;
    } else {
        suggestions.push("Use at least 8 characters.");
    }

    if (/[A-Z]/.test(password)) {
        score++;
    } else {
        suggestions.push("Add uppercase letters.");
    }

    if (/[a-z]/.test(password)) {
        score++;
    } else {
        suggestions.push("Add lowercase letters.");
    }

    if (/[0-9]/.test(password)) {
        score++;
    } else {
        suggestions.push("Add numbers.");
    }

    if (/[^A-Za-z0-9]/.test(password)) {
        score++;
    } else {
        suggestions.push("Add special characters.");
    }

    let strength = "";

    switch(score) {
        case 0:
        case 1:
        case 2:
            strength = "Weak";
            break;
        case 3:
            strength = "Medium";
            break;
        case 4:
            strength = "Strong";
            break;
        case 5:
            strength = "Very Strong";
            break;
    }

    document.getElementById("result").innerHTML =
        `Strength: ${strength}<br><br>` +
        `Suggestions:<br>${suggestions.join("<br>")}`;

    document.getElementById("suggestion").innerText =
        generateStrongPassword();
}

function generateStrongPassword() {
    const chars =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+";

    let password = "";

    for (let i = 0; i < 16; i++) {
        password += chars.charAt(
            Math.floor(Math.random() * chars.length)
        );
    }

    return password;
}
