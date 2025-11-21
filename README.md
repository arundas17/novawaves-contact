
 server edkka pine  backend functionality
 mainjs ahhn validation form nte
 pine .env athil mongodb connect akkanulla uri 
 pine contact react componet ayitt backend connect akannm
pine packages ill ulla version of mongodb 
pine nodemodules

# NovaWave Solutions - Company Website

This repository contains the source code for the NovaWave Solutions company website, a 4-page site built to demonstrate proficiency in front-end web development, including responsive design, JavaScript interactivity, and AJAX form submission.

## Tools & Frameworks

*   **Frontend:**
    *   HTML5
    *   CSS3 (with custom properties/variables)
    *   Vanilla JavaScript (ES6+)
*   **Backend (for contact form):**
    *   Node.js
    *   Express.js
    *   CORS
*   **Icons:** Font Awesome

No CSS frameworks (like Bootstrap) or JavaScript frameworks (like React) were used, as per the project's focus on fundamental web technologies.

## Interactive Features

The website includes several interactive elements, all implemented with vanilla JavaScript:

1.  **Modal Popup:** A "Get a Quote" modal can be triggered from the button in the navigation bar.
2.  **Dropdown Menu:** The "Services" link in the navigation has a dropdown menu that appears on hover.
3.  **FAQ Accordion:** On the Services page, there is a frequently asked questions section with an accordion that expands and collapses to show answers.
4.  **Image Slider/Carousel:** The Home page features an automatic image slider to showcase recent projects.
5.  **Smooth Scroll:** Clicking on the "Our Services" button on the hero banner smoothly scrolls the page down to the services section.
6.  **Animated Mobile Menu:** On smaller screens, the navigation collapses into a hamburger menu with a smooth animation.

## How AJAX Form Submission Works

The contact form on the "Contact" page uses AJAX to submit data without reloading the page.

1.  An event listener on the form intercepts the `submit` event and prevents the default browser action.
2.  The data from the form fields (Full Name, Email, Message) is collected into a JavaScript object.
3.  Basic validation is performed to ensure all fields are filled.
4.  The `fetch` API sends the data as a JSON object in a `POST` request to the Node.js backend running at `http://localhost:3000/contact`.
5.  The backend server receives the data, logs it to the console, and sends a success response.
6.  Upon receiving the success response, a "Thank you" message is displayed on the page, and the form fields are cleared.

## Steps to Run Locally

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd novasolutions-contactus-backend
    ```

2.  **Start the backend server:**
    *   Make sure you have Node.js and npm installed.
    *   Install the dependencies:
        ```bash
        npm install
        ```
    *   Start the server:
        ```bash
        npm start
        ```
    *   The server will be running at `http://localhost:3000`.

3.  **Open the website:**
    *   Open the `index.html` file in your web browser. You can do this by double-clicking the file or using a live server extension in your code editor (like VS Code's "Live Server").
