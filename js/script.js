function toggleMenu() {
    const navMenu = document.querySelector('.nav-menu');
    const menuIcon = document.querySelector('.mobile-menu-icon');
    
    navMenu.classList.toggle('active');
    menuIcon.classList.toggle('active');
    
    // Bloqueia o scroll do corpo quando o menu está aberto
    if (navMenu.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = 'auto';
    }
}