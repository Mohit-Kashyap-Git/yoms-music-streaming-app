
// This script handles toggling between login and signup forms and validates sign-up input.
// It sends signup requests and shows notifications for user authentication.


const toggleCheckbox = document.getElementById('toggleForm');
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');
const loginText = document.getElementById('login-text');
const signupText = document.getElementById('signup-text');

// This event listener switches between login and signup form views when the toggle is changed.
toggleCheckbox.addEventListener('change', function () {
    if (this.checked) {
        loginForm.classList.remove('active');
        signupForm.classList.add('active');
        signupText.classList.add('activeText')
        loginText.classList.remove('activeText')
    } else {
        signupForm.classList.remove('active');
        loginForm.classList.add('active');
        signupText.classList.remove('activeText')
        loginText.classList.add('activeText')
    }
});



// This event listener validates signup passwords and sends signup data to the server.
signupForm.addEventListener('submit', async function (e) {
    e.preventDefault();

    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    if (password !== confirmPassword) {
        showNotification('Passwords do not match!', 'error');
        e.preventDefault();
        return;
    }

    if (password.length < 6) {
        showNotification('Password must be at least 6 characters long!', 'error');
        e.preventDefault();
        return;
    }


    const formData = new FormData(e.target)
    
    try {
        const res = await fetch(`/auth/signup`, {
            method: 'POST',
            body:formData
        });

        const user = await res.json();
        if (!res.ok) throw new Error(user.message);
        showNotification('Account created successfully!')
        setTimeout(() => {
            location.reload()
        }, 3000);
        
    } catch (err) {
        console.log(err.message);
        showNotification(err.message, 'error')
    }

});
