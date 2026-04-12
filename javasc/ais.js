var cardGrid = document.getElementById("ais-card-grid");
var scoreDisplay = document.getElementById("ais-score-value");
var levelDisplay = document.getElementById("ais-level-value");

// Listen for clicks on the card grid 
cardGrid.addEventListener("click", function(event) {
    // Find the closest card element that was clicked
    var clickedCard = event.target.closest(".ais-card");

    // Exit if the user clicked the grid background, not a card
    if (clickedCard === null) {
        return; 
    }

    // Toggle the visual selected state
    clickedCard.classList.toggle("selected");

    // Update accessibility attributes for screen readers
    if (clickedCard.classList.contains("selected")) {
        clickedCard.setAttribute("aria-pressed", "true");
    } else {
        clickedCard.setAttribute("aria-pressed", "false");
    }

    // Recalculate the score
    updateResults();
});

// Keyboard accessibility (Allow selecting cards with Enter or Space)
cardGrid.addEventListener("keydown", function(event) {
    var focusedCard = event.target.closest(".ais-card");

    if (focusedCard !== null && (event.key === "Enter" || event.key === " ")) {
        event.preventDefault(); // Prevent spacebar from scrolling
        focusedCard.click();    // Trigger the click event
    }
});

// Core logic: Update score, labels, and background
function updateResults() {
    // Gather all currently selected cards
    var selectedCards = document.querySelectorAll(".ais-card.selected");
    var totalScore = 0; 

    // Calculate total points
    for (var i = 0; i < selectedCards.length; i++) {
        var card = selectedCards[i];
        var points = parseInt(card.getAttribute("data-points"));
        totalScore = totalScore + points;
    }

    // Update the score text on screen
    scoreDisplay.textContent = totalScore;

    // Determine impact tier based on the score
    var impactLabel;    
    var impactClass;    

    if (totalScore === 0) {
        impactLabel = "None";
        impactClass = "";  
    } else if (totalScore <= 8) {
        impactLabel = "Low ";
        impactClass = "ais-level-low";
    } else if (totalScore <= 14) {
        impactLabel = "Medium ";
        impactClass = "ais-level-med";
    } else {
        impactLabel = "High ";
        impactClass = "ais-level-high";
    }

    // Update the impact label text and apply the correct color class
    levelDisplay.textContent = impactLabel;
    levelDisplay.classList.remove("ais-level-low", "ais-level-med", "ais-level-high");

    if (impactClass !== "") {
        levelDisplay.classList.add(impactClass);
    }

    // Swap the page background image based on the impact tier
    if (totalScore === 0) {
        document.body.style.backgroundImage = "none";
        document.body.style.backgroundSize   = "";
        document.body.style.backgroundAttachment = "";
        document.body.style.backgroundPosition   = "";
    } else if (totalScore <= 8) {
        document.body.style.backgroundImage      = "url('images/low.jpg')";
        document.body.style.backgroundSize       = "cover";
        document.body.style.backgroundAttachment = "fixed";
        document.body.style.backgroundPosition   = "center";
    } else if (totalScore <= 14) {
        document.body.style.backgroundImage      = "url('images/med.jpg')";
        document.body.style.backgroundSize       = "cover";
        document.body.style.backgroundAttachment = "fixed";
        document.body.style.backgroundPosition   = "center";
    } else {
        document.body.style.backgroundImage      = "url('images/high.jpg')";
        document.body.style.backgroundSize       = "cover";
        document.body.style.backgroundAttachment = "fixed";
        document.body.style.backgroundPosition   = "center";
    }
} 

// 5. Reset the entire simulator to its default state
function resetSimulator() {
    var allCards = document.querySelectorAll(".ais-card");

    // Remove selected state from all cards
    for (var i = 0; i < allCards.length; i++) {
        allCards[i].classList.remove("selected");            
        allCards[i].setAttribute("aria-pressed", "false");  
    }

    // Reset text displays and color classes
    scoreDisplay.textContent = "0";
    levelDisplay.textContent = "None";
    levelDisplay.classList.remove("ais-level-low", "ais-level-med", "ais-level-high");

    // Clear the background image
    document.body.style.backgroundImage      = "none";
    document.body.style.backgroundSize       = "";
    document.body.style.backgroundAttachment = "";
    document.body.style.backgroundPosition   = "";
}