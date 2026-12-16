/* Editor for speaker notes. The access token lives only in this page's memory. */
(function () {
  'use strict';
  var token = '';
  var repo = 'zikkkyyyy/pechakucha-zikky-temasek';
  var path = 'speaker-notes-overrides.js';
  var api = 'https://api.github.com/repos/' + repo + '/contents/' + path;
  var changes = window.__NOTE_OVERRIDES__ || Object.create(null);
  window.__NOTE_OVERRIDES__ = changes;
  var source = document.currentScript && document.currentScript.src;
  var generation = 0;
  function own(o,k){return Object.prototype.hasOwnProperty.call(o,k);}
  function value(key,fallback){return own(changes,key)?changes[key]:fallback;}
  function encode(s){var bytes=new TextEncoder().encode(s),bin='';bytes.forEach(function(b){bin+=String.fromCharCode(b);});return btoa(bin);}
  function decode(s){var b=atob(s.replace(/\s/g,'')),bytes=new Uint8Array(b.length);for(var i=0;i<b.length;i++)bytes[i]=b.charCodeAt(i);return new TextDecoder().decode(bytes);}
  function parse(s){var m=/^window\.__NOTE_OVERRIDES__\s*=\s*(\{[\s\S]*\});\s*$/.exec(s);if(!m)throw Error('Notes file has an unexpected format.');var o=JSON.parse(m[1]);if(!o||typeof o!=='object'||Array.isArray(o))throw Error('Notes file is invalid.');return o;}
  function serialize(o){return 'window.__NOTE_OVERRIDES__ = '+JSON.stringify(o,null,2).replace(/</g,'\\u003c').replace(/>/g,'\\u003e').replace(/&/g,'\\u0026')+';\n';}
  async function request(url,method,body,access){var opts={method:method,headers:{'Accept':'application/vnd.github+json','Authorization':'Bearer '+access,'X-GitHub-Api-Version':'2022-11-28'}};if(body){opts.headers['Content-Type']='application/json';opts.body=JSON.stringify(body);}var res=await fetch(url,opts);if(!res.ok){var err=Error('GitHub returned '+res.status+'. Check your connection and repository write access.');err.status=res.status;throw err;}return res.json();}
  function open(key,current,onSaved,doc){
    doc=doc||document;var w=doc.defaultView, original=own(changes,key)?changes[key]:undefined;
    var dialog=doc.createElement('dialog');dialog.style.cssText='width:min(92vw,680px);max-height:88vh;border:1px solid #D3DCEA;border-radius:16px;padding:20px;color:#14233A;font:16px/1.4 -apple-system,BlinkMacSystemFont,Arial,sans-serif;box-shadow:0 12px 45px #14233a55';
    var title=doc.createElement('h2');title.textContent='Edit speaker notes';title.style.cssText='margin:0 0 8px;font-size:22px';dialog.appendChild(title);
    var intro=doc.createElement('p');intro.textContent='Edit this page, then save to GitHub so the notes update on all your devices. The site may take a little time to refresh.';intro.style.margin='0 0 10px';dialog.appendChild(intro);
    var text=doc.createElement('textarea');text.value=current;text.setAttribute('aria-label','Speaker notes');text.style.cssText='box-sizing:border-box;width:100%;height:200px;font:17px/1.45 -apple-system,Arial,sans-serif;padding:10px;border:1px solid #9aaec7;border-radius:10px;resize:vertical';dialog.appendChild(text);
    var label=doc.createElement('label');label.style.cssText='display:block;margin-top:12px;font-weight:600';label.textContent='GitHub access token (only kept until this page closes)';dialog.appendChild(label);
    var input=doc.createElement('input');input.type='password';input.autocomplete='off';input.placeholder=token?'Already entered in this session':'Fine-grained token with repository Contents: read and write';input.style.cssText='box-sizing:border-box;display:block;width:100%;padding:9px;border:1px solid #9aaec7;border-radius:8px;margin:5px 0';label.appendChild(input);
    var help=doc.createElement('a');help.href='https://github.com/settings/personal-access-tokens/new';help.target='_blank';help.rel='noopener noreferrer';help.textContent='Create a GitHub token';help.style.cssText='color:#1f6fc2;font-size:14px';dialog.appendChild(help);
    var hint=doc.createElement('span');hint.textContent=' · Choose this repository and grant Contents: read and write.';hint.style.cssText='font-size:14px';dialog.appendChild(hint);
    var status=doc.createElement('p');status.setAttribute('role','status');status.style.cssText='min-height:1.4em;margin:10px 0;color:#5B6B82';dialog.appendChild(status);
    var row=doc.createElement('div');row.style.cssText='display:flex;gap:10px;justify-content:flex-end';
    var cancel=doc.createElement('button');cancel.type='button';cancel.textContent='Cancel';var save=doc.createElement('button');save.type='button';save.textContent='Save online';[cancel,save].forEach(function(b){b.style.cssText='padding:9px 16px;border:1px solid #9aaec7;border-radius:9px;background:#fff;font:600 15px -apple-system,Arial,sans-serif;cursor:pointer';row.appendChild(b);});save.style.background='#E58A00';save.style.color='white';dialog.appendChild(row);doc.body.appendChild(dialog);
    cancel.onclick=function(){dialog.close();};dialog.addEventListener('close',function(){dialog.remove();});
    dialog.addEventListener('keydown',function(e){e.stopPropagation();});
    ['touchstart','touchend'].forEach(function(type){dialog.addEventListener(type,function(e){e.stopPropagation();});});
    save.onclick=async function(){var access=input.value.trim()||token;if(!access){status.textContent='Enter a GitHub token first.';return;}save.disabled=true;cancel.disabled=true;status.textContent='Saving…';
      try{var latest=await request(api+'?ref=main','GET',null,access),remote=parse(decode(latest.content));var remoteValue=own(remote,key)?remote[key]:undefined;if(remoteValue!==original)throw Error('This note was changed on another device. Copy your text, reload the page, and try again.');remote[key]=text.value;await request(api,'PUT',{message:'Update speaker notes',content:encode(serialize(remote)),sha:latest.sha,branch:'main'},access);token=access;generation++;Object.keys(changes).forEach(function(k){delete changes[k];});Object.keys(remote).forEach(function(k){changes[k]=remote[k];});onSaved(text.value);dialog.close();w.alert('Saved to GitHub. The online page may take a little time to update.');}
      catch(e){status.textContent=e.status===409?'The notes changed while saving. Copy your text, reload, and try again.':(e.message||'Save failed. Your text is still here.');save.disabled=false;cancel.disabled=false;}
    };
    dialog.showModal();text.focus();
  }
  async function refresh(){if(!source)return;var started=generation;try{var url=new URL('speaker-notes-overrides.js',source);url.searchParams.set('t',Date.now());var res=await fetch(url.toString(),{cache:'no-store'});if(!res.ok)return;var latest=parse(await res.text());if(started!==generation)return;Object.keys(changes).forEach(function(k){delete changes[k];});Object.keys(latest).forEach(function(k){changes[k]=latest[k];});window.dispatchEvent(new Event('speaker-notes-refreshed'));}catch(e){/* Offline snapshots still work. */}}
  window.NoteEditor={value:value,open:open,refresh:refresh};
})();
