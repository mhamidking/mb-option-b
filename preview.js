(()=>{if(!("showModal"in document.createElement("dialog")))return;const STORE=/(^|\.)miraclebotanicals\.com$/i;const DONE=[["index.html","Front page"],["product.html","Frankincense Sacra"],["collection.html","All single oils"],["cart.html","Cart"],["search.html?q=lavender","Search"],["blog.html","Blog"],["article.html","A blog article"],["about.html","About us"],["faq.html","Questions"],["contact.html","Contact"],["page.html","Shipping and returns"]];const here=location.pathname.split("/").pop()||"index.html";const css=document.createElement("style");css.textContent=`
.pvn{width:min(640px,calc(100vw - 32px));max-height:calc(100dvh - 32px);margin:auto;padding:0;border:0;border-radius:28px;background:var(--bone,#fff);color:var(--ink,#10231A);font-family:var(--tx,sans-serif);overflow:auto;box-shadow:0 30px 80px rgba(6,34,25,.35)}
.pvn::backdrop{background:rgba(6,34,25,.62)}
.pvn-in{padding:40px 44px 36px}
.pvn-k{display:flex;align-items:center;gap:10px;margin:0 0 14px;font-size:15px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;color:var(--moss,#1F6B3A)}
.pvn-k::before{content:"";width:22px;height:22px;flex:none;background:var(--leaf,#76A13E);-webkit-mask:var(--sprig) center/contain no-repeat;mask:var(--sprig) center/contain no-repeat}
.pvn h2{margin:0;font-family:var(--hd,serif);font-weight:500;font-size:clamp(28px,4.4vw,36px);line-height:1.12;letter-spacing:-.01em;color:var(--forest,#0B3B2C)}
.pvn-p{margin:16px 0 0;font-size:19px;line-height:1.55;color:var(--ink,#10231A)}
.pvn-p b{font-weight:600}
.pvn-act{display:flex;flex-wrap:wrap;align-items:center;gap:14px 26px;margin-top:26px}
.pvn-act .btn{align-self:auto;width:auto;margin:0}
.pvn-old{display:inline-flex;align-items:center;min-height:44px;font-size:17px;font-weight:500;color:var(--ink,#10231A);border-bottom:1.5px solid currentColor;line-height:1.2;padding-bottom:2px}
.pvn-old:hover{color:var(--moss,#1F6B3A)}
.pvn-list{margin:30px 0 0;padding:26px 0 0;border-top:1px solid var(--line,rgba(16,35,26,.15))}
.pvn-list h3{margin:0 0 6px;font-family:var(--tx,sans-serif);font-size:17px;font-weight:600;color:var(--ink,#10231A)}
.pvn-list ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:28px}
.pvn-list a{display:flex;align-items:center;gap:12px;min-height:46px;font-size:18px;color:var(--forest,#0B3B2C)}
.pvn-list a::before{content:"";width:12px;height:12px;flex:none;background:var(--leaf,#76A13E);-webkit-mask:var(--petal) center/contain no-repeat;mask:var(--petal) center/contain no-repeat}
.pvn-list a:hover span{text-decoration:underline;text-underline-offset:4px}
.pvn-list a[aria-current] span{font-weight:600}
.pvn-list a[aria-current] i{font-style:normal;font-size:15px;color:var(--mid,#55635A)}
.pvn :focus-visible{outline:3px solid var(--rose,#B5126A);outline-offset:3px;border-radius:6px}
.pvn .btn:focus-visible{border-radius:999px}
@media (max-width:560px){.pvn{border-radius:22px}.pvn-in{padding:28px 22px 24px}.pvn-p{font-size:18px}.pvn-list ul{grid-template-columns:minmax(0,1fr)}.pvn-act .btn{width:100%}}
`;document.head.append(css);const dlg=document.createElement("dialog");dlg.className="pvn";dlg.setAttribute("aria-labelledby","pvn-h");dlg.innerHTML=`<div class="pvn-in">
<p class="pvn-k">Preview note</p>
<h2 id="pvn-h">This page is not in the preview yet.</h2>
<p class="pvn-p" id="pvn-p"></p>
<div class="pvn-act"><button class="btn" type="button" id="pvn-stay">Stay in the preview</button><a class="pvn-old" id="pvn-old" target="_blank" rel="noopener">Open it on the current store (new tab)</a></div>
<div class="pvn-list"><h3>Pages you can see in the new look</h3><ul>${DONE.map(([h,n])=>{const cur=h.split("?")[0]===here;return`<li><a href="${h}"${cur?' aria-current="page"':""}><span>${n}</span>${cur?"<i>(you are here)</i>":""}</a></li>`}).join("")}</ul></div></div>`;document.body.append(dlg);const say=dlg.querySelector("#pvn-p"),old=dlg.querySelector("#pvn-old"),stay=dlg.querySelector("#pvn-stay");const shut=()=>{if(dlg.open)dlg.close()};stay.addEventListener("click",shut);dlg.addEventListener("click",e=>{if(e.target===dlg)shut()});const storeLink=el=>{const a=el&&el.closest&&el.closest("a[href]");if(!a||dlg.contains(a))return null;try{return STORE.test(new URL(a.href,location.href).hostname)?a:null}catch(e){return null}};const name=a=>(a.innerText||a.getAttribute("aria-label")||(a.querySelector("img")||{}).alt||"").replace(/\s+/g," ").trim();const stop=e=>{const a=storeLink(e.target);if(!a)return;e.preventDefault();e.stopPropagation();const n=name(a);say.textContent="";if(n&&n.length<=70){const b=document.createElement("b");b.textContent=n;say.append("The link you chose, ",b,", ")}else say.append("The link you chose ");say.append("still opens the current Miracle Botanicals store, which has not changed. It gets the new look when the preview moves onto the store itself.");old.href=a.href;if(!dlg.open){dlg.inert=false;dlg.showModal();stay.focus()}};document.addEventListener("click",stop,true);document.addEventListener("auxclick",stop,true)})();
