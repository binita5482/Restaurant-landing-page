
// menu
const filterBtns = document.querySelectorAll(".filter");
const dishes = document.querySelectorAll(".dish");

filterBtns.forEach((btn) =>{
  btn.addEventListener("click", () =>{
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;
    dishes.forEach(dish => {
      const show = filter === "all" || dish.dataset.category === filter;
      dish.classList.toggle("hide", !show);
    });
  });
});


// form
const bookingForm = document.getElementById("bookingform");
const submitBtn = document.getElementById("form-submit");
let date = document.getElementById("date");
const bookingMsg = document.getElementById("bookingMsg");

date.min = new Date().toISOString().split("T")[0];

bookingForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("Name").value;
  const guest = document.getElementById("Guests").value;

  bookingMsg.textContent = `Thank you ${name}. table for ${guest} booked on ${date.value}`;

  bookingForm.reset();

})
