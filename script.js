const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
const backToTop = document.getElementById("backToTop");

menuToggle.addEventListener("click", () => {
  mainNav.classList.toggle("show");
});

document.querySelectorAll(".main-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("show");
  });
});

window.addEventListener("scroll", () => {
  if (window.scrollY > 500) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }
});

backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

function handleSubmit(event) {
  event.preventDefault();

  const formMessage = document.getElementById("formMessage");
  formMessage.textContent = "已收到您的需求示範訊息。正式上線前請串接表單服務。";

  event.target.reset();
  return false;
}