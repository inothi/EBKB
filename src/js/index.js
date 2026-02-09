import "../css/index.scss";

let navButton = document.getElementById("nav-submenu-btn");
let subMenu = document.getElementById("nav-submenu");
navButton.addEventListener('click', () => {
    if (subMenu.classList.contains("hide-submenu")) {
        subMenu.classList.replace("hide-submenu", "show-submenu");
        if (navButton.children[0].lastChild.classList.contains("material-symbols-outlined-animation-180-0")) {
            navButton.children[0].lastChild.classList.replace("material-symbols-outlined-animation-180-0", "material-symbols-outlined-animation-0-180");
        }
        else {
            navButton.children[0].lastChild.classList.add("material-symbols-outlined-animation-0-180");
        }
    }
    else {
        subMenu.classList.replace("show-submenu", "hide-submenu");
        navButton.children[0].lastChild.classList.replace("material-symbols-outlined-animation-0-180", "material-symbols-outlined-animation-180-0");
    }
});

// ----- show tooltip after click a link
let mobile = document.getElementById("mobile");
let email = document.getElementById("email");
mobile.addEventListener("click", () => {
    mobile.classList.replace("tooltip-copied-before", "tooltip-copied-after");
    setTimeout(() => mobile.classList.replace("tooltip-copied-after", "tooltip-copied-before"), 1500);
    const mobileNum = mobile.innerHTML.toString().replaceAll(" ", "");
    navigator.clipboard.writeText(mobileNum);
})
email.addEventListener("click", () => {
    email.classList.replace("tooltip-copied-before", "tooltip-copied-after");
    setTimeout(() => email.classList.replace("tooltip-copied-after", "tooltip-copied-before"), 1500);
    const emailAddress = email.innerHTML.toString().replace(`<span class="material-symbols-outlined" style="font-size: 1rem;">alternate_email</span>`, "@");
    navigator.clipboard.writeText(emailAddress);
})