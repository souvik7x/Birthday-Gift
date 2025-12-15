 // *** STEP 1: SET THE BIRTHDAY DATE ***
// Replace this with the actual birthday date and time (Year, MonthIndex, Day, Hour, Minute, Second)
// NOTE: MonthIndex is 0-based (January is 0, December is 11)
const birthdayDate = new Date("December 16, 2025 00:00:00").getTime();
// Function to update the countdown
function updateCountdown() {
    const now = new Date().getTime();
    const distance = birthdayDate - now;
    // Time calculations for days, hours, minutes and seconds
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);
    // Display the result
    document.getElementById("days").innerHTML = days.toString().padStart(2, '0');
    document.getElementById("hours").innerHTML = hours.toString().padStart(2, '0');
    document.getElementById("minutes").innerHTML = minutes.toString().padStart(2, '0');
    document.getElementById("seconds").innerHTML = seconds.toString().padStart(2, '0');
    // If the countdown is finished (it's the birthday!)
    if (distance < 0) {
        clearInterval(countdownInterval);
        document.getElementById("countdown").innerHTML = "<h2>HAPPY BIRTHDAY!</h2>";
    }
}
// Update the count down every 1 second
const countdownInterval = setInterval(updateCountdown, 1000);
// Call updateCountdown immediately so there's no delay on load
updateCountdown();
// *** STEP 2: HANDLER FOR THE BIRTHDAY MESSAGE POP-UP ***
const modal = document.getElementById("message-modal");
const btn = document.getElementById("reveal-btn");
const span = document.getElementsByClassName("close-btn")[0];
// When the user clicks the button, open the modal 
btn.onclick = function() {
  modal.style.display = "block";
}
// When the user clicks on <span> (x), close the modal
span.onclick = function() {
  modal.style.display = "none";
}
// When the user clicks anywhere outside of the modal, close it
window.onclick = function(event) {
  if (event.target == modal) {
    modal.style.display = "none";
  }
}
// --- PHOTO SLIDESHOW FUNCTIONALITY ---
let slideIndex = 0;
showSlides();
function showSlides() {
  let i;
  let slides = document.getElementsByClassName("mySlides");
  // Hide all slides
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  // Increment index
  slideIndex++;
  // Loop back to the first slide
  if (slideIndex > slides.length) {
    slideIndex = 1
  }
  // Display the current slide
  slides[slideIndex - 1].style.display = "block";
  // Change image every 4 seconds (4000 milliseconds)
  setTimeout(showSlides, 4000); 
}