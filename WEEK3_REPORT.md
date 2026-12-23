# Yuva Intern – Web Development Winter Internship
## Week 3 Report: Add JavaScript

**Student Name:** Chaitanya Sharadchandra Kherde  
**Roll Number:** 5111755  
**College:** MIT Arts, Commerce and Science College, Alandi (D)  
**GitHub Repository:** https://github.com/5111755-svg/yuvaintern-week1-portfolio

### 1. Introduction and Objective
The objective of Week 3 was to make the personal portfolio website interactive using JavaScript. JavaScript is a scripting language used to respond to user actions, validate form data and update web page content without reloading the page. In this assignment, I added three features: a dark/light theme button, contact form validation and a back-to-top button.

### 2. Tools and Technologies
- HTML5 for page structure and form controls.
- CSS3 for layout, colours, transitions and responsive styling.
- JavaScript for event handling, validation and page interaction.
- Visual Studio Code for editing the project.
- Google Chrome for testing the website.

### 3. JavaScript Concepts
**Variables:** Variables store values that a program needs to use. In this project, `const` stores references to page elements such as the theme button and contact form.

**Functions:** A function is a reusable block of code that performs a task. The event callback functions in the project run when the user clicks the theme button, submits the contact form or scrolls the page.

**Events:** Events are actions detected by the browser, such as `click`, `submit`, `input` and `scroll`. JavaScript event listeners respond to these actions and update the page.

### 4. Features Implemented
**A. Dark/Light Mode:** The theme button toggles the `dark-theme` class on the body. CSS variables change the background, text and card colours. The selected theme is saved in localStorage so it can remain selected after refresh.

**B. Contact Form Validation:** When the form is submitted, JavaScript checks that the name and message are not empty and tests the email against a basic email pattern. If the email is invalid, an error message appears beside the email field. If the fields are valid, a confirmation message appears. This is a front-end demonstration only; it does not send or store an email.

**C. Back-to-Top Button:** A scroll event checks the page position. The button becomes visible after the visitor scrolls down more than 300 pixels. Clicking it uses smooth scrolling to return to the top of the page.

### 5. Important JavaScript Code
```javascript
// Dark/light theme
themeToggle.addEventListener('click', () => {
  const isDark = document.body.classList.toggle('dark-theme');
  themeToggle.textContent = isDark ? '☀️ Light mode' : '🌙 Dark mode';
  localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light');
});

// Email validation
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
if (!emailPattern.test(email)) {
  emailError.textContent = 'Please enter a valid email address.';
}

// Back to top
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
```

### 6. Testing
Open `index.html` in Google Chrome and test each feature:
1. Click the Dark mode button and check that the page colours change. Click again to return to light mode. Refresh to check whether the selected theme is retained.
2. Submit the contact form with an invalid email such as `abc`. Confirm that an error message appears. Then enter a valid email format and complete the other fields to see the confirmation message.
3. Scroll down the page. Confirm that the back-to-top button appears after scrolling and returns the page smoothly to the top when clicked.

**Actual test results to fill after testing:**
- Dark/Light mode: ______________________________
- Invalid and valid email test: ___________________
- Back-to-top button: ____________________________

### 7. Screenshots – Insert Actual Evidence
- Screenshot 1: Portfolio in dark mode.
- Screenshot 2: Contact form showing invalid email error.
- Screenshot 3: Back-to-top button visible after scrolling.

Capture these screenshots from your browser and insert them into the Word report before submission.

### 8. Conclusion
This assignment helped me understand how JavaScript makes a website interactive. I practised variables, functions, event listeners, conditional checks, localStorage and DOM manipulation. The portfolio now includes a theme switcher, basic contact form validation and a back-to-top button. These features improve usability and demonstrate basic front-end JavaScript skills.

**GitHub Project URL:** https://github.com/5111755-svg/yuvaintern-week1-portfolio
