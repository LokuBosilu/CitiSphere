const countdownText = document.getElementById("countdown");
const skipButton = document.getElementById("skipBtn");

let timeLeft = 4; // Start at 4 seconds

// Create a timer that runs exactly once every 1 second
const timer = setInterval(function() {
    timeLeft--; 

    // Update the countdown text on screen
    countdownText.textContent = "Entering site in " + timeLeft + "...";

    // redirect to home.html automatically
    if (timeLeft <= 0) {
        clearInterval(timer); // Stop the timer
        
    }
}, 1000);

// Skip button stops the timer before redirecting
skipButton.addEventListener("click", function() {
    clearInterval(timer); // Stop the timer 
    window.location.replace("home.html"); // Go to home page immediately
});
