function navigate(element, sectionId) {
  // Sidebar active
  document.querySelectorAll(".sidebar li").forEach(li => {
    li.classList.remove("active");
  });
  element.classList.add("active");

  // Sections toggle
  document.querySelectorAll(".section").forEach(sec => {
    sec.classList.remove("active");
  });
  document.getElementById(sectionId).classList.add("active");
}
