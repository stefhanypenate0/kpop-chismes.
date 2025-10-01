// Wait until DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("fanForm");
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const formMessage = document.getElementById("formMessage");

  const toggleBtn = document.getElementById("toggleBtn");
  const hiddenMsg = document.getElementById("hiddenMsg");

  // --- Form Validation ---
  form.addEventListener("submit", (event) => {
    event.preventDefault(); // Prevent page refresh

    const nameValue = nameInput.value.trim();
    const emailValue = emailInput.value.trim();

    if (nameValue.length < 3) {
      formMessage.textContent = "Your name must have at least 3 characters.";
      formMessage.style.color = "red";
      return;
    }

    if (emailValue === "") {
      formMessage.textContent = "Please enter your email.";
      formMessage.style.color = "red";
      return;
    }

    formMessage.textContent = "Thank you for joining the ENHYPEN fanpage!";
    formMessage.style.color = "green";

    // Clear inputs
    nameInput.value = "";
    emailInput.value = "";
  });

  // --- Show/Hide Message Button ---
  toggleBtn.addEventListener("click", () => {
    if (hiddenMsg.classList.contains("hidden")) {
      hiddenMsg.classList.remove("hidden");
    } else {
      hiddenMsg.classList.add("hidden");
    }
  });
});
