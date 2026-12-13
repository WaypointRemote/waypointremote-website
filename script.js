// Replace this placeholder with the email address you want customers to contact.
const BUSINESS_EMAIL = "waypointremote@gmail.com";

const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });
  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
    });
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

const form = document.querySelector("#contact-form");
if (form) {
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (BUSINESS_EMAIL === "your-email@example.com") {
      alert("The contact form is nearly ready. The website owner needs to add their business email address in script.js before enquiries can be sent.");
      return;
    }
    const data = new FormData(form);
    const subject = encodeURIComponent("WaypointRemote enquiry — " + data.get("service"));
    const body = encodeURIComponent(
      "Name: " + data.get("name") + "\n" +
      "Email: " + data.get("email") + "\n" +
      "Service: " + data.get("service") + "\n\n" +
      "Task details:\n" + data.get("message")
    );
    window.location.href = "mailto:" + BUSINESS_EMAIL + "?subject=" + subject + "&body=" + body;
  });
}
