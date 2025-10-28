// script.js — Interacciones básicas sin dependencias
// - Menú hamburguesa (abrir/cerrar en móvil)
// - Validación simple del formulario (campos requeridos + email básico)
// - Año automático en el pie de página

(function () {
  'use strict';

  // Esperar al DOM listo
  document.addEventListener('DOMContentLoaded', function () {
    // ===== Año en footer =====
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // ===== Menú hamburguesa =====
    const toggleBtn = document.querySelector('.nav-toggle');
    const nav = document.getElementById('primary-nav');

    if (toggleBtn && nav) {
      toggleBtn.addEventListener('click', function () {
        const isOpen = nav.classList.toggle('is-open');
        toggleBtn.setAttribute('aria-expanded', String(isOpen));
        toggleBtn.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
      });

      // Cerrar el menú al elegir una opción (en móvil)
      nav.addEventListener('click', function (e) {
        const link = e.target.closest('a');
        if (!link) return;
        if (window.matchMedia('(max-width: 899px)').matches && nav.classList.contains('is-open')) {
          nav.classList.remove('is-open');
          toggleBtn.setAttribute('aria-expanded', 'false');
          toggleBtn.setAttribute('aria-label', 'Abrir menú');
        }
      });
    }

    // ===== Validación del formulario =====
    const form = document.getElementById('contact-form');
    if (!form) return;

    const nombre = document.getElementById('nombre');
    const email = document.getElementById('email');
    const mensaje = document.getElementById('mensaje');

    const errNombre = document.getElementById('error-nombre');
    const errEmail = document.getElementById('error-email');
    const errMensaje = document.getElementById('error-mensaje');
    const success = document.getElementById('form-success');

    function clearErrors() {
      [errNombre, errEmail, errMensaje].forEach((el) => { if (el) el.textContent = ''; });
      [nombre, email, mensaje].forEach((el) => { if (el) el.removeAttribute('aria-invalid'); });
      if (success) success.hidden = true;
    }

    function setError(input, errorEl, message) {
      if (!input || !errorEl) return;
      input.setAttribute('aria-invalid', 'true');
      errorEl.textContent = message;
    }

    function isValidEmail(value) {
      // Comprobación sencilla para formato de email
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      clearErrors();

      let hasError = false;

      // Validación de nombre
      if (!nombre.value.trim()) {
        setError(nombre, errNombre, 'El nombre es obligatorio.');
        hasError = true;
      }

      // Validación de email
      const emailVal = email.value.trim();
      if (!emailVal) {
        setError(email, errEmail, 'El email es obligatorio.');
        hasError = true;
      } else if (!isValidEmail(emailVal)) {
        setError(email, errEmail, 'Introduce un email válido.');
        hasError = true;
      }

      // Validación de mensaje
      if (!mensaje.value.trim()) {
        setError(mensaje, errMensaje, 'El mensaje es obligatorio.');
        hasError = true;
      }

      if (hasError) return;

      // Si todo OK, simular envío y mostrar éxito
      form.reset();
      if (success) {
        success.hidden = false;
        // Enfocar mensaje de éxito para lectores de pantalla
        success.focus?.();
        // Ocultar tras unos segundos (opcional)
        setTimeout(() => { success.hidden = true; }, 4000);
      }
    });
  });
})();
