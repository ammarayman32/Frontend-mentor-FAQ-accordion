const accordionTitle = document.querySelectorAll(".accordion-title");
const accordionBody = document.querySelectorAll(".accordion-body");
const iconBtn = document.querySelectorAll(".toggleBtn");

function showAccordionBody() {
  for (let i = 0; i < accordionTitle.length; i++) {
    accordionTitle[i].addEventListener("click", () => {
      const accordion = accordionBody[i];
      //   accordion.style.display =
      //     accordion.style.maxHeight === "block" ? "none" : "block";
      accordion.classList.toggle("active");
      const btn = iconBtn[i];
      btn.src = accordion.classList.contains("active")
        ? "/assets/images/icon-minus.svg"
        : "/assets/images/icon-plus.svg";
    });
  }
}
showAccordionBody();
