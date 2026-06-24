const menuItems = [
  {
    name: "Classic Cappuccino",
    price: "₹180",
    description: "Silky steamed milk, bold espresso and a gentle cocoa finish.",
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Caramel Cold Brew",
    price: "₹220",
    description: "Slow-steeped coffee served chilled with caramel and cream.",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Butter Croissant",
    price: "₹160",
    description: "Flaky, golden and baked fresh for a warm café morning.",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Chocolate Walnut Cake",
    price: "₹260",
    description: "Rich chocolate sponge with crunchy walnuts and smooth ganache.",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Garden Veg Sandwich",
    price: "₹240",
    description: "Toasted bread layered with fresh vegetables and herb spread.",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Berry Pancake Stack",
    price: "₹290",
    description: "Soft pancakes topped with berries, butter and maple syrup.",
    image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=900&q=80"
  }
];

const galleryItems = [
  {
    caption: "Cozy reading corner",
    image: "https://images.unsplash.com/photo-1513267048331-5611cad62e41?auto=format&fit=crop&w=900&q=80"
  },
  {
    caption: "Fresh espresso moments",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80"
  },
  {
    caption: "Warm bakery counter",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80"
  },
  {
    caption: "Vintage café tables",
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=80"
  },
  {
    caption: "Evening coffee lights",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80"
  },
  {
    caption: "Dessert and conversations",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=80"
  },
  {
    caption: "Barista craft",
    image: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=900&q=80"
  },
  {
    caption: "Relaxed weekend brunch",
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=900&q=80"
  }
];

const header = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const menuGrid = document.getElementById("menuGrid");
const galleryGrid = document.getElementById("galleryGrid");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.querySelector(".lightbox-close");
const reservationForm = document.getElementById("reservationForm");
const formStatus = document.getElementById("formStatus");
const dateTimeInput = document.getElementById("dateTime");

function renderMenu() {
  menuGrid.innerHTML = menuItems.map(item => `
    <article class="menu-card">
      <img src="${item.image}" alt="${item.name}" loading="lazy" />
      <div class="menu-card-content">
        <div class="menu-topline">
          <h3>${item.name}</h3>
          <span class="price">${item.price}</span>
        </div>
        <p>${item.description}</p>
      </div>
    </article>
  `).join("");
}

function renderGallery() {
  galleryGrid.innerHTML = galleryItems.map((item, index) => `
    <button class="gallery-item" type="button" data-index="${index}" aria-label="Open ${item.caption} image">
      <img src="${item.image}" alt="${item.caption}" loading="lazy" />
      <span>${item.caption}</span>
    </button>
  `).join("");
}

function setHeaderState() {
  header.classList.toggle("scrolled", window.scrollY > 24);
}

function toggleMobileMenu() {
  const isOpen = header.classList.toggle("open");
  document.body.classList.toggle("menu-open", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
}

function closeMobileMenu() {
  header.classList.remove("open");
  document.body.classList.remove("menu-open");
  navToggle.setAttribute("aria-expanded", "false");
}

function openLightbox(index) {
  const item = galleryItems[index];
  lightboxImage.src = item.image;
  lightboxImage.alt = item.caption;
  lightboxCaption.textContent = item.caption;
  lightbox.showModal();
}

function closeLightbox() {
  lightbox.close();
  lightboxImage.src = "";
}

function setMinimumDateTime() {
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset() + 30);
  dateTimeInput.min = now.toISOString().slice(0, 16);
}

function setError(input, message) {
  const group = input.closest(".form-group");
  const error = group.querySelector(".error-message");
  group.classList.toggle("invalid", Boolean(message));
  error.textContent = message;
}

function isValidContact(value) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phonePattern = /^\+?[0-9\s-]{8,16}$/;
  return emailPattern.test(value) || phonePattern.test(value);
}

function validateForm() {
  let valid = true;
  const name = reservationForm.name;
  const contact = reservationForm.contact;
  const partySize = reservationForm.partySize;
  const dateTime = reservationForm.dateTime;

  if (name.value.trim().length < 2) {
    setError(name, "Please enter at least 2 characters.");
    valid = false;
  } else {
    setError(name, "");
  }

  if (!isValidContact(contact.value.trim())) {
    setError(contact, "Enter a valid email or phone number.");
    valid = false;
  } else {
    setError(contact, "");
  }

  const size = Number(partySize.value);
  if (!size || size < 1 || size > 20) {
    setError(partySize, "Party size must be between 1 and 20.");
    valid = false;
  } else {
    setError(partySize, "");
  }

  const selectedDate = new Date(dateTime.value);
  const earliestDate = new Date(Date.now() + 30 * 60 * 1000);
  if (!dateTime.value || selectedDate < earliestDate) {
    setError(dateTime, "Choose a date/time at least 30 minutes from now.");
    valid = false;
  } else {
    setError(dateTime, "");
  }

  return valid;
}

function saveReservation(event) {
  event.preventDefault();
  formStatus.textContent = "";

  if (!validateForm()) {
    formStatus.textContent = "Please fix the highlighted fields.";
    formStatus.style.color = "#9f4f43";
    return;
  }

  const reservation = {
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    name: reservationForm.name.value.trim(),
    contact: reservationForm.contact.value.trim(),
    partySize: Number(reservationForm.partySize.value),
    dateTime: reservationForm.dateTime.value,
    message: reservationForm.message.value.trim(),
    submittedAt: new Date().toISOString()
  };

  const savedReservations = JSON.parse(localStorage.getItem("rosewoodReservations") || "[]");
  savedReservations.push(reservation);
  localStorage.setItem("rosewoodReservations", JSON.stringify(savedReservations));

  formStatus.textContent = "Reservation saved successfully. We will contact you shortly.";
  formStatus.style.color = "#6d7b55";
  reservationForm.reset();
  setMinimumDateTime();
}

renderMenu();
renderGallery();
setMinimumDateTime();
setHeaderState();

window.addEventListener("scroll", setHeaderState);
navToggle.addEventListener("click", toggleMobileMenu);
navLinks.addEventListener("click", event => {
  if (event.target.matches("a")) closeMobileMenu();
});

galleryGrid.addEventListener("click", event => {
  const button = event.target.closest(".gallery-item");
  if (!button) return;
  openLightbox(Number(button.dataset.index));
});

lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", event => {
  if (event.target === lightbox) closeLightbox();
});

reservationForm.addEventListener("submit", saveReservation);
