(() => {
  const frame = document.querySelector('.phone-frame');
  const dialog = document.createElement('dialog');
  dialog.id = 'fieldHelp';
  dialog.className = 'help-dialog field-help-sheet';
  dialog.setAttribute('aria-labelledby', 'fieldHelpTitle');
  dialog.setAttribute('aria-describedby', 'fieldHelpBody');
  dialog.innerHTML = `
    <header class="field-help-grip">
      <div class="field-help-handle" aria-hidden="true"></div>
      <h2 id="fieldHelpTitle"></h2>
      <button type="button" class="help-close" aria-label="Закрыть пояснение" autofocus>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false">
          <path d="M6 6 18 18 M18 6 6 18"></path>
        </svg>
      </button>
    </header>
    <div class="field-help-content"><p id="fieldHelpBody"></p></div>`;
  document.body.append(dialog);
  const grip = dialog.querySelector('.field-help-grip');
  const content = dialog.querySelector('.field-help-content');
  const close = dialog.querySelector('.help-close');
  const titleNode = dialog.querySelector('h2');
  const bodyNode = dialog.querySelector('p');
  let opener = null;
  let closing = false;
  let drag = null;
  let animation = null;
  let inputNumber = 0;
  let backdropPress = false;

  function slide(to, duration, done) {
    const start = getComputedStyle(dialog).transform;
    animation?.cancel();
    dialog.style.transform = to;
    if (!dialog.animate || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      done?.();
      return;
    }
    animation = dialog.animate([{ transform: start }, { transform: to }],
      { duration, easing: 'cubic-bezier(.22,.72,.24,1)' });
    animation.onfinish = () => { animation = null; done?.(); };
  }
  function showHelp(button, title, text) {
    if (dialog.open) return;
    opener = button;
    opener.setAttribute('aria-expanded', 'true');
    titleNode.textContent = title;
    bodyNode.textContent = text;
    dialog.style.transform = 'translateY(100%)';
    dialog.showModal();
    content.scrollTop = 0;
    if (content.scrollHeight > content.clientHeight) content.tabIndex = 0;
    else content.removeAttribute('tabindex');
    close.focus({ preventScroll: true });
    slide('translateY(0)', 205);
  }
  function dismiss() {
    if (!dialog.open || closing) return;
    closing = true;
    drag = null;
    slide('translateY(100%)', 165, () => dialog.close());
  }
  close.addEventListener('click', dismiss);
  dialog.addEventListener('cancel', event => { event.preventDefault(); dismiss(); });
  dialog.addEventListener('close', () => {
    animation?.cancel();
    animation = null;
    drag = null;
    backdropPress = false;
    closing = false;
    dialog.style.removeProperty('transform');
    opener?.setAttribute('aria-expanded', 'false');
    if (opener?.isConnected) opener.focus({ preventScroll: true });
    opener = null;
  });
  const outside = event => {
    if (event.target !== dialog) return false;
    const rect = dialog.getBoundingClientRect();
    return event.clientY < rect.top || event.clientY > rect.bottom ||
      event.clientX < rect.left || event.clientX > rect.right;
  };
  dialog.addEventListener('pointerdown', event => { backdropPress = outside(event); });
  dialog.addEventListener('click', event => {
    if (backdropPress && outside(event)) dismiss();
    backdropPress = false;
  });

  // Capture on the grip only. The copy below remains a native scroll surface.
  grip.addEventListener('pointerdown', event => {
    if (drag || closing || !event.isPrimary || event.button !== 0 || event.target.closest('button')) return;
    animation?.cancel();
    animation = null;
    grip.setPointerCapture(event.pointerId);
    drag = { id: event.pointerId, y: event.clientY, time: event.timeStamp };
  });
  grip.addEventListener('pointermove', event => {
    if (event.pointerId !== drag?.id) return;
    const dy = Math.max(0, event.clientY - drag.y);
    dialog.style.transform = 'translateY(' + dy + 'px)';
  });
  function finishDrag(event) {
    if (event.pointerId !== drag?.id) return;
    const dy = event.clientY - drag.y;
    const speed = dy / Math.max(1, event.timeStamp - drag.time);
    const threshold = Math.min(104, Math.max(52, dialog.offsetHeight * .28));
    drag = null;
    if (event.type === 'pointerup' && (dy >= threshold || (dy > 32 && speed > .6))) dismiss();
    else slide('translateY(0)', 160);
  }
  for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) grip.addEventListener(event, finishDrag);

  const hints = [
    [/номер.*присвоен|присвоенный номер/i, 'Ваш внутренний учетный номер, например ПБ-001. Он помогает отличать огнетушители в списках, проверках и отчетах. Заводской номер указывается отдельно.'],
    [/дата размещения/i, 'Укажите дату, когда огнетушитель установили на объекте. Эти сведения попадут в учетную карточку и помогут проследить историю оборудования. Формат: ДД.ММ.ГГГГ.'],
    [/точное место/i, 'Опишите ориентир, по которому огнетушитель легко найти: например «у входа справа, пожарный шкаф № 3».'],
    [/помещение|место размещения/i, 'Выберите помещение из структуры объекта или укажите его название вручную. Точное расположение внутри помещения запишите в поле «Точное место».'],
    [/тип и марка/i, 'Перенесите обозначение с этикетки или паспорта: например ОП-4 или ОУ-5. Оно определяет тип огнетушителя и его характеристики.'],
    [/изготовитель|производитель/i, 'Название завода, указанное на этикетке или в паспорте огнетушителя.'],
    [/заводской номер/i, 'Уникальный номер, который присвоил производитель. Найдите его на корпусе, этикетке или в паспорте. Он отличается от вашего внутреннего учетного номера.'],
    [/дата изготовления/i, 'Дата выпуска из паспорта или маркировки производителя. Она нужна для учета возраста и срока службы. Формат: ДД.ММ.ГГГГ.'],
    [/очередной перезарядки/i, 'Следующая дата перезарядки согласно паспорту и документам последнего обслуживания. Она используется при планировании работ. Формат: ДД.ММ.ГГГГ.'],
    [/срок службы/i, 'Срок, установленный производителем в паспорте: укажите продолжительность или дату окончания. Не путайте его с датой следующей перезарядки.'],
    [/ответственное лицо/i, 'ФИО сотрудника, ответственного за огнетушитель. Введенное имя попадет в отчет; оно само по себе не является электронной или собственноручной подписью.'],
    [/концентрация|отв/i, 'ОТВ — огнетушащее вещество. Укажите его марку и, при необходимости, концентрацию по документам организации, проводившей перезарядку.'],
    [/полная масса|вес по карточке/i, 'Для углекислого огнетушителя укажите результат взвешивания в килограммах. Ориентируйтесь на паспорт и маркировку.'],
    [/результат проверки/i, 'Выберите фактическое состояние после осмотра. Результат будет отражен в проведенной проверке и связан с состоянием огнетушителя.'],
    [/следующего планового испытания/i, 'Укажите следующую дату испытания по паспорту и документам обслуживания. Это отдельный срок, который может отличаться от даты перезарядки.'],
    [/дата проведения перезарядки/i, 'Фактическая дата выполненной перезарядки. Заполните по документам обслуживающей организации.'],
    [/осмотра после перезарядки/i, 'Запишите итог осмотра после обслуживания, например «годен к эксплуатации», согласно документам выполненных работ.'],
    [/комментарий/i, 'Дополнительные замечания, выполненные действия или рекомендации. Комментарий сохранится вместе с результатом проверки.'],
  ];

  function decorateFields(root) {
    root.querySelectorAll('[data-edit-ext-number], [data-edit-ext-room]').forEach((input) => {
      if (input.closest('.inspection-field')) return;
      const field = document.createElement('label');
      field.className = 'inspection-field';
      const label = document.createElement('span');
      label.textContent = input.getAttribute('aria-label') || input.placeholder;
      input.before(field);
      field.append(label, input);
    });
    root.querySelectorAll('.inspection-field, .object-edit-card label').forEach((field) => {
      const label = field.querySelector('span:first-child');
      if (!label || field.querySelector('.field-info')) return;
      const title = label.dataset.fullLabel || label.textContent.trim();
      const hint = hints.find(([pattern]) => pattern.test(title));
      if (!hint) return;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'field-info';
      button.setAttribute('aria-label', `Пояснение: ${title}`);
      button.setAttribute('aria-haspopup', 'dialog');
      button.setAttribute('aria-controls', dialog.id);
      button.setAttribute('aria-expanded', 'false');
      // Don't wait for the optional icon font or inherit a compressed flex width.
      button.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"
        aria-hidden="true" focusable="false">
        <circle cx="12" cy="12" r="9.5" stroke="currentColor" stroke-width="1.85"></circle>
        <circle cx="12" cy="7.5" r="1.35" fill="currentColor"></circle>
        <path d="M11 11h1v5m-1.6 0h3.2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
      </svg>`;
      button.addEventListener('click', (event) => {
        event.preventDefault();
        event.stopPropagation();
        showHelp(button, title, hint[1]);
      });
      label.append(button);
      const input = field.querySelector('input,select,textarea');
      if (input && !input.getAttribute('aria-label')) input.setAttribute('aria-label', title);
      // The help button comes first in the DOM, but the label belongs to the field.
      if (input && field.tagName === 'LABEL' && !field.htmlFor) {
        if (!input.id) input.id = 'help-field-' + ++inputNumber;
        field.htmlFor = input.id;
      }
    });
  }

  const explanations = {
    '[data-account-link-button]': 'Сохранит приглашение и даты плановых проверок для выбранных объектов.',
    '[data-decommission-extinguisher]': 'Изменит статус огнетушителя. Запись о снятии сохранится в истории.',
    '#downloadExtinguisherHistoryPdfButton': 'Скачает карточку с QR-кодом, характеристиками и историей изменений.',
  };
  let lastActiveScreen = null;
  function enhance() {
    const active = [...frame.children].find((el) => el.matches('section.is-active'));
    if (active !== lastActiveScreen) {
      lastActiveScreen = active;
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    redesignScreens();
    decorateFields(frame);
    Object.entries(explanations).forEach(([selector, text]) => frame.querySelectorAll(selector).forEach((button) => {
      if (button.nextElementSibling?.classList.contains('action-explanation')) return;
      const note = document.createElement('p');
      note.className = 'action-explanation';
      note.textContent = text;
      button.after(note);
    }));
    if (window.lucide && document.querySelector('i[data-lucide]')) {
      lucide.createIcons();
      document.querySelectorAll('svg[data-lucide]').forEach((icon) => icon.removeAttribute('data-lucide'));
    }
    const title = active?.querySelector('.flow-step-label')?.textContent.trim();
    document.title = title ? `${title} | Учет огнетушителей` : `${pageTitle.textContent} | Учет огнетушителей`;
    const main = document.querySelector('main');
    main.removeAttribute('aria-labelledby');
    main.setAttribute('aria-label', 'Учет огнетушителей');
  }

  function redesignScreens() {
    const addFromObjects = document.querySelector('#addObjectFromObjectsButton');
    if (!addFromObjects.dataset.iconAdded) {
      addFromObjects.dataset.iconAdded = 'true';
      addFromObjects.innerHTML = '<i data-lucide="plus" aria-hidden="true"></i><span>Добавить объект</span>';
    }
    const workspace = document.querySelector('[data-organization-dashboard] .workspace-heading');
    const addObject = addObjectButton;
    if (workspace && addObject.parentElement !== workspace) {
      addObject.classList.remove('primary-button', 'add-project-button');
      addObject.classList.add('workspace-add');
      addObject.setAttribute('aria-label', 'Добавить объект');
      addObject.title = 'Добавить объект';
      addObject.innerHTML = '<i data-lucide="plus" aria-hidden="true"></i><span>Добавить объект</span>';
      workspace.append(addObject);
    }
    const objectsHeader = document.querySelector('#objectsScreen .flow-topbar');
    if (!document.querySelector('#objectsScreen .page-introduction')) {
      objectsHeader.insertAdjacentHTML('afterend', '<div class="page-introduction"><p class="workspace-eyebrow">Управление</p><h1>Ваши объекты</h1></div>');
    }
    const objectScreen = document.querySelector('#objectSummaryScreen');
    const title = objectScreen.querySelector('#objectSummaryTitle');
    let identity = objectScreen.querySelector('.i-object-details, .object-page-identity:not(.i-object-heading)');
    if (!identity) {
      identity = document.createElement('div');
      identity.className = 'object-page-identity';
      objectScreen.querySelector('.summary-tabs').before(identity);
    }
    const data = appState.currentObject?.object;
    if (data && identity.dataset.name !== `${data.name}|${data.address}`) {
      identity.dataset.name = `${data.name}|${data.address}`;
      identity.innerHTML = `<h1>${escapeHtml(data.name)}</h1><p class="object-page-address"><i data-lucide="map-pin" aria-hidden="true"></i>${escapeHtml(data.address || 'Адрес не указан')}</p>`;
    }
    if (data && title.textContent !== 'Объект') title.textContent = 'Объект';
    const edit = document.querySelector('#editObjectButton');
    const objectHeader = objectScreen.querySelector('.flow-topbar');
    if (edit.parentElement !== objectHeader) {
      edit.classList.add('object-edit-icon');
      edit.setAttribute('aria-label', 'Редактировать объект');
      edit.title = 'Редактировать объект';
      edit.innerHTML = '<i data-lucide="pencil" aria-hidden="true"></i>';
      objectHeader.append(edit);
    }
    const actionLabels = [['#addExtinguisherButton', 'plus', 'Огнетушитель'], ['#addIssueButton', 'circle-alert', 'Неисправность']];
    actionLabels.forEach(([selector, icon, text]) => {
      const button = document.querySelector(selector);
      if (button.dataset.restructured) return;
      button.dataset.restructured = 'true';
      button.innerHTML = `<i data-lucide="${icon}" aria-hidden="true"></i>${text}`;
    });
    document.querySelectorAll('.account-info-card').forEach((card) => {
      if (!card.querySelector('p') || card.querySelector('.profile-symbol')) return;
      card.insertAdjacentHTML('afterbegin', '<span class="profile-symbol"><i data-lucide="building-2" aria-hidden="true"></i></span>');
      const name = card.querySelector('p');
      name.classList.add('profile-name');
      const email = card.querySelector(':scope > span:not(.profile-symbol)');
      if (email) email.classList.add('profile-email');
    });
    const shortLabels = {
      'Номер, присвоенный огнетушителю': 'Учетный номер',
      'Дата размещения огнетушителя на объекте защиты': 'Дата размещения',
      'Тип и марка огнетушителя': 'Тип и марка',
      'Завод — изготовитель огнетушителя': 'Производитель',
      'Дата изготовления огнетушителя': 'Дата изготовления',
      'Дата очередной перезарядки огнетушителя': 'Следующая перезарядка',
      'Срок службы огнетушителя': 'Срок службы',
      'Ответственное лицо и его подпись': 'Ответственное лицо',
    };
    document.querySelectorAll('.inspection-field > span:first-child').forEach((label) => {
      const node = label.firstChild;
      if (node?.nodeType === Node.TEXT_NODE && shortLabels[node.textContent.trim()]) {
        label.dataset.fullLabel = node.textContent.trim();
        node.textContent = shortLabels[node.textContent.trim()];
      }
    });
    document.querySelectorAll('#addExtinguisherFormFields, .inspection-form').forEach((form) => {
      if (form.querySelector('.form-section-heading') || !form.querySelector('.inspection-field')) return;
      const first = form.querySelector('.inspection-field');
      const heading = document.createElement('div');
      heading.className = 'form-section-heading';
      heading.innerHTML = '<span>01</span><h3>Карточка огнетушителя</h3>';
      first.before(heading);
      const place = form.querySelector('[data-add-ext-place], [data-inspection-place]')?.closest('.inspection-field');
      if (place) place.insertAdjacentHTML('beforebegin', '<div class="form-section-heading"><span>02</span><h3>Место установки</h3></div>');
      const type = form.querySelector('[data-add-ext-name], [data-inspection-name]')?.closest('.inspection-field');
      if (type) type.insertAdjacentHTML('beforebegin', '<div class="form-section-heading"><span>03</span><h3>Паспортные данные</h3></div>');
    });
  }
  let pending = false;
  const observer = new MutationObserver(() => {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => {
      observer.disconnect();
      enhance();
      observer.observe(frame, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
      pending = false;
    });
  });
  enhance();
  observer.observe(frame, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
})();
