(function () {
  'use strict';

  // ── Navbar scroll state ──
  var navbar = document.getElementById('navbar');
  var onScroll = function () {
    var scrolled = window.scrollY > 60;
    navbar.classList.toggle('is-scrolled', scrolled);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ── Smooth scroll to registration form ──
  var registerSection = document.getElementById('register');
  var scrollToForm = function () {
    var top = registerSection.getBoundingClientRect().top + window.pageYOffset - 72;
    window.scrollTo({ top: top, behavior: 'smooth' });
  };
  document.querySelectorAll('.js-scroll-to-form').forEach(function (el) {
    el.addEventListener('click', scrollToForm);
  });

  // ── Interest toggle (Type A / Type B) ──
  var interestButtons = document.querySelectorAll('.interest-btn');
  var selectedInterest = 'A';
  interestButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      selectedInterest = btn.dataset.interest;
      interestButtons.forEach(function (b) {
        b.classList.toggle('is-active', b === btn);
      });
    });
  });

  // ── Registration form validation ──
  var form = document.getElementById('register-form');
  var successState = document.getElementById('success-state');
  var nameInput = document.getElementById('name');
  var phoneInput = document.getElementById('phone');
  var nameError = document.getElementById('name-error');
  var phoneError = document.getElementById('phone-error');

  var clearError = function (input, errorEl) {
    input.classList.remove('has-error');
    errorEl.hidden = true;
    errorEl.textContent = '';
  };

  var setError = function (input, errorEl, message) {
    input.classList.add('has-error');
    errorEl.hidden = false;
    errorEl.textContent = message;
  };

  nameInput.addEventListener('input', function () { clearError(nameInput, nameError); });
  phoneInput.addEventListener('input', function () { clearError(phoneInput, phoneError); });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var valid = true;

    if (!nameInput.value.trim()) {
      setError(nameInput, nameError, 'กรุณากรอกชื่อ-นามสกุล');
      valid = false;
    }

    var cleanPhone = phoneInput.value.replace(/[-\s]/g, '');
    if (!cleanPhone) {
      setError(phoneInput, phoneError, 'กรุณากรอกเบอร์โทรศัพท์');
      valid = false;
    } else if (!/^[0-9]{9,10}$/.test(cleanPhone)) {
      setError(phoneInput, phoneError, 'รูปแบบเบอร์โทรศัพท์ไม่ถูกต้อง (ตัวอย่าง: 0812345678)');
      valid = false;
    }

    if (!valid) return;

    // TODO: wire this up to a real lead destination (CRM webhook / email
    // service / serverless function) when one is available. For now this
    // only produces the client-side success state, matching the prototype.
    form.hidden = true;
    successState.hidden = false;
  });
})();
