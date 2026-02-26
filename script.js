const newNodeBtn = document.getElementById("add-course-btn");
const addCourseForm = document.getElementById("add-course-form");
const cancelFormBtn = document.querySelector(".cancel-btn");

newNodeBtn.addEventListener("click", () => {
  addCourseForm.classList.remove("hidden");
  newNodeBtn.classList.add("hidden");
});

cancelFormBtn.addEventListener("click", () => {
  addCourseForm.classList.add("hidden");
  newNodeBtn.classList.remove("hidden");
});
