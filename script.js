document.addEventListener("DOMContentLoaded", () => {

    const wrapper = document.querySelector(".wrapper");
    const loginBtn = document.querySelector(".btnLogin-popup");
    const registerLink = document.querySelector(".register-link");
    const loginLink = document.querySelector(".login-link");
    const closeBtn = document.querySelector(".icon-close");
    const homeLink = document.querySelector("#homeLink");

    // Open login popup
    loginBtn.onclick = () => {
        wrapper.classList.add("active-popup");
    };

    // Switch to register
    registerLink.onclick = (e) => {
        e.preventDefault();
        wrapper.classList.add("active");
    };

    // Switch to login
    loginLink.onclick = (e) => {
        e.preventDefault();
        wrapper.classList.remove("active");
    };

    // Close popup
    closeBtn.onclick = () => {
        wrapper.classList.remove("active-popup", "active");
    };

    // Home → Dashboard (only if logged in)
    homeLink.onclick = (e) => {
        e.preventDefault();
        if (localStorage.getItem("isLoggedIn")) {
            window.location.href = "dashboard.html";
        } else {
            alert("Please login first 🔐");
        }
    };

    // Login submit
    document.getElementById("loginForm").onsubmit = (e) => {
        e.preventDefault();

        // simulate success
        localStorage.setItem("isLoggedIn", "true");
        window.location.href = "dashboard.html";
    };
});
