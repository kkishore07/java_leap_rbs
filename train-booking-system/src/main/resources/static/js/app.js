// Train Booking System - Interactive Features

document.addEventListener("DOMContentLoaded", function () {
  // Initialize all interactive features
  initializeConfirmDialogs();
  initializeSearch();
  initializeFormValidation();
  initializeToasts();
  highlightActiveNav();
});

// Confirm delete actions
function initializeConfirmDialogs() {
  const deleteLinks = document.querySelectorAll(
    '.action-btn-delete, a[href*="/delete/"]'
  );

  deleteLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      const confirmed = confirm(
        "Are you sure you want to delete this item? This action cannot be undone."
      );
      if (!confirmed) {
        e.preventDefault();
      }
    });
  });
}

// Live search functionality
function initializeSearch() {
  const searchInput = document.getElementById("searchInput");
  if (!searchInput) return;

  searchInput.addEventListener("input", function (e) {
    const searchTerm = e.target.value.toLowerCase();
    const rows = document.querySelectorAll(".data-table tbody tr, .train-card");

    rows.forEach((row) => {
      const text = row.textContent.toLowerCase();
      if (text.includes(searchTerm)) {
        row.style.display = "";
        // Animate in
        row.style.animation = "fadeIn 0.3s ease-in";
      } else {
        row.style.display = "none";
      }
    });

    // Show empty state if no results
    updateEmptyState(rows);
  });
}

// Form validation
function initializeFormValidation() {
  const forms = document.querySelectorAll("form");

  forms.forEach((form) => {
    form.addEventListener("submit", function (e) {
      const inputs = form.querySelectorAll("[required]");
      let isValid = true;

      inputs.forEach((input) => {
        if (!input.value.trim()) {
          isValid = false;
          input.classList.add("error");
          showError(input, "This field is required");
        } else {
          input.classList.remove("error");
          removeError(input);
        }
      });

      if (!isValid) {
        e.preventDefault();
        showToast("Please fill in all required fields", "error");
      }
    });

    // Real-time validation
    const inputs = form.querySelectorAll("input, select, textarea");
    inputs.forEach((input) => {
      input.addEventListener("blur", function () {
        if (this.hasAttribute("required") && !this.value.trim()) {
          this.classList.add("error");
          showError(this, "This field is required");
        } else {
          this.classList.remove("error");
          removeError(this);
        }
      });

      input.addEventListener("input", function () {
        if (this.classList.contains("error") && this.value.trim()) {
          this.classList.remove("error");
          removeError(this);
        }
      });
    });
  });
}

// Show error message for input
function showError(input, message) {
  removeError(input);
  const error = document.createElement("div");
  error.className = "error-message";
  error.textContent = message;
  error.style.color = "#EF476F";
  error.style.fontSize = "0.85rem";
  error.style.marginTop = "4px";
  input.parentElement.appendChild(error);
}

// Remove error message
function removeError(input) {
  const error = input.parentElement.querySelector(".error-message");
  if (error) {
    error.remove();
  }
}

// Toast notifications
function initializeToasts() {
  // Check URL parameters for success messages
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get("success")) {
    showToast("Operation completed successfully!", "success");
  }
}

function showToast(message, type = "success") {
  // Remove existing toasts
  const existingToasts = document.querySelectorAll(".toast");
  existingToasts.forEach((toast) => toast.remove());

  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;

  const icon = type === "success" ? "✓" : "✕";
  toast.innerHTML = `
        <span style="font-size: 1.5rem;">${icon}</span>
        <span>${message}</span>
    `;

  document.body.appendChild(toast);

  // Remove after 3 seconds
  setTimeout(() => {
    toast.style.animation = "slideOut 0.3s ease-out";
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// Highlight active navigation
function highlightActiveNav() {
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll(".nav-links a");

  navLinks.forEach((link) => {
    const href = link.getAttribute("href");
    if (currentPath.includes(href) && href !== "/") {
      link.classList.add("active");
    }
  });
}

// Update empty state
function updateEmptyState(rows) {
  const visibleRows = Array.from(rows).filter(
    (row) => row.style.display !== "none"
  );
  let emptyState = document.querySelector(".empty-state");

  if (visibleRows.length === 0) {
    if (!emptyState) {
      emptyState = document.createElement("div");
      emptyState.className = "empty-state";
      emptyState.innerHTML = `
                <i class="fas fa-search"></i>
                <h3>No results found</h3>
                <p>Try adjusting your search criteria</p>
            `;

      const container =
        rows[0]?.parentElement?.parentElement ||
        document.querySelector(".table-container");
      if (container) {
        container.appendChild(emptyState);
      }
    }
    emptyState.style.display = "block";
  } else if (emptyState) {
    emptyState.style.display = "none";
  }
}

// Format currency
function formatCurrency(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
  }).format(amount);
}

// Format date
function formatDate(date) {
  return new Intl.DateTimeFormat("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(date));
}

// Calculate discounted price
function calculateDiscount(basePrice, discountPercent) {
  return basePrice - (basePrice * discountPercent) / 100;
}

// Train search filter
function filterTrains() {
  const source = document.getElementById("source")?.value.toLowerCase();
  const destination = document
    .getElementById("destination")
    ?.value.toLowerCase();
  const trainCards = document.querySelectorAll(".train-card");

  trainCards.forEach((card) => {
    const cardSource = card
      .querySelector(".station-name")
      ?.textContent.toLowerCase();
    const cardDest = card
      .querySelectorAll(".station-name")[1]
      ?.textContent.toLowerCase();

    const matchSource = !source || cardSource?.includes(source);
    const matchDest = !destination || cardDest?.includes(destination);

    if (matchSource && matchDest) {
      card.style.display = "";
    } else {
      card.style.display = "none";
    }
  });
}

// Add animation for fade in
const style = document.createElement("style");
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
    
    .error {
        border-color: #EF476F !important;
        animation: shake 0.3s ease-in-out;
    }
    
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
`;
document.head.appendChild(style);
