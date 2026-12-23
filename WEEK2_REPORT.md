# Yuva Intern – Web Development Winter Internship
## Week 2 Report: Style It with CSS

**Student Name:** ____________________  
**Date:** ____________________  
**GitHub Project:** https://github.com/5111755-svg/yuvaintern-week1-portfolio

### 1. Objective
The objective of Week 2 was to improve the appearance and usability of the personal portfolio website created in Week 1. CSS was used to apply a consistent colour scheme, Google Font, spacing, hover effects and responsive layouts for desktop and mobile screens.

### 2. Tools and Technologies
Visual Studio Code was used to edit the external `style.css` file. HTML5 provides the page structure and CSS3 controls the visual presentation. Google Fonts supplies the Poppins typeface. Google Chrome and Chrome DevTools Device Toolbar can be used to inspect the layout at different screen widths.

### 3. CSS Implementation
- **Colour scheme and typography:** CSS variables define reusable colours for text, backgrounds, borders and accent elements. The Poppins Google Font is applied to the page.
- **Spacing and layout:** Padding, margins, gaps, border radius and max-width keep sections aligned. CSS Grid is used for the hero, skills, project cards and contact layout.
- **Hover effects:** Navigation links change colour on hover. Buttons change background colour, move slightly upward and display a soft shadow. Project cards also lift slightly and show a shadow.
- **Responsive design:** A media query at 760px changes the hero and contact layouts to one column, stacks project cards vertically and adjusts navigation and footer alignment.

### 4. Important CSS Code
```css
/* Three project cards on desktop */
.project-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

/* Hover effect */
.project-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 15px 35px #20243a18;
}

/* Stack content on mobile */
@media (max-width: 760px) {
  .skill-list, .project-grid, .contact-layout {
    grid-template-columns: 1fr;
  }
}
```

### 5. Testing and Result
Open `index.html` in Chrome. Check the desktop layout and then open Chrome DevTools with **F12**, select the Device Toolbar, and test two phone widths such as **390px** and **360px**. Confirm that project cards appear in three columns on a wide screen and one column on a phone, text remains readable, and navigation and hover effects work. Enter your actual test results below after checking:

- Desktop test result: __________________________________
- Mobile test at 390px: _________________________________
- Mobile test at 360px: _________________________________

### 6. Screenshots – Add Actual Evidence Before Submission
1. **Desktop screenshot:** Insert a browser screenshot showing the portfolio and all three project cards in one row.
2. **Mobile screenshot 1:** Insert a Chrome DevTools screenshot at 390px width.
3. **Mobile screenshot 2:** Insert a Chrome DevTools screenshot at 360px width.

### 7. Conclusion
This task improved my understanding of CSS styling, Google Fonts, CSS Grid, hover transitions and responsive media queries. The updated `style.css` file is included in the GitHub project. The screenshots and actual testing results should be added before submitting the report.

**Note:** The contact form remains a front-end demonstration and does not send messages to a server.
