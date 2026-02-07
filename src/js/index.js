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