// Get DOM elements
const toggleCheckbox = document.getElementById('toggleForm');
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');
const loginText = document.getElementById('login-text');
const signupText = document.getElementById('signup-text');

// Toggle between login and signup forms
toggleCheckbox.addEventListener('change', function() {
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
signupForm.addEventListener('submit', function(e) {
    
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
    
    // if (!agreeTerms) {
    //     showNotification('Please agree to the terms and conditions!', 'error');
    //     return;
    // }
    
    // console.log('Signup Data:', {
    //     name: name,
    //     email: email,
    //     password: password,
    //     agreeTerms: agreeTerms
    // });
    
    // Show success message
    showNotification('Sign Up submitted successfully!', 'success');
    
    // Optional: Send data to server
    // fetch('/api/signup', {
    //     method: 'POST',
    //     headers: {
    //         'Content-Type': 'application/json',
    //     },
    //     body: JSON.stringify({ name, email, password, agreeTerms })
    // })
    // .then(res => res.json())
    // .then(data => console.log(data))
    // .catch(err => console.error(err));
    
    // Reset form
    // this.reset();
});


// Notification function
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    // Add styles dynamically
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 5px;
        color: white;
        font-weight: 600;
        z-index: 1000;
        animation: slideInRight 0.3s ease-in;
        max-width: 300px;
    `;
    
    // Set background color based on type
    if (type === 'success') {
        notification.style.backgroundColor = '#4caf50';
    } else if (type === 'error') {
        notification.style.backgroundColor = '#f44336';
    } else {
        notification.style.backgroundColor = '#2196f3';
    }
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Add animations to the document
// const style = document.createElement('style');
// style.textContent = `
//     @keyframes slideInRight {
//         from {
//             transform: translateX(100%);
//             opacity: 0;
//         }
//         to {
//             transform: translateX(0);
//             opacity: 1;
//         }
//     }
    
//     @keyframes slideOutRight {
//         from {
//             transform: translateX(0);
//             opacity: 1;
//         }
//         to {
//             transform: translateX(100%);
//             opacity: 0;
//         }
//     }
// `;
// document.head.appendChild(style);

// Real-time password validation (optional)
// document.getElementById('signupPassword').addEventListener('input', function() {
//     const password = this.value;
//     const strength = getPasswordStrength(password);
    
//     // You can add visual feedback here
//     console.log('Password strength:', strength);
// });

// Password strength indicator
// function getPasswordStrength(password) {
//     let strength = 'weak';
    
//     if (password.length >= 8 && /[A-Z]/.test(password) && /[0-9]/.test(password)) {
//         strength = 'strong';
//     } else if (password.length >= 6 && (/[A-Z]/.test(password) || /[0-9]/.test(password))) {
//         strength = 'medium';
//     }
    
//     return strength;
// }
