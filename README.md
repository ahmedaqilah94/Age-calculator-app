# Frontend Mentor - Age Calculator App Solution

This is my solution to the [Age Calculator App challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/age-calculator-app-dF9DFFpj-Q).

The project is a responsive age calculator that calculates a person's exact age in years, months, and days based on their date of birth, with input validation and animated results.

## Table of Contents

- [Overview](#overview)
  - [The Challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Live Demo](#live-demo)
- [My Process](#my-process)
  - [Built With](#built-with)
  - [Key Features](#key-features)
  - [What I Learned](#what-i-learned)
  - [Useful Resources](#useful-resources)
- [Author](#author)

## Overview

### The Challenge

Users should be able to:

- Calculate their age in years, months, and days after submitting a valid date of birth.
- Receive validation errors when:
  - Any input field is empty.
  - The day is not between 1 and 31.
  - The month is not between 1 and 12.
  - The entered year is in the future.
  - The selected date is invalid (e.g., April 31).
- View an optimal layout across different screen sizes.
- See hover and focus states for interactive elements.
- Watch the calculated age numbers animate to their final values when the form is submitted.

### Screenshot

![Age Calculator App Preview](./preview.gif)

### Live Demo

- **Live Site:** [View Live Demo](https://ahmedaqilah94.github.io/Age-calculator-app/)
- **GitHub Repository:** [View Source Code](https://github.com/ahmedaqilah94/Age-calculator-app)
- **Frontend Mentor:** [View Challenge](https://www.frontendmentor.io/challenges/age-calculator-app-dF9DFFpj-Q)

## My Process

### Built With

- Semantic HTML5
- CSS3
- JavaScript (ES6+)
- Flexbox
- CSS Grid
- Responsive Web Design
- Mobile-first Workflow

### Key Features

- **Age Calculation:** Calculate age in years, months, and days.
- **Input Validation:** Validate required fields and ensure the entered date is valid.
- **Error Handling:** Display clear validation messages for invalid inputs.
- **Animated Results:** Animate the calculated numbers when displaying the result.
- **Responsive Design:** Provide a consistent experience across mobile and desktop devices.

### What I Learned

This project helped me improve my JavaScript skills, especially when working with dates, form validation, and asynchronous browser operations.

Key concepts I practiced include:

- Working with the JavaScript `Date` object to calculate age.
- Handling date differences between years, months, and days.
- Validating user input and handling invalid dates.
- Managing form submission and preventing default browser behavior.
- Using `setInterval()` and `setTimeout()` to create animated number counters.
- Manipulating DOM elements to display calculated results and validation messages.
- Building responsive layouts using Flexbox and CSS Grid.

One of the most interesting challenges was calculating the age accurately while accounting for differences in the number of days in each month and handling dates where borrowing days or months is necessary.

### Useful Resources

- [Almdrasa](https://www.almdrasa.com/) - An Arabic learning platform that helped me build a strong foundation in HTML, CSS, and JavaScript.
- [MDN Web Docs](https://developer.mozilla.org/) - A valuable reference for JavaScript Date objects, form validation, and browser APIs.
- [Frontend Mentor](https://www.frontendmentor.io/) - A great platform for improving frontend development skills through practical projects.

## Author

- **GitHub:** [Ahmed Aqilah](https://github.com/ahmedaqilah94)
- **Frontend Mentor:** [@ahmedaqilah94](https://www.frontendmentor.io/profile/ahmedaqilah94)
