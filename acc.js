(function(){var M={'é':'É','è':'È','ê':'Ê','ë':'Ë','à':'À','â':'Â','ô':'Ô','î':'Î','ï':'Ï','û':'Û','ù':'Ù'};
var B={'É':'E','È':'E','Ê':'E','Ë':'E','À':'A','Â':'A','Ô':'O','Î':'I','Ï':'I','Û':'U','Ù':'U'};
document.querySelectorAll('.cap').forEach(function(el){var w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),n,L=[];while(n=w.nextNode())L.push(n);
L.forEach(function(t){var s=t.nodeValue;if(!/[éèêëàâôîïûùÉÈÊËÀÂÔÎÏÛÙ]/.test(s))return;var f=document.createDocumentFragment(),buf='';
for(var i=0;i<s.length;i++){var c=s[i],U=M[c]||c;if(B[U]){if(buf){f.appendChild(document.createTextNode(buf));buf=''}var sp=document.createElement('span');sp.className='acc';sp.setAttribute('data-c',U);sp.textContent=B[U];f.appendChild(sp)}else buf+=c}
if(buf)f.appendChild(document.createTextNode(buf));t.parentNode.replaceChild(f,t)})})})();
