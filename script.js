document.addEventListener('DOMContentLoaded', () => {
  const buttons = document.querySelectorAll('.rating-buttons button:not(.submit-button)');
  let selectedRating = null;

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      // Remove active state from all buttons
      buttons.forEach((btn) => btn.classList.remove('active'));

      // Add active state to clicked button
      button.classList.add('active');
      selectedRating = button.textContent;
      console.log('Rating selected:', selectedRating);
    });
  });

  // Handle submit button
  const submitButton = document.querySelector('.submit-button');
  submitButton.addEventListener('click', () => {
    if (selectedRating) {
      alert(`You given us: ${selectedRating} stars`);
    } else {
      alert('Please select a valid rating !');
    }
  });
});