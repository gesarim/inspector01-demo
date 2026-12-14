/* Инспектор 01 · presentation only. The original controller keeps all data,
   role permissions, form validation, saves, downloads and navigation. */
(() => {
  'use strict';
  const qs = (root, sel) => root.querySelector(sel);
  const all = (root, sel) => Array.from(root.querySelectorAll(sel));
  const el = (name, style, text) => {
    const n = document.createElement(name);
    if (style) n.className = style;
    if (text !== undefined) n.textContent = text;
    return n;
  };
  const button = (style, label, action) => {
    const b = el('button', style); b.type = 'button';
    if (label) b.setAttribute('aria-label', label);
    b.addEventListener('click', action);
    return b;
  };
  const paths = {
    download: '<path d="M12 3v11m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/>',
    building: '<path d="M3 20.5V10l5-4 5 4v10.5H3ZM8 20v-4M11 8V3h10v17.5h-8M16 7h1M16 11h1M16 15h1"/>',
    extinguisher:'<path d="M7.5 21h10V10a5 5 0 0 0-10 0v11ZM8 13h9M12.5 5V2m-5 0h10m-14 7c0-3.5 2-5 6-5"/>',
    bell:'<path d="M6 10a6 6 0 0 1 12 0c0 3.8 1.6 5.3 2.1 6.1.3.6-.1 1.4-.8 1.4H4.7c-.7 0-1.1-.8-.8-1.4C4.4 15.3 6 13.8 6 10ZM10 20a2.3 2.3 0 0 0 4 0M11 3h2"/>',
    ok:'<circle cx="12" cy="12" r="9.5"/><path d="m8 12 2.6 2.6L16 9"/>',
    info:'<circle cx="12" cy="12" r="9.5"/><path d="M12 7.5v.1M11 11h1v5h1"/>',
    pending:'<path d="M6 3.5 20 12 6 20.5V3.5Z"/>',
    clock:'<circle cx="12" cy="12" r="9.5"/><path d="M12 7v5l3 2"/>',
    calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M7 3v4m10-4v4M7 14h.1m4.9 0h.1m4.9 0h.1M7 17h.1m4.9 0h.1"/>',
    list:'<path d="m3 5 1.5 1.5 3-3M11 5h10M3 12l1.5 1.5 3-3M11 12h10M3 19l1.5 1.5 3-3M11 19h10"/>',
    plus:'<path d="M12 4v16M4 12h16"/>', close:'<path d="m6 6 12 12M6 18 18 6"/>',
    next:'<path d="m9 5 7 7-7 7"/>', search:'<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/>',
    back:'<path d="m15 5-7 7 7 7"/>',
    pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>'
  };
  function icon(key) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    Object.entries({viewBox:'0 0 24 24',width:'20',height:'20',fill:'none',stroke:'currentColor',
      'stroke-linecap':'round','stroke-linejoin':'round','stroke-width':'1.8','aria-hidden':'true',focusable:'false'}).forEach(([k,v])=>svg.setAttribute(k,v));
    svg.innerHTML = paths[key] || paths.info;
    return svg;
  }
  function meta(key, text, label) {
    const row = el('span', 'i-meta');
    if (label) row.setAttribute('aria-label', label);
    row.append(icon(key), el('span', '', text));
    return row;
  }
  const shortDate = raw => {
    const s = String(raw ?? '').trim();
    if (!s) return '';
    const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(s);
    if (match) return match[3] + '.' + match[2] + '.' + match[1].slice(-2);
    return s.replace(/^(\d\d\.\d\d\.)\d{2}(\d\d)$/, '$1$2');
  };
  const count = v => Math.max(0,Number(v)||0);
  const id = item => String(item?.id ?? '');
  const objectName = obj => obj?.name || 'Объект';
  function objectState(o) {
    if (o.latest_issue_title?.trim() || count(o.open_issues)>0) return ['warn','Есть замечания'];
    if (count(o.pending_requests)>0 || count(o.needs_check_total)>0) return ['warn','Нужна проверка'];
    if (count(o.replacement_total)>0) return ['warn','Есть замены'];
    return count(o.extinguishers_total) ? ['ok','Порядок'] : ['quiet','Не заполнен'];
  }
  function checkState(check, upcoming) {
    if (/^(overdue|expired|missed)$/i.test(check.status)) return ['warn','Просрочена'];
    if (/^(in_progress|active|running)$/i.test(check.status)) return ['pending','В работе'];
    if (/^(completed|finished|done)$/i.test(check.status)) return ['ok','Завершена'];
    if (/^cancel+ed$/i.test(check.status)) return ['quiet','Отменена'];
    if (upcoming || /^(scheduled|planned|pending)$/i.test(check.status)) return ['plan','По плану'];
    return check.completed_at ? ['ok','Завершена'] : ['quiet','Без статуса'];
  }
  function checkTitle(check, upcoming) {
    const raw = (check.inspection_type || check.inspectionType || check.title || '').trim();
    return raw ? raw.replace(/\s+проверка$/i,'') : (upcoming ? 'Плановая' : 'Проверка');
  }
  const checkDate = check => shortDate(check.completed_at || check.preferred_date || check.planned_at || check.created_at);
  function badge([status,title]) {
    const tag = el('span','i-status i-' + status);
    tag.append(icon(({ok:'ok',warn:'info',pending:'pending',plan:'calendar',quiet:'clock'})[status]),el('span','',title));
    return tag;
  }
  function empty(title, caption) {
    const wrap = el('div','empty-state i-empty');
    wrap.append(el('h3','',title),el('p','',caption));
    return wrap;
  }
  function section(title, callback) {
    const section = el('section','i-section');
    const head = el('div','i-heading');
    const heading = el('h2','', title);
    const more = button('i-all', 'Все ' + title.toLowerCase(),callback);
    more.append('Все',icon('next'));
    head.append(heading,more); section.append(head);
    return section;
  }
  const navigate = key => window.FireNavigation.navigate(key);
  let frame, dashboard, home, sheet;
  let mode = 'recent';
  let data;
  function fresh() {
    return {objects:[], checks:[], upcoming:[], available:false, role:'', pending:false};
  }
  function role() {return window.FireNavigation?.role() || 'organization'}
  function dismiss() {
    if (!sheet) return;
    if (sheet.open) sheet.close();
    sheet.remove();
    sheet = undefined;
  }
  function sheetOpen(title) {
    dismiss();
    const modal = el('dialog','i-sheet');
    modal.setAttribute('aria-labelledby','i-sheet-title');
    const header = el('div','i-sheet-top');
    const t = el('h2','',title); t.id = 'i-sheet-title';
    const close = button('i-bubble','Закрыть',dismiss); close.append(icon('close'));
    header.append(t, close);
    const list = el('div','i-list');
    modal.append(header, list);
    modal.addEventListener('close', () => {modal.remove(); if (sheet===modal) sheet=undefined});
    modal.addEventListener('click', event => {
      if(event.target!==modal) return;
      const r=modal.getBoundingClientRect();
      if(event.clientX<r.left || event.clientX>r.right || event.clientY<r.top || event.clientY>r.bottom) dismiss();
    });
    document.body.append(modal);
    sheet = modal;
    modal.showModal();
    return list;
  }
  function openObject(o) { dismiss(); data.onObject?.(o.id); }
  function objectTile(o) {
    const state = objectState(o);
    const tile = button('i-tile' + (state[0]==='warn'?' has-issue':''), '', ()=>openObject(o));
    const top = el('span','i-tile-heading');
    top.append(el('strong','i-title',objectName(o)),badge(state));
    const sub = el('span','i-tile-detail');
    const quantity = count(o.extinguishers_total);
    sub.append(meta('extinguisher', String(quantity), 'Огнетушителей: '+quantity));
    const last = data.checks.find(c=>(String(c.object_id)===id(o) || c.object_name===o.name) && checkState(c,false)[0]==='ok');
    const lastDate = shortDate(o.last_check_at || o.last_check_date || o.last_inspection_at || o.last_checked_at || last?.completed_at);
    if (lastDate) sub.append(meta('list', lastDate, 'Последняя проверка: '+lastDate));
    tile.append(top,sub);
    return tile;
  }
  // One React card and the same callbacks in Home, Objects and the alerts sheet.
  // Stable hosts keep the existing portal registry bounded across updates.
  const contractorHome = el('div', 'i-list ca-list');
  const contractorAlerts = el('div', 'i-list ca-list');
  function contractorCards(host, objects) {
    const rows = objects.map(o => {
      const completed = data.checks.find(c => checkState(c,false)[0] === 'ok' &&
        (c.object_id != null ? String(c.object_id) === id(o) : c.object_name === o.name));
      return {...o, last_check_at:o.last_check_at || o.last_check_date || o.last_inspection_at || o.last_checked_at || completed?.completed_at};
    });
    window.FireViews.objects(host, {objects:rows, variant:'contractor', employee:data.employee,
      onOpen:id=>{ dismiss(); data.onObject(id); },
      onStart:id=>{ dismiss(); data.onStart(id); }});
    return host;
  }
  function checkTile(check, upcoming=false) {
    const state = checkState(check,upcoming);
    const object = data.objects.find(o => id(o)===String(check.object_id) || o.name===check.object_name);
    const withReport = !upcoming && state[0]==='ok';
    const canResume = !upcoming && state[0]==='pending' && data.role==='contractor' &&
      check.object_id!=null && typeof window.FireNavigation?.resumeInspection==='function';
    const open = () => {
      dismiss();
      if (withReport) return data.onCheck?.(check);
      if (canResume) return window.FireNavigation.resumeInspection(check.object_id);
      if (upcoming && check.object_id!=null) return data.onPlanned?.(check.object_id);
      if (object) return openObject(object);
    };
    const clickable = withReport || canResume || !!object || (upcoming && check.object_id != null);
    const tile = clickable ? button('i-tile','',open) : el('div','i-tile');
    const heading = el('span','i-tile-heading');
    heading.append(el('strong','i-title',checkTitle(check,upcoming)),badge(state));
    if (state[0]==='warn') tile.classList.add('has-issue');
    const sub = el('span','i-tile-detail');
    sub.append(meta('building',check.object_name || objectName(object)),meta('calendar',checkDate(check) || 'Дата не задана'));
    tile.append(heading,sub);
    if (upcoming && (check.contractor_name || check.organization_name)) tile.append(meta('clock',check.contractor_name || check.organization_name));
    return tile;
  }
  function segmented(value, onChange) {
    const s=el('div','i-segment'); s.setAttribute('role','group'); s.setAttribute('aria-label','Период проверок');
    for (const [k,v] of [['recent','Последние'],['planned','Предстоящие']]) {
      const b=button('','',()=>{
        s.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
        onChange(k);
      });
      b.textContent=v;
      b.setAttribute('aria-pressed',String(k===value));
      s.append(b);
    }
    return s;
  }
  function renderChecks(list, period, max=Infinity) {
    const upcoming=period==='planned';
    list.replaceChildren();
    const source=upcoming?data.upcoming:data.checks;
    for (const check of source.slice(0,max)) list.append(checkTile(check,upcoming));
    if (!source.length) list.append(upcoming?empty('Пока нет планов',role()==='organization'?'Запросите проверку в карточке объекта.':'Здесь появятся назначенные даты.'):empty('Проверок пока нет','Здесь будут результаты проверок ваших объектов.'));
  }
  function showChecks() {
    const body=sheetOpen('Все проверки');
    const list=el('div','i-list'); list.setAttribute('aria-live','polite');
    body.append(segmented(mode,k=>renderChecks(list,k)),list);
    renderChecks(list,mode);
  }
  function showAlerts() {
    const list = sheetOpen('Уведомления');
    const issues = data.objects.filter(o=>objectState(o)[0]==='warn');
    const checks = data.checks.filter(c=>checkState(c,false)[0]==='warn');
    if (issues.length || checks.length) {
      list.append(el('h3','i-sheet-label','Требуют внимания'));
      if (data.onStart && issues.length) list.append(contractorCards(contractorAlerts, issues));
      else issues.forEach(o=>list.append(objectTile(o)));
      checks.forEach(c=>list.append(checkTile(c)));
    }
    if (data.upcoming.length) {
      list.append(el('h3','i-sheet-label','Ближайшие проверки'));
      data.upcoming.forEach(c=>list.append(checkTile(c,true)));
    }
    if (!list.children.length) list.append(empty('Нет новых событий','Здесь появятся замечания и планы проверок.'));
  }
  function paint() {
    data.pending=false;
    if (!data.available || !home || role()!==data.role) return;
    const bar = el('header','i-bar');
    const avatar=button('i-bubble i-avatar','Открыть профиль',()=>navigate('account'));
    const counters=el('div','i-counters');
    const total = data.objects.reduce((acc,o)=>acc+count(o.extinguishers_total),0);
    for(const [a,n,k,label] of [['building',data.objects.length,'objects','Объектов'],['extinguisher',total,'summary','Огнетушителей']]){
      const b=button('i-counter',label+': '+n,()=>navigate(k));
      b.append(icon(a),String(n));
      counters.append(b);
    }
    const alerts=button('i-bubble','Уведомления',showAlerts);alerts.append(icon('bell'));
    bar.append(avatar,counters,alerts);
    const places=section('Объекты',()=>navigate('objects'));
    if (data.onStart) {
      places.append(contractorCards(contractorHome, data.objects.slice(0,3)));
    } else {
      const items=el('div','i-list');
      data.objects.slice(0,3).forEach(o=>items.append(objectTile(o)));
      if (!items.children.length) items.append(empty('Объектов пока нет','Добавьте первый объект и укажите его адрес.'));
      places.append(items);
      const cta=button('i-add','',()=>qs(dashboard,'#addObjectButton').click());
      cta.append('Добавить объект',icon('plus')); places.append(cta);
    }
    const checks=section('Проверки',showChecks);
    const list = el('div','i-list');list.setAttribute('aria-live','polite');
    checks.append(segmented(mode, k=>{mode=k;renderChecks(list,mode,3)}),list);
    renderChecks(list,mode,3);
    home.replaceChildren(bar,places,checks);
    dashboard.classList.add('i-ready');
    dashboard.setAttribute('aria-label','Главная');
    dashboard.removeAttribute('aria-labelledby');
  }
  function queue() {
    if(data.pending) return;
    data.pending=true;
    queueMicrotask(paint);
  }
  function bindViews() {
    const views=window.FireViews;
    if(!views || views.__iDashboard) return;
    views.__iDashboard=true;
    const original={objects:views.objects,inspections:views.inspections,upcoming:views.upcoming};
    views.objects=function(container, options) {
      const result=original.objects.apply(this, arguments);
      if (container !== contractorHome && container !== contractorAlerts && dashboard.contains(container)) {
        data={...fresh(),objects:options.objects||[],role:role(),available:true,
          onObject:options.onOpen,onStart:options.onStart,employee:options.employee};
        queue();
      }
      return result;
    };
    views.inspections=function(container, checks, callback) {
      const result=original.inspections.apply(this,arguments);
      if (dashboard.contains(container)) {
        data.checks=(checks||[]);data.onCheck=callback;queue();
      }
      return result;
    };
    views.upcoming=function(container, checks, callback) {
      const result=original.upcoming.apply(this,arguments);
      if (dashboard.contains(container)) {
        data.upcoming=(checks||[]);data.onPlanned=callback;queue();
      }
      return result;
    };
  }
  function searchable(host, itemSelector, label) {
    if (!host || host.dataset.iSearch) return;
    const field = el('label','i-search');
    const input=el('input'); input.type='search';input.autocomplete='off';
    input.placeholder=label; input.setAttribute('aria-label',label);
    field.append(icon('search'),input);
    const no = empty('Ничего не найдено','Проверьте запрос или очистите строку поиска.');
    no.setAttribute('role','status'); no.hidden=true;field.hidden=true;
    host.before(field,no);host.dataset.iSearch='true';
    function filter() {
      const rows=all(host,itemSelector);
      field.hidden=rows.length<1;
      const text=input.value.trim().toLocaleLowerCase('ru');
      let shown=0;
      for(const row of rows) {
        row.hidden=!!text && !row.textContent.toLocaleLowerCase('ru').includes(text);
        if (!row.hidden)shown++;
      }
      no.hidden=shown>0 || !rows.length;
    }
    input.addEventListener('input',filter);
    new MutationObserver(filter).observe(host,{childList:true});
    filter();
  }
  function wireObjectDock(frame,view,actions) {
    if(!actions) return;
    // Keep the original controls under their permission/visibility parent.
    // Exports and the remediation portal stay in the document flow.
    const buttons=all(actions,':scope > :is(#addExtinguisherButton,#addIssueButton)');
    if(!buttons.length) return;
    const dock=el('div','i-object-dock');
    dock.setAttribute('role','group');
    dock.setAttribute('aria-label','Действия с объектом');
    dock.append(...buttons);
    actions.prepend(dock);

    // Menu labels and actions can wrap at large system text sizes.
    const nav=qs(frame,'.bottom-navigation');
    if(!window.ResizeObserver) return;
    const observer=new ResizeObserver(entries=>{
      for (const {target} of entries) {
        const key=target===dock?'--obj-dock-h':'--obj-nav-h';
        view.style.setProperty(key,target.offsetHeight+'px');
      }
    });
    observer.observe(dock);
    if(nav) observer.observe(nav);
  }
  function wireObjectTabs(frame) {
    const rail=qs(frame,'#objectSummaryScreen .summary-tabs');
    if(!rail) return;
    const tabs=all(rail,'[data-summary-tab]');
    const visible=t=>!t.hidden && !t.classList.contains('is-hidden');
    const edges=()=>{
      const limit=rail.scrollWidth-rail.clientWidth;
      rail.toggleAttribute('data-more-left',rail.scrollLeft>1);
      rail.toggleAttribute('data-more-right',rail.scrollLeft<limit-1);
    };
    // Move only this scroller. scrollIntoView would also move the page.
    const reveal=(animate=false)=>{
      const active=tabs.find(t=>visible(t) && t.classList.contains('is-active'));
      if(!rail.clientWidth || !active) return;
      const limit=Math.max(0,rail.scrollWidth-rail.clientWidth);
      const center=active.offsetLeft+(active.offsetWidth-rail.clientWidth)/2;
      const left=Math.max(0,Math.min(center,limit));
      const smooth=animate && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      rail.scrollTo({left,behavior:smooth?'smooth':'auto'});
      edges();
    };
    rail.setAttribute('aria-orientation','horizontal');
    rail.addEventListener('scroll',edges,{passive:true});
    const syncTabs=()=>{
      for(const b of tabs){
        const selected=b.classList.contains('is-active');
        b.setAttribute('role','tab');b.setAttribute('aria-selected',String(selected));
        b.tabIndex=selected?0:-1;
        b.id='i-tab-'+b.dataset.summaryTab;
        const panel=qs(frame,'[data-summary-panel="'+b.dataset.summaryTab+'"]');
        if(panel){panel.id='i-panel-'+b.dataset.summaryTab; panel.setAttribute('role','tabpanel');panel.setAttribute('aria-labelledby',b.id);b.setAttribute('aria-controls',panel.id)}
      }
      reveal(true);
    };
    syncTabs();
    const observer=new MutationObserver(syncTabs);
    for(const tab of tabs) {
      observer.observe(tab,{attributes:true,attributeFilter:['class','hidden']});
      tab.addEventListener('keydown',e=>{
        if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
        e.preventDefault();
        const choices=tabs.filter(visible);
        let i=choices.indexOf(tab)+(e.key==='ArrowRight'?1:-1);
        if(e.key==='Home')i=0;
        if(e.key==='End')i=choices.length-1;
        const next=choices[(i+choices.length)%choices.length];
        next.click();next.focus({preventScroll:true});
      });
    }
    // A re-selected tab need not have a class change. The runtime keeps all
    // click actions; keyboard focus must stay inside the visible part too.
    rail.addEventListener('click',e=>{
      if(e.target.closest('[data-summary-tab]')) reveal(true);
    });
    rail.addEventListener('focusin',e=>{
      if(e.target.matches('[role="tab"]:focus-visible')) reveal(true);
    });
    if(window.ResizeObserver) new ResizeObserver(()=>reveal()).observe(rail);
    else window.addEventListener('resize',()=>reveal());

    // Touch, stylus and trackpad keep native momentum. On desktop, dragging
    // with the primary mouse button pans without selecting a different tab.
    let drag=null, ignoreClick=false;
    rail.addEventListener('pointerdown',e=>{
      ignoreClick=false;
      if(e.pointerType!=='mouse'||e.button!==0||rail.scrollWidth<=rail.clientWidth)return;
      drag={id:e.pointerId,x:e.clientX,at:rail.scrollLeft};
    });
    rail.addEventListener('pointermove',e=>{
      if(drag?.id!==e.pointerId||!(e.buttons&1))return;
      const dx=drag.x-e.clientX;
      if(!ignoreClick){
        if(Math.abs(dx)<6)return;
        rail.setPointerCapture(e.pointerId);
        rail.setAttribute('data-dragging','');
        ignoreClick=true;
      }
      rail.scrollLeft=drag.at+dx;
    });
    const finish=e=>{
      if(drag?.id!==e.pointerId)return;
      drag=null;rail.removeAttribute('data-dragging');
    };
    for(const type of ['pointerup','pointercancel','lostpointercapture'])rail.addEventListener(type,finish);
    rail.addEventListener('click',e=>{
      if(ignoreClick&&e.detail){e.preventDefault();e.stopImmediatePropagation();ignoreClick=false;}
    },true);
  }
  function init() {
    if (home) return;
    frame=qs(document,'.phone-frame');dashboard=qs(document,'#dashboardScreen');
    if(!frame || !dashboard) return;
    data=fresh();home=el('div','i-home');dashboard.prepend(home);
    bindViews();
    window.addEventListener('fire:auth-changed',()=>{
      dismiss();
      data=fresh(); mode='recent';home.replaceChildren();
      dashboard.classList.remove('i-ready');
      all(frame,'.i-search input').forEach(input=>{input.value='';input.dispatchEvent(new Event('input'))});
    });
    searchable(qs(frame,'[data-organization-objects]'),'.object-list-card','Название или адрес');
    const contractorTitle=qs(frame,'#contractorObjectSelectTitle');
    const contractorHeading=qs(frame,'#contractorObjectSelectScreen .inspection-select-content > h2');
    if (contractorTitle) contractorTitle.textContent='Объекты';
    if (contractorHeading) contractorHeading.textContent='Объекты на обслуживании';
    searchable(qs(frame,'#contractorObjectSelectScreen .contractor-objects-list'),'.contractor-object-card','Объект, адрес или заказчик');
    all(frame,'.flow-icon-button[aria-label="Назад"]').forEach(btn=>btn.replaceChildren(icon('back')));
    wireObjectTabs(frame);
    // Keep contextual actions within reach even if the object contains hundreds of entries.
    const objectView=qs(frame,'#objectSummaryScreen');
    const objectPanels=qs(objectView,'[data-summary-panel]');
    const objectActions=qs(objectView,'.summary-actions');
    wireObjectDock(frame,objectView,objectActions);
    // Keep the controller's actual buttons, disabled state and permission checks.
    // Once the contractor is known, put the two utilities after the main actions
    // in the keyboard order as well as visually.
    const arrangeExports=()=>{
      if(frame.dataset.workspaceRole!=='contractor'||!objectActions) return;
      const exports=all(objectActions,'#downloadObjectExcelButton, #downloadObjectPdfButton');
      if(!exports.length || exports.every(b=>b.hasAttribute('data-ca-download'))) return;
      for(const b of exports) {
        b.dataset.caDownload='';
        b.prepend(icon('download'));
        objectActions.append(b);
      }
    };
    new MutationObserver(arrangeExports).observe(frame,{attributes:true,attributeFilter:['data-workspace-role']});
    arrangeExports();
    const alignObject=()=>{
      const identity=qs(objectView,'.object-page-identity');
      if(identity && identity.previousElementSibling!==qs(objectView,'.flow-topbar')) qs(objectView,'.flow-topbar').after(identity);
      if (objectActions && objectActions.nextElementSibling!==objectPanels) objectPanels.before(objectActions);
    };
    new MutationObserver(alignObject).observe(objectView,{childList:true});
    alignObject();
    const availableChecks=qs(objectView,'[data-summary-panel="checks"]');
    new MutationObserver(()=>{
      for(const check of all(availableChecks,'.check-status')) {
        const late=check.textContent.trim()==='Просрочена';
        check.classList.toggle('i-overdue',late);
        if(late) {
          check.closest('button').classList.add('i-awaiting-report');
        }
      }
    }).observe(availableChecks,{childList:true});
    const wizard=qs(frame,'#objectFlow');
    const fields=all(wizard,'[data-object-step="1"] input');
    fields.forEach((f,i)=>{
      const label=el('label','i-static-label',i===0?'Название объекта':'Адрес');
      f.before(label);label.append(f);
      f.placeholder=i===0?'Например, Склад № 2':'Улица, дом';
    });
    fields[0].required=true;
    fields[0].addEventListener('input',()=>{fields[0].setCustomValidity('');fields[0].removeAttribute('aria-invalid')});
    const stepOne=qs(wizard,'[data-object-step="1"] [data-object-next]');
    stepOne.addEventListener('click',event=>{
      if(!fields[0].value.trim()){
        event.stopImmediatePropagation();
        fields[0].setCustomValidity('Укажите название объекта');
        fields[0].setAttribute('aria-invalid','true');
        fields[0].reportValidity();
      }
    },true);
    const stepTwo=qs(wizard,'[data-object-step="2"]');
    qs(stepTwo,'.object-empty h3').textContent='Добавьте первое помещение';
    qs(stepTwo,'.object-empty p').textContent='Укажите, где стоят огнетушители и сколько их в каждом месте.';
    // Both legacy controls led to the very same action for an empty list.
    const next=qs(stepTwo,'[data-object-next]'),firstAdd=qs(stepTwo,'[data-add-room]');
    const updateRooms=()=>{
      const count=all(wizard,'.room-block').length;
      qs(stepTwo,'.object-empty h3').textContent=count?'Помещений: '+count:'Добавьте первое помещение';
      qs(stepTwo,'.object-empty p').textContent=count?'Можно вернуться к списку или добавить ещё одно помещение.':'Укажите, где стоят огнетушители и сколько их в каждом месте.';
      next.textContent=count?'К списку помещений':'Добавить помещение';
      firstAdd.hidden=!count;
      all(wizard,'[data-room-name]').forEach(i=>i.placeholder='Название помещения');
    };
    new MutationObserver(updateRooms).observe(qs(wizard,'#roomsList'),{childList:true});
    updateRooms();
    const wizardHeader=qs(wizard,'.flow-topbar');
    const progress=el('div','i-flow-progress');progress.setAttribute('aria-hidden','true');
    progress.append(el('span'));wizardHeader.after(progress);
    const stepUpdate=()=>{
      const n=Number(qs(wizard,'[data-object-step].is-active')?.dataset.objectStep||1);
      progress.style.setProperty('--step',n);
    };
    const stepWatcher=new MutationObserver(stepUpdate);
    for(const s of all(wizard,'[data-object-step]'))stepWatcher.observe(s,{attributes:true,attributeFilter:['class']});
    stepUpdate();
    const active = () => qs(frame,':scope > section.is-active');
    let screen = active();
    const route = () => {
      const next = active();
      if (screen===next) return;
      screen=next;
      dismiss();
      if(!next){ data=fresh(); mode='recent';home.replaceChildren();dashboard.classList.remove('i-ready');return; }
      if(next.matches('#objectsScreen, #contractorObjectSelectScreen')) {
        const input=qs(next,'.i-search input');
        if(input){input.value='';input.dispatchEvent(new Event('input'))}
      }
      next.tabIndex=-1;
      next.focus({preventScroll:true});
    };
    const observer=new MutationObserver(route);
    all(frame,':scope > section').forEach(s=>observer.observe(s,{attributes:true,attributeFilter:['class']}));
    const structure=qs(frame,'[data-summary-panel="structure"]');
    if(structure) new MutationObserver(()=>{
      if(frame.dataset.workspaceRole==='contractor') {
        const label=qs(structure,'.structure-stats > div:nth-child(2) > span');
        if(label?.textContent==='Огнетуш.') label.textContent='Огнетушители';
      }
      const host=qs(structure,'.extinguisher-table');
      if(host && host.children.length>5) searchable(host,'.extinguisher-line','Фильтр по марке или месту');
    }).observe(structure,{childList:true});
  }
  window.addEventListener('fire:runtime-ready',init,{once:true});
  if(window.FireNavigation) init();
})();
