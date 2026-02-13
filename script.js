document.getElementById('regForm').addEventListener('submit', function(e) {
    const errorDiv = document.getElementById('errorMessage');
    const fName = document.getElementById('firstName').value;
    const lName = document.getElementById('lastName').value;
    const p1 = document.getElementById('pass').value;
    const p2 = document.getElementById('confirmPass').value;

    errorDiv.innerText = ""; 

    // Validation: Name must be letters only
    const letters = /^[A-Za-z]+$/;
    if (!letters.test(fName) || !letters.test(lName)) {
        e.preventDefault();
        errorDiv.innerText = "Error: Names should only contain letters.";
        return;
    }

    // Validation: Passwords must match
    if (p1 !== p2) {
        e.preventDefault();
        errorDiv.innerText = "Error: Passwords do not match.";
        return;
    }
});