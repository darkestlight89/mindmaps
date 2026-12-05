const initializeDropDown = () => {
        // Get variables
        const navBarDropDownSymbol = document.getElementById("collapse-button");
        const navbarDropDownLinks = document.getElementsByClassName("drop-down-navbar-links");

        // Add functionality
        navBarDropDownSymbol.addEventListener('click', ()=> {
        navbarDropDownLinks[0].classList.toggle("show");
        })
    }
initializeDropDown();