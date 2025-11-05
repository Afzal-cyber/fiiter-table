filterSelection("all");

function filterSelection(category) {
  const elements = document.getElementsByClassName("filterDiv");
  if (category === "all") category = "";

  for (let i = 0; i < elements.length; i++) {
    elements[i].classList.remove("show");
    if (elements[i].className.indexOf(category) > -1) {
      elements[i].classList.add("show");
    }
  }

  const btns = document.getElementsByClassName("btn");
  for (let i = 0; i < btns.length; i++) {
    btns[i].classList.remove("active");
  }
  event.currentTarget.classList.add("active");
}
