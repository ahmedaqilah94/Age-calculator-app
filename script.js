const allInputs = document.querySelectorAll("input");

const dayInput = document.querySelector(".day-input");
const monthInput = document.querySelector(".month-input");
const yearInput = document.querySelector(".year-input");
const dayLabel = document.querySelector(".day-label");
const monthLabel = document.querySelector(".month-label");
const yearLabel = document.querySelector(".year-label");

const calcButton = document.querySelector(".submit-button");

const errorDayMsg = document.querySelector(".error-day");
const errorMonthMsg = document.querySelector(".error-month");
const errorYearMsg = document.querySelector(".error-year");
const dayResultLable = document.querySelector(".days-result");
const monthResultLable = document.querySelector(".months-result");
const yearResultLable = document.querySelector(".years-result");
const month31Day = [0, 2, 3, 6, 7, 9, 11];

const today = new Date();

const animateResult = (resultLable, finalResult) => {
  const timeToStop = finalResult * 100;

  let count = 1;

  const animate = setInterval(() => {
    count += 1;
    resultLable.innerText = count;
  }, 100);

  setTimeout(() => {
    clearInterval(animate);
  }, timeToStop);
};

const calculateAge = () => {
  allInputs.forEach((input) => {
    let currentDay = today.getDate();
    let currentMonth = today.getMonth() + 1;
    let currentYear = today.getFullYear();

    let dayOfBirth = parseInt(dayInput.value);
    let monthOfBirth = parseInt(monthInput.value);
    let yearOfBirth = parseInt(yearInput.value);

    const errorLabel = document.querySelector(`.${input.id}`);
    const errorMsg = document.querySelector(`.error-${input.id}`);
    if (input.value === "") {
      errorLabel.classList.add("red-color");
      input.classList.add("red-border");
      errorMsg.innerText = "This field is required";
    } else if (input.value) {
      errorLabel.classList.remove("red-color");
      input.classList.remove("red-border");
      errorMsg.innerText = "";

      if (
        dayOfBirth > 31 ||
        dayOfBirth < 1 ||
        (dayOfBirth === 31 && month31Day.includes(monthOfBirth)) ||
        (dayOfBirth > 28 && monthOfBirth === 2)
      ) {
        dayLabel.classList.add("red-color");
        dayInput.classList.add("red-border");
        errorDayMsg.innerText = "Must be a valid day";
      }
      if (monthOfBirth < 1 || monthOfBirth > 12) {
        monthLabel.classList.add("red-color");
        monthInput.classList.add("red-border");
        errorMonthMsg.innerText = "Must be a valid month";
      }
      if (yearOfBirth > currentYear || yearOfBirth < 1) {
        yearLabel.classList.add("red-color");
        yearInput.classList.add("red-border");
        errorYearMsg.innerText = "Must be in the past";
      }

      if (currentDay < dayOfBirth && !(dayOfBirth > 31 || dayOfBirth < 1)) {
        currentMonth -= 1;
        animateResult(dayResultLable, 30 - dayOfBirth + currentDay);
      }
      if (currentDay > dayOfBirth && !(dayOfBirth > 31 || dayOfBirth < 1)) {
        animateResult(dayResultLable, currentDay - dayOfBirth);
      }

      if (
        currentMonth < monthOfBirth &&
        !(monthOfBirth < 1 || monthOfBirth > 12)
      ) {
        currentYear -= 1;
        animateResult(monthResultLable, 12 - monthOfBirth + currentMonth);
      }
      if (
        currentMonth > monthOfBirth &&
        !(monthOfBirth < 1 || monthOfBirth > 12)
      ) {
        animateResult(monthResultLable, currentMonth - monthOfBirth);
      }

      if (
        !isNaN(yearOfBirth) &&
        !(yearOfBirth > currentYear || yearOfBirth < 1)
      ) {
        // yearResultLable.innerText = currentYear - yearOfBirth;
        animateResult(yearResultLable, currentYear - yearOfBirth);
      }
    }
  });
};

calcButton.addEventListener("click", (event) => {
  calculateAge();
});
