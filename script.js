const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

document.querySelectorAll("[data-destination]").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("destinationSelect").value = link.dataset.destination;
  });
});

document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const name = form.get("name").trim();
  const phone = form.get("phone").trim();
  const destination = form.get("destination") || "لم يتم التحديد";
  const details = form.get("details").trim() || "لا توجد تفاصيل إضافية";
  // غيّر الرقم إلى رقم واتساب الشركة بصيغة دولية بدون علامة +.
  const businessWhatsApp = "201115118889";
  const message = `مرحباً أفق للسفر والسياحة، أرغب في الاستفسار عن رحلة.%0Aالاسم: ${encodeURIComponent(name)}%0Aرقم الهاتف: ${encodeURIComponent(phone)}%0Aالوجهة: ${encodeURIComponent(destination)}%0Aالتفاصيل: ${encodeURIComponent(details)}`;
  window.open(`https://wa.me/${businessWhatsApp}?text=${message}`, "_blank", "noopener,noreferrer");
});

document.getElementById("year").textContent = new Date().getFullYear();
