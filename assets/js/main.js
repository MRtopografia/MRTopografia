(function() {
  "use strict";

  const WHATSAPP_NUMBER = "573138590248";
  const EMAILJS_PUBLIC_KEY = "TzkQ69K-DuYhZBq4q";
  const EMAILJS_SERVICE_ID = "default_service";
  const EMAILJS_TEMPLATE_ID = "template_1vojv27";

  /**
   * Apply .scrolled class to the body as the page is scrolled down
   */
  function toggleScrolled() {
    const selectBody = document.querySelector('body');
    const selectHeader = document.querySelector('#header');
    if (!selectHeader) return;
    if (!selectHeader.classList.contains('scroll-up-sticky') && !selectHeader.classList.contains('sticky-top') && !selectHeader.classList.contains('fixed-top')) return;
    window.scrollY > 100 ? selectBody.classList.add('scrolled') : selectBody.classList.remove('scrolled');
  }

  document.addEventListener('scroll', toggleScrolled);
  window.addEventListener('load', toggleScrolled);

  /**
   * Mobile nav toggle
   */
  const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');

  function mobileNavToggle() {
    const isOpen = document.querySelector('body').classList.toggle('mobile-nav-active');
    mobileNavToggleBtn.classList.toggle('bi-list');
    mobileNavToggleBtn.classList.toggle('bi-x');
    mobileNavToggleBtn.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
  }

  if (mobileNavToggleBtn) {
    mobileNavToggleBtn.addEventListener('click', mobileNavToggle);
  }

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.mobile-nav-active')) {
        mobileNavToggle();
      }
    });
  });

  /**
   * Preloader (remove on DOMContentLoaded / load with safety fallback)
   */
  const preloader = document.querySelector('#preloader');
  function removePreloader() {
    if (preloader && preloader.parentNode) {
      preloader.remove();
    }
  }
  window.addEventListener('load', removePreloader);
  setTimeout(removePreloader, 3500);

  /**
   * Scroll top button
   */
  const scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }

  if (scrollTop) {
    scrollTop.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    if (typeof AOS !== 'undefined') {
      AOS.init({
        duration: 600,
        easing: 'ease-in-out',
        once: true,
        mirror: false
      });
    }
  }
  window.addEventListener('load', aosInit);

  /**
   * Initiate glightbox
   */
  if (typeof GLightbox !== 'undefined') {
    GLightbox({
      selector: '.glightbox'
    });
  }

  /**
   * Init isotope layout and filters
   */
  document.querySelectorAll('.isotope-layout').forEach(function(isotopeItem) {
    const layout = isotopeItem.getAttribute('data-layout') ?? 'masonry';
    const filter = isotopeItem.getAttribute('data-default-filter') ?? '*';
    const sort = isotopeItem.getAttribute('data-sort') ?? 'original-order';
    const container = isotopeItem.querySelector('.isotope-container');
    if (!container || typeof Isotope === 'undefined' || typeof imagesLoaded === 'undefined') return;

    let initIsotope;
    imagesLoaded(container, function() {
      initIsotope = new Isotope(container, {
        itemSelector: '.isotope-item',
        layoutMode: layout,
        filter: filter,
        sortBy: sort
      });
    });

    isotopeItem.querySelectorAll('.isotope-filters li').forEach(function(filterBtn) {
      filterBtn.addEventListener('click', function() {
        const activeBtn = isotopeItem.querySelector('.isotope-filters .filter-active');
        if (activeBtn) activeBtn.classList.remove('filter-active');
        this.classList.add('filter-active');
        if (initIsotope) {
          initIsotope.arrange({
            filter: this.getAttribute('data-filter')
          });
        }
        if (typeof aosInit === 'function') {
          aosInit();
        }
      }, false);
    });
  });

  /**
   * Navmenu Scrollspy
   */
  const navmenulinks = document.querySelectorAll('.navmenu a');

  function navmenuScrollspy() {
    navmenulinks.forEach(navmenulink => {
      if (!navmenulink.hash) return;
      const section = document.querySelector(navmenulink.hash);
      if (!section) return;
      const position = window.scrollY + 200;
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        document.querySelectorAll('.navmenu a.active').forEach(link => link.classList.remove('active'));
        navmenulink.classList.add('active');
      } else {
        navmenulink.classList.remove('active');
      }
    });
  }
  window.addEventListener('load', navmenuScrollspy);
  document.addEventListener('scroll', navmenuScrollspy);

  /**
   * Service cards pre-select dropdown in quote form
   */
  const serviceSelect = document.getElementById('contact-service');
  document.querySelectorAll('#services a[data-service]').forEach(link => {
    link.addEventListener('click', () => {
      const selectedService = link.getAttribute('data-service');
      if (serviceSelect && selectedService) {
        serviceSelect.value = selectedService;
      }
    });
  });

  /**
   * Hybrid B2B Quote Form (EmailJS + Pre-filled WhatsApp)
   */
  if (typeof emailjs !== 'undefined') {
    emailjs.init(EMAILJS_PUBLIC_KEY);
  }

  const form = document.getElementById('form');
  if (form) {
    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const phoneInput = document.getElementById('contact-phone');
    const messageInput = document.getElementById('contact-message');
    const submitBtn = document.getElementById('button');
    const whatsappBtn = document.getElementById('whatsapp-btn');
    const feedback = document.getElementById('form-feedback');

    const showFeedback = (text, type) => {
      if (!feedback) return;
      feedback.textContent = text;
      feedback.className = `form-feedback is-${type}`;
    };

    const getValues = () => ({
      name: nameInput.value.trim(),
      email: emailInput.value.trim(),
      phone: phoneInput.value.trim(),
      service: serviceSelect ? serviceSelect.value : '',
      message: messageInput.value.trim()
    });

    // 1. Send via EmailJS
    form.addEventListener('submit', function(event) {
      event.preventDefault();
      const data = getValues();

      if (!data.name) {
        showFeedback('Por favor ingresa tu nombre completo.', 'error');
        nameInput.focus();
        return;
      }
      if (!data.email || !emailInput.checkValidity()) {
        showFeedback('Por favor ingresa un correo electrónico válido.', 'error');
        emailInput.focus();
        return;
      }
      if (!data.phone) {
        showFeedback('Por favor ingresa tu teléfono o WhatsApp de contacto.', 'error');
        phoneInput.focus();
        return;
      }
      if (!data.service) {
        showFeedback('Por favor selecciona el servicio de interés.', 'error');
        serviceSelect.focus();
        return;
      }
      if (!data.message) {
        showFeedback('Cuéntanos brevemente sobre tu proyecto o predio.', 'error');
        messageInput.focus();
        return;
      }

      if (typeof emailjs === 'undefined') {
        showFeedback('El servicio de correo no está disponible en este momento. Puedes enviarnos tu consulta por WhatsApp.', 'error');
        return;
      }

      const originalHtml = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = 'Enviando...';
      showFeedback('Enviando tu consulta técnica...', 'info');

      emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
        name: data.name,
        email: data.email,
        phone: data.phone,
        message: `[Servicio: ${data.service}]\n\n${data.message}`
      }).then(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalHtml;
        showFeedback('¡Mensaje enviado correctamente! Nos pondremos en contacto contigo pronto.', 'success');
        form.reset();
      }).catch(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalHtml;
        showFeedback('No fue posible enviar el correo en este momento. Por favor intenta de nuevo o usa el botón de WhatsApp.', 'error');
      });
    });

    // 2. Send via Pre-filled WhatsApp
    if (whatsappBtn) {
      whatsappBtn.addEventListener('click', function() {
        const data = getValues();

        if (!data.name) {
          showFeedback('Por favor ingresa tu nombre para continuar por WhatsApp.', 'error');
          nameInput.focus();
          return;
        }
        if (!data.service) {
          showFeedback('Por favor selecciona el servicio que deseas cotizar.', 'error');
          serviceSelect.focus();
          return;
        }
        if (!data.message) {
          showFeedback('Cuéntanos brevemente sobre tu proyecto o ubicación del predio.', 'error');
          messageInput.focus();
          return;
        }

        const lines = [
          'Hola M. Rubio Topografía, quisiera solicitar una cotización técnica:',
          '',
          `*Nombre:* ${data.name}`,
          `*Servicio:* ${data.service}`
        ];
        if (data.phone) lines.push(`*Teléfono:* ${data.phone}`);
        if (data.email) lines.push(`*Correo:* ${data.email}`);
        lines.push(`*Proyecto / Consulta:* ${data.message}`);

        const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
        showFeedback('Listo. Abriendo WhatsApp con tu solicitud técnica prearmada...', 'success');
        window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      });
    }
  }

})();
