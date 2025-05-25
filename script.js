const loginForm = document.getElementById('loginForm');

if (loginForm) {
    loginForm.addEventListener('submit', function(event) {
        event.preventDefault(); // Prevent default form submission

        const username = loginForm.username.value;
        const password = loginForm.password.value;

        // Basic validation
        if (username.trim() === '') {
            alert('Please enter your username.');
            return;
        }

        if (password.trim() === '') {
            alert('Please enter your password.');
            return;
        }

        // Simulate login attempt (replace with actual login logic)
        console.log('Attempting login with:');
        console.log('Username:', username);
        console.log('Password:', password);

        // For now, just show a success message
        alert('Login attempt simulated. Check console for details.');
    });
} else {
    console.error('Login form not found!');
}
