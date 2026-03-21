// Get DOM elements
const toggleCheckbox = document.getElementById('toggleForm');
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');
const loginText = document.getElementById('login-text');
const signupText = document.getElementById('signup-text');

// Toggle between login and signup forms
toggleCheckbox.addEventListener('change', function () {
    if (this.checked) {
        // Show signup form, hide login form
        loginForm.classList.remove('active');
        signupForm.classList.add('active');
        signupText.classList.add('activeText')
        loginText.classList.remove('activeText')
    } else {
        // Show login form, hide signup form
        signupForm.classList.remove('active');
        loginForm.classList.add('active');
        signupText.classList.remove('activeText')
        loginText.classList.add('activeText')
    }
});

// Handle Login Form Submission
// loginForm.addEventListener('submit', function(e) {
//     // e.preventDefault();

//     // const email = document.getElementById('loginEmail').value;
//     // const password = document.getElementById('loginPassword').value;
//     // const rememberMe = document.getElementById('rememberMe').checked;

//     // console.log('Login Data:', {
//     //     email: email,
//     //     password: password,
//     //     // rememberMe: rememberMe
//     // });

//     // Show success message
//     // showNotification('Login submitted successfully!', 'success');

//     // Optional: Send data to server
//     // fetch('/api/login', {
//     //     method: 'POST',
//     //     headers: {
//     //         'Content-Type': 'application/json',
//     //     },
//     //     body: JSON.stringify({ email, password, rememberMe })
//     // })
//     // .then(res => res.json())
//     // .then(data => console.log(data))
//     // .catch(err => console.error(err));

//     // Reset form
//     this.reset();
// });


// Handle Signup Form Submission
signupForm.addEventListener('submit', async function (e) {
    e.preventDefault();

    // const name = document.getElementById('signupName').value;
    // const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    // const agreeTerms = document.getElementById('agreeTerms').checked;

    // Validate passwords match
    if (password !== confirmPassword) {
        showNotification('Passwords do not match!', 'error');
        e.preventDefault();
        return;
    }

    // Validate password strength (optional)
    if (password.length < 6) {
        showNotification('Password must be at least 6 characters long!', 'error');
        e.preventDefault();
        return;
    }

//-------------------fix this form ------------------
    const formData = new FormData(e.target)
    
    // return;
    try {
        const res = await fetch(`/auth/signup`, {
            method: 'POST',
            body:formData
        });

        const user = await res.json();
        if (!res.ok) throw new Error(user.message);
        showNotification('Account created successfully!')
        
    } catch (err) {
        console.log(err.message);
        showNotification(err.message, 'error')
    }

});
