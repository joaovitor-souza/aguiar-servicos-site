const navbar = document.querySelector(".navbar");
const menu = document.querySelector("#navbarNav");

document.addEventListener("click", (event) => {

    const menuAberto = menu.classList.contains("show");
    const clickedOutside = !navbar.contains(event.target);
    const clickedLink = event.target.closest("#navbarNav .nav-link");
    
    if (menuAberto && (clickedOutside || clickedLink)) {

        const instancia = bootstrap.Collapse.getOrCreateInstance(menu);

        instancia.hide();

    }

});


