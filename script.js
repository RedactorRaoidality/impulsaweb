/**
 * Fisioterapia Miguel Navarro - Interacciones Web
 * Script principal de funcionalidad interactiva
 */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. EFECTO DE SCROLL EN HEADER
    // ==========================================
    const header = document.querySelector('.main-header');
    
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Ejecutar al inicio por si ya hay scroll


    // ==========================================
    // 2. MENÚ MÓVIL RESPONSIVE
    // ==========================================
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    const toggleMenu = () => {
        mobileToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        // Prevenir scroll en el cuerpo mientras el menú está abierto
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    };

    mobileToggle.addEventListener('click', toggleMenu);

    // Cerrar menú al hacer clic en un enlace
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                toggleMenu();
            }
        });
    });


    // ==========================================
    // 3. SCROLLSPY (INDICAR SECCIÓN ACTIVA EN MENÚ)
    // ==========================================
    const sections = document.querySelectorAll('section[id]');
    
    const scrollActive = () => {
        const scrollY = window.pageYOffset;

        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 100; // Offset para compensar el header
            const sectionId = current.getAttribute('id');
            const menuLink = document.querySelector(`.nav-menu a[href*=${sectionId}]`);

            if (menuLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    navLinks.forEach(link => link.classList.remove('active'));
                    menuLink.classList.add('active');
                }
            }
        });
    };

    window.addEventListener('scroll', scrollActive);


    // ==========================================
    // 4. SIMULACIÓN E INTERACCIÓN DE FORMULARIO
    // ==========================================
    const contactForm = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');
    const formFeedback = document.getElementById('formFeedback');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Obtener valores
            const name = document.getElementById('name').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const message = document.getElementById('message').value.trim();

            if (!name || !phone || !message) {
                showFeedback('Por favor, rellena todos los campos.', 'error');
                return;
            }

            // Cambiar estado del botón a cargando
            submitBtn.disabled = true;
            const originalBtnText = submitBtn.textContent;
            submitBtn.textContent = 'Enviando consulta...';

            // Simular petición al servidor (1.5 segundos de delay)
            setTimeout(() => {
                // Éxito simulado
                showFeedback('¡Mensaje enviado con éxito! Miguel te contactará en tu teléfono muy pronto.', 'success');
                contactForm.reset();
                submitBtn.disabled = false;
                submitBtn.textContent = originalBtnText;

                // Ocultar feedback después de 5 segundos
                setTimeout(() => {
                    formFeedback.style.display = 'none';
                    formFeedback.className = 'form-feedback';
                }, 5000);

            }, 1500);
        });
    }

    const showFeedback = (msg, type) => {
        formFeedback.textContent = msg;
        formFeedback.className = 'form-feedback'; // reset
        formFeedback.classList.add(type);
        formFeedback.style.display = 'block';
    };

});
