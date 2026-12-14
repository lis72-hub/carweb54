(() => {
  const input = document.querySelector('input[placeholder^="Телефон, WhatsApp"]');
  if (!input) return;
  const select = document.createElement('select');
  select.className = 'cw-select';
  select.setAttribute('aria-label', 'Способ связи');
  for (const [key, label] of [['tel','Телефон'],['telegram','Telegram']]) select.add(new Option(label,key));
  input.before(select);
  const panel = input.closest('.cw-panel');
  const consent = document.createElement('input');
  consent.type = 'checkbox';
  consent.name = 'personalDataConsent';
  consent.required = true;
  const label = document.createElement('label');
  label.className = 'cw-field-lbl';
  label.style.cssText = 'display:flex;align-items:center;gap:6px;margin-top:8px;cursor:pointer';
  label.append(consent, 'Я согласен на обработку персональных данных в соответствии с Политикой конфиденциальности.');
  panel.append(label);
  document.querySelector('.cw-footer .cw-btn').addEventListener('click', event => {
    event.preventDefault();
    event.stopImmediatePropagation();
    const name = panel.querySelector('input[placeholder="Имя / Компания"]');
    const contact = input.value.trim();
    const valid = mode === 'tel' ? /^7\d{10}$/.test(contact.replace(/\D/g,'')) : /^@?[a-z][a-z0-9_]{4,31}$/i.test(contact);
    const bad = !name.value.trim() ? name : !valid ? input : !consent.checked ? consent : null;
    if (bad) {
      document.querySelector(`[data-target="${panel.id}"]`).click();
      bad.setCustomValidity(bad===name ? 'Введите имя или название компании.' : bad===input ? (mode==='tel' ? 'Введите полный номер телефона.' : 'Введите имя Telegram, например @username.') : 'Подтвердите согласие на обработку данных.');
      bad.focus(); bad.reportValidity(); bad.setCustomValidity(''); return;
    }
    const form=document.createElement('form');
    form.method='post'; form.action='https://formsubmit.co/arni72200@gmail.com'; form.target='_top';
    const add=(key,value)=>{const field=document.createElement('input');field.type='hidden';field.name=key;field.value=value;form.append(field)};
    const title=document.querySelector('.cw-title').textContent.trim();
    add('_subject','CarWeb54: '+title);add('Заявка',title);add('Имя или компания',name.value.trim());add(select.selectedOptions[0].text,contact);
    const choices=Array.from(document.querySelectorAll('.cw-item input:checked'),el=>el.closest('.cw-item').querySelector('.cw-item-left').textContent.trim());
    if(choices.length)add('Выбрано',choices.join('; '));
    document.querySelectorAll('.cw-panel input:not([type=checkbox]):not([type=radio]),.cw-panel textarea,.cw-panel select').forEach((el,i)=>{if(el!==name&&el!==input&&el!==select&&el.value.trim())add(el.labels?.[0]?.textContent.trim()||el.placeholder||el.id||`Поле ${i+1}`,el.value.trim())});
    const total=document.querySelector('.cw-total-row');if(total)add('Итог',total.innerText.trim());
    add('Согласие',label.textContent.trim());document.body.append(form);form.submit();form.remove();
  }, true);
  const drafts = new Map();
  let mode = 'tel';
  function configure() {
    input.type = mode === 'telegram' ? 'text' : mode;
    input.placeholder = {tel:'+7 (999) 123-45-67',telegram:'@username'}[mode];
    input.autocomplete = mode === 'telegram' ? 'off' : mode;
    input.setAttribute('aria-label',select.selectedOptions[0].text);
    input.value = drafts.get(mode) || '';
  }
  configure();
  select.onchange = () => { drafts.set(mode,input.value); mode=select.value; configure(); input.focus(); };
  input.addEventListener('input', () => {
    if (mode !== 'tel') return;
    const raw=input.value, end=input.selectionStart ?? raw.length;
    let digits=raw.replace(/\D/g,''), before=raw.slice(0,end).replace(/\D/g,'').length;
    if(raw.startsWith('+7') || (digits.length===11 && /^[78]/.test(digits))){digits=digits.slice(1);before--}
    digits=digits.slice(0,10);
    const formatted=digits ? '+7 ('+digits.slice(0,3)+(digits.length>3?') '+digits.slice(3,6):'')+(digits.length>6?'-'+digits.slice(6,8):'')+(digits.length>8?'-'+digits.slice(8):'') : '';
    if(formatted!==raw){input.value=formatted;let pos=formatted?4:0;while(before>0 && pos<formatted.length){if(/\d/.test(formatted[pos]))before--;pos++}input.setSelectionRange(pos,pos)}
  });
})();
