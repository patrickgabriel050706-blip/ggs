
// =====================================
// FIND IT WEBSITE JAVASCRIPT
// =====================================


// =====================================
// MOBILE MENU
// =====================================

const menuBtn = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("active");
  });
}

// CLOSE MOBILE MENU WHEN A LINK IS CLICKED

document.querySelectorAll("#navLinks a").forEach(function (link) {
  link.addEventListener("click", function () {
    if (navLinks) {
      navLinks.classList.remove("active");
    }
  });
});


// =====================================
// PROMOTIONAL VIDEO POPUP
// =====================================

const watchVideoBtn = document.getElementById("watchVideoBtn");
const videoModal = document.getElementById("videoModal");
const closeVideoBtn = document.getElementById("closeVideoBtn");
const promoVideo = document.getElementById("promoVideo");

// GOOGLE DRIVE VIDEO FILE ID
const googleDriveVideoID = "1xptE08TuSO3IaVws4aV2qo2yAJVmwOPP";

// OPEN VIDEO

function openPromoVideo() {
  if (!videoModal || !promoVideo) return;

  promoVideo.src =
    "https://drive.google.com/file/d/" +
    googleDriveVideoID +
    "/preview?autoplay=1";

  videoModal.classList.add("show");
  videoModal.setAttribute("aria-hidden", "false");

  document.body.style.overflow = "hidden";
}

if (watchVideoBtn) {
  watchVideoBtn.addEventListener("click", openPromoVideo);
}

// CLOSE VIDEO

function closePromoVideo() {
  if (!videoModal || !promoVideo) return;

  videoModal.classList.remove("show");
  videoModal.setAttribute("aria-hidden", "true");

  // STOP VIDEO
  promoVideo.src = "";

  document.body.style.overflow = "";
}

if (closeVideoBtn) {
  closeVideoBtn.addEventListener("click", closePromoVideo);
}

// CLOSE WHEN CLICKING OUTSIDE VIDEO

if (videoModal) {
  videoModal.addEventListener("click", function (event) {
    if (event.target === videoModal) {
      closePromoVideo();
    }
  });
}

// CLOSE USING ESCAPE KEY

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closePromoVideo();
  }
});


// =====================================
// THEME TOGGLE
// =====================================

const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {
  themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("light-mode");
  });
}


// =====================================
// CURRENT YEAR
// =====================================

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


// =====================================
// PATRICK PICTURE POPUP
// =====================================

const viewPictureBtn = document.getElementById("viewPictureBtn");
const pictureModal = document.getElementById("pictureModal");
const closePictureBtn = document.getElementById("closePictureBtn");

function closePicture() {
  if (!pictureModal) return;

  pictureModal.classList.remove("show");
  pictureModal.setAttribute("aria-hidden", "true");
}

if (viewPictureBtn && pictureModal) {
  viewPictureBtn.addEventListener("click", function () {
    pictureModal.classList.add("show");
    pictureModal.setAttribute("aria-hidden", "false");
  });
}

if (closePictureBtn) {
  closePictureBtn.addEventListener("click", closePicture);
}

if (pictureModal) {
  pictureModal.addEventListener("click", function (event) {
    if (event.target === pictureModal) {
      closePicture();
    }
  });
}

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closePicture();
  }
});


// =====================================
// END OF FIND IT JAVASCRIPT
// =====================================
