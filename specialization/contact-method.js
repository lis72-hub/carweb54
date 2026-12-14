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
    if (consent.checked) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    document.querySelector(`[data-target="${panel.id}"]`).click();
    consent.focus();
    consent.reportValidity();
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
