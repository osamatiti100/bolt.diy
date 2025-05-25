// Mock the DOM and alert for testing purposes
document.body.innerHTML = `
    <form id="loginForm">
        <input type="text" id="username" name="username">
        <input type="password" id="password" name="password">
        <button type="submit">Login</button>
    </form>
`;

let alertMessages = [];
const originalAlert = window.alert;
window.alert = (message) => {
    alertMessages.push(message);
};

// Include the script to be tested
// In a real testing environment, you'd import modules.
// Here, we assume script.js can be loaded and will attach its event listener.
// We need to simulate the form submission.

const loginForm = document.getElementById('loginForm');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');

function runLoginSimulation(username, password) {
    usernameInput.value = username;
    passwordInput.value = password;
    
    // Create and dispatch a submit event
    const event = new Event('submit', { bubbles: true, cancelable: true });
    loginForm.dispatchEvent(event);
}

function testValidation() {
    let testPassed = true;
    alertMessages = []; // Reset alert messages for each test run

    // Test case 1: Empty username
    runLoginSimulation('', 'password123');
    if (!alertMessages.includes('Please enter your username.')) {
        console.error('Test Failed: Empty username did not trigger alert.');
        testPassed = false;
    } else {
        console.log('Test Passed: Empty username validation.');
    }
    alertMessages = []; // Reset

    // Test case 2: Empty password
    runLoginSimulation('testuser', '');
    if (!alertMessages.includes('Please enter your password.')) {
        console.error('Test Failed: Empty password did not trigger alert.');
        testPassed = false;
    } else {
        console.log('Test Passed: Empty password validation.');
    }
    alertMessages = []; // Reset

    // Test case 3: Valid input (should not alert for missing fields)
    runLoginSimulation('testuser', 'password123');
    if (alertMessages.includes('Please enter your username.') || alertMessages.includes('Please enter your password.')) {
        console.error('Test Failed: Valid input triggered an unnecessary alert.');
        testPassed = false;
    } else {
        // It will show "Login attempt simulated..."
        if (alertMessages.includes('Login attempt simulated. Check console for details.')){
            console.log('Test Passed: Valid input simulation.');
        } else {
            console.error('Test Failed: Valid input did not run simulation.');
            testPassed = false;
        }
    }
    alertMessages = []; // Reset

    if(testPassed){
        console.log("All validation tests passed!");
    } else {
        console.error("Some validation tests failed.");
    }

    return testPassed;
}

// Run the tests
// Note: To actually run this, you'd open an HTML file that includes script.js and then test.js,
// or use a Node.js environment with JSDOM.
// For now, this file just defines the test.
console.log("Running basic validation tests for script.js...");
const allTestsPassed = testValidation();


// Restore original alert
window.alert = originalAlert;

// To make this runnable in a simple HTML page for testing:
// 1. Create an HTML file (e.g., test_runner.html).
// 2. Include script.js: <script src="script.js" defer></script>
// 3. Include test.js: <script src="test.js" defer></script>
// 4. Open test_runner.html in a browser and check the console.
// For this task, just create test.js
