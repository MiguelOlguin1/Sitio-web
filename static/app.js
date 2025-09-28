/*TIPO moviles*/

document.addEventListener('DOMContentLoaded', () =>{
    const burguer = document.querySelector('.burguer');
    const navlinks = document.querySelector('.nav-links');

    burguer.addEventListener('click', () => {
        navlinks.classList.toggle('active');
    })
});
