(function () {
  'use strict';

  // Menú móvil
  var btn = document.querySelector('.menu-btn');
  var panel = document.getElementById('menu-movil');
  if (btn && panel) {
    var close = function () {
      btn.setAttribute('aria-expanded', 'false');
      panel.classList.remove('open');
    };
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      panel.classList.toggle('open', open);
    });
    panel.addEventListener('click', function (e) {
      if (e.target.closest('a')) close();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { close(); btn.focus(); }
    });
    window.matchMedia('(min-width: 901px)').addEventListener('change', function (m) { if (m.matches) close(); });
  }

  // Formulario: prepara un correo con los datos
  var form = document.getElementById('form-contacto');
  if (!form) return;
  var d = form.dataset;
  var status = form.querySelector('.form-status');
  var nameInput = form.querySelector('[name="nombre"]');
  var contactInput = form.querySelector('[name="contacto"]');

  function setStatus(html, cls) {
    status.className = 'form-status' + (cls ? ' ' + cls : '');
    status.innerHTML = html;
  }

  [nameInput, contactInput].forEach(function (el) {
    el.addEventListener('input', function () { el.removeAttribute('aria-invalid'); });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = nameInput.value.trim();
    var contact = contactInput.value.trim();
    var motive = (form.querySelector('[name="motivo"]:checked') || {}).value || '';
    var missing = null;
    if (!name) { nameInput.setAttribute('aria-invalid', 'true'); missing = nameInput; }
    if (!contact) { contactInput.setAttribute('aria-invalid', 'true'); missing = missing || contactInput; }
    if (missing) {
      setStatus(d.msgMissing, 'error');
      missing.focus();
      return;
    }
    var subject = d.subject + (motive ? ' · ' + motive : '');
    var body = d.lblInterest + ': ' + motive + '\n' + d.lblName + ': ' + name + '\n' + d.lblContact + ': ' + contact + '\n';
    var href = 'mailto:' + d.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    window.location.href = href;
    setStatus(d.msgOk.replace('{email}', '<strong>' + d.email + '</strong>') +
      ' <button type="button" class="copy">' + d.msgCopy + '</button>', 'ok');
    var copyBtn = status.querySelector('.copy');
    copyBtn.addEventListener('click', function () {
      var text = subject + '\n\n' + body;
      var done = function () { copyBtn.textContent = d.msgCopied; };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(d.email + '\n' + text).then(done, function () {});
      }
    });
  });
})();
