function words(id, value) {
  const target = document.getElementById(id);
  value.split(' ').forEach((word, index) => {
    const container = document.createElement('span');
    container.className = 'word';
    const inner = document.createElement('span');
    inner.textContent = word;
    inner.style.setProperty('--i', index);
    container.append(inner);
    target.append(container, ' ');
  });
}
words('heading', 'Deep Work in a Distracted World');
words('description', 'Cut through the noise, reclaim your attention, and do work that truly matters.');
const form = document.getElementById('waitlist');
form.addEventListener('submit', event => {
  event.preventDefault();
  const email = document.getElementById('email');
  const message = document.getElementById('form-message');
  if (!email.checkValidity()) {
    message.textContent = 'Please enter a valid email address.';
    email.focus();
    return;
  }
  message.textContent = 'Thanks for your interest. This preview does not store email addresses.';
  form.reset();
});

// Shared colour preference; neither engine needs to restart.
(() => {
  const $ = id => document.getElementById(id);
  const mode = $('fluid-color-toggle'), panel = $('fluid-picker'), open = $('fluid-picker-open');
  const native = $('fluid-native'), hex = $('fluid-hex'), rgb = $('fluid-rgb');
  const sliders = ['fluid-hue','fluid-sat','fluid-light'].map($);
  const root = document.documentElement;
  const defaultColour = '#a855ff';
  let colour = defaultColour;
  try {
    const saved = localStorage.getItem('flowstate.fluidColor');
    if (['multi','single','manual'].includes(saved)) mode.value = saved;
    const custom = localStorage.getItem('flowstate.customColour');
    if (/^#[0-9a-f]{6}$/i.test(custom || '')) colour = custom;
  } catch (_) {}
  const save = (key, value) => { try { localStorage.setItem(key,value); } catch (_) {} };
  const channels = value => [1,3,5].map(i => parseInt(value.slice(i,i+2),16));
  const toHex = values => '#' + values.map(v => Math.round(v).toString(16).padStart(2,'0')).join('');
  function toHsl(values) {
    const [r,g,b] = values.map(v=>v/255), max=Math.max(r,g,b), min=Math.min(r,g,b), d=max-min, l=(max+min)/2;
    let h=0;
    if(d) h=60*(max===r ? ((g-b)/d+6)%6 : max===g ? (b-r)/d+2 : (r-g)/d+4);
    return [Math.round(h)%360,Math.round(d ? d/(1-Math.abs(2*l-1))*100 : 0),Math.round(l*100)];
  }
  function fromHsl(h,s,l) {
    s/=100; l/=100;
    const a=s*Math.min(l,1-l);
    const f=n=>{const k=(n+h/30)%12;return 255*(l-a*Math.max(-1,Math.min(k-3,9-k,1)));};
    return toHex([f(0),f(8),f(4)]);
  }
  function applyColour(value, syncSliders=true) {
    colour=value.toLowerCase(); root.dataset.fluidCustomColour=colour;
    native.value=hex.value=colour; rgb.value=channels(colour).join(', ');
    if(syncSliders) toHsl(channels(colour)).forEach((v,i)=>sliders[i].value=v);
    const [h,s,l] = sliders.map(x=>Number(x.value));
    panel.style.setProperty('--picker-colour',colour);
    sliders[0].style.setProperty('--slider-track',`linear-gradient(to right, ${[0,60,120,180,240,300,360].map(v=>`hsl(${v}, 100%, 50%)`).join(', ')})`);
    sliders[1].style.setProperty('--slider-track',`linear-gradient(to right, hsl(${h}, 0%, ${l}%), hsl(${h}, 100%, ${l}%))`);
    sliders[2].style.setProperty('--slider-track',`linear-gradient(to right, #000, hsl(${h}, ${s}%, 50%), #fff)`);
    save('flowstate.customColour',colour);
  }
  function showPanel(show) { panel.hidden=!show; open.setAttribute('aria-expanded',String(show)); }
  function applyMode() {
    root.dataset.fluidColor=mode.value; open.hidden=mode.value!=='manual';
    showPanel(mode.value==='manual'); save('flowstate.fluidColor',mode.value);
  }
  mode.addEventListener('change',applyMode);
  open.addEventListener('click',()=>showPanel(panel.hidden));
  panel.addEventListener('keydown',e=>{if(e.key==='Escape'){showPanel(false);open.focus();}});
  native.addEventListener('input',()=>applyColour(native.value));
  sliders.forEach(slider=>slider.addEventListener('input',()=>applyColour(fromHsl(...sliders.map(x=>Number(x.value))),false)));
  hex.addEventListener('change',()=>{const v=hex.value.trim();applyColour(/^#?[0-9a-f]{6}$/i.test(v)?'#'+v.replace(/^#/,''):colour);});
  rgb.addEventListener('change',()=>{const v=rgb.value.trim().split(/\s*,\s*/);applyColour(v.length===3&&v.every(x=>/^\d{1,3}$/.test(x)&&Number(x)<=255)?toHex(v.map(Number)):colour);});
  ['#ff3344','#ff8800','#ffee00','#33ff77','#00ddff','#3366ff','#a855ff','#ff44bb','#ffffff'].forEach(v=>{
    const b=document.createElement('button');b.type='button';b.style.backgroundColor=v;b.setAttribute('aria-label',v);b.addEventListener('click',()=>applyColour(v));$('fluid-presets').append(b);
  });
  $('fluid-reset').addEventListener('click',()=>applyColour(defaultColour));
  applyColour(colour);applyMode();
  showPanel(false);
})();
