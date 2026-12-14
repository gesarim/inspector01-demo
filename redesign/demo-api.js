/*
 * Inspector 01 — isolated visual test harness. Do not copy this adapter into production.
 * No relay, cookies, live accounts, network fallback or password persistence.
 * Sample records live in memory. sessionStorage holds the demo role only.
 */
(() => {
  'use strict';
  const base = new URL('.',document.baseURI);
  const api = new URL('api/',base).pathname;
  const sessionKey = 'i01.preview.role.v1:' + base.pathname;
  const roles = ['organization','contractor','employee','inspector'];
  let role = '', pendingRole = 'organization', email = '';
  try { const saved = sessionStorage.getItem(sessionKey); if (roles.includes(saved)) role = saved; } catch {}
  function setRole(next) {
    role = roles.includes(next) ? next : '';
    try { role ? sessionStorage.setItem(sessionKey,role) : sessionStorage.removeItem(sessionKey); } catch {}
  }
  const time = (days=0) => new Date(Date.now()+days*86400000).toISOString().slice(0,19).replace('T',' ');
  const today = days=>time(days).slice(0,10);
  let seq = 800;
  const next=()=>++seq;
  const files = new Map(), rows = [], checks = [], plans = [], queues = [], issues = [];
  const org = {id:1,name:'Городские объекты',email:'office@example.test'};
  const contractor={id:2,name:'Сервис 01',email:'service@example.test'};
  const team=[{id:3,full_name:'Алексей Новиков',email:'employee@example.test'}];
  const staff=[{id:4,full_name:'Антон Смирнов',phone:'',login:'demo-04',active:true}];
  const assignments=[], diplomas=[], invitations=[], docs=[], notifications=[], events=[], partners=[], tasks=[];
  const access=[], remarks=[], messages = [];
  const fileFor = id=>files.get(Number(id));
  const failed=(status,message)=> { const err = new Error(message);err.status=status;throw err; };
  const requireRecord=(rows,id)=>rows.find(r=>r.id===Number(id))||failed(404,'Запись не найдена в демоверсии.');
  function writeEvent(obj,x,title,details={}) {
    obj.extinguisherEvents.unshift({id:next(),extinguisher_id:x.id,title,event_type:'updated',details,created_at:time()});
  }
  function user() {
    const firm = role==='organization'?org:contractor;
    return {id:role==='employee'?4:firm.id,fullName:role==='employee'?'Антон Смирнов':'Денис Крылов',email:role==='employee'?null:firm.email,companyName:firm.name,organization_name:firm.name,role:role==='employee'?'contractor':role,accountKind:role==='employee'?'employee':'owner',passwordChangedAt:time(-3)};
  }
  function room(d) {
    return {id:+d.id||next(),clientKey:d.clientKey,name:d.name||'Помещение',floor_name:d.floorName||'1',building_name:d.buildingName||'',fire_zone:d.fireZone||''};
  }
  function makeObject(name,address,id=next()) {
    const o={id,name,address,contractor_name:contractor.name,organization_name:org.name,rooms:[],extinguishers:[],extinguisherEvents:[],draft:null};
    rows.push(o);return o;
  }
  function attach(item,r) {
    item.room_id=r?.id||null;
    item.room_name=r?.name||'';
    item.place=item.room_name;item.floor_name=r?.floor_name||'';item.fire_zone=r?.fire_zone||'';
    item.exact_place=item.exact_place||'';item.building_name=r?.building_name||'';
  }
  function updateFields(item,patch){
    for(const [k,v] of Object.entries(patch)){
      if(!/^[A-Za-z][A-Za-z0-9_]*$/.test(k)||['id','objectId','object_id','roomClientKey','constructor','prototype'].includes(k))continue;
      item[k]=v;
      item[k.replace(/[A-Z]/g,ch=>'_'+ch.toLowerCase())]=v;
    }
    if(patch.number) item.assigned_number=item.number=patch.number;
    if(patch.assignedNumber) item.assigned_number=item.number=patch.assignedNumber;
  }
  function addEquipment(o,r,patch={}){
    const num=String(o.extinguishers.length+1).padStart(3,'0');
    const x={id:next(),object_id:o.id,status:'ok',name:'ОП-4',number:num,assigned_number:num,photos:[]};
    attach(x,r);updateFields(x,patch);o.extinguishers.push(x);return x;
  }
  function addIssue(o,x,b) {
    const issue={id:next(),object_id:o.id,object_name:o.name,extinguisher_id:x?.id,status:'open',title:b.title,comment:b.comment||'',created_at:time(),photo_file_id:b.photoFileId||null};
    issues.unshift(issue);
    if(x){x.status='needs_check';x.latest_issue_title=issue.title;writeEvent(o,x,issue.title,{title:issue.title});}
    return issue;
  }
  function inspection(o,type,status,date,items) {
    const record={id:next(),organization_name:org.name,contractor_name:contractor.name,object_id:o.id,object_name:o.name,employee_name:staff[0].full_name,status,inspection_type:type,title:type+' проверка',created_at:date,planned_at:date,completed_at:status==='completed'?date:null,items:items||o.extinguishers.map(x=>({...x,result:x.status==='ok'?'В норме':'Требуется проверка',work_types:['Визуальный осмотр'],checked:status==='completed'}))};
    checks.push(record);return record;
  }
  function summarize(o) {
    const active=issues.filter(x=>x.object_id===o.id&&x.status==='open');
    const devices=o.extinguishers;
    return {id:o.id,name:o.name,address:o.address,organization_name:o.organization_name,contractor_name:o.contractor_name,extinguishers_total:devices.length,rooms_total:o.rooms.length,needs_check_total:devices.filter(x=>x.status==='needs_check').length,broken_total:devices.filter(x=>x.status==='broken').length,open_issues:active.length,latest_issue_title:active[0]?.title||'',last_check_at:checks.find(x=>x.object_id===o.id&&x.status==='completed')?.completed_at||null};
  }
  function detail(o) {
    const object=summarize(o);
    return {object,rooms:o.rooms.map(r=>({...r,extinguishers_count:o.extinguishers.filter(x=>x.room_id===r.id).length})),metrics:{rooms:o.rooms.length,total:o.extinguishers.length,ok:o.extinguishers.filter(x=>x.status==='ok').length,open_issues:object.open_issues},extinguishers:o.extinguishers,issues:issues.filter(x=>x.object_id===o.id&&x.status==='open'),inspections:checks.filter(x=>x.object_id===o.id),extinguisherEvents:o.extinguisherEvents,draft:o.draft,employees:staff};
  }
  function assign(o,x){
    const rec={id:next(),object_id:o.id,object_name:o.name,contractor_user_id:contractor.id,employee_id:x.id,full_name:x.full_name,assigned_at:time(-14)};
    assignments.push(rec);events.push({...rec,created_at:time(-14),event_type:'assigned'});return rec;
  }
  for(const [id,title,addr,total] of [[1,'Эко Тайм','Лесная улица, 18',24],[2,'Трио Бэкс','Проспект Мира, 12',12]]){
    const o=makeObject(title,addr,id);
    o.rooms=['Торговый зал','Офис','Склад'].map((name,i)=>room({name,floorName:i===1?'2':'1',fireZone:['У входа','Коридор','У ворот'][i]}));
    const points=[
      ['У входа','Рядом с кассой','Стойка информации','Колонна 2','Проход к кафе','Секция 4','У эскалатора','У выхода'],
      ['У ресепшена','Лестничная площадка','Переговорная','У лифта','Слева от кухни','Холл','Серверная','Приёмная'],
      ['У ворот','Зона приёмки','Ряд 3','Зона отгрузки','Ряд 5','У стеллажа 7','Зона упаковки','Рядом с рампой']
    ];
    for(let i=0;i<total;i++) {
      const x=addEquipment(o,o.rooms[Math.floor(i/(total/3))],{factoryNumber:'Т-'+id+String(500+i),typeMark:i%3===2?'ОУ-3':'ОП-4',name:i%3===2?'ОУ-3':'ОП-4',manufactureDate:today(-448),placementDate:today(-336),nextRechargeDate:today(77+i),responsiblePerson:'Алексей Новиков',serviceLife:'10 лет'});
      x.exact_place=points[Math.floor(i/(total/3))][i%(total/3)];
      if(id===2&&i===0) addIssue(o,x,{title:'Нужна повторная проверка',comment:'Сверить маркировку с учётной карточкой.'});
    }
    assign(o,staff[0]);
    plans.push({id:next(),object_id:o.id,object_name:o.name,contractor_name:contractor.name,organization_name:org.name,preferred_date:today(7*id)});
  }
  inspection(rows[0],'Ежеквартальная','in_progress',time());
  rows[0].draft={
    employeeName:staff[0].full_name, inspectionType:'Ежеквартальная',
    comment:'Черновик демо-проверки. Проверку можно продолжить.',
    items: rows[0].extinguishers.map((x, i)=>({
      id:x.id, roomId:x.room_id, number:x.number, assignedNumber:x.assigned_number,
      name:x.name,typeMark:x.type_mark,place:x.room_name,exactPlace:x.exact_place,
      factoryNumber:x.factory_number,manufacturer:x.manufacturer,placementDate:x.placement_date,
      manufactureDate:x.manufacture_date,nextRechargeDate:x.next_recharge_date,
      serviceLife:x.service_life,responsiblePerson:x.responsible_person,
      checked:i===0,workTypes:i===0?['Технический осмотр снаружи']:[],
      result:i===0?'Годный к эксплуатации':''
    }))
  };

  inspection(rows[1],'Ежегодная','overdue',time(-5));
  inspection(rows[0],'Ежеквартальная','completed',time(-32));
  inspection(rows[1],'Ежеквартальная','completed',time(-90));
  // Fictional fixtures for the year overview; never copied to Laravel.
  const monthDate=(offset)=>{
    const d=new Date(); d.setUTCDate(1); d.setUTCMonth(d.getUTCMonth()+offset);
    return d.toISOString().slice(0,10);
  };
  inspection(rows[0],'Ежегодная','scheduled',monthDate(1)+' 10:00:00');
  inspection(rows[0],'Пятилетняя','scheduled',monthDate(1)+' 10:00:00');
  Object.assign(rows[0].extinguishers[0],{next_recharge_date:monthDate(1)});
  Object.assign(rows[0].extinguishers[1],{next_recharge_date:monthDate(0)});
  Object.assign(rows[0].extinguishers[2],{manufacture_date:monthDate(-118),service_life:'10 лет'});
  Object.assign(rows[0].extinguishers[3],{next_recharge_date:monthDate(1)});
  const sampleRemark={
    id:next(),object_id:rows[0].id,object_name:rows[0].name,login:'Демо-инспектор',
    inspection_id:checks.find(c=>c.object_id===rows[0].id&&c.status==='completed')?.id??null,
    organization_unread:true,inspector_unread:false,revoked_at:null,updated_at:time(-3)
  };
  remarks.push(sampleRemark);
  messages.push({id:next(),remark_id:sampleRemark.id,sender:'inspector',body:'На складе плохо видна маркировка огнетушителя у ворот. Проверьте наклейку и обновите её при необходимости.',file_name:null,created_at:time(-3)});
  const scope='inspector-preview-only';
  const qrTarget=(o,x)=>({id:x.id,objectId:o.id,objectName:o.name,extinguisherId:x.id,number:String(x.number),name:x.name,url:new URL('?qr='+x.id.toString(16).padStart(32,'0'),base).href});
  function fileMetadata(b) {
    if(!b.file?.name)failed(422,'Выберите локальный файл.');
    const id=next(), file=b.file, meta={id,file_id:id,object_id:Number(b.objectId)||null,object_name:rows.find(o=>o.id===Number(b.objectId))?.name||'',name:b.displayName||file.name,size_bytes:file.size,mime_type:file.type,created_at:time()};
    files.set(id,{...meta,file,url:URL.createObjectURL(file)});return meta;
  }
  function auth(p,b){
    if(p==='/auth/me.php')return ['organization','contractor','employee'].includes(role)?{user:user()}:failed(401,'Выберите тестовый кабинет.');
    if(p==='/auth/logout.php'||p==='/inspector/logout'){setRole('');return {};}
    if(p==='/auth/request-code.php') { pendingRole = b.role;return {}; }
    if(p==='/auth/verify-code.php') {if(b.code!=='123456')failed(422,'Используйте код демоверсии: 123456.');return {};}
    if(p==='/auth/password/request'||p==='/auth/password/reset')return {};
    if(p==='/auth/employee-login.php')setRole('employee');
    else if(p==='/auth/registration')setRole(pendingRole);
    else if(p==='/auth/login'||p==='/auth/demo-login.php')setRole(b.role);
    else if(p==='/inspector/login')setRole('inspector');
    else failed(422,'Этот вход недоступен в демоверсии.');
    return {user:user()};
  }
  function account(o){
    const objects=rows.map(summarize);
    return {organization:org,contractor,objects,members:team,documents:docs,notifications,clients:[{...org,status:'active',objects}],contractors:[{...contractor,status:'active',contractor_user_id:contractor.id,objects},...partners],contractorEmployees:assignments.filter(x=>!x.revoked_at).map(x=>({...x,id:x.employee_id})),employees:staff};
  }
  function apiRoute(p,q,m,b){
    if(p==='/csrf')return {token:'preview'};
    if(p.startsWith('/auth/')||['/inspector/login','/inspector/logout'].includes(p))return auth(p,b);
    if(!role||p==='/inspector/workspace'&&role!=='inspector')failed(401,'Сначала выберите кабинет.');
    const id=+q.get('id'),objects=rows.map(summarize),get=i=>requireRecord(rows,i);
    let match;
    if(/^\/(organization|contractor)\/(dashboard|summary)\.php$/.test(p)){
      return {objects,checks,upcoming:plans,issues:issues.filter(x=>x.status==='open'),metrics:{objects:objects.length,rooms:rows.reduce((n,o)=>n+o.rooms.length,0),total:objects.reduce((n,o)=>n+o.extinguishers_total,0),open_issues:issues.filter(x=>x.status==='open').length}};
    }
    if(/^\/(organization|contractor)\/account\.php$/.test(p))return account();
    if(/^\/(organization|contractor)\/objects\.php$/.test(p)){
      if(m==='GET')return {objects};
      const requests=(b.rooms||[]).reduce((n,r)=>n+Number(r.extinguisherCount||0),0);
      if(!Number.isFinite(requests)||requests>300)failed(422,'В демоверсии можно добавить до 300 огнетушителей за раз.');
      const o=makeObject(b.name,b.address);
      for(const row of b.rooms||[]){
        const r=room(row);o.rooms.push(r);
        for(let i=0;i<Math.min(300,row.extinguisherCount||0);i++)addEquipment(o,r);
      }
      return {id:o.id,object:summarize(o)};
    }
    if(/^\/(organization|contractor)\/object\.php$/.test(p)){
      const o=get(id);
      if(m==='DELETE'){
        rows.splice(rows.indexOf(o),1);
        for(const list of [checks,plans,issues,assignments])for(let i=list.length-1;i>=0;i--)if(list[i].object_id===id)list.splice(i,1);
        return {};
      }
      if(m!=='GET'){
        o.name=b.name;o.address=b.address;o.rooms=b.rooms.map(room);
        for(const record of [...checks,...issues,...plans,...assignments])if(record.object_id===id)record.object_name=o.name;
        for(const x of b.extinguishers||[]){
          const item=requireRecord(o.extinguishers,x.id);updateFields(item,x);attach(item,o.rooms.find(y=>y.clientKey===x.roomClientKey));
        }
      }
      return detail(o);
    }
    if(/^\/(organization|contractor)\/extinguishers\.php$/.test(p)){
      const o=get(b.objectId),x=addEquipment(o,o.rooms.find(r=>r.id===+b.roomId),b);return {id:x.id};
    }
    if((match=p.match(/^\/(organization|contractor)\/objects\/(\d+)\/extinguishers\/(\d+)$/))){
      const o=get(match[2]),x=requireRecord(o.extinguishers,match[3]);updateFields(x,b);writeEvent(o,x,'Обновлена карточка',b);return x;
    }
    if(/^\/(organization|contractor)\/issues\.php$/.test(p)){
      const o=get(b.objectId);return addIssue(o,o.extinguishers.find(x=>x.id===+b.extinguisherId),b);
    }
    if(p==='/organization/inspection-requests.php'){
      const o=get(b.objectId);plans.unshift({id:next(),object_id:o.id,object_name:o.name,contractor_name:contractor.name,organization_name:org.name,preferred_date:today(1)});return {};
    }
    if(p==='/contractor/inspection-draft.php'){get(b.objectId).draft=b;return {};}
    if(p==='/contractor/inspections.php'){
      const o=get(b.objectId);o.draft=null;
      const rec=inspection(o,b.inspectionType,'completed',time(),b.items);rec.comment=b.comment;rec.summary_comment=b.comment;rec.employee_name=b.employeeName;
      checks.unshift(checks.pop());return rec;
    }
    if(p==='/account/settings/email/request'){email=b.email;return {};}
    if(p==='/account/settings/email/confirm'){if(b.code!=='123456')failed(422,'Код демоверсии: 123456.');(role==='organization'?org:contractor).email=email;return {email};}
    if(p==='/account/settings/support')return {preview:true};
    if(p==='/account/documents')return {documents:docs};
    if(p==='/organization/employees.php'){
      if(m==='DELETE'){team.splice(team.indexOf(requireRecord(team,id)),1);return {};}
      const person={id:next(),full_name:b.fullName,email:b.email};team.push(person);return person;
    }
    if(p==='/organization/contractor-invites.php'){partners.push({id:next(),name:b.name,email:b.email,status:'invited',objects:objects.filter(o=>b.objectIds?.map(Number).includes(o.id))});return {};}
    if(p==='/contractor/invitations')return {invitations};
    if(p==='/contractor/invitations/accept')return {preview:true};
    if(p==='/contractor/nchs-notification'){const meta=fileMetadata(b);notifications.push({...meta,contractor_user_id:2});return meta;}
    if(p==='/files.php'){
      if(m==='DELETE'){
        if(fileFor(id)){URL.revokeObjectURL(fileFor(id).url);files.delete(id);}
        const i=docs.findIndex(d=>d.id===id);if(i>=0)docs.splice(i,1);return {};
      }
      if(m==='POST'){const meta=fileMetadata(b);if(b.kind!=='photo')docs.push(meta);return meta;}
      if(fileFor(id))return new Response(fileFor(id).file);failed(404,'Локальный файл недоступен.');
    }
    if((match=p.match(/^\/objects\/(\d+)\/employees$/))){
      return {journal:[],assignments:assignments.filter(r=>r.object_id===+match[1]),diplomas,history:events.filter(r=>r.object_id===+match[1])};
    }
    if(p==='/contractor/employees'){
      if(m==='GET')return {employees:staff,assignments,events,diplomas};
      const rec={id:next(),active:true,full_name:b.fullName,phone:b.phone,login:'demo-'+staff.length};staff.push(rec);return {login:rec.login,password:'preview-only'};
    }
    if((match=p.match(/^\/contractor\/employees\/(\d+)(.*)$/))){
      const person=requireRecord(staff,match[1]), action=match[2];
      if(!action) {if('active'in b)person.active=b.active;if(b.fullName)person.full_name=b.fullName;if('phone'in b)person.phone=b.phone;return person;}
      if(action==='/password')return {login:person.login,password:'preview-only'};
      if(action==='/diplomas'){const meta=fileMetadata(b);diplomas.push({...meta,employee_id:person.id});return meta;}
      if(action==='/assignments')return assign(get(b.objectId),person);
      if(action.endsWith('/revoke')){
        const assignment=requireRecord(assignments,action.split('/')[2]);
        assignment.revoked_at=time();events.push({...assignment,id:next(),event_type:'revoked',created_at:time()});return {};
      }
    }
    if((match=p.match(/^\/extinguishers\/(\d+)\/qr$/))){
      const o=rows.find(o=>o.extinguishers.some(x=>x.id===+match[1]));if(!o)failed(404,'Карточка не найдена');
      return {qr:qrTarget(o,requireRecord(o.extinguishers,match[1]))};
    }
    if((match=p.match(/^\/objects\/(\d+)\/qr-labels$/))){
      const o=get(match[1]);return {labels:o.extinguishers.filter(x=>b.ids.includes(x.id)).map(x=>qrTarget(o,x))};
    }
    if(p.startsWith('/qr/')){
      const xid=parseInt(p.slice(4),16),o=rows.find(o=>o.extinguishers.some(x=>x.id===xid));
      if(!o)failed(404,'Это не QR-код демообъекта.');
      return qrTarget(o,requireRecord(o.extinguishers,xid));
    }
    if((match=p.match(/^\/objects\/(\d+)\/remediation(\/complete)?$/))){
      const o=get(match[1]);
      if(m==='GET')return {items:o.extinguishers.filter(x=>x.status!=='ok').map(x=>({...x,...tasks.find(t=>t.id===x.id)}))};
      for(const v of b.items||[]){
        const x=requireRecord(o.extinguishers,v.id),done=!!match[2]||v.replaceNow;
        if(!done)tasks.push({id:x.id,task_id:next(),service_action:v.action});
        else {x.status='ok';x.latest_issue_title='';}
        for(const i of issues.filter(i=>i.extinguisher_id===x.id)) {if(done)i.status='resolved';else i.service_action=v.action;}
      }
      return {};
    }
    if(p==='/organization/inspector/scope')return {scope};
    if(p==='/organization/inspector/remarks')return {scope,remarks:remarks.filter(r=>r.object_id===+q.get('object'))};
    if(p==='/organization/inspector/accesses'){
      if(m==='GET')return {scope,objects,accesses:access};
      const id=next(),o=get(b.objectId), item={id,object_id:o.id,object_name:o.name,email:b.email,login:'demo-'+id,password:'preview-only',url:new URL('inspector',base).href,created_at:time(),expires_at:time(1)};
      access.unshift(item);return item;
    }
    if((match=p.match(/^\/organization\/inspector\/accesses\/(\d+)(.*)$/))){
      const a=requireRecord(access,match[1]);if(m==='DELETE')a.revoked_at=time();if(match[2]==='/resend')failed(422,'В демоверсии письма не отправляются.');return a;
    }
    if(p==='/inspector/workspace')return {scope,object:objects[0]||{id:0,name:'Нет объектов'},inspections:checks.filter(c=>c.object_id===objects[0]?.id&&c.status==='completed'),remarks,expires_at:time(1)};
    if((match=p.match(/^\/inspector\/reports\/(\d+)$/)))return requireRecord(checks,match[1]);
    if(p==='/inspector/remarks'){
      const remark={id:next(),object_id:objects[0]?.id,object_name:objects[0]?.name||'',inspection_id:b.inspectionId||null,login:'demo-inspector',updated_at:time(),organization_unread:true};remarks.unshift(remark);messages.push({id:next(),remark_id:remark.id,body:b.body,sender:'inspector',created_at:time()});return remark;
    }
    if((match=p.match(/^\/inspector-remarks\/(\d+)(.*)$/))){
      const remark=requireRecord(remarks,match[1]);
      if(match[2]==='/read')remark[role+'_unread']=false;
      else if(m==='POST'){messages.push({id:next(),remark_id:remark.id,body:b.body,sender:role,created_at:time()});remark.updated_at=time();}
      return {remark,messages:messages.filter(r=>r.remark_id===remark.id)};
    }
    failed(404,'Эта операция недоступна в локальном демо.');
  }
  const original=window.fetch.bind(window);
  window.fetch=async (input,options={})=>{
    const url=new URL(typeof input==='string'?input:input.url||input.href,base);
    if(url.origin!==base.origin)throw new TypeError('Внешняя сеть отключена для демоверсии.');
    const method=(options.method||input.method||'GET').toUpperCase();
    if(!url.pathname.startsWith(api)){
      if(method==='GET'&&url.pathname.startsWith(base.pathname)&&/^(build|assets|compatibility)\//.test(url.pathname.slice(base.pathname.length)))return original(input,options);
      throw new TypeError('Демо работает только с локальными данными.');
    }
    options.signal?.throwIfAborted?.();
    try{
      const payload=options.body instanceof FormData?Object.fromEntries(options.body):typeof options.body==='string'?JSON.parse(options.body):{};
      const data=apiRoute(url.pathname.slice(api.length-1),url.searchParams,method,payload);
      return data instanceof Response?data:Response.json(data??{});
    }catch(error){
      return Response.json({error:error.status?error.message:'Здесь доступны только демонстрационные данные.'},{status:error.status||422});
    }
  };
  function bindFile(element){
    const attr=element.tagName==='IMG'?'src':'href',ref=element.getAttribute(attr);if(!ref||!ref.includes('/api/'))return;
    const url=new URL(ref,base);if(url.origin!==base.origin)return;
    const id=url.searchParams.get('id')||url.pathname.match(/\/(\d+)\/?$/)?.[1];
    const record=fileFor(id);if(!record)return;
    if(element.tagName==='IMG'&&!/^image\/(png|jpeg|webp)$/.test(record.mime_type))return;
    element.setAttribute(attr,record.url);
    if(element.tagName==='A')element.setAttribute('download',record.file.name);
  }
  if(typeof MutationObserver!=='undefined'){
    new MutationObserver(list=>{
      for(const mutation of list)for(const node of mutation.addedNodes){
        if(!node.querySelectorAll)continue;
        if(node.matches('a[href],img[src]'))bindFile(node);
        node.querySelectorAll('a[href*="/api/"],img[src*="/api/"]').forEach(bindFile);
      }
    }).observe(document.documentElement,{childList:true,subtree:true});
  }
  window.InspectorPreview=Object.freeze({active:true});
})();
