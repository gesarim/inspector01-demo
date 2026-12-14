/*
 * Presentation layer only; original event handlers, route URLs, role decisions and
 * form submissions stay in the application. Demo conveniences are guarded.
 */
(() => {
  'use strict';
  const preview=!!window.InspectorPreview?.active;
  const $=(query,parent=document)=>parent.querySelector(query);
  const $$=(query,parent=document)=>[...parent.querySelectorAll(query)];
  const node=(name,cls,value)=>{
    const el=document.createElement(name);el.className=cls;if(value)el.textContent=value;return el;
  };
  const button=(cls,label,run)=>{ const el=node('button',cls,label);el.type='button';el.addEventListener('click',run);return el; };
  const paths={
    building:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 7h1m4 0h1m-6 4h1m4 0h1M10 21v-6h4v6"/>',
    person:'<circle cx="12" cy="8" r="4"/><path d="M4 20v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/>',
    tool:'<path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/><rect x="2" y="6" width="20" height="15" rx="3"/><path d="M2 11c5 2.5 15 2.5 20 0M12 12v3"/>',
    inspector:'<rect x="5" y="4" width="14" height="17" rx="2"/><rect x="9" y="2" width="6" height="4" rx="1" fill="white"/><path d="m8.5 13 2.4 2.5 4.7-5"/>',
    eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
    hide:'<path d="m3 3 18 18M10 5.2A12 12 0 0 1 22 12a14 14 0 0 1-3 4M6.5 6.5A16 16 0 0 0 2 12s3.5 7 10 7c1.6 0 3-.3 4-.8M10 10a3 3 0 0 0 4 4"/>',
    ok:'<path d="m5 12 5 5L19 7"/>'
  };
  function icon(key) {
    const el=node('span','i-ico');el.setAttribute('aria-hidden','true');
    el.innerHTML='<svg fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24">'+paths[key]+'</svg>';
    return el;
  }
  function put(el,value) { if(el&&el.textContent!==value)el.textContent=value; }
  const cover=node('div','i-loader');
  cover.setAttribute('role','status');
  cover.append(node('span','i-splash-logo'),node('strong','','Инспектор 01'),node('span','i-loader-track'));
  cover.setAttribute('aria-label','Загрузка кабинета');
  document.body.append(cover);
  const born=performance.now();
  function reveal(){
    if(cover.dataset.done)return;
    cover.dataset.done='1';
    const delay=matchMedia('(prefers-reduced-motion: reduce)').matches?0:Math.max(0,480-(performance.now()-born));
    setTimeout(()=>{cover.classList.add('i-ready');setTimeout(()=>cover.remove(),230)},delay);
  }
  setTimeout(reveal,3500);
  window.addEventListener('fire:session-ready',reveal,{once:true});
  function passwords(root){
    root.querySelectorAll('input[type=password]:not([data-i-eye])').forEach(input=>{
      input.dataset.iEye='yes';
      const box=node('span','i-secret');
      input.before(box);box.append(input);
      const toggle=button('i-reveal','',e=>{
        e.preventDefault();
        const hidden=input.type==='password';
        input.type=hidden?'text':'password';
        toggle.setAttribute('aria-label',hidden?'Скрыть пароль':'Показать пароль');
        toggle.setAttribute('aria-pressed',String(hidden));
        toggle.replaceChildren(icon(hidden?'hide':'eye'));
      });
      toggle.append(icon('eye'));toggle.setAttribute('aria-label','Показать пароль');toggle.setAttribute('aria-pressed','false');
      box.append(toggle);
    });
  }
  function fillPreview(form,employee=false){
    if(!preview||!form||$('.i-fill-demo',form))return;
    const pass=$('input[name=password]',form);
    const login=$(employee?'input[name=login]':'#email',form);
    if(!pass||!login)return;
    const fill=()=>{
      if(!login.value)login.value=employee?'demo':'demo@example.test';
      if(!pass.value)pass.value='Preview01!';
      login.dispatchEvent(new Event('input',{bubbles:true}));pass.dispatchEvent(new Event('input',{bubbles:true}));
    };
    login.autocomplete='off';pass.autocomplete='off';
    fill();
    const notice=node('p','i-fill-demo','Демо · Введены тестовые данные');
    (employee?form:$('#loginPasswordField',form)).append(notice);
    if(employee&&$('button[type=submit]',form))$('button[type=submit]',form).before(notice);
  }
  function showDemoReset(){
    if(!preview)return;
    const feedback=$('#passwordLinkDialog [data-auth-feedback]');
    const link=button('i-direct-reset','Задать новый пароль в демо',()=>{
      location.hash='password-reset='+'a'.repeat(64);
    });
    link.hidden=true;feedback.after(link);
    const sync=()=>{
      if(feedback.textContent.startsWith('Письмо со ссылкой отправлено'))put(feedback,'Письма в демоверсии не отправляются. Продолжите здесь.');
      link.hidden=!feedback.textContent.startsWith('Письма в демоверсии');
    };
    new MutationObserver(sync).observe(feedback,{subtree:true,characterData:true,childList:true});
    const note=$('#accountSettingsDialog [data-auth-feedback]');
    new MutationObserver(()=>{if(note.textContent.startsWith('Введите код, отправленный'))put(note,'Код для демоверсии: 123456.')}).observe(note,{childList:true});
  }
  function install(){
    const form=$('#registrationForm'),header=$('#authHeader');
    if(!form||!header||form.dataset.iAuth)return;
    form.dataset.iAuth='ready';
    const heading=$('#page-title');
    const step0=$('[data-step="0"]',form),roleStep=$('[data-step="1"]',form),mailStep=$('[data-step="2"]',form),codeStep=$('[data-step="3"]',form);
    const intro=node('div','i-intro');
    intro.append(node('h1','i-intro-title','Инспектор 01'),node('p','i-intro-copy','Учитывайте огнетушители и следите за проверками на каждом объекте.'));
    const mainLogo=$('.auth-logo',header);
    mainLogo.before(intro);intro.prepend(mainLogo);
    const choice=$('.auth-choice-actions',form);
    const employee=$('[data-employee-login-entry]',choice);
    const inspector=$('[data-inspector-login-link]',form);
    const byRole=node('div','i-role-access');
    const inspectorEntry=inspector;
    inspectorEntry.className='i-inspector-entry';
    inspectorEntry.replaceChildren(icon('inspector'),document.createTextNode('Инспектор'));
    inspectorEntry.setAttribute('aria-label','Вход для инспектора');
    employee.textContent='Сотрудник';employee.setAttribute('aria-label','Вход сотрудника подрядчика');employee.prepend(icon('person'));
    byRole.append(employee,inspectorEntry);
    step0.append(node('p','i-choice-small','Другие способы входа'),byRole);
    if(preview)step0.append(node('p','i-preview-note','Демоверсия · Изменения остаются в этой вкладке'));
    put($('#step-3-title'),'Код из письма');
    if(preview) {
      put($('.helper',codeStep),'Письмо не отправляется. Для демоверсии введите 123456.');
      put($('#codeError'),'Код демоверсии: 123456. Введите все шесть цифр.');
    }
    const digits=$$('.code-input',form);
    digits[0].autocomplete='one-time-code';
    digits[0].addEventListener('beforeinput',event=>{
      if(!event.data||!/^\d{6}$/.test(event.data))return;
      event.preventDefault();
      digits.forEach((field,i)=>field.value=event.data[i]);
      digits.at(-1).focus();
      digits.at(-1).dispatchEvent(new Event('input',{bubbles:true}));
    });
    $('.code-grid',form).setAttribute('role','group');$('#codeError').setAttribute('role','alert');
    $$('.role-card',roleStep).forEach(card=>{
      const org=$('input',card).value==='organization';
      card.prepend(icon(org?'building':$('input',card).value==='inspector'?'inspector':'tool'));
      card.append(icon('ok'));
      if(org)put($('.role-text',card),'Объекты и огнетушители');
      else if($('input',card).value==='contractor')put($('.role-text',card),'Проверки и обслуживание');
      // The older label handler preventDefault() cancels native radio clicks.
      // Let a direct input click commit, then let the existing change handler sync the role.
      const radio=$('input',card);
      radio.addEventListener('click',event=>event.stopPropagation());
      radio.addEventListener('change',()=>put($('#step-1-title'),'Выберите роль'));
      radio.addEventListener('keydown',event=>{
        if(event.key==='Enter'){event.preventDefault();$('[data-next]',roleStep).click();}
      });
    });
    const passArea=$('#loginPasswordField');
    const password=$('#loginPassword');
    password.placeholder='Введите пароль';
    for(const input of $$('#registrationForm input[type=email], .employee-login-dialog input[type=email]')){
      input.setAttribute('autocapitalize','none');input.spellcheck=false;input.placeholder='name@company.ru';
    }
    put($('label[for=email]'),'Электронная почта');
    put($('label[for=passwordLinkEmail]'),'Электронная почта');
    const notice=node('p','i-reg-note','Демо · Используйте любой тестовый адрес');
    if(preview)$('#email').closest('.field').after(notice);
    passwords(form);$$('dialog.employee-login-dialog').forEach(passwords);
    showDemoReset();
    if(preview){
      const snack=$('#snackbar');
      const labels={
        'Код отправлен на email':'Код демоверсии: 123456',
        'Новый код отправлен на email':'Код демоверсии: 123456',
        'Обращение отправлено':'Обращение сохранено только в демоверсии',
        'Приглашение подрядчика сохранено':'Приглашение сохранено только в демоверсии'
      };
      if(snack)new MutationObserver(()=>{
        if(Object.hasOwn(labels,snack.textContent))put(snack,labels[snack.textContent]);
      }).observe(snack,{childList:true});
    }
    const entry=$('#employeeLoginForm');
    if(preview)fillPreview(entry,true);
    const activeStep=()=>$('.form-step.is-active',form)?.dataset.step;
    let previous='';
    function update(){
      if(form.classList.contains('is-hidden')){previous='';return;}
      const step=activeStep();
      if(!step)return;
      const isLogin=!passArea.classList.contains('is-hidden');
      const marker=step+':'+isLogin;
      const changed=previous!==marker;
      header.dataset.stage=step;
      header.classList.toggle('i-is-login',isLogin);
      if(step==='0'){
        header.setAttribute('aria-labelledby','page-title');
        put(heading,'Инспектор 01');
      }
      put($('#step-1-title'),'Выберите роль');
      if(!isLogin)put($('#stepTwoHelper'),preview?'Понадобится шестизначный код.':'Пришлём на ваш адрес шестизначный код.');
      $('#authStepper').setAttribute('role','progressbar');
      $('#authStepper').setAttribute('aria-valuemin','1');
      $('#authStepper').setAttribute('aria-valuemax','3');
      $('#authStepper').setAttribute('aria-valuenow',String(Math.max(1,+step)));
      if(preview){
        notice.hidden=isLogin;
        if(step==='2'&&changed&&isLogin)fillPreview(mailStep);
        if(step==='2'&&changed&&!isLogin){
          if(!$('#email').value)$('#email').value='demo@example.test';

        }
        if(!isLogin)$$('.i-fill-demo',mailStep).forEach(n=>n.remove());
        if(step==='0')$$('.i-fill-demo',mailStep).forEach(n=>n.remove());
      }
      if(changed){
        previous=marker;
        if(document.querySelector('dialog[open]'))return;
        if(step!=='0'||performance.now()-born>900){
          window.scrollTo({top:0,behavior:'instant'});
          const next=[intro, $('#step-1-title'),$('#email'),digits[0]][step];
          if(next){if(!next.matches('input'))next.tabIndex=-1;next.focus({preventScroll:true});}
        }
      }
    }
    new MutationObserver(update).observe(form,{subtree:true,attributes:true,attributeFilter:['class']});
    window.addEventListener('fire:session-ready',update);
    update();
    if(!$('#authChooseLogin').disabled)reveal();
  }
  function inspect(){
    if($('#registrationForm')){
      if(!$('#authChooseLogin').disabled)install();
    }else if($('.inspector-form')||$('.inspector-shell > section')){
      const f=$('.inspector-form:has(input[name=login])');
      if(f&&!f.dataset.iAuth){
        f.dataset.iAuth='ready';
        passwords(f);fillPreview(f,true);
        const submit=$('button.qr-primary',f),notice=$('.i-fill-demo',f);if(submit&&notice)submit.before(notice);
      }
      reveal();
    }
  }
  window.addEventListener('fire:runtime-ready',()=>{
    if(preview){
      const original=window.getInspectionType;
      if(original)window.getInspectionType=item=>item?.inspection_type==='Внеплановая'?'Внеплановая':original(item);
      const status=window.getInspectionStatusText;
      if(status)window.getInspectionStatusText=item=>item?.status==='overdue'?'Просрочена':status(item);
    }
    install();
  },{once:true});
  if($('#app')?.hasAttribute('data-inspector')){
    new MutationObserver(inspect).observe($('#app'),{childList:true,subtree:true});inspect();
  }else if($('#registrationForm')&&!$('#authChooseLogin')?.disabled)install();
})();
