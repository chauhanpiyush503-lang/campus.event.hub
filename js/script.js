// Set the saved colour theme when a page opens
const themeButton = document.getElementById("themeButton");

if (localStorage.getItem("siteTheme") === "dark") {
  document.body.classList.add("dark-mode");
  themeButton.textContent = "Light mode";
}

// Change between light and dark mode
themeButton.addEventListener("click", function() {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    localStorage.setItem("siteTheme", "dark");
    themeButton.textContent = "Light mode";
  } else {
    localStorage.setItem("siteTheme", "light");
    themeButton.textContent = "Dark mode";
  }
});

// Search student clubs
const clubSearch = document.getElementById("clubSearch");

if (clubSearch) {
  clubSearch.addEventListener("input", function() {
    const searchText = clubSearch.value.toLowerCase();
    const clubCards = document.querySelectorAll(".club-card");
    let visibleCards = 0;

    for (let i = 0; i < clubCards.length; i++) {
      const clubName = clubCards[i].textContent.toLowerCase();

      if (clubName.includes(searchText)) {
        clubCards[i].style.display = "block";
        visibleCards++;
      } else {
        clubCards[i].style.display = "none";
      }
    }

    document.getElementById("noClubs").classList.toggle("hidden", visibleCards > 0);
  });
}

// Filter events by category
const categoryFilter = document.getElementById("categoryFilter");

if (categoryFilter) {
  categoryFilter.addEventListener("change", function() {
    const rows = document.querySelectorAll("#eventsTable tbody tr");

    for (let i = 0; i < rows.length; i++) {
      const eventCategory = rows[i].getAttribute("data-category");

      if (categoryFilter.value === "All" || categoryFilter.value === eventCategory) {
        rows[i].style.display = "table-row";
      } else {
        rows[i].style.display = "none";
      }
    }
  });
}

// Count the characters typed into the contact message
const messageBox = document.getElementById("message");

if (messageBox) {
  messageBox.addEventListener("input", function() {
    document.getElementById("counter").textContent =
      messageBox.value.length + " / 300 characters";
  });
}

// Check the contact form before showing a message
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = messageBox.value.trim();

    document.getElementById("formError").classList.add("hidden");
    document.getElementById("formSuccess").classList.add("hidden");

    if (name === "" || email === "" || message === "") {
      document.getElementById("formError").textContent =
        "Please fill in your name, email and message.";
      document.getElementById("formError").classList.remove("hidden");
    } else {
      document.getElementById("formSuccess").textContent =
        "Thank you! Your message has been received for this demo.";
      document.getElementById("formSuccess").classList.remove("hidden");
      contactForm.reset();
      document.getElementById("counter").textContent = "0 / 300 characters";
    }
  });
}
