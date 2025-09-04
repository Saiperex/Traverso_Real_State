document.addEventListener("DOMContentLoaded", () => 
{
    //menu responsive
    const mobileMenu = document.querySelector('.fa-bars');
    mobileMenu.addEventListener('click', navegacionResponsive);

    function navegacionResponsive()
    {
        const navegacion = document.querySelector('.navegacion');
        navegacion.classList.toggle('mostrar');
    }
});