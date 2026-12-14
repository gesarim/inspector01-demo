(() => {
  const controls = 'input:not([type="hidden"]):not([type="file"]), select, textarea';
  let counter = 0;
  let scrollTarget = null;
  let nativeInvalidPending = false;
  function clear(field) {
    const id = field.dataset.validationMessage;
    if (!id) return;
    document.getElementById(id)?.remove();
    const described = (field.getAttribute('aria-describedby') || '').split(/\s+/).filter(value => value && value !== id);
    if (described.length) field.setAttribute('aria-describedby', described.join(' '));
    else field.removeAttribute('aria-describedby');
    field.removeAttribute('aria-invalid');
    field.classList.remove('field-is-invalid');
    delete field.dataset.validationMessage;
  }
  function mark(field, message) {
    clear(field);
    const error = document.createElement('span');
    error.id = 'required-field-error-' + ++counter;
    error.className = 'required-field-error';
    error.textContent = message;
    field.after(error);
    field.dataset.validationMessage = error.id;
    field.classList.add('field-is-invalid');
    field.setAttribute('aria-invalid', 'true');
    field.setAttribute('aria-describedby', [field.getAttribute('aria-describedby'), error.id].filter(Boolean).join(' '));
  }
  function reveal(field) {
    const card = field.closest('.inspection-card');
    if (card) {
      card.classList.add('is-open');
      card.querySelector('.inspection-card-toggle')?.setAttribute('aria-expanded', 'true');
      const form = card.querySelector('.inspection-form');
      if (form) form.hidden = false;
    }
    scrollTarget = field;
    requestAnimationFrame(() => {
      if (scrollTarget !== field || !field.isConnected) return;
      field.focus({ preventScroll: true });
      field.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'center' });
    });
  }
  function validate(fields) {
    let first = null;
    for (const field of new Set(fields)) {
      if (!field || field.disabled || field.type === 'hidden') { if (field) clear(field); continue; }
      const empty = !field.value.trim();
      const invalid = !empty && !field.validity.valid;
      if (!empty && !invalid) { clear(field); continue; }
      mark(field, empty ? 'Обязательное поле' : field.type === 'email' ? 'Введите корректный email' : 'Проверьте значение поля');
      first ||= field;
    }
    if (first) {
      reveal(first);
      if (typeof showSnackbar === 'function') showSnackbar('Заполните обязательные поля');
    }
    return !first;
  }
  function required(root) {
    return [...root.querySelectorAll(controls)].filter(field => field.required || field.getAttribute('aria-required') === 'true');
  }
  document.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button || button.disabled) return;
    let fields = null;
    if (button.id === 'saveExtinguisherButton') fields = [...document.querySelectorAll('#addExtinguisherScreen [data-add-ext-assigned-number], #addExtinguisherScreen [data-add-ext-responsible-person]')];
    else if (button.id === 'saveEmployeeButton') fields = [document.querySelector('#employeeName'), document.querySelector('#employeeEmail')];
    else if (button.id === 'saveClientButton') fields = [document.querySelector('#clientName')];
    else if (button.matches('[data-save-object-edit]')) fields = [...document.querySelectorAll('[data-edit-object-name]')];
    else if (button.matches('[data-object-next]') && button.closest('[data-object-step="1"]')) fields = [document.querySelector('#objectFlow input[aria-label="Название объекта"]')];
    else if (button.matches('[data-save-inspection-changes]')) fields = required(button.closest('.inspection-card'));
    else if (button.id === 'finishContractorInspectionButton') {
      fields = [...document.querySelectorAll('.inspection-card')].flatMap(card =>
        card.dataset.checked === 'true' ? required(card) : [...card.querySelectorAll('[data-inspection-post-recharge-result][required]')]);
    }
    if (fields && !validate(fields)) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }, true);
  document.addEventListener('submit', event => {
    if (!validate(required(event.target))) { event.preventDefault(); event.stopImmediatePropagation(); }
  }, true);
  document.addEventListener('invalid', event => {
    event.preventDefault();
    mark(event.target, !event.target.value.trim() ? 'Обязательное поле' : 'Проверьте значение поля');
    if (!nativeInvalidPending) {
      nativeInvalidPending = true;
      reveal(event.target);
      requestAnimationFrame(() => { nativeInvalidPending = false; });
    }
  }, true);
  for (const name of ['input', 'change']) document.addEventListener(name, event => {
    if (event.target.matches(controls) && event.target.dataset.validationMessage && event.target.value.trim() && event.target.validity.valid) clear(event.target);
    queueMicrotask(() => document.querySelectorAll('[data-validation-message]:disabled').forEach(clear));
  });
})();
