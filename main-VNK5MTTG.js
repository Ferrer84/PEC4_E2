import{$ as K,$a as fi,A as q,Aa as ta,Ab as dr,B as zo,Ba as na,Bb as ct,C as Dt,Ca as ra,Cb as dt,D as He,Da as ia,Db as ma,E as ui,Ea as oa,Eb as xt,F as $o,Fa as aa,Fb as X,G as Ho,Ga as ce,Gb as Tt,H as on,Ha as At,Hb as F,I as G,Ia as D,Ib as Te,J as wt,Ja as Rt,Jb as lt,K as B,Ka as sa,Kb as ut,L as b,La as ir,Lb as fa,M as at,Ma as hi,Mb as ga,N as p,Na as or,Nb as Ze,O,Oa as Ge,Ob as pn,P as Vo,Pa as un,Pb as va,Q as f,Qa as ca,Qb as ba,R as v,Ra as da,Rb as Fe,S as d,Sa as We,Sb as ya,T as Ae,Ta as pi,Tb as ne,U as Go,Ua as la,Ub as Xe,V as se,Va as mi,Vb as Di,W as ae,Wa as x,X as an,Xa as P,Y as sn,Ya as k,Z as cn,Za as xe,_ as Wo,_a as ar,a as h,aa as I,ab as sr,b as ee,ba as er,bb as gi,ca as qo,cb as vi,d as we,da as N,db as ua,e as Po,ea as j,eb as qe,f as Be,fa as st,fb as te,g as T,ga as tr,gb as Ke,h as ie,ha as Ko,hb as Ye,i as oe,ia as Re,ib as bi,j as he,ja as Yo,jb as yi,k as g,ka as Zo,kb as Z,l as Qn,la as Xo,lb as M,m as li,ma as Ve,mb as C,n as No,na as Et,nb as de,o as _,oa as Y,ob as pe,p as ko,pa as dn,pb as Ee,q as ze,qa as Qo,qb as Ce,r as Lo,ra as ln,rb as cr,s as Jn,sa as Jo,sb as hn,t as Uo,ta as Ct,tb as ha,u as jo,ua as nr,ub as be,v as $e,va as St,vb as pa,w as H,wa as rr,wb as Se,x as nn,xa as It,xb as ye,y as rn,ya as Mt,yb as W,z as Bo,za as ea,zb as _i}from"./chunk-G7FJ2EYH.js";var _a=null;function Oe(){return _a}function wi(n){_a??=n}var mn=class{},Ft=(()=>{class n{historyGo(e){throw new Error("")}static \u0275fac=function(t){return new(t||n)};static \u0275prov=p({token:n,factory:()=>d(Da),providedIn:"platform"})}return n})();var Da=(()=>{class n extends Ft{_location;_history;_doc=d(I);constructor(){super(),this._location=window.location,this._history=window.history}getBaseHrefFromDOM(){return Oe().getBaseHref(this._doc)}onPopState(e){let t=Oe().getGlobalEventTarget(this._doc,"window");return t.addEventListener("popstate",e,!1),()=>t.removeEventListener("popstate",e)}onHashChange(e){let t=Oe().getGlobalEventTarget(this._doc,"window");return t.addEventListener("hashchange",e,!1),()=>t.removeEventListener("hashchange",e)}get href(){return this._location.href}get protocol(){return this._location.protocol}get hostname(){return this._location.hostname}get port(){return this._location.port}get pathname(){return this._location.pathname}get search(){return this._location.search}get hash(){return this._location.hash}set pathname(e){this._location.pathname=e}pushState(e,t,i){this._history.pushState(e,t,i)}replaceState(e,t,i){this._history.replaceState(e,t,i)}forward(){this._history.forward()}back(){this._history.back()}historyGo(e=0){this._history.go(e)}getState(){return this._history.state}static \u0275fac=function(t){return new(t||n)};static \u0275prov=p({token:n,factory:()=>new n,providedIn:"platform"})}return n})();function Ca(n,r){return n?r?n.endsWith("/")?r.startsWith("/")?n+r.slice(1):n+r:r.startsWith("/")?n+r:`${n}/${r}`:n:r}function wa(n){let r=n.search(/#|\?|$/);return n[r-1]==="/"?n.slice(0,r-1)+n.slice(r):n}function Qe(n){return n&&n[0]!=="?"?`?${n}`:n}var lr=(()=>{class n{historyGo(e){throw new Error("")}static \u0275fac=function(t){return new(t||n)};static \u0275prov=p({token:n,factory:()=>d(Hc),providedIn:"root"})}return n})(),$c=new f(""),Hc=(()=>{class n extends lr{_platformLocation;_baseHref;_removeListenerFns=[];constructor(e,t){super(),this._platformLocation=e,this._baseHref=t??this._platformLocation.getBaseHrefFromDOM()??d(I).location?.origin??""}ngOnDestroy(){for(;this._removeListenerFns.length;)this._removeListenerFns.pop()()}onPopState(e){this._removeListenerFns.push(this._platformLocation.onPopState(e),this._platformLocation.onHashChange(e))}getBaseHref(){return this._baseHref}prepareExternalUrl(e){return Ca(this._baseHref,e)}path(e=!1){let t=this._platformLocation.pathname+Qe(this._platformLocation.search),i=this._platformLocation.hash;return i&&e?`${t}${i}`:t}pushState(e,t,i,o){let a=this.prepareExternalUrl(i+Qe(o));this._platformLocation.pushState(e,t,a)}replaceState(e,t,i,o){let a=this.prepareExternalUrl(i+Qe(o));this._platformLocation.replaceState(e,t,a)}forward(){this._platformLocation.forward()}back(){this._platformLocation.back()}getState(){return this._platformLocation.getState()}historyGo(e=0){this._platformLocation.historyGo?.(e)}static \u0275fac=function(t){return new(t||n)(v(Ft),v($c,8))};static \u0275prov=p({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();var Ot=(()=>{class n{_subject=new T;_basePath;_locationStrategy;_urlChangeListeners=[];_urlChangeSubscription=null;constructor(e){this._locationStrategy=e;let t=this._locationStrategy.getBaseHref();this._basePath=Wc(wa(Ea(t))),this._locationStrategy.onPopState(i=>{this._subject.next({url:this.path(!0),pop:!0,state:i.state,type:i.type})})}ngOnDestroy(){this._urlChangeSubscription?.unsubscribe(),this._urlChangeListeners=[]}path(e=!1){return this.normalize(this._locationStrategy.path(e))}getState(){return this._locationStrategy.getState()}isCurrentPathEqualTo(e,t=""){return this.path()==this.normalize(e+Qe(t))}normalize(e){return n.stripTrailingSlash(Gc(this._basePath,Ea(e)))}prepareExternalUrl(e){return e&&e[0]!=="/"&&(e="/"+e),this._locationStrategy.prepareExternalUrl(e)}go(e,t="",i=null){this._locationStrategy.pushState(i,"",e,t),this._notifyUrlChangeListeners(this.prepareExternalUrl(e+Qe(t)),i)}replaceState(e,t="",i=null){this._locationStrategy.replaceState(i,"",e,t),this._notifyUrlChangeListeners(this.prepareExternalUrl(e+Qe(t)),i)}forward(){this._locationStrategy.forward()}back(){this._locationStrategy.back()}historyGo(e=0){this._locationStrategy.historyGo?.(e)}onUrlChange(e){return this._urlChangeListeners.push(e),this._urlChangeSubscription??=this.subscribe(t=>{this._notifyUrlChangeListeners(t.url,t.state)}),()=>{let t=this._urlChangeListeners.indexOf(e);this._urlChangeListeners.splice(t,1),this._urlChangeListeners.length===0&&(this._urlChangeSubscription?.unsubscribe(),this._urlChangeSubscription=null)}}_notifyUrlChangeListeners(e="",t){this._urlChangeListeners.forEach(i=>i(e,t))}subscribe(e,t,i){return this._subject.subscribe({next:e,error:t??void 0,complete:i??void 0})}static normalizeQueryParams=Qe;static joinWithSlash=Ca;static stripTrailingSlash=wa;static \u0275fac=function(t){return new(t||n)(v(lr))};static \u0275prov=p({token:n,factory:()=>Vc(),providedIn:"root"})}return n})();function Vc(){return new Ot(v(lr))}function Gc(n,r){if(!n||!r.startsWith(n))return r;let e=r.substring(n.length);return e===""||["/",";","?","#"].includes(e[0])?e:r}function Ea(n){return n.replace(/\/index.html$/,"")}function Wc(n){if(new RegExp("^(https?:)?//").test(n)){let[,e]=n.split(/\/\/[^\/]+/);return e}return n}var Ei=(()=>{class n{_viewContainerRef;_viewRef=null;ngTemplateOutletContext=null;ngTemplateOutlet=null;ngTemplateOutletInjector=null;injector=d(K);constructor(e){this._viewContainerRef=e}ngOnChanges(e){if(this._shouldRecreateView(e)){let t=this._viewContainerRef;if(this._viewRef&&t.remove(t.indexOf(this._viewRef)),!this.ngTemplateOutlet){this._viewRef=null;return}let i=this._createContextForwardProxy();this._viewRef=t.createEmbeddedView(this.ngTemplateOutlet,i,{injector:this._getInjector()})}}_getInjector(){return this.ngTemplateOutletInjector==="outlet"?this.injector:this.ngTemplateOutletInjector??void 0}_shouldRecreateView(e){return!!e.ngTemplateOutlet||!!e.ngTemplateOutletInjector}_createContextForwardProxy(){return new Proxy({},{set:(e,t,i)=>this.ngTemplateOutletContext?Reflect.set(this.ngTemplateOutletContext,t,i):!1,get:(e,t,i)=>{if(this.ngTemplateOutletContext)return Reflect.get(this.ngTemplateOutletContext,t,i)}})}static \u0275fac=function(t){return new(t||n)(ca(We))};static \u0275dir=k({type:n,selectors:[["","ngTemplateOutlet",""]],inputs:{ngTemplateOutletContext:"ngTemplateOutletContext",ngTemplateOutlet:"ngTemplateOutlet",ngTemplateOutletInjector:"ngTemplateOutletInjector"},features:[Ve]})}return n})();function fn(n,r){r=encodeURIComponent(r);for(let e of n.split(";")){let t=e.indexOf("="),[i,o]=t==-1?[e,""]:[e.slice(0,t),e.slice(t+1)];if(i.trim()===r)return decodeURIComponent(o)}return null}var ht=class{};var Ci="browser";function Sa(n){return n===Ci}var gn=class{_doc;constructor(r){this._doc=r}manager},ur=(()=>{class n extends gn{constructor(e){super(e)}supports(e){return!0}addEventListener(e,t,i,o){return e.addEventListener(t,i,o),()=>this.removeEventListener(e,t,i,o)}removeEventListener(e,t,i,o){return e.removeEventListener(t,i,o)}static \u0275fac=function(t){return new(t||n)(v(I))};static \u0275prov=p({token:n,factory:n.\u0275fac})}return n})(),mr=new f(""),Ai=(()=>{class n{_zone;_plugins;_eventNameToPlugin=new Map;constructor(e,t){this._zone=t,e.forEach(a=>{a.manager=this});let i=e.filter(a=>!(a instanceof ur));this._plugins=i.slice().reverse();let o=e.find(a=>a instanceof ur);o&&this._plugins.push(o)}addEventListener(e,t,i,o){return this._findPluginFor(t).addEventListener(e,t,i,o)}getZone(){return this._zone}_findPluginFor(e){let t=this._eventNameToPlugin.get(e);if(t)return t;if(t=this._plugins.find(o=>o.supports(e)),!t)throw new b(5101,!1);return this._eventNameToPlugin.set(e,t),t}static \u0275fac=function(t){return new(t||n)(v(mr),v(j))};static \u0275prov=p({token:n,factory:n.\u0275fac})}return n})(),Si="ng-app-id";function Ia(n){for(let r of n)r.remove()}function Ma(n,r){let e=r.createElement("style");return e.textContent=n,e}function Yc(n,r,e,t){let i=n.head?.querySelectorAll(`style[${Si}="${r}"],link[${Si}="${r}"]`);if(i)for(let o of i)o.removeAttribute(Si),o instanceof HTMLLinkElement?t.set(o.href.slice(o.href.lastIndexOf("/")+1),{usage:0,elements:[o]}):o.textContent&&e.set(o.textContent,{usage:0,elements:[o]})}function Mi(n,r){let e=r.createElement("link");return e.setAttribute("rel","stylesheet"),e.setAttribute("href",n),e}var Ri=(()=>{class n{doc;appId;nonce;inline=new Map;external=new Map;hosts=new Set;constructor(e,t,i,o={}){this.doc=e,this.appId=t,this.nonce=i,Yc(e,t,this.inline,this.external),this.hosts.add(e.head)}addStyles(e,t){for(let i of e)this.addUsage(i,this.inline,Ma);t?.forEach(i=>this.addUsage(i,this.external,Mi))}removeStyles(e,t){for(let i of e)this.removeUsage(i,this.inline);t?.forEach(i=>this.removeUsage(i,this.external))}addUsage(e,t,i){let o=t.get(e);o?o.usage++:t.set(e,{usage:1,elements:[...this.hosts].map(a=>this.addElement(a,i(e,this.doc)))})}removeUsage(e,t){let i=t.get(e);i&&(i.usage--,i.usage<=0&&(Ia(i.elements),t.delete(e)))}ngOnDestroy(){for(let[,{elements:e}]of[...this.inline,...this.external])Ia(e);this.hosts.clear()}addHost(e){this.hosts.add(e);for(let[t,{elements:i}]of this.inline)i.push(this.addElement(e,Ma(t,this.doc)));for(let[t,{elements:i}]of this.external)i.push(this.addElement(e,Mi(t,this.doc)))}removeHost(e){this.hosts.delete(e)}addElement(e,t){return this.nonce&&t.setAttribute("nonce",this.nonce),e.appendChild(t)}static \u0275fac=function(t){return new(t||n)(v(I),v(ln),v(St,8),v(Ct))};static \u0275prov=p({token:n,factory:n.\u0275fac})}return n})(),Ii={svg:"http://www.w3.org/2000/svg",xhtml:"http://www.w3.org/1999/xhtml",xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/",math:"http://www.w3.org/1998/Math/MathML"},xi=/%COMP%/g;var Ra="%COMP%",Zc=`_nghost-${Ra}`,Xc=`_ngcontent-${Ra}`,Qc=!0,Jc=new f("",{factory:()=>Qc});function ed(n){return Xc.replace(xi,n)}function td(n){return Zc.replace(xi,n)}function xa(n,r){return r.map(e=>e.replace(xi,n))}var yn=(()=>{class n{eventManager;sharedStylesHost;appId;removeStylesOnCompDestroy;doc;ngZone;nonce;tracingService;rendererByCompId=new Map;defaultRenderer;constructor(e,t,i,o,a,s,c=null,l=null){this.eventManager=e,this.sharedStylesHost=t,this.appId=i,this.removeStylesOnCompDestroy=o,this.doc=a,this.ngZone=s,this.nonce=c,this.tracingService=l,this.defaultRenderer=new vn(e,a,s,this.tracingService)}createRenderer(e,t){if(!e||!t)return this.defaultRenderer;let i=this.getOrCreateRenderer(e,t);return i instanceof pr?i.applyToHost(e):i instanceof bn&&i.applyStyles(),i}getOrCreateRenderer(e,t){let i=this.rendererByCompId,o=i.get(t.id);if(!o){let a=this.doc,s=this.ngZone,c=this.eventManager,l=this.sharedStylesHost,u=this.removeStylesOnCompDestroy,m=this.tracingService;switch(t.encapsulation){case rr.Emulated:o=new pr(c,l,t,this.appId,u,a,s,m);break;case rr.ShadowDom:return new hr(c,e,t,a,s,this.nonce,m,l);case rr.ExperimentalIsolatedShadowDom:return new hr(c,e,t,a,s,this.nonce,m);default:o=new bn(c,l,t,u,a,s,m);break}i.set(t.id,o)}return o}ngOnDestroy(){this.rendererByCompId.clear()}componentReplaced(e){this.rendererByCompId.delete(e)}static \u0275fac=function(t){return new(t||n)(v(Ai),v(Ri),v(ln),v(Jc),v(I),v(j),v(St),v(ir,8))};static \u0275prov=p({token:n,factory:n.\u0275fac})}return n})(),vn=class{eventManager;doc;ngZone;tracingService;data=Object.create(null);throwOnSyntheticProps=!0;constructor(r,e,t,i){this.eventManager=r,this.doc=e,this.ngZone=t,this.tracingService=i}destroy(){}destroyNode=null;createElement(r,e){return e?this.doc.createElementNS(Ii[e]||e,r):this.doc.createElement(r)}createComment(r){return this.doc.createComment(r)}createText(r){return this.doc.createTextNode(r)}appendChild(r,e){(Aa(r)?r.content:r).appendChild(e)}insertBefore(r,e,t){r&&(Aa(r)?r.content:r).insertBefore(e,t)}removeChild(r,e){e.remove()}selectRootElement(r,e){let t=typeof r=="string"?this.doc.querySelector(r):r;if(!t)throw new b(-5104,!1);return e||(t.textContent=""),t}parentNode(r){return r.parentNode}nextSibling(r){return r.nextSibling}setAttribute(r,e,t,i){if(i){e=i+":"+e;let o=Ii[i];o?r.setAttributeNS(o,e,t):r.setAttribute(e,t)}else r.setAttribute(e,t)}removeAttribute(r,e,t){if(t){let i=Ii[t];i?r.removeAttributeNS(i,e):r.removeAttribute(`${t}:${e}`)}else r.removeAttribute(e)}addClass(r,e){r.classList.add(e)}removeClass(r,e){r.classList.remove(e)}setStyle(r,e,t,i){i&(Rt.DashCase|Rt.Important)?r.style.setProperty(e,t,i&Rt.Important?"important":""):r.style[e]=t}removeStyle(r,e,t){t&Rt.DashCase?r.style.removeProperty(e):r.style[e]=""}setProperty(r,e,t){r!=null&&(r[e]=t)}setValue(r,e){r.nodeValue=e}listen(r,e,t,i){if(typeof r=="string"&&(r=Oe().getGlobalEventTarget(this.doc,r),!r))throw new b(5102,!1);let o=this.decoratePreventDefault(t);return this.tracingService?.wrapEventListener&&(o=this.tracingService.wrapEventListener(r,e,o)),this.eventManager.addEventListener(r,e,o,i)}decoratePreventDefault(r){return e=>{if(e==="__ngUnwrap__")return r;r(e)===!1&&e.preventDefault()}}};function Aa(n){return n.tagName==="TEMPLATE"&&n.content!==void 0}var hr=class extends vn{hostEl;sharedStylesHost;shadowRoot;constructor(r,e,t,i,o,a,s,c){super(r,i,o,s),this.hostEl=e,this.sharedStylesHost=c,this.shadowRoot=e.attachShadow({mode:"open"}),this.sharedStylesHost&&this.sharedStylesHost.addHost(this.shadowRoot);let l=t.styles;l=xa(t.id,l);for(let m of l){let E=document.createElement("style");a&&E.setAttribute("nonce",a),E.textContent=m,this.shadowRoot.appendChild(E)}let u=t.getExternalStyles?.();if(u)for(let m of u){let E=Mi(m,i);a&&E.setAttribute("nonce",a),this.shadowRoot.appendChild(E)}}nodeOrShadowRoot(r){return r===this.hostEl?this.shadowRoot:r}appendChild(r,e){return super.appendChild(this.nodeOrShadowRoot(r),e)}insertBefore(r,e,t){return super.insertBefore(this.nodeOrShadowRoot(r),e,t)}removeChild(r,e){return super.removeChild(null,e)}parentNode(r){return this.nodeOrShadowRoot(super.parentNode(this.nodeOrShadowRoot(r)))}destroy(){this.sharedStylesHost&&this.sharedStylesHost.removeHost(this.shadowRoot)}},bn=class extends vn{sharedStylesHost;removeStylesOnCompDestroy;styles;styleUrls;constructor(r,e,t,i,o,a,s,c){super(r,o,a,s),this.sharedStylesHost=e,this.removeStylesOnCompDestroy=i;let l=t.styles;this.styles=c?xa(c,l):l,this.styleUrls=t.getExternalStyles?.(c)}applyStyles(){this.sharedStylesHost.addStyles(this.styles,this.styleUrls)}destroy(){this.removeStylesOnCompDestroy&&sa.size===0&&this.sharedStylesHost.removeStyles(this.styles,this.styleUrls)}},pr=class extends bn{contentAttr;hostAttr;constructor(r,e,t,i,o,a,s,c){let l=i+"-"+t.id;super(r,e,t,o,a,s,c,l),this.contentAttr=ed(l),this.hostAttr=td(l)}applyToHost(r){this.applyStyles(),this.setAttribute(r,this.hostAttr,"")}createElement(r,e){let t=super.createElement(r,e);return super.setAttribute(t,this.contentAttr,""),t}};var fr=class n extends mn{supportsDOMEvents=!0;static makeCurrent(){wi(new n)}onAndCancel(r,e,t,i){return r.addEventListener(e,t,i),()=>{r.removeEventListener(e,t,i)}}dispatchEvent(r,e){r.dispatchEvent(e)}remove(r){r.remove()}createElement(r,e){return e=e||this.getDefaultDocument(),e.createElement(r)}createHtmlDocument(){return document.implementation.createHTMLDocument("fakeTitle")}getDefaultDocument(){return document}isElementNode(r){return r.nodeType===Node.ELEMENT_NODE}isShadowRoot(r){return r instanceof DocumentFragment}getGlobalEventTarget(r,e){return e==="window"?window:e==="document"?r:e==="body"?r.body:null}getBaseHref(r){let e=rd();return e==null?null:id(e)}resetBaseElement(){_n=null}getUserAgent(){return window.navigator.userAgent}getCookie(r){return fn(document.cookie,r)}},_n=null;function rd(){return _n=_n||document.head.querySelector("base"),_n?_n.getAttribute("href"):null}function id(n){return new URL(n,document.baseURI).pathname}var od=(()=>{class n{build(){return new XMLHttpRequest}static \u0275fac=function(t){return new(t||n)};static \u0275prov=p({token:n,factory:n.\u0275fac})}return n})(),Ta=["alt","control","meta","shift"],ad={"\b":"Backspace","	":"Tab","\x7F":"Delete","\x1B":"Escape",Del:"Delete",Esc:"Escape",Left:"ArrowLeft",Right:"ArrowRight",Up:"ArrowUp",Down:"ArrowDown",Menu:"ContextMenu",Scroll:"ScrollLock",Win:"OS"},sd={alt:n=>n.altKey,control:n=>n.ctrlKey,meta:n=>n.metaKey,shift:n=>n.shiftKey},Fa=(()=>{class n extends gn{constructor(e){super(e)}supports(e){return n.parseEventName(e)!=null}addEventListener(e,t,i,o){let a=n.parseEventName(t),s=n.eventCallback(a.fullKey,i,this.manager.getZone());return this.manager.getZone().runOutsideAngular(()=>Oe().onAndCancel(e,a.domEventName,s,o))}static parseEventName(e){let t=e.toLowerCase().split("."),i=t.shift();if(t.length===0||!(i==="keydown"||i==="keyup"))return null;let o=n._normalizeKey(t.pop()),a="",s=t.indexOf("code");if(s>-1&&(t.splice(s,1),a="code."),Ta.forEach(l=>{let u=t.indexOf(l);u>-1&&(t.splice(u,1),a+=l+".")}),a+=o,t.length!=0||o.length===0)return null;let c={};return c.domEventName=i,c.fullKey=a,c}static matchEventFullKeyCode(e,t){let i=ad[e.key]||e.key,o="";return t.indexOf("code.")>-1&&(i=e.code,o="code."),i==null||!i?!1:(i=i.toLowerCase(),i===" "?i="space":i==="."&&(i="dot"),Ta.forEach(a=>{if(a!==i){let s=sd[a];s(e)&&(o+=a+".")}}),o+=i,o===t)}static eventCallback(e,t,i){return o=>{n.matchEventFullKeyCode(o,e)&&i.runGuarded(()=>t(o))}}static _normalizeKey(e){return e==="esc"?"escape":e}static \u0275fac=function(t){return new(t||n)(v(I))};static \u0275prov=p({token:n,factory:n.\u0275fac})}return n})();async function Ti(n,r,e){let t=h({rootComponent:n},cd(r,e));return ya(t)}function cd(n,r){return{platformRef:r?.platformRef,appProviders:[...pd,...n?.providers??[]],platformProviders:hd}}function dd(){fr.makeCurrent()}function ld(){return new st}function ud(){return Qo(document),document}var hd=[{provide:Ct,useValue:Ci},{provide:Jo,useValue:dd,multi:!0},{provide:I,useFactory:ud}];var pd=[{provide:Go,useValue:"root"},{provide:st,useFactory:ld},{provide:mr,useClass:ur,multi:!0},{provide:mr,useClass:Fa,multi:!0},yn,Ri,Ai,{provide:Ge,useExisting:yn},{provide:ht,useClass:od},[]];var Je=class n{headers;normalizedNames=new Map;lazyInit;lazyUpdate=null;constructor(r){r?typeof r=="string"?this.lazyInit=()=>{this.headers=new Map,r.split(`
`).forEach(e=>{let t=e.indexOf(":");if(t>0){let i=e.slice(0,t),o=e.slice(t+1).trim();this.addHeaderEntry(i,o)}})}:typeof Headers<"u"&&r instanceof Headers?(this.headers=new Map,r.forEach((e,t)=>{this.addHeaderEntry(t,e)})):this.lazyInit=()=>{this.headers=new Map,Object.entries(r).forEach(([e,t])=>{this.setHeaderEntries(e,t)})}:this.headers=new Map}has(r){return this.init(),this.headers.has(r.toLowerCase())}get(r){this.init();let e=this.headers.get(r.toLowerCase());return e&&e.length>0?e[0]:null}keys(){return this.init(),Array.from(this.normalizedNames.values())}getAll(r){return this.init(),this.headers.get(r.toLowerCase())||null}append(r,e){return this.clone({name:r,value:e,op:"a"})}set(r,e){return this.clone({name:r,value:e,op:"s"})}delete(r,e){return this.clone({name:r,value:e,op:"d"})}maybeSetNormalizedName(r,e){this.normalizedNames.has(e)||this.normalizedNames.set(e,r)}init(){this.lazyInit&&(this.lazyInit instanceof n?this.copyFrom(this.lazyInit):this.lazyInit(),this.lazyInit=null,this.lazyUpdate&&(this.lazyUpdate.forEach(r=>this.applyUpdate(r)),this.lazyUpdate=null))}copyFrom(r){r.init(),Array.from(r.headers.keys()).forEach(e=>{this.headers.set(e,r.headers.get(e)),this.normalizedNames.set(e,r.normalizedNames.get(e))})}clone(r){let e=new n;return e.lazyInit=this.lazyInit&&this.lazyInit instanceof n?this.lazyInit:this,e.lazyUpdate=(this.lazyUpdate||[]).concat([r]),e}applyUpdate(r){let e=r.name.toLowerCase();switch(r.op){case"a":case"s":let t=r.value;if(typeof t=="string"&&(t=[t]),t.length===0)return;this.maybeSetNormalizedName(r.name,e);let i=(r.op==="a"?this.headers.get(e):void 0)||[];i.push(...t),this.headers.set(e,i);break;case"d":let o=r.value;if(!o)this.headers.delete(e),this.normalizedNames.delete(e);else{let a=this.headers.get(e);if(!a)return;a=a.filter(s=>o.indexOf(s)===-1),a.length===0?(this.headers.delete(e),this.normalizedNames.delete(e)):this.headers.set(e,a)}break}}addHeaderEntry(r,e){let t=r.toLowerCase();this.maybeSetNormalizedName(r,t),this.headers.has(t)?this.headers.get(t).push(e):this.headers.set(t,[e])}setHeaderEntries(r,e){let t=(Array.isArray(e)?e:[e]).map(o=>o.toString()),i=r.toLowerCase();this.headers.set(i,t),this.maybeSetNormalizedName(r,i)}forEach(r){this.init(),Array.from(this.normalizedNames.keys()).forEach(e=>r(this.normalizedNames.get(e),this.headers.get(e)))}};var vr=class{map=new Map;set(r,e){return this.map.set(r,e),this}get(r){return this.map.has(r)||this.map.set(r,r.defaultValue()),this.map.get(r)}delete(r){return this.map.delete(r),this}has(r){return this.map.has(r)}keys(){return this.map.keys()}},br=class{encodeKey(r){return Oa(r)}encodeValue(r){return Oa(r)}decodeKey(r){return decodeURIComponent(r)}decodeValue(r){return decodeURIComponent(r)}};function md(n,r){let e=new Map;return n.length>0&&n.replace(/^\?/,"").split("&").forEach(i=>{let o=i.indexOf("="),[a,s]=o==-1?[r.decodeKey(i),""]:[r.decodeKey(i.slice(0,o)),r.decodeValue(i.slice(o+1))],c=e.get(a)||[];c.push(s),e.set(a,c)}),e}var fd=/%(\d[a-f0-9])/gi,gd={40:"@","3A":":",24:"$","2C":",","3B":";","3D":"=","3F":"?","2F":"/"};function Oa(n){return encodeURIComponent(n).replace(fd,(r,e)=>gd[e]??r)}function gr(n){return`${n}`}var Pe=class n{map;encoder;updates=null;cloneFrom=null;constructor(r={}){if(this.encoder=r.encoder||new br,r.fromString){if(r.fromObject)throw new b(2805,!1);this.map=md(r.fromString,this.encoder)}else r.fromObject?(this.map=new Map,Object.keys(r.fromObject).forEach(e=>{let t=r.fromObject[e],i=Array.isArray(t)?t.map(gr):[gr(t)];this.map.set(e,i)})):this.map=null}has(r){return this.init(),this.map.has(r)}get(r){this.init();let e=this.map.get(r);return e?e[0]:null}getAll(r){return this.init(),this.map.get(r)||null}keys(){return this.init(),Array.from(this.map.keys())}append(r,e){return this.clone({param:r,value:e,op:"a"})}appendAll(r){let e=[];return Object.keys(r).forEach(t=>{let i=r[t];Array.isArray(i)?i.forEach(o=>{e.push({param:t,value:o,op:"a"})}):e.push({param:t,value:i,op:"a"})}),this.clone(e)}set(r,e){return this.clone({param:r,value:e,op:"s"})}delete(r,e){return this.clone({param:r,value:e,op:"d"})}toString(){return this.init(),this.keys().map(r=>{let e=this.encoder.encodeKey(r);return this.map.get(r).map(t=>e+"="+this.encoder.encodeValue(t)).join("&")}).filter(r=>r!=="").join("&")}clone(r){let e=new n({encoder:this.encoder});return e.cloneFrom=this.cloneFrom||this,e.updates=(this.updates||[]).concat(r),e}init(){this.map===null&&(this.map=new Map),this.cloneFrom!==null&&(this.cloneFrom.init(),this.cloneFrom.keys().forEach(r=>this.map.set(r,this.cloneFrom.map.get(r))),this.updates.forEach(r=>{switch(r.op){case"a":case"s":let e=(r.op==="a"?this.map.get(r.param):void 0)||[];e.push(gr(r.value)),this.map.set(r.param,e);break;case"d":if(r.value!==void 0){let t=this.map.get(r.param)||[],i=t.indexOf(gr(r.value));i!==-1&&t.splice(i,1),t.length>0?this.map.set(r.param,t):this.map.delete(r.param)}else{this.map.delete(r.param);break}}}),this.cloneFrom=this.updates=null)}};function vd(n){switch(n){case"DELETE":case"GET":case"HEAD":case"OPTIONS":case"JSONP":return!1;default:return!0}}function Pa(n){return typeof ArrayBuffer<"u"&&n instanceof ArrayBuffer}function Na(n){return typeof Blob<"u"&&n instanceof Blob}function ka(n){return typeof FormData<"u"&&n instanceof FormData}function bd(n){return typeof URLSearchParams<"u"&&n instanceof URLSearchParams}var La="Content-Type",Ua="Accept",ja="text/plain",Ba="application/json",yd=`${Ba}, ${ja}, */*`,Pt=class n{url;body=null;headers;context;reportProgress=!1;withCredentials=!1;credentials;keepalive=!1;cache;priority;mode;redirect;referrer;integrity;referrerPolicy;responseType="json";method;params;urlWithParams;transferCache;timeout;constructor(r,e,t,i){this.url=e,this.method=r.toUpperCase();let o;if(vd(this.method)||i?(this.body=t!==void 0?t:null,o=i):o=t,o){if(this.reportProgress=!!o.reportProgress,this.withCredentials=!!o.withCredentials,this.keepalive=!!o.keepalive,o.responseType&&(this.responseType=o.responseType),o.headers&&(this.headers=o.headers),o.context&&(this.context=o.context),o.params&&(this.params=o.params),o.priority&&(this.priority=o.priority),o.cache&&(this.cache=o.cache),o.credentials&&(this.credentials=o.credentials),typeof o.timeout=="number"){if(o.timeout<1||!Number.isInteger(o.timeout))throw new b(2822,"");this.timeout=o.timeout}o.mode&&(this.mode=o.mode),o.redirect&&(this.redirect=o.redirect),o.integrity&&(this.integrity=o.integrity),o.referrer&&(this.referrer=o.referrer),o.referrerPolicy&&(this.referrerPolicy=o.referrerPolicy),this.transferCache=o.transferCache}if(this.headers??=new Je,this.context??=new vr,!this.params)this.params=new Pe,this.urlWithParams=e;else{let a=this.params.toString();if(a.length===0)this.urlWithParams=e;else{let s=e.indexOf("?"),c=s===-1?"?":s<e.length-1?"&":"";this.urlWithParams=e+c+a}}}serializeBody(){return this.body===null?null:typeof this.body=="string"||Pa(this.body)||Na(this.body)||ka(this.body)||bd(this.body)?this.body:this.body instanceof Pe?this.body.toString():typeof this.body=="object"||typeof this.body=="boolean"||Array.isArray(this.body)?JSON.stringify(this.body):this.body.toString()}detectContentTypeHeader(){return this.body===null||ka(this.body)?null:Na(this.body)?this.body.type||null:Pa(this.body)?null:typeof this.body=="string"?ja:this.body instanceof Pe?"application/x-www-form-urlencoded;charset=UTF-8":typeof this.body=="object"||typeof this.body=="number"||typeof this.body=="boolean"?Ba:null}clone(r={}){let e=r.method||this.method,t=r.url||this.url,i=r.responseType||this.responseType,o=r.keepalive??this.keepalive,a=r.priority||this.priority,s=r.cache||this.cache,c=r.mode||this.mode,l=r.redirect||this.redirect,u=r.credentials||this.credentials,m=r.referrer||this.referrer,E=r.integrity||this.integrity,J=r.referrerPolicy||this.referrerPolicy,z=r.transferCache??this.transferCache,L=r.timeout??this.timeout,w=r.body!==void 0?r.body:this.body,A=r.withCredentials??this.withCredentials,U=r.reportProgress??this.reportProgress,re=r.headers||this.headers,$=r.params||this.params,en=r.context??this.context;return r.setHeaders!==void 0&&(re=Object.keys(r.setHeaders).reduce((tn,ot)=>tn.set(ot,r.setHeaders[ot]),re)),r.setParams&&($=Object.keys(r.setParams).reduce((tn,ot)=>tn.set(ot,r.setParams[ot]),$)),new n(e,t,w,{params:$,headers:re,context:en,reportProgress:U,responseType:i,withCredentials:A,transferCache:z,keepalive:o,cache:s,priority:a,timeout:L,mode:c,redirect:l,credentials:u,referrer:m,integrity:E,referrerPolicy:J})}},pt=(function(n){return n[n.Sent=0]="Sent",n[n.UploadProgress=1]="UploadProgress",n[n.ResponseHeader=2]="ResponseHeader",n[n.DownloadProgress=3]="DownloadProgress",n[n.Response=4]="Response",n[n.User=5]="User",n})(pt||{}),kt=class{headers;status;statusText;url;ok;type;redirected;responseType;constructor(r,e=200,t="OK"){this.headers=r.headers||new Je,this.status=r.status!==void 0?r.status:e,this.statusText=r.statusText||t,this.url=r.url||null,this.redirected=r.redirected,this.responseType=r.responseType,this.ok=this.status>=200&&this.status<300}},yr=class n extends kt{constructor(r={}){super(r)}type=pt.ResponseHeader;clone(r={}){return new n({headers:r.headers||this.headers,status:r.status!==void 0?r.status:this.status,statusText:r.statusText||this.statusText,url:r.url||this.url||void 0})}},Dn=class n extends kt{body;constructor(r={}){super(r),this.body=r.body!==void 0?r.body:null}type=pt.Response;clone(r={}){return new n({body:r.body!==void 0?r.body:this.body,headers:r.headers||this.headers,status:r.status!==void 0?r.status:this.status,statusText:r.statusText||this.statusText,url:r.url||this.url||void 0,redirected:r.redirected??this.redirected,responseType:r.responseType??this.responseType})}},Nt=class extends kt{name="HttpErrorResponse";message;error;ok=!1;constructor(r){super(r,0,"Unknown Error"),this.status>=200&&this.status<300?this.message=`Http failure during parsing for ${r.url||"(unknown url)"}`:this.message=`Http failure response for ${r.url||"(unknown url)"}: ${r.status} ${r.statusText}`,this.error=r.error||null}},_d=200,Dd=204;var wd=new f("");var Ed=/^\)\]\}',?\n/;var Oi=(()=>{class n{xhrFactory;tracingService=d(ir,{optional:!0});constructor(e){this.xhrFactory=e}maybePropagateTrace(e){return this.tracingService?.propagate?this.tracingService.propagate(e):e}handle(e){if(e.method==="JSONP")throw new b(-2800,!1);let t=this.xhrFactory;return g(null).pipe(G(()=>new Be(o=>{let a=t.build();if(a.open(e.method,e.urlWithParams),e.withCredentials&&(a.withCredentials=!0),e.headers.forEach((w,A)=>a.setRequestHeader(w,A.join(","))),e.headers.has(Ua)||a.setRequestHeader(Ua,yd),!e.headers.has(La)){let w=e.detectContentTypeHeader();w!==null&&a.setRequestHeader(La,w)}if(e.timeout&&(a.timeout=e.timeout),e.responseType){let w=e.responseType.toLowerCase();a.responseType=w!=="json"?w:"text"}let s=e.serializeBody(),c=null,l=()=>{if(c!==null)return c;let w=a.statusText||"OK",A=new Je(a.getAllResponseHeaders()),U=a.responseURL||e.url;return c=new yr({headers:A,status:a.status,statusText:w,url:U}),c},u=this.maybePropagateTrace(()=>{let{headers:w,status:A,statusText:U,url:re}=l(),$=null;A!==Dd&&($=typeof a.response>"u"?a.responseText:a.response),A===0&&(A=$?_d:0);let en=A>=200&&A<300;if(e.responseType==="json"&&typeof $=="string"){let tn=$;$=$.replace(Ed,"");try{$=$!==""?JSON.parse($):null}catch(ot){$=tn,en&&(en=!1,$={error:ot,text:$})}}en?(o.next(new Dn({body:$,headers:w,status:A,statusText:U,url:re||void 0})),o.complete()):o.error(new Nt({error:$,headers:w,status:A,statusText:U,url:re||void 0}))}),m=this.maybePropagateTrace(w=>{let{url:A}=l(),U=new Nt({error:w,status:a.status||0,statusText:a.statusText||"Unknown Error",url:A||void 0});o.error(U)}),E=m;e.timeout&&(E=this.maybePropagateTrace(w=>{let{url:A}=l(),U=new Nt({error:new DOMException("Request timed out","TimeoutError"),status:a.status||0,statusText:a.statusText||"Request timeout",url:A||void 0});o.error(U)}));let J=!1,z=this.maybePropagateTrace(w=>{J||(o.next(l()),J=!0);let A={type:pt.DownloadProgress,loaded:w.loaded};w.lengthComputable&&(A.total=w.total),e.responseType==="text"&&a.responseText&&(A.partialText=a.responseText),o.next(A)}),L=this.maybePropagateTrace(w=>{let A={type:pt.UploadProgress,loaded:w.loaded};w.lengthComputable&&(A.total=w.total),o.next(A)});return a.addEventListener("load",u),a.addEventListener("error",m),a.addEventListener("timeout",E),a.addEventListener("abort",m),e.reportProgress&&(a.addEventListener("progress",z),s!==null&&a.upload&&a.upload.addEventListener("progress",L)),a.send(s),o.next({type:pt.Sent}),()=>{a.removeEventListener("error",m),a.removeEventListener("abort",m),a.removeEventListener("load",u),a.removeEventListener("timeout",E),e.reportProgress&&(a.removeEventListener("progress",z),s!==null&&a.upload&&a.upload.removeEventListener("progress",L)),a.readyState!==a.DONE&&a.abort()}})))}static \u0275fac=function(t){return new(t||n)(v(ht))};static \u0275prov=p({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();function Cd(n,r){return r(n)}function Sd(n,r,e){return(t,i)=>ae(e,()=>r(t,o=>n(o,i)))}var za=new f("",{factory:()=>[]}),$a=new f(""),Ha=new f("",{factory:()=>!0});var Pi=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275prov=p({token:n,factory:function(t){let i=null;return t?i=new(t||n):i=v(Oi),i},providedIn:"root"})}return n})();var _r=(()=>{class n{backend;injector;chain=null;pendingTasks=d(Zo);contributeToStability=d(Ha);constructor(e,t){this.backend=e,this.injector=t}handle(e){if(this.chain===null){let t=Array.from(new Set([...this.injector.get(za),...this.injector.get($a,[])]));this.chain=t.reduceRight((i,o)=>Sd(i,o,this.injector),Cd)}if(this.contributeToStability){let t=this.pendingTasks.add();return this.chain(e,i=>this.backend.handle(i)).pipe(Dt(t))}else return this.chain(e,t=>this.backend.handle(t))}static \u0275fac=function(t){return new(t||n)(v(Pi),v(se))};static \u0275prov=p({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})(),Ni=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275prov=p({token:n,factory:function(t){let i=null;return t?i=new(t||n):i=v(_r),i},providedIn:"root"})}return n})();function Fi(n,r){return{body:r,headers:n.headers,context:n.context,observe:n.observe,params:n.params,reportProgress:n.reportProgress,responseType:n.responseType,withCredentials:n.withCredentials,credentials:n.credentials,transferCache:n.transferCache,timeout:n.timeout,keepalive:n.keepalive,priority:n.priority,cache:n.cache,mode:n.mode,redirect:n.redirect,integrity:n.integrity,referrer:n.referrer,referrerPolicy:n.referrerPolicy}}var Lt=(()=>{class n{handler;constructor(e){this.handler=e}request(e,t,i={}){let o;if(e instanceof Pt)o=e;else{let c;i.headers instanceof Je?c=i.headers:c=new Je(i.headers);let l;i.params&&(i.params instanceof Pe?l=i.params:l=new Pe({fromObject:i.params})),o=new Pt(e,t,i.body!==void 0?i.body:null,{headers:c,context:i.context,params:l,reportProgress:i.reportProgress,responseType:i.responseType||"json",withCredentials:i.withCredentials,transferCache:i.transferCache,keepalive:i.keepalive,priority:i.priority,cache:i.cache,mode:i.mode,redirect:i.redirect,credentials:i.credentials,referrer:i.referrer,referrerPolicy:i.referrerPolicy,integrity:i.integrity,timeout:i.timeout})}let a=g(o).pipe(rn(c=>this.handler.handle(c)));if(e instanceof Pt||i.observe==="events")return a;let s=a.pipe(H(c=>c instanceof Dn));switch(i.observe||"body"){case"body":switch(o.responseType){case"arraybuffer":return s.pipe(_(c=>{if(c.body!==null&&!(c.body instanceof ArrayBuffer))throw new b(2806,!1);return c.body}));case"blob":return s.pipe(_(c=>{if(c.body!==null&&!(c.body instanceof Blob))throw new b(2807,!1);return c.body}));case"text":return s.pipe(_(c=>{if(c.body!==null&&typeof c.body!="string")throw new b(2808,!1);return c.body}));default:return s.pipe(_(c=>c.body))}case"response":return s;default:throw new b(2809,!1)}}delete(e,t={}){return this.request("DELETE",e,t)}get(e,t={}){return this.request("GET",e,t)}head(e,t={}){return this.request("HEAD",e,t)}jsonp(e,t){return this.request("JSONP",e,{params:new Pe().append(t,"JSONP_CALLBACK"),observe:"body",responseType:"json"})}options(e,t={}){return this.request("OPTIONS",e,t)}patch(e,t,i={}){return this.request("PATCH",e,Fi(i,t))}post(e,t,i={}){return this.request("POST",e,Fi(i,t))}put(e,t,i={}){return this.request("PUT",e,Fi(i,t))}static \u0275fac=function(t){return new(t||n)(v(Ni))};static \u0275prov=p({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();var Id=new f("",{factory:()=>!0}),Md="XSRF-TOKEN",Ad=new f("",{factory:()=>Md}),Rd="X-XSRF-TOKEN",xd=new f("",{factory:()=>Rd}),Td=(()=>{class n{cookieName=d(Ad);doc=d(I);lastCookieString="";lastToken=null;parseCount=0;getToken(){let e=this.doc.cookie||"";return e!==this.lastCookieString&&(this.parseCount++,this.lastToken=fn(e,this.cookieName),this.lastCookieString=e),this.lastToken}static \u0275fac=function(t){return new(t||n)};static \u0275prov=p({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})(),Va=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275prov=p({token:n,factory:function(t){let i=null;return t?i=new(t||n):i=v(Td),i},providedIn:"root"})}return n})();function Fd(n,r){if(!d(Id)||n.method==="GET"||n.method==="HEAD")return r(n);try{let i=d(Ft).href,{origin:o}=new URL(i),{origin:a}=new URL(n.url,o);if(o!==a)return r(n)}catch{return r(n)}let e=d(Va).getToken(),t=d(xd);return e!=null&&!n.headers.has(t)&&(n=n.clone({headers:n.headers.set(t,e)})),r(n)}function ki(...n){let r=[Lt,_r,{provide:Ni,useExisting:_r},{provide:Pi,useFactory:()=>d(wd,{optional:!0})??d(Oi)},{provide:za,useValue:Fd,multi:!0}];for(let e of n)r.push(...e.\u0275providers);return Ae(r)}var Ga=(()=>{class n{_doc;constructor(e){this._doc=e}getTitle(){return this._doc.title}setTitle(e){this._doc.title=e||""}static \u0275fac=function(t){return new(t||n)(v(I))};static \u0275prov=p({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();var Li=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275prov=p({token:n,factory:function(t){let i=null;return t?i=new(t||n):i=v(kd),i},providedIn:"root"})}return n})(),kd=(()=>{class n extends Li{_doc;constructor(e){super(),this._doc=e}sanitize(e,t){if(t==null)return null;switch(e){case ce.NONE:return t;case ce.HTML:return Mt(t,"HTML")?It(t):aa(this._doc,String(t)).toString();case ce.STYLE:return Mt(t,"Style")?It(t):t;case ce.SCRIPT:if(Mt(t,"Script"))return It(t);throw new b(5200,!1);case ce.URL:return Mt(t,"URL")?It(t):oa(String(t));case ce.RESOURCE_URL:if(Mt(t,"ResourceURL"))return It(t);throw new b(5201,!1);default:throw new b(5202,!1)}}bypassSecurityTrustHtml(e){return ea(e)}bypassSecurityTrustStyle(e){return ta(e)}bypassSecurityTrustScript(e){return na(e)}bypassSecurityTrustUrl(e){return ra(e)}bypassSecurityTrustResourceUrl(e){return ia(e)}static \u0275fac=function(t){return new(t||n)(v(I))};static \u0275prov=p({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();var y="primary",Nn=Symbol("RouteTitle"),$i=class{params;constructor(r){this.params=r||{}}has(r){return Object.prototype.hasOwnProperty.call(this.params,r)}get(r){if(this.has(r)){let e=this.params[r];return Array.isArray(e)?e[0]:e}return null}getAll(r){if(this.has(r)){let e=this.params[r];return Array.isArray(e)?e:[e]}return[]}get keys(){return Object.keys(this.params)}};function ft(n){return new $i(n)}function Ui(n,r,e){for(let t=0;t<n.length;t++){let i=n[t],o=r[t];if(i[0]===":")e[i.substring(1)]=o;else if(i!==o.path)return!1}return!0}function es(n,r,e){let t=e.path.split("/"),i=t.indexOf("**");if(i===-1){if(t.length>n.length||e.pathMatch==="full"&&(r.hasChildren()||t.length<n.length))return null;let c={},l=n.slice(0,t.length);return Ui(t,l,c)?{consumed:l,posParams:c}:null}if(i!==t.lastIndexOf("**"))return null;let o=t.slice(0,i),a=t.slice(i+1);if(o.length+a.length>n.length||e.pathMatch==="full"&&r.hasChildren()&&e.path!=="**")return null;let s={};return!Ui(o,n.slice(0,o.length),s)||!Ui(a,n.slice(n.length-a.length),s)?null:{consumed:n,posParams:s}}function Ir(n){return new Promise((r,e)=>{n.pipe(He()).subscribe({next:t=>r(t),error:t=>e(t)})})}function jd(n,r){if(n.length!==r.length)return!1;for(let e=0;e<n.length;++e)if(!Ie(n[e],r[e]))return!1;return!0}function Ie(n,r){let e=n?Hi(n):void 0,t=r?Hi(r):void 0;if(!e||!t||e.length!=t.length)return!1;let i;for(let o=0;o<e.length;o++)if(i=e[o],!ts(n[i],r[i]))return!1;return!0}function Hi(n){return[...Object.keys(n),...Object.getOwnPropertySymbols(n)]}function ts(n,r){if(Array.isArray(n)&&Array.isArray(r)){if(n.length!==r.length)return!1;let e=[...n].sort(),t=[...r].sort();return e.every((i,o)=>t[o]===i)}else return n===r}function Bd(n){return n.length>0?n[n.length-1]:null}function bt(n){return li(n)?n:gi(n)?he(Promise.resolve(n)):g(n)}function ns(n){return li(n)?Ir(n):Promise.resolve(n)}var zd={exact:os,subset:as},rs={exact:$d,subset:Hd,ignored:()=>!0},is={paths:"exact",fragment:"ignored",matrixParams:"ignored",queryParams:"exact"},Vi={paths:"subset",fragment:"ignored",matrixParams:"ignored",queryParams:"subset"};function qa(n,r,e){return zd[e.paths](n.root,r.root,e.matrixParams)&&rs[e.queryParams](n.queryParams,r.queryParams)&&!(e.fragment==="exact"&&n.fragment!==r.fragment)}function $d(n,r){return Ie(n,r)}function os(n,r,e){if(!mt(n.segments,r.segments)||!Er(n.segments,r.segments,e)||n.numberOfChildren!==r.numberOfChildren)return!1;for(let t in r.children)if(!n.children[t]||!os(n.children[t],r.children[t],e))return!1;return!0}function Hd(n,r){return Object.keys(r).length<=Object.keys(n).length&&Object.keys(r).every(e=>ts(n[e],r[e]))}function as(n,r,e){return ss(n,r,r.segments,e)}function ss(n,r,e,t){if(n.segments.length>e.length){let i=n.segments.slice(0,e.length);return!(!mt(i,e)||r.hasChildren()||!Er(i,e,t))}else if(n.segments.length===e.length){if(!mt(n.segments,e)||!Er(n.segments,e,t))return!1;for(let i in r.children)if(!n.children[i]||!as(n.children[i],r.children[i],t))return!1;return!0}else{let i=e.slice(0,n.segments.length),o=e.slice(n.segments.length);return!mt(n.segments,i)||!Er(n.segments,i,t)||!n.children[y]?!1:ss(n.children[y],r,o,t)}}function Er(n,r,e){return r.every((t,i)=>rs[e](n[i].parameters,t.parameters))}var fe=class{root;queryParams;fragment;_queryParamMap;constructor(r=new R([],{}),e={},t=null){this.root=r,this.queryParams=e,this.fragment=t}get queryParamMap(){return this._queryParamMap??=ft(this.queryParams),this._queryParamMap}toString(){return Wd.serialize(this)}},R=class{segments;children;parent=null;constructor(r,e){this.segments=r,this.children=e,Object.values(e).forEach(t=>t.parent=this)}hasChildren(){return this.numberOfChildren>0}get numberOfChildren(){return Object.keys(this.children).length}toString(){return Cr(this)}},et=class{path;parameters;_parameterMap;constructor(r,e){this.path=r,this.parameters=e}get parameterMap(){return this._parameterMap??=ft(this.parameters),this._parameterMap}toString(){return ds(this)}};function Vd(n,r){return mt(n,r)&&n.every((e,t)=>Ie(e.parameters,r[t].parameters))}function mt(n,r){return n.length!==r.length?!1:n.every((e,t)=>e.path===r[t].path)}function Gd(n,r){let e=[];return Object.entries(n.children).forEach(([t,i])=>{t===y&&(e=e.concat(r(i,t)))}),Object.entries(n.children).forEach(([t,i])=>{t!==y&&(e=e.concat(r(i,t)))}),e}var kn=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275prov=p({token:n,factory:()=>new tt,providedIn:"root"})}return n})(),tt=class{parse(r){let e=new Wi(r);return new fe(e.parseRootSegment(),e.parseQueryParams(),e.parseFragment())}serialize(r){let e=`/${wn(r.root,!0)}`,t=Yd(r.queryParams),i=typeof r.fragment=="string"?`#${qd(r.fragment)}`:"";return`${e}${t}${i}`}},Wd=new tt;function Cr(n){return n.segments.map(r=>ds(r)).join("/")}function wn(n,r){if(!n.hasChildren())return Cr(n);if(r){let e=n.children[y]?wn(n.children[y],!1):"",t=[];return Object.entries(n.children).forEach(([i,o])=>{i!==y&&t.push(`${i}:${wn(o,!1)}`)}),t.length>0?`${e}(${t.join("//")})`:e}else{let e=Gd(n,(t,i)=>i===y?[wn(n.children[y],!1)]:[`${i}:${wn(t,!1)}`]);return Object.keys(n.children).length===1&&n.children[y]!=null?`${Cr(n)}/${e[0]}`:`${Cr(n)}/(${e.join("//")})`}}function cs(n){return encodeURIComponent(n).replace(/%40/g,"@").replace(/%3A/gi,":").replace(/%24/g,"$").replace(/%2C/gi,",")}function Dr(n){return cs(n).replace(/%3B/gi,";")}function qd(n){return encodeURI(n)}function Gi(n){return cs(n).replace(/\(/g,"%28").replace(/\)/g,"%29").replace(/%26/gi,"&")}function Sr(n){return decodeURIComponent(n)}function Ka(n){return Sr(n.replace(/\+/g,"%20"))}function ds(n){return`${Gi(n.path)}${Kd(n.parameters)}`}function Kd(n){return Object.entries(n).map(([r,e])=>`;${Gi(r)}=${Gi(e)}`).join("")}function Yd(n){let r=Object.entries(n).map(([e,t])=>Array.isArray(t)?t.map(i=>`${Dr(e)}=${Dr(i)}`).join("&"):`${Dr(e)}=${Dr(t)}`).filter(e=>e);return r.length?`?${r.join("&")}`:""}var Zd=/^[^\/()?;#]+/;function ji(n){let r=n.match(Zd);return r?r[0]:""}var Xd=/^[^\/()?;=#]+/;function Qd(n){let r=n.match(Xd);return r?r[0]:""}var Jd=/^[^=?&#]+/;function el(n){let r=n.match(Jd);return r?r[0]:""}var tl=/^[^&#]+/;function nl(n){let r=n.match(tl);return r?r[0]:""}var Wi=class{url;remaining;constructor(r){this.url=r,this.remaining=r}parseRootSegment(){for(;this.consumeOptional("/"););return this.remaining===""||this.peekStartsWith("?")||this.peekStartsWith("#")?new R([],{}):new R([],this.parseChildren())}parseQueryParams(){let r={};if(this.consumeOptional("?"))do this.parseQueryParam(r);while(this.consumeOptional("&"));return r}parseFragment(){return this.consumeOptional("#")?decodeURIComponent(this.remaining):null}parseChildren(r=0){if(r>50)throw new b(4010,!1);if(this.remaining==="")return{};this.consumeOptional("/");let e=[];for(this.peekStartsWith("(")||e.push(this.parseSegment());this.peekStartsWith("/")&&!this.peekStartsWith("//")&&!this.peekStartsWith("/(");)this.capture("/"),e.push(this.parseSegment());let t={};this.peekStartsWith("/(")&&(this.capture("/"),t=this.parseParens(!0,r));let i={};return this.peekStartsWith("(")&&(i=this.parseParens(!1,r)),(e.length>0||Object.keys(t).length>0)&&(i[y]=new R(e,t)),i}parseSegment(){let r=ji(this.remaining);if(r===""&&this.peekStartsWith(";"))throw new b(4009,!1);return this.capture(r),new et(Sr(r),this.parseMatrixParams())}parseMatrixParams(){let r={};for(;this.consumeOptional(";");)this.parseParam(r);return r}parseParam(r){let e=Qd(this.remaining);if(!e)return;this.capture(e);let t="";if(this.consumeOptional("=")){let i=ji(this.remaining);i&&(t=i,this.capture(t))}r[Sr(e)]=Sr(t)}parseQueryParam(r){let e=el(this.remaining);if(!e)return;this.capture(e);let t="";if(this.consumeOptional("=")){let a=nl(this.remaining);a&&(t=a,this.capture(t))}let i=Ka(e),o=Ka(t);if(r.hasOwnProperty(i)){let a=r[i];Array.isArray(a)||(a=[a],r[i]=a),a.push(o)}else r[i]=o}parseParens(r,e){let t={};for(this.capture("(");!this.consumeOptional(")")&&this.remaining.length>0;){let i=ji(this.remaining),o=this.remaining[i.length];if(o!=="/"&&o!==")"&&o!==";")throw new b(4010,!1);let a;i.indexOf(":")>-1?(a=i.slice(0,i.indexOf(":")),this.capture(a),this.capture(":")):r&&(a=y);let s=this.parseChildren(e+1);t[a??y]=Object.keys(s).length===1&&s[y]?s[y]:new R([],s),this.consumeOptional("//")}return t}peekStartsWith(r){return this.remaining.startsWith(r)}consumeOptional(r){return this.peekStartsWith(r)?(this.remaining=this.remaining.substring(r.length),!0):!1}capture(r){if(!this.consumeOptional(r))throw new b(4011,!1)}};function ls(n){return n.segments.length>0?new R([],{[y]:n}):n}function us(n){let r={};for(let[t,i]of Object.entries(n.children)){let o=us(i);if(t===y&&o.segments.length===0&&o.hasChildren())for(let[a,s]of Object.entries(o.children))r[a]=s;else(o.segments.length>0||o.hasChildren())&&(r[t]=o)}let e=new R(n.segments,r);return rl(e)}function rl(n){if(n.numberOfChildren===1&&n.children[y]){let r=n.children[y];return new R(n.segments.concat(r.segments),r.children)}return n}function zt(n){return n instanceof fe}function hs(n,r,e=null,t=null,i=new tt){let o=ps(n);return ms(o,r,e,t,i)}function ps(n){let r;function e(o){let a={};for(let c of o.children){let l=e(c);a[c.outlet]=l}let s=new R(o.url,a);return o===n&&(r=s),s}let t=e(n.root),i=ls(t);return r??i}function ms(n,r,e,t,i){let o=n;for(;o.parent;)o=o.parent;if(r.length===0)return Bi(o,o,o,e,t,i);let a=il(r);if(a.toRoot())return Bi(o,o,new R([],{}),e,t,i);let s=ol(a,o,n),c=s.processChildren?Cn(s.segmentGroup,s.index,a.commands):gs(s.segmentGroup,s.index,a.commands);return Bi(o,s.segmentGroup,c,e,t,i)}function Mr(n){return typeof n=="object"&&n!=null&&!n.outlets&&!n.segmentPath}function Mn(n){return typeof n=="object"&&n!=null&&n.outlets}function Ya(n,r,e){n||="\u0275";let t=new fe;return t.queryParams={[n]:r},e.parse(e.serialize(t)).queryParams[n]}function Bi(n,r,e,t,i,o){let a={};for(let[l,u]of Object.entries(t??{}))a[l]=Array.isArray(u)?u.map(m=>Ya(l,m,o)):Ya(l,u,o);let s;n===r?s=e:s=fs(n,r,e);let c=ls(us(s));return new fe(c,a,i)}function fs(n,r,e){let t={};return Object.entries(n.children).forEach(([i,o])=>{o===r?t[i]=e:t[i]=fs(o,r,e)}),new R(n.segments,t)}var Ar=class{isAbsolute;numberOfDoubleDots;commands;constructor(r,e,t){if(this.isAbsolute=r,this.numberOfDoubleDots=e,this.commands=t,r&&t.length>0&&Mr(t[0]))throw new b(4003,!1);let i=t.find(Mn);if(i&&i!==Bd(t))throw new b(4004,!1)}toRoot(){return this.isAbsolute&&this.commands.length===1&&this.commands[0]=="/"}};function il(n){if(typeof n[0]=="string"&&n.length===1&&n[0]==="/")return new Ar(!0,0,n);let r=0,e=!1,t=n.reduce((i,o,a)=>{if(typeof o=="object"&&o!=null){if(o.outlets){let s={};return Object.entries(o.outlets).forEach(([c,l])=>{s[c]=typeof l=="string"?l.split("/"):l}),[...i,{outlets:s}]}if(o.segmentPath)return[...i,o.segmentPath]}return typeof o!="string"?[...i,o]:a===0?(o.split("/").forEach((s,c)=>{c==0&&s==="."||(c==0&&s===""?e=!0:s===".."?r++:s!=""&&i.push(s))}),i):[...i,o]},[]);return new Ar(e,r,t)}var jt=class{segmentGroup;processChildren;index;constructor(r,e,t){this.segmentGroup=r,this.processChildren=e,this.index=t}};function ol(n,r,e){if(n.isAbsolute)return new jt(r,!0,0);if(!e)return new jt(r,!1,NaN);if(e.parent===null)return new jt(e,!0,0);let t=Mr(n.commands[0])?0:1,i=e.segments.length-1+t;return al(e,i,n.numberOfDoubleDots)}function al(n,r,e){let t=n,i=r,o=e;for(;o>i;){if(o-=i,t=t.parent,!t)throw new b(4005,!1);i=t.segments.length}return new jt(t,!1,i-o)}function sl(n){return Mn(n[0])?n[0].outlets:{[y]:n}}function gs(n,r,e){if(n??=new R([],{}),n.segments.length===0&&n.hasChildren())return Cn(n,r,e);let t=cl(n,r,e),i=e.slice(t.commandIndex);if(t.match&&t.pathIndex<n.segments.length){let o=new R(n.segments.slice(0,t.pathIndex),{});return o.children[y]=new R(n.segments.slice(t.pathIndex),n.children),Cn(o,0,i)}else return t.match&&i.length===0?new R(n.segments,{}):t.match&&!n.hasChildren()?qi(n,r,e):t.match?Cn(n,0,i):qi(n,r,e)}function Cn(n,r,e){if(e.length===0)return new R(n.segments,{});{let t=sl(e),i={};if(Object.keys(t).some(o=>o!==y)&&n.children[y]&&n.numberOfChildren===1&&n.children[y].segments.length===0){let o=Cn(n.children[y],r,e);return new R(n.segments,o.children)}return Object.entries(t).forEach(([o,a])=>{typeof a=="string"&&(a=[a]),a!==null&&(i[o]=gs(n.children[o],r,a))}),Object.entries(n.children).forEach(([o,a])=>{t[o]===void 0&&(i[o]=a)}),new R(n.segments,i)}}function cl(n,r,e){let t=0,i=r,o={match:!1,pathIndex:0,commandIndex:0};for(;i<n.segments.length;){if(t>=e.length)return o;let a=n.segments[i],s=e[t];if(Mn(s))break;let c=`${s}`,l=t<e.length-1?e[t+1]:null;if(i>0&&c===void 0)break;if(c&&l&&typeof l=="object"&&l.outlets===void 0){if(!Xa(c,l,a))return o;t+=2}else{if(!Xa(c,{},a))return o;t++}i++}return{match:!0,pathIndex:i,commandIndex:t}}function qi(n,r,e){let t=n.segments.slice(0,r),i=0;for(;i<e.length;){let o=e[i];if(Mn(o)){let c=dl(o.outlets);return new R(t,c)}if(i===0&&Mr(e[0])){let c=n.segments[r];t.push(new et(c.path,Za(e[0]))),i++;continue}let a=Mn(o)?o.outlets[y]:`${o}`,s=i<e.length-1?e[i+1]:null;a&&s&&Mr(s)?(t.push(new et(a,Za(s))),i+=2):(t.push(new et(a,{})),i++)}return new R(t,{})}function dl(n){let r={};return Object.entries(n).forEach(([e,t])=>{typeof t=="string"&&(t=[t]),t!==null&&(r[e]=qi(new R([],{}),0,t))}),r}function Za(n){let r={};return Object.entries(n).forEach(([e,t])=>r[e]=`${t}`),r}function Xa(n,r,e){return n==e.path&&Ie(r,e.parameters)}var Sn="imperative",V=(function(n){return n[n.NavigationStart=0]="NavigationStart",n[n.NavigationEnd=1]="NavigationEnd",n[n.NavigationCancel=2]="NavigationCancel",n[n.NavigationError=3]="NavigationError",n[n.RoutesRecognized=4]="RoutesRecognized",n[n.ResolveStart=5]="ResolveStart",n[n.ResolveEnd=6]="ResolveEnd",n[n.GuardsCheckStart=7]="GuardsCheckStart",n[n.GuardsCheckEnd=8]="GuardsCheckEnd",n[n.RouteConfigLoadStart=9]="RouteConfigLoadStart",n[n.RouteConfigLoadEnd=10]="RouteConfigLoadEnd",n[n.ChildActivationStart=11]="ChildActivationStart",n[n.ChildActivationEnd=12]="ChildActivationEnd",n[n.ActivationStart=13]="ActivationStart",n[n.ActivationEnd=14]="ActivationEnd",n[n.Scroll=15]="Scroll",n[n.NavigationSkipped=16]="NavigationSkipped",n})(V||{}),ue=class{id;url;constructor(r,e){this.id=r,this.url=e}},gt=class extends ue{type=V.NavigationStart;navigationTrigger;restoredState;constructor(r,e,t="imperative",i=null){super(r,e),this.navigationTrigger=t,this.restoredState=i}toString(){return`NavigationStart(id: ${this.id}, url: '${this.url}')`}},ke=class extends ue{urlAfterRedirects;type=V.NavigationEnd;constructor(r,e,t){super(r,e),this.urlAfterRedirects=t}toString(){return`NavigationEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}')`}},Q=(function(n){return n[n.Redirect=0]="Redirect",n[n.SupersededByNewNavigation=1]="SupersededByNewNavigation",n[n.NoDataFromResolver=2]="NoDataFromResolver",n[n.GuardRejected=3]="GuardRejected",n[n.Aborted=4]="Aborted",n})(Q||{}),An=(function(n){return n[n.IgnoredSameUrlNavigation=0]="IgnoredSameUrlNavigation",n[n.IgnoredByUrlHandlingStrategy=1]="IgnoredByUrlHandlingStrategy",n})(An||{}),me=class extends ue{reason;code;type=V.NavigationCancel;constructor(r,e,t,i){super(r,e),this.reason=t,this.code=i}toString(){return`NavigationCancel(id: ${this.id}, url: '${this.url}')`}};function vs(n){return n instanceof me&&(n.code===Q.Redirect||n.code===Q.SupersededByNewNavigation)}var Le=class extends ue{reason;code;type=V.NavigationSkipped;constructor(r,e,t,i){super(r,e),this.reason=t,this.code=i}},vt=class extends ue{error;target;type=V.NavigationError;constructor(r,e,t,i){super(r,e),this.error=t,this.target=i}toString(){return`NavigationError(id: ${this.id}, url: '${this.url}', error: ${this.error})`}},Rn=class extends ue{urlAfterRedirects;state;type=V.RoutesRecognized;constructor(r,e,t,i){super(r,e),this.urlAfterRedirects=t,this.state=i}toString(){return`RoutesRecognized(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}},Rr=class extends ue{urlAfterRedirects;state;type=V.GuardsCheckStart;constructor(r,e,t,i){super(r,e),this.urlAfterRedirects=t,this.state=i}toString(){return`GuardsCheckStart(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}},xr=class extends ue{urlAfterRedirects;state;shouldActivate;type=V.GuardsCheckEnd;constructor(r,e,t,i,o){super(r,e),this.urlAfterRedirects=t,this.state=i,this.shouldActivate=o}toString(){return`GuardsCheckEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state}, shouldActivate: ${this.shouldActivate})`}},Tr=class extends ue{urlAfterRedirects;state;type=V.ResolveStart;constructor(r,e,t,i){super(r,e),this.urlAfterRedirects=t,this.state=i}toString(){return`ResolveStart(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}},Fr=class extends ue{urlAfterRedirects;state;type=V.ResolveEnd;constructor(r,e,t,i){super(r,e),this.urlAfterRedirects=t,this.state=i}toString(){return`ResolveEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}},Or=class{route;type=V.RouteConfigLoadStart;constructor(r){this.route=r}toString(){return`RouteConfigLoadStart(path: ${this.route.path})`}},Pr=class{route;type=V.RouteConfigLoadEnd;constructor(r){this.route=r}toString(){return`RouteConfigLoadEnd(path: ${this.route.path})`}},Nr=class{snapshot;type=V.ChildActivationStart;constructor(r){this.snapshot=r}toString(){return`ChildActivationStart(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||""}')`}},kr=class{snapshot;type=V.ChildActivationEnd;constructor(r){this.snapshot=r}toString(){return`ChildActivationEnd(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||""}')`}},Lr=class{snapshot;type=V.ActivationStart;constructor(r){this.snapshot=r}toString(){return`ActivationStart(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||""}')`}},Ur=class{snapshot;type=V.ActivationEnd;constructor(r){this.snapshot=r}toString(){return`ActivationEnd(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||""}')`}};var $t=class{},xn=class{},Ht=class{url;navigationBehaviorOptions;constructor(r,e){this.url=r,this.navigationBehaviorOptions=e}};function ll(n){return!(n instanceof $t)&&!(n instanceof Ht)&&!(n instanceof xn)}var jr=class{rootInjector;outlet=null;route=null;children;attachRef=null;get injector(){return this.route?.snapshot._environmentInjector??this.rootInjector}constructor(r){this.rootInjector=r,this.children=new qt(this.rootInjector)}},qt=(()=>{class n{rootInjector;contexts=new Map;constructor(e){this.rootInjector=e}onChildOutletCreated(e,t){let i=this.getOrCreateContext(e);i.outlet=t,this.contexts.set(e,i)}onChildOutletDestroyed(e){let t=this.getContext(e);t&&(t.outlet=null,t.attachRef=null)}onOutletDeactivated(){let e=this.contexts;return this.contexts=new Map,e}onOutletReAttached(e){this.contexts=e}getOrCreateContext(e){let t=this.getContext(e);return t||(t=new jr(this.rootInjector),this.contexts.set(e,t)),t}getContext(e){return this.contexts.get(e)||null}static \u0275fac=function(t){return new(t||n)(v(se))};static \u0275prov=p({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})(),Br=class{_root;constructor(r){this._root=r}get root(){return this._root.value}parent(r){let e=this.pathFromRoot(r);return e.length>1?e[e.length-2]:null}children(r){let e=Ki(r,this._root);return e?e.children.map(t=>t.value):[]}firstChild(r){let e=Ki(r,this._root);return e&&e.children.length>0?e.children[0].value:null}siblings(r){let e=Yi(r,this._root);return e.length<2?[]:e[e.length-2].children.map(i=>i.value).filter(i=>i!==r)}pathFromRoot(r){return Yi(r,this._root).map(e=>e.value)}};function Ki(n,r){if(n===r.value)return r;for(let e of r.children){let t=Ki(n,e);if(t)return t}return null}function Yi(n,r){if(n===r.value)return[r];for(let e of r.children){let t=Yi(n,e);if(t.length)return t.unshift(r),t}return[]}var le=class{value;children;constructor(r,e){this.value=r,this.children=e}toString(){return`TreeNode(${this.value})`}};function Ut(n){let r={};return n&&n.children.forEach(e=>r[e.value.outlet]=e),r}var Tn=class extends Br{snapshot;constructor(r,e){super(r),this.snapshot=e,io(this,r)}toString(){return this.snapshot.toString()}};function bs(n,r){let e=ul(n,r),t=new ie([new et("",{})]),i=new ie({}),o=new ie({}),a=new ie({}),s=new ie(""),c=new Me(t,i,a,s,o,y,n,e.root);return c.snapshot=e.root,new Tn(new le(c,[]),e)}function ul(n,r){let e={},t={},i={},a=new Vt([],e,i,"",t,y,n,null,{},r);return new Fn("",new le(a,[]))}var Me=class{urlSubject;paramsSubject;queryParamsSubject;fragmentSubject;dataSubject;outlet;component;snapshot;_futureSnapshot;_routerState;_paramMap;_queryParamMap;title;url;params;queryParams;fragment;data;constructor(r,e,t,i,o,a,s,c){this.urlSubject=r,this.paramsSubject=e,this.queryParamsSubject=t,this.fragmentSubject=i,this.dataSubject=o,this.outlet=a,this.component=s,this._futureSnapshot=c,this.title=this.dataSubject?.pipe(_(l=>l[Nn]))??g(void 0),this.url=r,this.params=e,this.queryParams=t,this.fragment=i,this.data=o}get routeConfig(){return this._futureSnapshot.routeConfig}get root(){return this._routerState.root}get parent(){return this._routerState.parent(this)}get firstChild(){return this._routerState.firstChild(this)}get children(){return this._routerState.children(this)}get pathFromRoot(){return this._routerState.pathFromRoot(this)}get paramMap(){return this._paramMap??=this.params.pipe(_(r=>ft(r))),this._paramMap}get queryParamMap(){return this._queryParamMap??=this.queryParams.pipe(_(r=>ft(r))),this._queryParamMap}toString(){return this.snapshot?this.snapshot.toString():`Future(${this._futureSnapshot})`}};function ro(n,r,e="emptyOnly"){let t,{routeConfig:i}=n;return r!==null&&(e==="always"||i?.path===""||!r.component&&!r.routeConfig?.loadComponent)?t={params:h(h({},r.params),n.params),data:h(h({},r.data),n.data),resolve:h(h(h(h({},n.data),r.data),i?.data),n._resolvedData)}:t={params:h({},n.params),data:h({},n.data),resolve:h(h({},n.data),n._resolvedData??{})},i&&_s(i)&&(t.resolve[Nn]=i.title),t}var Vt=class{url;params;queryParams;fragment;data;outlet;component;routeConfig;_resolve;_resolvedData;_routerState;_paramMap;_queryParamMap;_environmentInjector;get title(){return this.data?.[Nn]}constructor(r,e,t,i,o,a,s,c,l,u){this.url=r,this.params=e,this.queryParams=t,this.fragment=i,this.data=o,this.outlet=a,this.component=s,this.routeConfig=c,this._resolve=l,this._environmentInjector=u}get root(){return this._routerState.root}get parent(){return this._routerState.parent(this)}get firstChild(){return this._routerState.firstChild(this)}get children(){return this._routerState.children(this)}get pathFromRoot(){return this._routerState.pathFromRoot(this)}get paramMap(){return this._paramMap??=ft(this.params),this._paramMap}get queryParamMap(){return this._queryParamMap??=ft(this.queryParams),this._queryParamMap}toString(){let r=this.url.map(t=>t.toString()).join("/"),e=this.routeConfig?this.routeConfig.path:"";return`Route(url:'${r}', path:'${e}')`}},Fn=class extends Br{url;constructor(r,e){super(e),this.url=r,io(this,e)}toString(){return ys(this._root)}};function io(n,r){r.value._routerState=n,r.children.forEach(e=>io(n,e))}function ys(n){let r=n.children.length>0?` { ${n.children.map(ys).join(", ")} } `:"";return`${n.value}${r}`}function zi(n){if(n.snapshot){let r=n.snapshot,e=n._futureSnapshot;n.snapshot=e,Ie(r.queryParams,e.queryParams)||n.queryParamsSubject.next(e.queryParams),r.fragment!==e.fragment&&n.fragmentSubject.next(e.fragment),Ie(r.params,e.params)||n.paramsSubject.next(e.params),jd(r.url,e.url)||n.urlSubject.next(e.url),Ie(r.data,e.data)||n.dataSubject.next(e.data)}else n.snapshot=n._futureSnapshot,n.dataSubject.next(n._futureSnapshot.data)}function Zi(n,r){let e=Ie(n.params,r.params)&&Vd(n.url,r.url),t=!n.parent!=!r.parent;return e&&!t&&(!n.parent||Zi(n.parent,r.parent))}function _s(n){return typeof n.title=="string"||n.title===null}var Ds=new f(""),Ln=(()=>{class n{activated=null;get activatedComponentRef(){return this.activated}_activatedRoute=null;name=y;activateEvents=new N;deactivateEvents=new N;attachEvents=new N;detachEvents=new N;routerOutletData=va();parentContexts=d(qt);location=d(We);changeDetector=d(Fe);inputBinder=d(Vr,{optional:!0});supportsBindingToComponentInputs=!0;ngOnChanges(e){if(e.name){let{firstChange:t,previousValue:i}=e.name;if(t)return;this.isTrackedInParentContexts(i)&&(this.deactivate(),this.parentContexts.onChildOutletDestroyed(i)),this.initializeOutletWithName()}}ngOnDestroy(){this.isTrackedInParentContexts(this.name)&&this.parentContexts.onChildOutletDestroyed(this.name),this.inputBinder?.unsubscribeFromRouteData(this)}isTrackedInParentContexts(e){return this.parentContexts.getContext(e)?.outlet===this}ngOnInit(){this.initializeOutletWithName()}initializeOutletWithName(){if(this.parentContexts.onChildOutletCreated(this.name,this),this.activated)return;let e=this.parentContexts.getContext(this.name);e?.route&&(e.attachRef?this.attach(e.attachRef,e.route):this.activateWith(e.route,e.injector))}get isActivated(){return!!this.activated}get component(){if(!this.activated)throw new b(4012,!1);return this.activated.instance}get activatedRoute(){if(!this.activated)throw new b(4012,!1);return this._activatedRoute}get activatedRouteData(){return this._activatedRoute?this._activatedRoute.snapshot.data:{}}detach(){if(!this.activated)throw new b(4012,!1);this.location.detach();let e=this.activated;return this.activated=null,this._activatedRoute=null,this.detachEvents.emit(e.instance),e}attach(e,t){this.activated=e,this._activatedRoute=t,this.location.insert(e.hostView),this.inputBinder?.bindActivatedRouteToOutletComponent(this),this.attachEvents.emit(e.instance)}deactivate(){if(this.activated){let e=this.component;this.activated.destroy(),this.activated=null,this._activatedRoute=null,this.deactivateEvents.emit(e)}}activateWith(e,t){if(this.isActivated)throw new b(4013,!1);this._activatedRoute=e;let i=this.location,a=e.snapshot.component,s=this.parentContexts.getOrCreateContext(this.name).children,c=new Xi(e,s,i.injector,this.routerOutletData);this.activated=i.createComponent(a,{index:i.length,injector:c,environmentInjector:t}),this.changeDetector.markForCheck(),this.inputBinder?.bindActivatedRouteToOutletComponent(this),this.activateEvents.emit(this.activated.instance)}static \u0275fac=function(t){return new(t||n)};static \u0275dir=k({type:n,selectors:[["router-outlet"]],inputs:{name:"name",routerOutletData:[1,"routerOutletData"]},outputs:{activateEvents:"activate",deactivateEvents:"deactivate",attachEvents:"attach",detachEvents:"detach"},exportAs:["outlet"],features:[Ve]})}return n})(),Xi=class{route;childContexts;parent;outletData;constructor(r,e,t,i){this.route=r,this.childContexts=e,this.parent=t,this.outletData=i}get(r,e){return r===Me?this.route:r===qt?this.childContexts:r===Ds?this.outletData:this.parent.get(r,e)}},Vr=new f("");var oo=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275cmp=x({type:n,selectors:[["ng-component"]],exportAs:["emptyRouterOutlet"],decls:1,vars:0,template:function(t,i){t&1&&de(0,"router-outlet")},dependencies:[Ln],encapsulation:2})}return n})();function ao(n){let r=n.children&&n.children.map(ao),e=r?ee(h({},n),{children:r}):h({},n);return!e.component&&!e.loadComponent&&(r||e.loadChildren)&&e.outlet&&e.outlet!==y&&(e.component=oo),e}function hl(n,r,e){let t=On(n,r._root,e?e._root:void 0);return new Tn(t,r)}function On(n,r,e){if(e&&n.shouldReuseRoute(r.value,e.value.snapshot)){let t=e.value;t._futureSnapshot=r.value;let i=pl(n,r,e);return new le(t,i)}else{if(n.shouldAttach(r.value)){let o=n.retrieve(r.value);if(o!==null){let a=o.route;return a.value._futureSnapshot=r.value,a.children=r.children.map(s=>On(n,s)),a}}let t=ml(r.value),i=r.children.map(o=>On(n,o));return new le(t,i)}}function pl(n,r,e){return r.children.map(t=>{for(let i of e.children)if(n.shouldReuseRoute(t.value,i.value.snapshot))return On(n,t,i);return On(n,t)})}function ml(n){return new Me(new ie(n.url),new ie(n.params),new ie(n.queryParams),new ie(n.fragment),new ie(n.data),n.outlet,n.component,n)}var Gt=class{redirectTo;navigationBehaviorOptions;constructor(r,e){this.redirectTo=r,this.navigationBehaviorOptions=e}},ws="ngNavigationCancelingError";function zr(n,r){let{redirectTo:e,navigationBehaviorOptions:t}=zt(r)?{redirectTo:r,navigationBehaviorOptions:void 0}:r,i=Es(!1,Q.Redirect);return i.url=e,i.navigationBehaviorOptions=t,i}function Es(n,r){let e=new Error(`NavigationCancelingError: ${n||""}`);return e[ws]=!0,e.cancellationCode=r,e}function fl(n){return Cs(n)&&zt(n.url)}function Cs(n){return!!n&&n[ws]}var Qi=class{routeReuseStrategy;futureState;currState;forwardEvent;inputBindingEnabled;constructor(r,e,t,i,o){this.routeReuseStrategy=r,this.futureState=e,this.currState=t,this.forwardEvent=i,this.inputBindingEnabled=o}activate(r){let e=this.futureState._root,t=this.currState?this.currState._root:null;this.deactivateChildRoutes(e,t,r),zi(this.futureState.root),this.activateChildRoutes(e,t,r)}deactivateChildRoutes(r,e,t){let i=Ut(e);r.children.forEach(o=>{let a=o.value.outlet;this.deactivateRoutes(o,i[a],t),delete i[a]}),Object.values(i).forEach(o=>{this.deactivateRouteAndItsChildren(o,t)})}deactivateRoutes(r,e,t){let i=r.value,o=e?e.value:null;if(i===o)if(i.component){let a=t.getContext(i.outlet);a&&this.deactivateChildRoutes(r,e,a.children)}else this.deactivateChildRoutes(r,e,t);else o&&this.deactivateRouteAndItsChildren(e,t)}deactivateRouteAndItsChildren(r,e){r.value.component&&this.routeReuseStrategy.shouldDetach(r.value.snapshot)?this.detachAndStoreRouteSubtree(r,e):this.deactivateRouteAndOutlet(r,e)}detachAndStoreRouteSubtree(r,e){let t=e.getContext(r.value.outlet),i=t&&r.value.component?t.children:e,o=Ut(r);for(let a of Object.values(o))this.deactivateRouteAndItsChildren(a,i);if(t&&t.outlet){let a=t.outlet.detach(),s=t.children.onOutletDeactivated();this.routeReuseStrategy.store(r.value.snapshot,{componentRef:a,route:r,contexts:s})}}deactivateRouteAndOutlet(r,e){let t=e.getContext(r.value.outlet),i=t&&r.value.component?t.children:e,o=Ut(r);for(let a of Object.values(o))this.deactivateRouteAndItsChildren(a,i);t&&(t.outlet&&(t.outlet.deactivate(),t.children.onOutletDeactivated()),t.attachRef=null,t.route=null)}activateChildRoutes(r,e,t){let i=Ut(e);r.children.forEach(o=>{this.activateRoutes(o,i[o.value.outlet],t),this.forwardEvent(new Ur(o.value.snapshot))}),r.children.length&&this.forwardEvent(new kr(r.value.snapshot))}activateRoutes(r,e,t){let i=r.value,o=e?e.value:null;if(zi(i),i===o)if(i.component){let a=t.getOrCreateContext(i.outlet);this.activateChildRoutes(r,e,a.children)}else this.activateChildRoutes(r,e,t);else if(i.component){let a=t.getOrCreateContext(i.outlet);if(this.routeReuseStrategy.shouldAttach(i.snapshot)){let s=this.routeReuseStrategy.retrieve(i.snapshot);this.routeReuseStrategy.store(i.snapshot,null),a.children.onOutletReAttached(s.contexts),a.attachRef=s.componentRef,a.route=s.route.value,a.outlet&&a.outlet.attach(s.componentRef,s.route.value),zi(s.route.value),this.activateChildRoutes(r,null,a.children)}else a.attachRef=null,a.route=i,a.outlet&&a.outlet.activateWith(i,a.injector),this.activateChildRoutes(r,null,a.children)}else this.activateChildRoutes(r,null,t)}},$r=class{path;route;constructor(r){this.path=r,this.route=this.path[this.path.length-1]}},Bt=class{component;route;constructor(r,e){this.component=r,this.route=e}};function gl(n,r,e){let t=n._root,i=r?r._root:null;return En(t,i,e,[t.value])}function vl(n){let r=n.routeConfig?n.routeConfig.canActivateChild:null;return!r||r.length===0?null:{node:n,guards:r}}function Kt(n,r){let e=Symbol(),t=r.get(n,e);return t===e?typeof n=="function"&&!Vo(n)?n:r.get(n):t}function En(n,r,e,t,i={canDeactivateChecks:[],canActivateChecks:[]}){let o=Ut(r);return n.children.forEach(a=>{bl(a,o[a.value.outlet],e,t.concat([a.value]),i),delete o[a.value.outlet]}),Object.entries(o).forEach(([a,s])=>In(s,e.getContext(a),i)),i}function bl(n,r,e,t,i={canDeactivateChecks:[],canActivateChecks:[]}){let o=n.value,a=r?r.value:null,s=e?e.getContext(n.value.outlet):null;if(a&&o.routeConfig===a.routeConfig){let c=yl(a,o,o.routeConfig.runGuardsAndResolvers);c?i.canActivateChecks.push(new $r(t)):(o.data=a.data,o._resolvedData=a._resolvedData),o.component?En(n,r,s?s.children:null,t,i):En(n,r,e,t,i),c&&s&&s.outlet&&s.outlet.isActivated&&i.canDeactivateChecks.push(new Bt(s.outlet.component,a))}else a&&In(r,s,i),i.canActivateChecks.push(new $r(t)),o.component?En(n,null,s?s.children:null,t,i):En(n,null,e,t,i);return i}function yl(n,r,e){if(typeof e=="function")return ae(r._environmentInjector,()=>e(n,r));switch(e){case"pathParamsChange":return!mt(n.url,r.url);case"pathParamsOrQueryParamsChange":return!mt(n.url,r.url)||!Ie(n.queryParams,r.queryParams);case"always":return!0;case"paramsOrQueryParamsChange":return!Zi(n,r)||!Ie(n.queryParams,r.queryParams);default:return!Zi(n,r)}}function In(n,r,e){let t=Ut(n),i=n.value;Object.entries(t).forEach(([o,a])=>{i.component?r?In(a,r.children.getContext(o),e):In(a,null,e):In(a,r,e)}),i.component?r&&r.outlet&&r.outlet.isActivated?e.canDeactivateChecks.push(new Bt(r.outlet.component,i)):e.canDeactivateChecks.push(new Bt(null,i)):e.canDeactivateChecks.push(new Bt(null,i))}function Un(n){return typeof n=="function"}function _l(n){return typeof n=="boolean"}function Dl(n){return n&&Un(n.canLoad)}function wl(n){return n&&Un(n.canActivate)}function El(n){return n&&Un(n.canActivateChild)}function Cl(n){return n&&Un(n.canDeactivate)}function Sl(n){return n&&Un(n.canMatch)}function Ss(n){return n instanceof No||n?.name==="EmptyError"}var wr=Symbol("INITIAL_VALUE");function Wt(){return G(n=>ko(n.map(r=>r.pipe(q(1),on(wr)))).pipe(_(r=>{for(let e of r)if(e!==!0){if(e===wr)return wr;if(e===!1||Il(e))return e}return!0}),H(r=>r!==wr),q(1)))}function Il(n){return zt(n)||n instanceof Gt}function Is(n){return n.aborted?g(void 0).pipe(q(1)):new Be(r=>{let e=()=>{r.next(),r.complete()};return n.addEventListener("abort",e),()=>n.removeEventListener("abort",e)})}function Ms(n){return wt(Is(n))}function Ml(n){return ze(r=>{let{targetSnapshot:e,currentSnapshot:t,guards:{canActivateChecks:i,canDeactivateChecks:o}}=r;return o.length===0&&i.length===0?g(ee(h({},r),{guardsResult:!0})):Al(o,e,t).pipe(ze(a=>a&&_l(a)?Rl(e,i,n):g(a)),_(a=>ee(h({},r),{guardsResult:a})))})}function Al(n,r,e){return he(n).pipe(ze(t=>Pl(t.component,t.route,e,r)),He(t=>t!==!0,!0))}function Rl(n,r,e){return he(r).pipe(rn(t=>Lo(Tl(t.route.parent,e),xl(t.route,e),Ol(n,t.path),Fl(n,t.route))),He(t=>t!==!0,!0))}function xl(n,r){return n!==null&&r&&r(new Lr(n)),g(!0)}function Tl(n,r){return n!==null&&r&&r(new Nr(n)),g(!0)}function Fl(n,r){let e=r.routeConfig?r.routeConfig.canActivate:null;if(!e||e.length===0)return g(!0);let t=e.map(i=>Jn(()=>{let o=r._environmentInjector,a=Kt(i,o),s=wl(a)?a.canActivate(r,n):ae(o,()=>a(r,n));return bt(s).pipe(He())}));return g(t).pipe(Wt())}function Ol(n,r){let e=r[r.length-1],i=r.slice(0,r.length-1).reverse().map(o=>vl(o)).filter(o=>o!==null).map(o=>Jn(()=>{let a=o.guards.map(s=>{let c=o.node._environmentInjector,l=Kt(s,c),u=El(l)?l.canActivateChild(e,n):ae(c,()=>l(e,n));return bt(u).pipe(He())});return g(a).pipe(Wt())}));return g(i).pipe(Wt())}function Pl(n,r,e,t){let i=r&&r.routeConfig?r.routeConfig.canDeactivate:null;if(!i||i.length===0)return g(!0);let o=i.map(a=>{let s=r._environmentInjector,c=Kt(a,s),l=Cl(c)?c.canDeactivate(n,r,e,t):ae(s,()=>c(n,r,e,t));return bt(l).pipe(He())});return g(o).pipe(Wt())}function Nl(n,r,e,t,i){let o=r.canLoad;if(o===void 0||o.length===0)return g(!0);let a=o.map(s=>{let c=Kt(s,n),l=Dl(c)?c.canLoad(r,e):ae(n,()=>c(r,e)),u=bt(l);return i?u.pipe(Ms(i)):u});return g(a).pipe(Wt(),As(t))}function As(n){return Po(B(r=>{if(typeof r!="boolean")throw zr(n,r)}),_(r=>r===!0))}function kl(n,r,e,t,i,o){let a=r.canMatch;if(!a||a.length===0)return g(!0);let s=a.map(c=>{let l=Kt(c,n),u=Sl(l)?l.canMatch(r,e,i):ae(n,()=>l(r,e,i));return bt(u).pipe(Ms(o))});return g(s).pipe(Wt(),As(t))}var Ne=class n extends Error{segmentGroup;constructor(r){super(),this.segmentGroup=r||null,Object.setPrototypeOf(this,n.prototype)}},Pn=class n extends Error{urlTree;constructor(r){super(),this.urlTree=r,Object.setPrototypeOf(this,n.prototype)}};function Ll(n){throw new b(4e3,!1)}function Ul(n){throw Es(!1,Q.GuardRejected)}var Ji=class{urlSerializer;urlTree;constructor(r,e){this.urlSerializer=r,this.urlTree=e}async lineralizeSegments(r,e){let t=[],i=e.root;for(;;){if(t=t.concat(i.segments),i.numberOfChildren===0)return t;if(i.numberOfChildren>1||!i.children[y])throw Ll(`${r.redirectTo}`);i=i.children[y]}}async applyRedirectCommands(r,e,t,i,o){let a=await jl(e,i,o);if(a instanceof fe)throw new Pn(a);let s=this.applyRedirectCreateUrlTree(a,this.urlSerializer.parse(a),r,t);if(a[0]==="/")throw new Pn(s);return s}applyRedirectCreateUrlTree(r,e,t,i){let o=this.createSegmentGroup(r,e.root,t,i);return new fe(o,this.createQueryParams(e.queryParams,this.urlTree.queryParams),e.fragment)}createQueryParams(r,e){let t={};return Object.entries(r).forEach(([i,o])=>{if(typeof o=="string"&&o[0]===":"){let s=o.substring(1);t[i]=e[s]}else t[i]=o}),t}createSegmentGroup(r,e,t,i){let o=this.createSegments(r,e.segments,t,i),a={};return Object.entries(e.children).forEach(([s,c])=>{a[s]=this.createSegmentGroup(r,c,t,i)}),new R(o,a)}createSegments(r,e,t,i){return e.map(o=>o.path[0]===":"?this.findPosParam(r,o,i):this.findOrReturn(o,t))}findPosParam(r,e,t){let i=t[e.path.substring(1)];if(!i)throw new b(4001,!1);return i}findOrReturn(r,e){let t=0;for(let i of e){if(i.path===r.path)return e.splice(t),i;t++}return r}};function jl(n,r,e){if(typeof n=="string")return Promise.resolve(n);let t=n;return Ir(bt(ae(e,()=>t(r))))}function Bl(n,r){return n.providers&&!n._injector&&(n._injector=mi(n.providers,r,`Route: ${n.path}`)),n._injector??r}function _e(n){return n.outlet||y}function zl(n,r){let e=n.filter(t=>_e(t)===r);return e.push(...n.filter(t=>_e(t)!==r)),e}var eo={matched:!1,consumedSegments:[],remainingSegments:[],parameters:{},positionalParamSegments:{}};function Rs(n){return{routeConfig:n.routeConfig,url:n.url,params:n.params,queryParams:n.queryParams,fragment:n.fragment,data:n.data,outlet:n.outlet,title:n.title,paramMap:n.paramMap,queryParamMap:n.queryParamMap}}function $l(n,r,e,t,i,o,a){let s=xs(n,r,e);if(!s.matched)return g(s);let c=Rs(o(s));return t=Bl(r,t),kl(t,r,e,i,c,a).pipe(_(l=>l===!0?s:h({},eo)))}function xs(n,r,e){if(r.path==="")return r.pathMatch==="full"&&(n.hasChildren()||e.length>0)?h({},eo):{matched:!0,consumedSegments:[],remainingSegments:e,parameters:{},positionalParamSegments:{}};let i=(r.matcher||es)(e,n,r);if(!i)return h({},eo);let o={};Object.entries(i.posParams??{}).forEach(([s,c])=>{o[s]=c.path});let a=i.consumed.length>0?h(h({},o),i.consumed[i.consumed.length-1].parameters):o;return{matched:!0,consumedSegments:i.consumed,remainingSegments:e.slice(i.consumed.length),parameters:a,positionalParamSegments:i.posParams??{}}}function Qa(n,r,e,t,i){return e.length>0&&Gl(n,e,t,i)?{segmentGroup:new R(r,Vl(t,new R(e,n.children))),slicedSegments:[]}:e.length===0&&Wl(n,e,t)?{segmentGroup:new R(n.segments,Hl(n,e,t,n.children)),slicedSegments:e}:{segmentGroup:new R(n.segments,n.children),slicedSegments:e}}function Hl(n,r,e,t){let i={};for(let o of e)if(Gr(n,r,o)&&!t[_e(o)]){let a=new R([],{});i[_e(o)]=a}return h(h({},t),i)}function Vl(n,r){let e={};e[y]=r;for(let t of n)if(t.path===""&&_e(t)!==y){let i=new R([],{});e[_e(t)]=i}return e}function Gl(n,r,e,t){return e.some(i=>!Gr(n,r,i)||!(_e(i)!==y)?!1:!(t!==void 0&&_e(i)===t))}function Wl(n,r,e){return e.some(t=>Gr(n,r,t))}function Gr(n,r,e){return(n.hasChildren()||r.length>0)&&e.pathMatch==="full"?!1:e.path===""}function ql(n,r,e){return r.length===0&&!n.children[e]}var to=class{};async function Kl(n,r,e,t,i,o,a="emptyOnly",s){return new no(n,r,e,t,i,a,o,s).recognize()}var Yl=31,no=class{injector;configLoader;rootComponentType;config;urlTree;paramsInheritanceStrategy;urlSerializer;abortSignal;applyRedirects;absoluteRedirectCount=0;allowRedirects=!0;constructor(r,e,t,i,o,a,s,c){this.injector=r,this.configLoader=e,this.rootComponentType=t,this.config=i,this.urlTree=o,this.paramsInheritanceStrategy=a,this.urlSerializer=s,this.abortSignal=c,this.applyRedirects=new Ji(this.urlSerializer,this.urlTree)}noMatchError(r){return new b(4002,`'${r.segmentGroup}'`)}async recognize(){let r=Qa(this.urlTree.root,[],[],this.config).segmentGroup,{children:e,rootSnapshot:t}=await this.match(r),i=new le(t,e),o=new Fn("",i),a=hs(t,[],this.urlTree.queryParams,this.urlTree.fragment);return a.queryParams=this.urlTree.queryParams,o.url=this.urlSerializer.serialize(a),{state:o,tree:a}}async match(r){let e=new Vt([],Object.freeze({}),Object.freeze(h({},this.urlTree.queryParams)),this.urlTree.fragment,Object.freeze({}),y,this.rootComponentType,null,{},this.injector);try{return{children:await this.processSegmentGroup(this.injector,this.config,r,y,e),rootSnapshot:e}}catch(t){if(t instanceof Pn)return this.urlTree=t.urlTree,this.match(t.urlTree.root);throw t instanceof Ne?this.noMatchError(t):t}}async processSegmentGroup(r,e,t,i,o){if(t.segments.length===0&&t.hasChildren())return this.processChildren(r,e,t,o);let a=await this.processSegment(r,e,t,t.segments,i,!0,o);return a instanceof le?[a]:[]}async processChildren(r,e,t,i){let o=[];for(let c of Object.keys(t.children))c==="primary"?o.unshift(c):o.push(c);let a=[];for(let c of o){let l=t.children[c],u=zl(e,c),m=await this.processSegmentGroup(r,u,l,c,i);a.push(...m)}let s=Ts(a);return Zl(s),s}async processSegment(r,e,t,i,o,a,s){for(let c of e)try{return await this.processSegmentAgainstRoute(c._injector??r,e,c,t,i,o,a,s)}catch(l){if(l instanceof Ne||Ss(l))continue;throw l}if(ql(t,i,o))return new to;throw new Ne(t)}async processSegmentAgainstRoute(r,e,t,i,o,a,s,c){if(_e(t)!==a&&(a===y||!Gr(i,o,t)))throw new Ne(i);if(t.redirectTo===void 0)return this.matchSegmentAgainstRoute(r,i,t,o,a,c);if(this.allowRedirects&&s)return this.expandSegmentAgainstRouteUsingRedirect(r,i,e,t,o,a,c);throw new Ne(i)}async expandSegmentAgainstRouteUsingRedirect(r,e,t,i,o,a,s){let{matched:c,parameters:l,consumedSegments:u,positionalParamSegments:m,remainingSegments:E}=xs(e,i,o);if(!c)throw new Ne(e);typeof i.redirectTo=="string"&&i.redirectTo[0]==="/"&&(this.absoluteRedirectCount++,this.absoluteRedirectCount>Yl&&(this.allowRedirects=!1));let J=this.createSnapshot(r,i,o,l,s);if(this.abortSignal.aborted)throw new Error(this.abortSignal.reason);let z=await this.applyRedirects.applyRedirectCommands(u,i.redirectTo,m,Rs(J),r),L=await this.applyRedirects.lineralizeSegments(i,z);return this.processSegment(r,t,e,L.concat(E),a,!1,s)}createSnapshot(r,e,t,i,o){let a=new Vt(t,i,Object.freeze(h({},this.urlTree.queryParams)),this.urlTree.fragment,Ql(e),_e(e),e.component??e._loadedComponent??null,e,Jl(e),r),s=ro(a,o,this.paramsInheritanceStrategy);return a.params=Object.freeze(s.params),a.data=Object.freeze(s.data),a}async matchSegmentAgainstRoute(r,e,t,i,o,a){if(this.abortSignal.aborted)throw new Error(this.abortSignal.reason);let s=re=>this.createSnapshot(r,t,re.consumedSegments,re.parameters,a),c=await Ir($l(e,t,i,r,this.urlSerializer,s,this.abortSignal));if(t.path==="**"&&(e.children={}),!c?.matched)throw new Ne(e);r=t._injector??r;let{routes:l}=await this.getChildConfig(r,t,i),u=t._loadedInjector??r,{parameters:m,consumedSegments:E,remainingSegments:J}=c,z=this.createSnapshot(r,t,E,m,a),{segmentGroup:L,slicedSegments:w}=Qa(e,E,J,l,o);if(w.length===0&&L.hasChildren()){let re=await this.processChildren(u,l,L,z);return new le(z,re)}if(l.length===0&&w.length===0)return new le(z,[]);let A=_e(t)===o,U=await this.processSegment(u,l,L,w,A?y:o,!0,z);return new le(z,U instanceof le?[U]:[])}async getChildConfig(r,e,t){if(e.children)return{routes:e.children,injector:r};if(e.loadChildren){if(e._loadedRoutes!==void 0){let o=e._loadedNgModuleFactory;return o&&!e._loadedInjector&&(e._loadedInjector=o.create(r).injector),{routes:e._loadedRoutes,injector:e._loadedInjector}}if(this.abortSignal.aborted)throw new Error(this.abortSignal.reason);if(await Ir(Nl(r,e,t,this.urlSerializer,this.abortSignal))){let o=await this.configLoader.loadChildren(r,e);return e._loadedRoutes=o.routes,e._loadedInjector=o.injector,e._loadedNgModuleFactory=o.factory,o}throw Ul(e)}return{routes:[],injector:r}}};function Zl(n){n.sort((r,e)=>r.value.outlet===y?-1:e.value.outlet===y?1:r.value.outlet.localeCompare(e.value.outlet))}function Xl(n){let r=n.value.routeConfig;return r&&r.path===""}function Ts(n){let r=[],e=new Set;for(let t of n){if(!Xl(t)){r.push(t);continue}let i=r.find(o=>t.value.routeConfig===o.value.routeConfig);i!==void 0?(i.children.push(...t.children),e.add(i)):r.push(t)}for(let t of e){let i=Ts(t.children);r.push(new le(t.value,i))}return r.filter(t=>!e.has(t))}function Ql(n){return n.data||{}}function Jl(n){return n.resolve||{}}function eu(n,r,e,t,i,o,a){return ze(async s=>{let{state:c,tree:l}=await Kl(n,r,e,t,s.extractedUrl,i,o,a);return ee(h({},s),{targetSnapshot:c,urlAfterRedirects:l})})}function tu(n){return ze(r=>{let{targetSnapshot:e,guards:{canActivateChecks:t}}=r;if(!t.length)return g(r);let i=new Set(t.map(s=>s.route)),o=new Set;for(let s of i)if(!o.has(s))for(let c of Fs(s))o.add(c);let a=0;return he(o).pipe(rn(s=>i.has(s)?nu(s,e,n):(s.data=ro(s,s.parent,n).resolve,g(void 0))),B(()=>a++),ui(1),ze(s=>a===o.size?g(r):oe))})}function Fs(n){let r=n.children.map(e=>Fs(e)).flat();return[n,...r]}function nu(n,r,e){let t=n.routeConfig,i=n._resolve;return t?.title!==void 0&&!_s(t)&&(i[Nn]=t.title),Jn(()=>(n.data=ro(n,n.parent,e).resolve,ru(i,n,r).pipe(_(o=>(n._resolvedData=o,n.data=h(h({},n.data),o),null)))))}function ru(n,r,e){let t=Hi(n);if(t.length===0)return g({});let i={};return he(t).pipe(ze(o=>iu(n[o],r,e).pipe(He(),B(a=>{if(a instanceof Gt)throw zr(new tt,a);i[o]=a}))),ui(1),_(()=>i),nn(o=>Ss(o)?oe:Qn(o)))}function iu(n,r,e){let t=r._environmentInjector,i=Kt(n,t),o=i.resolve?i.resolve(r,e):ae(t,()=>i(r,e));return bt(o)}function Ja(n){return G(r=>{let e=n(r);return e?he(e).pipe(_(()=>r)):g(r)})}var so=(()=>{class n{buildTitle(e){let t,i=e.root;for(;i!==void 0;)t=this.getResolvedTitleForRoute(i)??t,i=i.children.find(o=>o.outlet===y);return t}getResolvedTitleForRoute(e){return e.data[Nn]}static \u0275fac=function(t){return new(t||n)};static \u0275prov=p({token:n,factory:()=>d(Os),providedIn:"root"})}return n})(),Os=(()=>{class n extends so{title;constructor(e){super(),this.title=e}updateTitle(e){let t=this.buildTitle(e);t!==void 0&&this.title.setTitle(t)}static \u0275fac=function(t){return new(t||n)(v(Ga))};static \u0275prov=p({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})(),jn=new f("",{factory:()=>({})}),Bn=new f(""),Ps=(()=>{class n{componentLoaders=new WeakMap;childrenLoaders=new WeakMap;onLoadStartListener;onLoadEndListener;compiler=d(ga);async loadComponent(e,t){if(this.componentLoaders.get(t))return this.componentLoaders.get(t);if(t._loadedComponent)return Promise.resolve(t._loadedComponent);this.onLoadStartListener&&this.onLoadStartListener(t);let i=(async()=>{try{let o=await ns(ae(e,()=>t.loadComponent())),a=await Ls(ks(o));return this.onLoadEndListener&&this.onLoadEndListener(t),t._loadedComponent=a,a}finally{this.componentLoaders.delete(t)}})();return this.componentLoaders.set(t,i),i}loadChildren(e,t){if(this.childrenLoaders.get(t))return this.childrenLoaders.get(t);if(t._loadedRoutes)return Promise.resolve({routes:t._loadedRoutes,injector:t._loadedInjector});this.onLoadStartListener&&this.onLoadStartListener(t);let i=(async()=>{try{let o=await Ns(t,this.compiler,e,this.onLoadEndListener);return t._loadedRoutes=o.routes,t._loadedInjector=o.injector,t._loadedNgModuleFactory=o.factory,o}finally{this.childrenLoaders.delete(t)}})();return this.childrenLoaders.set(t,i),i}static \u0275fac=function(t){return new(t||n)};static \u0275prov=p({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();async function Ns(n,r,e,t){let i=await ns(ae(e,()=>n.loadChildren())),o=await Ls(ks(i)),a;o instanceof la||Array.isArray(o)?a=o:a=await r.compileModuleAsync(o),t&&t(n);let s,c,l=!1,u;return Array.isArray(a)?(c=a,l=!0):(s=a.create(e).injector,u=a,c=s.get(Bn,[],{optional:!0,self:!0}).flat()),{routes:c.map(ao),injector:s,factory:u}}function ou(n){return n&&typeof n=="object"&&"default"in n}function ks(n){return ou(n)?n.default:n}async function Ls(n){return n}var Wr=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275prov=p({token:n,factory:()=>d(au),providedIn:"root"})}return n})(),au=(()=>{class n{shouldProcessUrl(e){return!0}extract(e){return e}merge(e,t){return e}static \u0275fac=function(t){return new(t||n)};static \u0275prov=p({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})(),Us=new f("");var su=()=>{},js=new f(""),Bs=(()=>{class n{currentNavigation=Re(null,{equal:()=>!1});currentTransition=null;lastSuccessfulNavigation=Re(null);events=new T;transitionAbortWithErrorSubject=new T;configLoader=d(Ps);environmentInjector=d(se);destroyRef=d(er);urlSerializer=d(kn);rootContexts=d(qt);location=d(Ot);inputBindingEnabled=d(Vr,{optional:!0})!==null;titleStrategy=d(so);options=d(jn,{optional:!0})||{};paramsInheritanceStrategy=this.options.paramsInheritanceStrategy||"emptyOnly";urlHandlingStrategy=d(Wr);createViewTransition=d(Us,{optional:!0});navigationErrorHandler=d(js,{optional:!0});navigationId=0;get hasRequestedNavigation(){return this.navigationId!==0}transitions;afterPreactivation=()=>g(void 0);rootComponentType=null;destroyed=!1;constructor(){let e=i=>this.events.next(new Or(i)),t=i=>this.events.next(new Pr(i));this.configLoader.onLoadEndListener=t,this.configLoader.onLoadStartListener=e,this.destroyRef.onDestroy(()=>{this.destroyed=!0})}complete(){this.transitions?.complete()}handleNavigationRequest(e){let t=++this.navigationId;Ze(()=>{this.transitions?.next(ee(h({},e),{extractedUrl:this.urlHandlingStrategy.extract(e.rawUrl),targetSnapshot:null,targetRouterState:null,guards:{canActivateChecks:[],canDeactivateChecks:[]},guardsResult:null,id:t,routesRecognizeHandler:{},beforeActivateHandler:{}}))})}setupNavigations(e){return this.transitions=new ie(null),this.transitions.pipe(H(t=>t!==null),G(t=>{let i=!1,o=new AbortController,a=()=>!i&&this.currentTransition?.id===t.id;return g(t).pipe(G(s=>{if(this.navigationId>t.id)return this.cancelNavigationTransition(t,"",Q.SupersededByNewNavigation),oe;this.currentTransition=t;let c=this.lastSuccessfulNavigation();this.currentNavigation.set({id:s.id,initialUrl:s.rawUrl,extractedUrl:s.extractedUrl,targetBrowserUrl:typeof s.extras.browserUrl=="string"?this.urlSerializer.parse(s.extras.browserUrl):s.extras.browserUrl,trigger:s.source,extras:s.extras,previousNavigation:c?ee(h({},c),{previousNavigation:null}):null,abort:()=>o.abort(),routesRecognizeHandler:s.routesRecognizeHandler,beforeActivateHandler:s.beforeActivateHandler});let l=!e.navigated||this.isUpdatingInternalState()||this.isUpdatedBrowserUrl(),u=s.extras.onSameUrlNavigation??e.onSameUrlNavigation;if(!l&&u!=="reload")return this.events.next(new Le(s.id,this.urlSerializer.serialize(s.rawUrl),"",An.IgnoredSameUrlNavigation)),s.resolve(!1),oe;if(this.urlHandlingStrategy.shouldProcessUrl(s.rawUrl))return g(s).pipe(G(m=>(this.events.next(new gt(m.id,this.urlSerializer.serialize(m.extractedUrl),m.source,m.restoredState)),m.id!==this.navigationId?oe:Promise.resolve(m))),eu(this.environmentInjector,this.configLoader,this.rootComponentType,e.config,this.urlSerializer,this.paramsInheritanceStrategy,o.signal),B(m=>{t.targetSnapshot=m.targetSnapshot,t.urlAfterRedirects=m.urlAfterRedirects,this.currentNavigation.update(E=>(E.finalUrl=m.urlAfterRedirects,E)),this.events.next(new xn)}),G(m=>he(t.routesRecognizeHandler.deferredHandle??g(void 0)).pipe(_(()=>m))),B(()=>{let m=new Rn(s.id,this.urlSerializer.serialize(s.extractedUrl),this.urlSerializer.serialize(s.urlAfterRedirects),s.targetSnapshot);this.events.next(m)}));if(l&&this.urlHandlingStrategy.shouldProcessUrl(s.currentRawUrl)){let{id:m,extractedUrl:E,source:J,restoredState:z,extras:L}=s,w=new gt(m,this.urlSerializer.serialize(E),J,z);this.events.next(w);let A=bs(this.rootComponentType,this.environmentInjector).snapshot;return this.currentTransition=t=ee(h({},s),{targetSnapshot:A,urlAfterRedirects:E,extras:ee(h({},L),{skipLocationChange:!1,replaceUrl:!1})}),this.currentNavigation.update(U=>(U.finalUrl=E,U)),g(t)}else return this.events.next(new Le(s.id,this.urlSerializer.serialize(s.extractedUrl),"",An.IgnoredByUrlHandlingStrategy)),s.resolve(!1),oe}),_(s=>{let c=new Rr(s.id,this.urlSerializer.serialize(s.extractedUrl),this.urlSerializer.serialize(s.urlAfterRedirects),s.targetSnapshot);return this.events.next(c),this.currentTransition=t=ee(h({},s),{guards:gl(s.targetSnapshot,s.currentSnapshot,this.rootContexts)}),t}),Ml(s=>this.events.next(s)),G(s=>{if(t.guardsResult=s.guardsResult,s.guardsResult&&typeof s.guardsResult!="boolean")throw zr(this.urlSerializer,s.guardsResult);let c=new xr(s.id,this.urlSerializer.serialize(s.extractedUrl),this.urlSerializer.serialize(s.urlAfterRedirects),s.targetSnapshot,!!s.guardsResult);if(this.events.next(c),!a())return oe;if(!s.guardsResult)return this.cancelNavigationTransition(s,"",Q.GuardRejected),oe;if(s.guards.canActivateChecks.length===0)return g(s);let l=new Tr(s.id,this.urlSerializer.serialize(s.extractedUrl),this.urlSerializer.serialize(s.urlAfterRedirects),s.targetSnapshot);if(this.events.next(l),!a())return oe;let u=!1;return g(s).pipe(tu(this.paramsInheritanceStrategy),B({next:()=>{u=!0;let m=new Fr(s.id,this.urlSerializer.serialize(s.extractedUrl),this.urlSerializer.serialize(s.urlAfterRedirects),s.targetSnapshot);this.events.next(m)},complete:()=>{u||this.cancelNavigationTransition(s,"",Q.NoDataFromResolver)}}))}),Ja(s=>{let c=u=>{let m=[];if(u.routeConfig?._loadedComponent)u.component=u.routeConfig?._loadedComponent;else if(u.routeConfig?.loadComponent){let E=u._environmentInjector;m.push(this.configLoader.loadComponent(E,u.routeConfig).then(J=>{u.component=J}))}for(let E of u.children)m.push(...c(E));return m},l=c(s.targetSnapshot.root);return l.length===0?g(s):he(Promise.all(l).then(()=>s))}),Ja(()=>this.afterPreactivation()),G(()=>{let{currentSnapshot:s,targetSnapshot:c}=t,l=this.createViewTransition?.(this.environmentInjector,s.root,c.root);return l?he(l).pipe(_(()=>t)):g(t)}),q(1),G(s=>{let c=hl(e.routeReuseStrategy,s.targetSnapshot,s.currentRouterState);this.currentTransition=t=s=ee(h({},s),{targetRouterState:c}),this.currentNavigation.update(u=>(u.targetRouterState=c,u)),this.events.next(new $t);let l=t.beforeActivateHandler.deferredHandle;return l?he(l.then(()=>s)):g(s)}),B(s=>{new Qi(e.routeReuseStrategy,t.targetRouterState,t.currentRouterState,c=>this.events.next(c),this.inputBindingEnabled).activate(this.rootContexts),a()&&(i=!0,this.currentNavigation.update(c=>(c.abort=su,c)),this.lastSuccessfulNavigation.set(Ze(this.currentNavigation)),this.events.next(new ke(s.id,this.urlSerializer.serialize(s.extractedUrl),this.urlSerializer.serialize(s.urlAfterRedirects))),this.titleStrategy?.updateTitle(s.targetRouterState.snapshot),s.resolve(!0))}),wt(Is(o.signal).pipe(H(()=>!i&&!t.targetRouterState),B(()=>{this.cancelNavigationTransition(t,o.signal.reason+"",Q.Aborted)}))),B({complete:()=>{i=!0}}),wt(this.transitionAbortWithErrorSubject.pipe(B(s=>{throw s}))),Dt(()=>{o.abort(),i||this.cancelNavigationTransition(t,"",Q.SupersededByNewNavigation),this.currentTransition?.id===t.id&&(this.currentNavigation.set(null),this.currentTransition=null)}),nn(s=>{if(i=!0,this.destroyed)return t.resolve(!1),oe;if(Cs(s))this.events.next(new me(t.id,this.urlSerializer.serialize(t.extractedUrl),s.message,s.cancellationCode)),fl(s)?this.events.next(new Ht(s.url,s.navigationBehaviorOptions)):t.resolve(!1);else{let c=new vt(t.id,this.urlSerializer.serialize(t.extractedUrl),s,t.targetSnapshot??void 0);try{let l=ae(this.environmentInjector,()=>this.navigationErrorHandler?.(c));if(l instanceof Gt){let{message:u,cancellationCode:m}=zr(this.urlSerializer,l);this.events.next(new me(t.id,this.urlSerializer.serialize(t.extractedUrl),u,m)),this.events.next(new Ht(l.redirectTo,l.navigationBehaviorOptions))}else throw this.events.next(c),s}catch(l){this.options.resolveNavigationPromiseOnError?t.resolve(!1):t.reject(l)}}return oe}))}))}cancelNavigationTransition(e,t,i){let o=new me(e.id,this.urlSerializer.serialize(e.extractedUrl),t,i);this.events.next(o),e.resolve(!1)}isUpdatingInternalState(){return this.currentTransition?.extractedUrl.toString()!==this.currentTransition?.currentUrlTree.toString()}isUpdatedBrowserUrl(){let e=this.urlHandlingStrategy.extract(this.urlSerializer.parse(this.location.path(!0))),t=Ze(this.currentNavigation),i=t?.targetBrowserUrl??t?.extractedUrl;return e.toString()!==i?.toString()&&!t?.extras.skipLocationChange}static \u0275fac=function(t){return new(t||n)};static \u0275prov=p({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();function cu(n){return n!==Sn}var zs=new f("");var $s=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275prov=p({token:n,factory:()=>d(du),providedIn:"root"})}return n})(),Hr=class{shouldDetach(r){return!1}store(r,e){}shouldAttach(r){return!1}retrieve(r){return null}shouldReuseRoute(r,e){return r.routeConfig===e.routeConfig}shouldDestroyInjector(r){return!0}},du=(()=>{class n extends Hr{static \u0275fac=(()=>{let e;return function(i){return(e||(e=Et(n)))(i||n)}})();static \u0275prov=p({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})(),co=(()=>{class n{urlSerializer=d(kn);options=d(jn,{optional:!0})||{};canceledNavigationResolution=this.options.canceledNavigationResolution||"replace";location=d(Ot);urlHandlingStrategy=d(Wr);urlUpdateStrategy=this.options.urlUpdateStrategy||"deferred";currentUrlTree=new fe;getCurrentUrlTree(){return this.currentUrlTree}rawUrlTree=this.currentUrlTree;getRawUrlTree(){return this.rawUrlTree}createBrowserPath({finalUrl:e,initialUrl:t,targetBrowserUrl:i}){let o=e!==void 0?this.urlHandlingStrategy.merge(e,t):t,a=i??o;return a instanceof fe?this.urlSerializer.serialize(a):a}routerUrlState(e){return e?.targetBrowserUrl===void 0||e?.finalUrl===void 0?{}:{\u0275routerUrl:this.urlSerializer.serialize(e.finalUrl)}}commitTransition({targetRouterState:e,finalUrl:t,initialUrl:i}){t&&e?(this.currentUrlTree=t,this.rawUrlTree=this.urlHandlingStrategy.merge(t,i),this.routerState=e):this.rawUrlTree=i}routerState=bs(null,d(se));getRouterState(){return this.routerState}_stateMemento=this.createStateMemento();get stateMemento(){return this._stateMemento}updateStateMemento(){this._stateMemento=this.createStateMemento()}createStateMemento(){return{rawUrlTree:this.rawUrlTree,currentUrlTree:this.currentUrlTree,routerState:this.routerState}}restoredState(){return this.location.getState()}static \u0275fac=function(t){return new(t||n)};static \u0275prov=p({token:n,factory:()=>d(lu),providedIn:"root"})}return n})(),lu=(()=>{class n extends co{currentPageId=0;lastSuccessfulId=-1;get browserPageId(){return this.canceledNavigationResolution!=="computed"?this.currentPageId:this.restoredState()?.\u0275routerPageId??this.currentPageId}registerNonRouterCurrentEntryChangeListener(e){return this.location.subscribe(t=>{t.type==="popstate"&&setTimeout(()=>{e(t.url,t.state,"popstate",{replaceUrl:!0})})})}handleRouterEvent(e,t){e instanceof gt?this.updateStateMemento():e instanceof Le?this.commitTransition(t):e instanceof Rn?this.urlUpdateStrategy==="eager"&&(t.extras.skipLocationChange||this.setBrowserUrl(this.createBrowserPath(t),t)):e instanceof $t?(this.commitTransition(t),this.urlUpdateStrategy==="deferred"&&!t.extras.skipLocationChange&&this.setBrowserUrl(this.createBrowserPath(t),t)):e instanceof me&&!vs(e)?this.restoreHistory(t):e instanceof vt?this.restoreHistory(t,!0):e instanceof ke&&(this.lastSuccessfulId=e.id,this.currentPageId=this.browserPageId)}setBrowserUrl(e,t){let{extras:i,id:o}=t,{replaceUrl:a,state:s}=i;if(this.location.isCurrentPathEqualTo(e)||a){let c=this.browserPageId,l=h(h({},s),this.generateNgRouterState(o,c,t));this.location.replaceState(e,"",l)}else{let c=h(h({},s),this.generateNgRouterState(o,this.browserPageId+1,t));this.location.go(e,"",c)}}restoreHistory(e,t=!1){if(this.canceledNavigationResolution==="computed"){let i=this.browserPageId,o=this.currentPageId-i;o!==0?this.location.historyGo(o):this.getCurrentUrlTree()===e.finalUrl&&o===0&&(this.resetInternalState(e),this.resetUrlToCurrentUrlTree())}else this.canceledNavigationResolution==="replace"&&(t&&this.resetInternalState(e),this.resetUrlToCurrentUrlTree())}resetInternalState({finalUrl:e}){this.routerState=this.stateMemento.routerState,this.currentUrlTree=this.stateMemento.currentUrlTree,this.rawUrlTree=this.urlHandlingStrategy.merge(this.currentUrlTree,e??this.rawUrlTree)}resetUrlToCurrentUrlTree(){this.location.replaceState(this.urlSerializer.serialize(this.getRawUrlTree()),"",this.generateNgRouterState(this.lastSuccessfulId,this.currentPageId))}generateNgRouterState(e,t,i){return this.canceledNavigationResolution==="computed"?h({navigationId:e,\u0275routerPageId:t},this.routerUrlState(i)):h({navigationId:e},this.routerUrlState(i))}static \u0275fac=(()=>{let e;return function(i){return(e||(e=Et(n)))(i||n)}})();static \u0275prov=p({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();function lo(n,r){n.events.pipe(H(e=>e instanceof ke||e instanceof me||e instanceof vt||e instanceof Le),_(e=>e instanceof ke||e instanceof Le?0:(e instanceof me?e.code===Q.Redirect||e.code===Q.SupersededByNewNavigation:!1)?2:1),H(e=>e!==2),q(1)).subscribe(()=>{r()})}var nt=(()=>{class n{get currentUrlTree(){return this.stateManager.getCurrentUrlTree()}get rawUrlTree(){return this.stateManager.getRawUrlTree()}disposed=!1;nonRouterCurrentEntryChangeSubscription;console=d(fi);stateManager=d(co);options=d(jn,{optional:!0})||{};pendingTasks=d(qo);urlUpdateStrategy=this.options.urlUpdateStrategy||"deferred";navigationTransitions=d(Bs);urlSerializer=d(kn);location=d(Ot);urlHandlingStrategy=d(Wr);injector=d(se);_events=new T;get events(){return this._events}get routerState(){return this.stateManager.getRouterState()}navigated=!1;routeReuseStrategy=d($s);injectorCleanup=d(zs,{optional:!0});onSameUrlNavigation=this.options.onSameUrlNavigation||"ignore";config=d(Bn,{optional:!0})?.flat()??[];componentInputBindingEnabled=!!d(Vr,{optional:!0});currentNavigation=this.navigationTransitions.currentNavigation.asReadonly();constructor(){this.resetConfig(this.config),this.navigationTransitions.setupNavigations(this).subscribe({error:e=>{}}),this.subscribeToNavigationEvents()}eventsSubscription=new we;subscribeToNavigationEvents(){let e=this.navigationTransitions.events.subscribe(t=>{try{let i=this.navigationTransitions.currentTransition,o=Ze(this.navigationTransitions.currentNavigation);if(i!==null&&o!==null){if(this.stateManager.handleRouterEvent(t,o),t instanceof me&&t.code!==Q.Redirect&&t.code!==Q.SupersededByNewNavigation)this.navigated=!0;else if(t instanceof ke)this.navigated=!0,this.injectorCleanup?.(this.routeReuseStrategy,this.routerState,this.config);else if(t instanceof Ht){let a=t.navigationBehaviorOptions,s=this.urlHandlingStrategy.merge(t.url,i.currentRawUrl),c=h({scroll:i.extras.scroll,browserUrl:i.extras.browserUrl,info:i.extras.info,skipLocationChange:i.extras.skipLocationChange,replaceUrl:i.extras.replaceUrl||this.urlUpdateStrategy==="eager"||cu(i.source)},a);this.scheduleNavigation(s,Sn,null,c,{resolve:i.resolve,reject:i.reject,promise:i.promise})}}ll(t)&&this._events.next(t)}catch(i){this.navigationTransitions.transitionAbortWithErrorSubject.next(i)}});this.eventsSubscription.add(e)}resetRootComponentType(e){this.routerState.root.component=e,this.navigationTransitions.rootComponentType=e}initialNavigation(){this.setUpLocationChangeListener(),this.navigationTransitions.hasRequestedNavigation||this.navigateToSyncWithBrowser(this.location.path(!0),Sn,this.stateManager.restoredState(),{replaceUrl:!0})}setUpLocationChangeListener(){this.nonRouterCurrentEntryChangeSubscription??=this.stateManager.registerNonRouterCurrentEntryChangeListener((e,t,i,o)=>{this.navigateToSyncWithBrowser(e,i,t,o)})}navigateToSyncWithBrowser(e,t,i,o){let a=i?.navigationId?i:null,s=i?.\u0275routerUrl??e;if(i?.\u0275routerUrl&&(o=ee(h({},o),{browserUrl:e})),i){let l=h({},i);delete l.navigationId,delete l.\u0275routerPageId,delete l.\u0275routerUrl,Object.keys(l).length!==0&&(o.state=l)}let c=this.parseUrl(s);this.scheduleNavigation(c,t,a,o).catch(l=>{this.disposed||this.injector.get(tr)(l)})}get url(){return this.serializeUrl(this.currentUrlTree)}getCurrentNavigation(){return Ze(this.navigationTransitions.currentNavigation)}get lastSuccessfulNavigation(){return this.navigationTransitions.lastSuccessfulNavigation}resetConfig(e){this.config=e.map(ao),this.navigated=!1}ngOnDestroy(){this.dispose()}dispose(){this._events.unsubscribe(),this.navigationTransitions.complete(),this.nonRouterCurrentEntryChangeSubscription?.unsubscribe(),this.nonRouterCurrentEntryChangeSubscription=void 0,this.disposed=!0,this.eventsSubscription.unsubscribe()}createUrlTree(e,t={}){let{relativeTo:i,queryParams:o,fragment:a,queryParamsHandling:s,preserveFragment:c}=t,l=c?this.currentUrlTree.fragment:a,u=null;switch(s??this.options.defaultQueryParamsHandling){case"merge":u=h(h({},this.currentUrlTree.queryParams),o);break;case"preserve":u=this.currentUrlTree.queryParams;break;default:u=o||null}u!==null&&(u=this.removeEmptyProps(u));let m;try{let E=i?i.snapshot:this.routerState.snapshot.root;m=ps(E)}catch{(typeof e[0]!="string"||e[0][0]!=="/")&&(e=[]),m=this.currentUrlTree.root}return ms(m,e,u,l??null,this.urlSerializer)}navigateByUrl(e,t={skipLocationChange:!1}){let i=zt(e)?e:this.parseUrl(e),o=this.urlHandlingStrategy.merge(i,this.rawUrlTree);return this.scheduleNavigation(o,Sn,null,t)}navigate(e,t={skipLocationChange:!1}){return uu(e),this.navigateByUrl(this.createUrlTree(e,t),t)}serializeUrl(e){return this.urlSerializer.serialize(e)}parseUrl(e){try{return this.urlSerializer.parse(e)}catch{return this.console.warn(at(4018,!1)),this.urlSerializer.parse("/")}}isActive(e,t){let i;if(t===!0?i=h({},is):t===!1?i=h({},Vi):i=h(h({},Vi),t),zt(e))return qa(this.currentUrlTree,e,i);let o=this.parseUrl(e);return qa(this.currentUrlTree,o,i)}removeEmptyProps(e){return Object.entries(e).reduce((t,[i,o])=>(o!=null&&(t[i]=o),t),{})}scheduleNavigation(e,t,i,o,a){if(this.disposed)return Promise.resolve(!1);let s,c,l;a?(s=a.resolve,c=a.reject,l=a.promise):l=new Promise((m,E)=>{s=m,c=E});let u=this.pendingTasks.add();return lo(this,()=>{queueMicrotask(()=>this.pendingTasks.remove(u))}),this.navigationTransitions.handleNavigationRequest({source:t,restoredState:i,currentUrlTree:this.currentUrlTree,currentRawUrl:this.currentUrlTree,rawUrl:e,extras:o,resolve:s,reject:c,promise:l,currentSnapshot:this.routerState.snapshot,currentRouterState:this.routerState}),l.catch(Promise.reject.bind(Promise))}static \u0275fac=function(t){return new(t||n)};static \u0275prov=p({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();function uu(n){for(let r=0;r<n.length;r++)if(n[r]==null)throw new b(4008,!1)}var mu=new f("");function uo(n,...r){return Ae([{provide:Bn,multi:!0,useValue:n},[],{provide:Me,useFactory:fu},{provide:ua,multi:!0,useFactory:gu},r.map(e=>e.\u0275providers)])}function fu(){return d(nt).routerState.root}function gu(){let n=d(K);return r=>{let e=n.get(qe);if(r!==e.components[0])return;let t=n.get(nt),i=n.get(vu);n.get(bu)===1&&t.initialNavigation(),n.get(yu,null,{optional:!0})?.setUpPreloading(),n.get(mu,null,{optional:!0})?.init(),t.resetRootComponentType(e.componentTypes[0]),i.closed||(i.next(),i.complete(),i.unsubscribe())}}var vu=new f("",{factory:()=>new T}),bu=new f("",{factory:()=>1});var yu=new f("");var Du="@",wu=(()=>{class n{doc;delegate;zone;animationType;moduleImpl;_rendererFactoryPromise=null;scheduler=null;injector=d(K);loadingSchedulerFn=d(Eu,{optional:!0});_engine;constructor(e,t,i,o,a){this.doc=e,this.delegate=t,this.zone=i,this.animationType=o,this.moduleImpl=a}ngOnDestroy(){this._engine?.flush()}loadImpl(){let e=()=>this.moduleImpl??import("./chunk-2XHK7NDD.js").then(i=>i),t;return this.loadingSchedulerFn?t=this.loadingSchedulerFn(e):t=e(),t.catch(i=>{throw new b(5300,!1)}).then(({\u0275createEngine:i,\u0275AnimationRendererFactory:o})=>{this._engine=i(this.animationType,this.doc);let a=new o(this.delegate,this._engine,this.zone);return this.delegate=a,a})}createRenderer(e,t){let i=this.delegate.createRenderer(e,t);if(i.\u0275type===0)return i;typeof i.throwOnSyntheticProps=="boolean"&&(i.throwOnSyntheticProps=!1);let o=new ho(i);return t?.data?.animation&&!this._rendererFactoryPromise&&(this._rendererFactoryPromise=this.loadImpl()),this._rendererFactoryPromise?.then(a=>{let s=a.createRenderer(e,t);o.use(s),this.scheduler??=this.injector.get(Yo,null,{optional:!0}),this.scheduler?.notify(10)}).catch(a=>{o.use(i)}),o}begin(){this.delegate.begin?.()}end(){this.delegate.end?.()}whenRenderingDone(){return this.delegate.whenRenderingDone?.()??Promise.resolve()}componentReplaced(e){this._engine?.flush(),this.delegate.componentReplaced?.(e)}static \u0275fac=function(t){da()};static \u0275prov=p({token:n,factory:n.\u0275fac})}return n})(),ho=class{delegate;replay=[];\u0275type=1;constructor(r){this.delegate=r}use(r){if(this.delegate=r,this.replay!==null){for(let e of this.replay)e(r);this.replay=null}}get data(){return this.delegate.data}destroy(){this.replay=null,this.delegate.destroy()}createElement(r,e){return this.delegate.createElement(r,e)}createComment(r){return this.delegate.createComment(r)}createText(r){return this.delegate.createText(r)}get destroyNode(){return this.delegate.destroyNode}appendChild(r,e){this.delegate.appendChild(r,e)}insertBefore(r,e,t,i){this.delegate.insertBefore(r,e,t,i)}removeChild(r,e,t,i){this.delegate.removeChild(r,e,t,i)}selectRootElement(r,e){return this.delegate.selectRootElement(r,e)}parentNode(r){return this.delegate.parentNode(r)}nextSibling(r){return this.delegate.nextSibling(r)}setAttribute(r,e,t,i){this.delegate.setAttribute(r,e,t,i)}removeAttribute(r,e,t){this.delegate.removeAttribute(r,e,t)}addClass(r,e){this.delegate.addClass(r,e)}removeClass(r,e){this.delegate.removeClass(r,e)}setStyle(r,e,t,i){this.delegate.setStyle(r,e,t,i)}removeStyle(r,e,t){this.delegate.removeStyle(r,e,t)}setProperty(r,e,t){this.shouldReplay(e)&&this.replay.push(i=>i.setProperty(r,e,t)),this.delegate.setProperty(r,e,t)}setValue(r,e){this.delegate.setValue(r,e)}listen(r,e,t,i){return this.shouldReplay(e)&&this.replay.push(o=>o.listen(r,e,t,i)),this.delegate.listen(r,e,t,i)}shouldReplay(r){return this.replay!==null&&r.startsWith(Du)}},Eu=new f("");function Hs(n="animations"){return hi("NgAsyncAnimations"),Ae([{provide:Ge,useFactory:()=>new wu(d(I),d(yn),d(j),n)},{provide:nr,useValue:n==="noop"?"NoopAnimations":"BrowserAnimations"}])}var po;try{po=typeof Intl<"u"&&Intl.v8BreakIterator}catch{po=!1}var Ue=(()=>{class n{_platformId=d(Ct);isBrowser=this._platformId?Sa(this._platformId):typeof document=="object"&&!!document;EDGE=this.isBrowser&&/(edge)/i.test(navigator.userAgent);TRIDENT=this.isBrowser&&/(msie|trident)/i.test(navigator.userAgent);BLINK=this.isBrowser&&!!(window.chrome||po)&&typeof CSS<"u"&&!this.EDGE&&!this.TRIDENT;WEBKIT=this.isBrowser&&/AppleWebKit/i.test(navigator.userAgent)&&!this.BLINK&&!this.EDGE&&!this.TRIDENT;IOS=this.isBrowser&&/iPad|iPhone|iPod/.test(navigator.userAgent)&&!("MSStream"in window);FIREFOX=this.isBrowser&&/(firefox|minefield)/i.test(navigator.userAgent);ANDROID=this.isBrowser&&/android/i.test(navigator.userAgent)&&!this.TRIDENT;SAFARI=this.isBrowser&&/safari/i.test(navigator.userAgent)&&this.WEBKIT;constructor(){}static \u0275fac=function(t){return new(t||n)};static \u0275prov=p({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();var Vs=new Set,yt,mo=(()=>{class n{_platform=d(Ue);_nonce=d(St,{optional:!0});_matchMedia;constructor(){this._matchMedia=this._platform.isBrowser&&window.matchMedia?window.matchMedia.bind(window):Su}matchMedia(e){return(this._platform.WEBKIT||this._platform.BLINK)&&Cu(e,this._nonce),this._matchMedia(e)}static \u0275fac=function(t){return new(t||n)};static \u0275prov=p({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();function Cu(n,r){if(!Vs.has(n))try{yt||(yt=document.createElement("style"),r&&yt.setAttribute("nonce",r),yt.setAttribute("type","text/css"),document.head.appendChild(yt)),yt.sheet&&(yt.sheet.insertRule(`@media ${n} {body{ }}`,0),Vs.add(n))}catch(e){console.error(e)}}function Su(n){return{matches:n==="all"||n==="",media:n,addListener:()=>{},removeListener:()=>{}}}var Iu=new f("MATERIAL_ANIMATIONS"),Gs=null;function fo(){return d(Iu,{optional:!0})?.animationsDisabled||d(nr,{optional:!0})==="NoopAnimations"?"di-disabled":(Gs??=d(mo).matchMedia("(prefers-reduced-motion)").matches,Gs?"reduced-motion":"enabled")}function Yt(){return fo()!=="enabled"}var ge=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=P({type:n});static \u0275inj=O({})}return n})();var Mu=["determinateSpinner"];function Au(n,r){if(n&1&&(cn(),M(0,"svg",11),de(1,"circle",12),C()),n&2){let e=Se();te("viewBox",e._viewBox()),D(),xt("stroke-dasharray",e._strokeCircumference(),"px")("stroke-dashoffset",e._strokeCircumference()/2,"px")("stroke-width",e._circleStrokeWidth(),"%"),te("r",e._circleRadius())}}var Ru=new f("mat-progress-spinner-default-options",{providedIn:"root",factory:()=>({diameter:Ws})}),Ws=100,xu=10,qs=(()=>{class n{_elementRef=d(Y);_noopAnimations;get color(){return this._color||this._defaultColor}set color(e){this._color=e}_color;_defaultColor="primary";_determinateCircle;constructor(){let e=d(Ru),t=fo(),i=this._elementRef.nativeElement;this._noopAnimations=t==="di-disabled"&&!!e&&!e._forceAnimations,this.mode=i.nodeName.toLowerCase()==="mat-spinner"?"indeterminate":"determinate",!this._noopAnimations&&t==="reduced-motion"&&i.classList.add("mat-progress-spinner-reduced-motion"),e&&(e.color&&(this.color=this._defaultColor=e.color),e.diameter&&(this.diameter=e.diameter),e.strokeWidth&&(this.strokeWidth=e.strokeWidth))}mode;get value(){return this.mode==="determinate"?this._value:0}set value(e){this._value=Math.max(0,Math.min(100,e||0))}_value=0;get diameter(){return this._diameter}set diameter(e){this._diameter=e||0}_diameter=Ws;get strokeWidth(){return this._strokeWidth??this.diameter/10}set strokeWidth(e){this._strokeWidth=e||0}_strokeWidth;_circleRadius(){return(this.diameter-xu)/2}_viewBox(){let e=this._circleRadius()*2+this.strokeWidth;return`0 0 ${e} ${e}`}_strokeCircumference(){return 2*Math.PI*this._circleRadius()}_strokeDashOffset(){return this.mode==="determinate"?this._strokeCircumference()*(100-this._value)/100:null}_circleStrokeWidth(){return this.strokeWidth/this.diameter*100}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=x({type:n,selectors:[["mat-progress-spinner"],["mat-spinner"]],viewQuery:function(t,i){if(t&1&&dr(Mu,5),t&2){let o;ct(o=dt())&&(i._determinateCircle=o.first)}},hostAttrs:["role","progressbar","tabindex","-1",1,"mat-mdc-progress-spinner","mdc-circular-progress"],hostVars:18,hostBindings:function(t,i){t&2&&(te("aria-valuemin",0)("aria-valuemax",100)("aria-valuenow",i.mode==="determinate"?i.value:null)("mode",i.mode),Tt("mat-"+i.color),xt("width",i.diameter,"px")("height",i.diameter,"px")("--mat-progress-spinner-size",i.diameter+"px")("--mat-progress-spinner-active-indicator-width",i.diameter+"px"),X("_mat-animation-noopable",i._noopAnimations)("mdc-circular-progress--indeterminate",i.mode==="indeterminate"))},inputs:{color:"color",mode:"mode",value:[2,"value","value",Xe],diameter:[2,"diameter","diameter",Xe],strokeWidth:[2,"strokeWidth","strokeWidth",Xe]},exportAs:["matProgressSpinner"],decls:14,vars:11,consts:[["circle",""],["determinateSpinner",""],["aria-hidden","true",1,"mdc-circular-progress__determinate-container"],["xmlns","http://www.w3.org/2000/svg","focusable","false",1,"mdc-circular-progress__determinate-circle-graphic"],["cx","50%","cy","50%",1,"mdc-circular-progress__determinate-circle"],["aria-hidden","true",1,"mdc-circular-progress__indeterminate-container"],[1,"mdc-circular-progress__spinner-layer"],[1,"mdc-circular-progress__circle-clipper","mdc-circular-progress__circle-left"],[3,"ngTemplateOutlet"],[1,"mdc-circular-progress__gap-patch"],[1,"mdc-circular-progress__circle-clipper","mdc-circular-progress__circle-right"],["xmlns","http://www.w3.org/2000/svg","focusable","false",1,"mdc-circular-progress__indeterminate-circle-graphic"],["cx","50%","cy","50%"]],template:function(t,i){if(t&1&&(ar(0,Au,2,8,"ng-template",null,0,fa),M(2,"div",2,1),cn(),M(4,"svg",3),de(5,"circle",4),C()(),Wo(),M(6,"div",5)(7,"div",6)(8,"div",7),cr(9,8),C(),M(10,"div",9),cr(11,8),C(),M(12,"div",10),cr(13,8),C()()()),t&2){let o=ma(1);D(4),te("viewBox",i._viewBox()),D(),xt("stroke-dasharray",i._strokeCircumference(),"px")("stroke-dashoffset",i._strokeDashOffset(),"px")("stroke-width",i._circleStrokeWidth(),"%"),te("r",i._circleRadius()),D(4),Z("ngTemplateOutlet",o),D(2),Z("ngTemplateOutlet",o),D(2),Z("ngTemplateOutlet",o)}},dependencies:[Ei],styles:[`.mat-mdc-progress-spinner {
  --mat-progress-spinner-animation-multiplier: 1;
  display: block;
  overflow: hidden;
  line-height: 0;
  position: relative;
  direction: ltr;
  transition: opacity 250ms cubic-bezier(0.4, 0, 0.6, 1);
}
.mat-mdc-progress-spinner circle {
  stroke-width: var(--mat-progress-spinner-active-indicator-width, 4px);
}
.mat-mdc-progress-spinner._mat-animation-noopable, .mat-mdc-progress-spinner._mat-animation-noopable .mdc-circular-progress__determinate-circle {
  transition: none !important;
}
.mat-mdc-progress-spinner._mat-animation-noopable .mdc-circular-progress__indeterminate-circle-graphic,
.mat-mdc-progress-spinner._mat-animation-noopable .mdc-circular-progress__spinner-layer,
.mat-mdc-progress-spinner._mat-animation-noopable .mdc-circular-progress__indeterminate-container {
  animation: none !important;
}
.mat-mdc-progress-spinner._mat-animation-noopable .mdc-circular-progress__indeterminate-container circle {
  stroke-dasharray: 0 !important;
}
@media (forced-colors: active) {
  .mat-mdc-progress-spinner .mdc-circular-progress__indeterminate-circle-graphic,
  .mat-mdc-progress-spinner .mdc-circular-progress__determinate-circle {
    stroke: currentColor;
    stroke: CanvasText;
  }
}

.mat-progress-spinner-reduced-motion {
  --mat-progress-spinner-animation-multiplier: 1.25;
}

.mdc-circular-progress__determinate-container,
.mdc-circular-progress__indeterminate-circle-graphic,
.mdc-circular-progress__indeterminate-container,
.mdc-circular-progress__spinner-layer {
  position: absolute;
  width: 100%;
  height: 100%;
}

.mdc-circular-progress__determinate-container {
  transform: rotate(-90deg);
}
.mdc-circular-progress--indeterminate .mdc-circular-progress__determinate-container {
  opacity: 0;
}

.mdc-circular-progress__indeterminate-container {
  font-size: 0;
  letter-spacing: 0;
  white-space: nowrap;
  opacity: 0;
}
.mdc-circular-progress--indeterminate .mdc-circular-progress__indeterminate-container {
  opacity: 1;
  animation: mdc-circular-progress-container-rotate calc(1568.2352941176ms * var(--mat-progress-spinner-animation-multiplier)) linear infinite;
}

.mdc-circular-progress__determinate-circle-graphic,
.mdc-circular-progress__indeterminate-circle-graphic {
  fill: transparent;
}

.mat-mdc-progress-spinner .mdc-circular-progress__determinate-circle,
.mat-mdc-progress-spinner .mdc-circular-progress__indeterminate-circle-graphic {
  stroke: var(--mat-progress-spinner-active-indicator-color, var(--mat-sys-primary));
}
@media (forced-colors: active) {
  .mat-mdc-progress-spinner .mdc-circular-progress__determinate-circle,
  .mat-mdc-progress-spinner .mdc-circular-progress__indeterminate-circle-graphic {
    stroke: CanvasText;
  }
}

.mdc-circular-progress__determinate-circle {
  transition: stroke-dashoffset 500ms cubic-bezier(0, 0, 0.2, 1);
}

.mdc-circular-progress__gap-patch {
  position: absolute;
  top: 0;
  left: 47.5%;
  box-sizing: border-box;
  width: 5%;
  height: 100%;
  overflow: hidden;
}

.mdc-circular-progress__gap-patch .mdc-circular-progress__indeterminate-circle-graphic {
  left: -900%;
  width: 2000%;
  transform: rotate(180deg);
}
.mdc-circular-progress__circle-clipper .mdc-circular-progress__indeterminate-circle-graphic {
  width: 200%;
}
.mdc-circular-progress__circle-right .mdc-circular-progress__indeterminate-circle-graphic {
  left: -100%;
}
.mdc-circular-progress--indeterminate .mdc-circular-progress__circle-left .mdc-circular-progress__indeterminate-circle-graphic {
  animation: mdc-circular-progress-left-spin calc(1333ms * var(--mat-progress-spinner-animation-multiplier)) cubic-bezier(0.4, 0, 0.2, 1) infinite both;
}
.mdc-circular-progress--indeterminate .mdc-circular-progress__circle-right .mdc-circular-progress__indeterminate-circle-graphic {
  animation: mdc-circular-progress-right-spin calc(1333ms * var(--mat-progress-spinner-animation-multiplier)) cubic-bezier(0.4, 0, 0.2, 1) infinite both;
}

.mdc-circular-progress__circle-clipper {
  display: inline-flex;
  position: relative;
  width: 50%;
  height: 100%;
  overflow: hidden;
}

.mdc-circular-progress--indeterminate .mdc-circular-progress__spinner-layer {
  animation: mdc-circular-progress-spinner-layer-rotate calc(5332ms * var(--mat-progress-spinner-animation-multiplier)) cubic-bezier(0.4, 0, 0.2, 1) infinite both;
}

@keyframes mdc-circular-progress-container-rotate {
  to {
    transform: rotate(360deg);
  }
}
@keyframes mdc-circular-progress-spinner-layer-rotate {
  12.5% {
    transform: rotate(135deg);
  }
  25% {
    transform: rotate(270deg);
  }
  37.5% {
    transform: rotate(405deg);
  }
  50% {
    transform: rotate(540deg);
  }
  62.5% {
    transform: rotate(675deg);
  }
  75% {
    transform: rotate(810deg);
  }
  87.5% {
    transform: rotate(945deg);
  }
  100% {
    transform: rotate(1080deg);
  }
}
@keyframes mdc-circular-progress-left-spin {
  from {
    transform: rotate(265deg);
  }
  50% {
    transform: rotate(130deg);
  }
  to {
    transform: rotate(265deg);
  }
}
@keyframes mdc-circular-progress-right-spin {
  from {
    transform: rotate(-265deg);
  }
  50% {
    transform: rotate(-130deg);
  }
  to {
    transform: rotate(-265deg);
  }
}
`],encapsulation:2,changeDetection:0})}return n})();var Ks=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=P({type:n});static \u0275inj=O({imports:[ge]})}return n})();function zn(n){return n.buttons===0||n.detail===0}function $n(n){let r=n.touches&&n.touches[0]||n.changedTouches&&n.changedTouches[0];return!!r&&r.identifier===-1&&(r.radiusX==null||r.radiusX===1)&&(r.radiusY==null||r.radiusY===1)}var go;function Ys(){if(go==null){let n=typeof document<"u"?document.head:null;go=!!(n&&(n.createShadowRoot||n.attachShadow))}return go}function vo(n){if(Ys()){let r=n.getRootNode?n.getRootNode():null;if(typeof ShadowRoot<"u"&&ShadowRoot&&r instanceof ShadowRoot)return r}return null}function De(n){return n.composedPath?n.composedPath()[0]:n.target}var Hn;function Zs(){if(Hn==null&&typeof window<"u")try{window.addEventListener("test",null,Object.defineProperty({},"passive",{get:()=>Hn=!0}))}finally{Hn=Hn||!1}return Hn}function Zt(n){return Zs()?n:!!n.capture}function rt(n){return n instanceof Y?n.nativeElement:n}var Xs=new f("cdk-input-modality-detector-options"),Qs={ignoreKeys:[18,17,224,91,16]},Js=650,bo={passive:!0,capture:!0},ec=(()=>{class n{_platform=d(Ue);_listenerCleanups;modalityDetected;modalityChanged;get mostRecentModality(){return this._modality.value}_mostRecentTarget=null;_modality=new ie(null);_options;_lastTouchMs=0;_onKeydown=e=>{this._options?.ignoreKeys?.some(t=>t===e.keyCode)||(this._modality.next("keyboard"),this._mostRecentTarget=De(e))};_onMousedown=e=>{Date.now()-this._lastTouchMs<Js||(this._modality.next(zn(e)?"keyboard":"mouse"),this._mostRecentTarget=De(e))};_onTouchstart=e=>{if($n(e)){this._modality.next("keyboard");return}this._lastTouchMs=Date.now(),this._modality.next("touch"),this._mostRecentTarget=De(e)};constructor(){let e=d(j),t=d(I),i=d(Xs,{optional:!0});if(this._options=h(h({},Qs),i),this.modalityDetected=this._modality.pipe(Ho(1)),this.modalityChanged=this.modalityDetected.pipe(zo()),this._platform.isBrowser){let o=d(Ge).createRenderer(null,null);this._listenerCleanups=e.runOutsideAngular(()=>[o.listen(t,"keydown",this._onKeydown,bo),o.listen(t,"mousedown",this._onMousedown,bo),o.listen(t,"touchstart",this._onTouchstart,bo)])}}ngOnDestroy(){this._modality.complete(),this._listenerCleanups?.forEach(e=>e())}static \u0275fac=function(t){return new(t||n)};static \u0275prov=p({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})(),Vn=(function(n){return n[n.IMMEDIATE=0]="IMMEDIATE",n[n.EVENTUAL=1]="EVENTUAL",n})(Vn||{}),tc=new f("cdk-focus-monitor-default-options"),qr=Zt({passive:!0,capture:!0}),Gn=(()=>{class n{_ngZone=d(j);_platform=d(Ue);_inputModalityDetector=d(ec);_origin=null;_lastFocusOrigin=null;_windowFocused=!1;_windowFocusTimeoutId;_originTimeoutId;_originFromTouchInteraction=!1;_elementInfo=new Map;_monitoredElementCount=0;_rootNodeFocusListenerCount=new Map;_detectionMode;_windowFocusListener=()=>{this._windowFocused=!0,this._windowFocusTimeoutId=setTimeout(()=>this._windowFocused=!1)};_document=d(I);_stopInputModalityDetector=new T;constructor(){let e=d(tc,{optional:!0});this._detectionMode=e?.detectionMode||Vn.IMMEDIATE}_rootNodeFocusAndBlurListener=e=>{let t=De(e);for(let i=t;i;i=i.parentElement)e.type==="focus"?this._onFocus(e,i):this._onBlur(e,i)};monitor(e,t=!1){let i=rt(e);if(!this._platform.isBrowser||i.nodeType!==1)return g();let o=vo(i)||this._document,a=this._elementInfo.get(i);if(a)return t&&(a.checkChildren=!0),a.subject;let s={checkChildren:t,subject:new T,rootNode:o};return this._elementInfo.set(i,s),this._registerGlobalListeners(s),s.subject}stopMonitoring(e){let t=rt(e),i=this._elementInfo.get(t);i&&(i.subject.complete(),this._setClasses(t),this._elementInfo.delete(t),this._removeGlobalListeners(i))}focusVia(e,t,i){let o=rt(e),a=this._document.activeElement;o===a?this._getClosestElementsInfo(o).forEach(([s,c])=>this._originChanged(s,t,c)):(this._setOrigin(t),typeof o.focus=="function"&&o.focus(i))}ngOnDestroy(){this._elementInfo.forEach((e,t)=>this.stopMonitoring(t))}_getWindow(){return this._document.defaultView||window}_getFocusOrigin(e){return this._origin?this._originFromTouchInteraction?this._shouldBeAttributedToTouch(e)?"touch":"program":this._origin:this._windowFocused&&this._lastFocusOrigin?this._lastFocusOrigin:e&&this._isLastInteractionFromInputLabel(e)?"mouse":"program"}_shouldBeAttributedToTouch(e){return this._detectionMode===Vn.EVENTUAL||!!e?.contains(this._inputModalityDetector._mostRecentTarget)}_setClasses(e,t){e.classList.toggle("cdk-focused",!!t),e.classList.toggle("cdk-touch-focused",t==="touch"),e.classList.toggle("cdk-keyboard-focused",t==="keyboard"),e.classList.toggle("cdk-mouse-focused",t==="mouse"),e.classList.toggle("cdk-program-focused",t==="program")}_setOrigin(e,t=!1){this._ngZone.runOutsideAngular(()=>{if(this._origin=e,this._originFromTouchInteraction=e==="touch"&&t,this._detectionMode===Vn.IMMEDIATE){clearTimeout(this._originTimeoutId);let i=this._originFromTouchInteraction?Js:1;this._originTimeoutId=setTimeout(()=>this._origin=null,i)}})}_onFocus(e,t){let i=this._elementInfo.get(t),o=De(e);!i||!i.checkChildren&&t!==o||this._originChanged(t,this._getFocusOrigin(o),i)}_onBlur(e,t){let i=this._elementInfo.get(t);!i||i.checkChildren&&e.relatedTarget instanceof Node&&t.contains(e.relatedTarget)||(this._setClasses(t),this._emitOrigin(i,null))}_emitOrigin(e,t){e.subject.observers.length&&this._ngZone.run(()=>e.subject.next(t))}_registerGlobalListeners(e){if(!this._platform.isBrowser)return;let t=e.rootNode,i=this._rootNodeFocusListenerCount.get(t)||0;i||this._ngZone.runOutsideAngular(()=>{t.addEventListener("focus",this._rootNodeFocusAndBlurListener,qr),t.addEventListener("blur",this._rootNodeFocusAndBlurListener,qr)}),this._rootNodeFocusListenerCount.set(t,i+1),++this._monitoredElementCount===1&&(this._ngZone.runOutsideAngular(()=>{this._getWindow().addEventListener("focus",this._windowFocusListener)}),this._inputModalityDetector.modalityDetected.pipe(wt(this._stopInputModalityDetector)).subscribe(o=>{this._setOrigin(o,!0)}))}_removeGlobalListeners(e){let t=e.rootNode;if(this._rootNodeFocusListenerCount.has(t)){let i=this._rootNodeFocusListenerCount.get(t);i>1?this._rootNodeFocusListenerCount.set(t,i-1):(t.removeEventListener("focus",this._rootNodeFocusAndBlurListener,qr),t.removeEventListener("blur",this._rootNodeFocusAndBlurListener,qr),this._rootNodeFocusListenerCount.delete(t))}--this._monitoredElementCount||(this._getWindow().removeEventListener("focus",this._windowFocusListener),this._stopInputModalityDetector.next(),clearTimeout(this._windowFocusTimeoutId),clearTimeout(this._originTimeoutId))}_originChanged(e,t,i){this._setClasses(e,t),this._emitOrigin(i,t),this._lastFocusOrigin=t}_getClosestElementsInfo(e){let t=[];return this._elementInfo.forEach((i,o)=>{(o===e||i.checkChildren&&o.contains(e))&&t.push([o,i])}),t}_isLastInteractionFromInputLabel(e){let{_mostRecentTarget:t,mostRecentModality:i}=this._inputModalityDetector;if(i!=="mouse"||!t||t===e||e.nodeName!=="INPUT"&&e.nodeName!=="TEXTAREA"||e.disabled)return!1;let o=e.labels;if(o){for(let a=0;a<o.length;a++)if(o[a].contains(t))return!0}return!1}static \u0275fac=function(t){return new(t||n)};static \u0275prov=p({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();var Kr=new WeakMap,_t=(()=>{class n{_appRef;_injector=d(K);_environmentInjector=d(se);load(e){let t=this._appRef=this._appRef||this._injector.get(qe),i=Kr.get(t);i||(i={loaders:new Set,refs:[]},Kr.set(t,i),t.onDestroy(()=>{Kr.get(t)?.refs.forEach(o=>o.destroy()),Kr.delete(t)})),i.loaders.has(e)||(i.loaders.add(e),i.refs.push(Di(e,{environmentInjector:this._environmentInjector})))}static \u0275fac=function(t){return new(t||n)};static \u0275prov=p({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();var Yr;function Fu(){if(Yr===void 0&&(Yr=null,typeof window<"u")){let n=window;n.trustedTypes!==void 0&&(Yr=n.trustedTypes.createPolicy("angular#components",{createHTML:r=>r}))}return Yr}function Xt(n){return Fu()?.createHTML(n)||n}var Ou=200,Zr=class{_letterKeyStream=new T;_items=[];_selectedItemIndex=-1;_pressedLetters=[];_skipPredicateFn;_selectedItem=new T;selectedItem=this._selectedItem;constructor(r,e){let t=typeof e?.debounceInterval=="number"?e.debounceInterval:Ou;e?.skipPredicate&&(this._skipPredicateFn=e.skipPredicate),this.setItems(r),this._setupKeyHandler(t)}destroy(){this._pressedLetters=[],this._letterKeyStream.complete(),this._selectedItem.complete()}setCurrentSelectedItemIndex(r){this._selectedItemIndex=r}setItems(r){this._items=r}handleKey(r){let e=r.keyCode;r.key&&r.key.length===1?this._letterKeyStream.next(r.key.toLocaleUpperCase()):(e>=65&&e<=90||e>=48&&e<=57)&&this._letterKeyStream.next(String.fromCharCode(e))}isTyping(){return this._pressedLetters.length>0}reset(){this._pressedLetters=[]}_setupKeyHandler(r){this._letterKeyStream.pipe(B(e=>this._pressedLetters.push(e)),Bo(r),H(()=>this._pressedLetters.length>0),_(()=>this._pressedLetters.join("").toLocaleUpperCase())).subscribe(e=>{for(let t=1;t<this._items.length+1;t++){let i=(this._selectedItemIndex+t)%this._items.length,o=this._items[i];if(!this._skipPredicateFn?.(o)&&o.getLabel?.().toLocaleUpperCase().trim().indexOf(e)===0){this._selectedItem.next(o);break}}this._pressedLetters=[]})}};function Xr(n,...r){return r.length?r.some(e=>n[e]):n.altKey||n.shiftKey||n.ctrlKey||n.metaKey}var Qr=class{_items;_activeItemIndex=Re(-1);_activeItem=Re(null);_wrap=!1;_typeaheadSubscription=we.EMPTY;_itemChangesSubscription;_vertical=!0;_horizontal=null;_allowedModifierKeys=[];_homeAndEnd=!1;_pageUpAndDown={enabled:!1,delta:10};_effectRef;_typeahead;_skipPredicateFn=r=>r.disabled;constructor(r,e){this._items=r,r instanceof dn?this._itemChangesSubscription=r.changes.subscribe(t=>this._itemsChanged(t.toArray())):sr(r)&&(this._effectRef=Xo(()=>this._itemsChanged(r()),{injector:e}))}tabOut=new T;change=new T;skipPredicate(r){return this._skipPredicateFn=r,this}withWrap(r=!0){return this._wrap=r,this}withVerticalOrientation(r=!0){return this._vertical=r,this}withHorizontalOrientation(r){return this._horizontal=r,this}withAllowedModifierKeys(r){return this._allowedModifierKeys=r,this}withTypeAhead(r=200){this._typeaheadSubscription.unsubscribe();let e=this._getItemsArray();return this._typeahead=new Zr(e,{debounceInterval:typeof r=="number"?r:void 0,skipPredicate:t=>this._skipPredicateFn(t)}),this._typeaheadSubscription=this._typeahead.selectedItem.subscribe(t=>{this.setActiveItem(t)}),this}cancelTypeahead(){return this._typeahead?.reset(),this}withHomeAndEnd(r=!0){return this._homeAndEnd=r,this}withPageUpDown(r=!0,e=10){return this._pageUpAndDown={enabled:r,delta:e},this}setActiveItem(r){let e=this._activeItem();this.updateActiveItem(r),this._activeItem()!==e&&this.change.next(this._activeItemIndex())}onKeydown(r){let e=r.keyCode,i=["altKey","ctrlKey","metaKey","shiftKey"].every(o=>!r[o]||this._allowedModifierKeys.indexOf(o)>-1);switch(e){case 9:this.tabOut.next();return;case 40:if(this._vertical&&i){this.setNextItemActive();break}else return;case 38:if(this._vertical&&i){this.setPreviousItemActive();break}else return;case 39:if(this._horizontal&&i){this._horizontal==="rtl"?this.setPreviousItemActive():this.setNextItemActive();break}else return;case 37:if(this._horizontal&&i){this._horizontal==="rtl"?this.setNextItemActive():this.setPreviousItemActive();break}else return;case 36:if(this._homeAndEnd&&i){this.setFirstItemActive();break}else return;case 35:if(this._homeAndEnd&&i){this.setLastItemActive();break}else return;case 33:if(this._pageUpAndDown.enabled&&i){let o=this._activeItemIndex()-this._pageUpAndDown.delta;this._setActiveItemByIndex(o>0?o:0,1);break}else return;case 34:if(this._pageUpAndDown.enabled&&i){let o=this._activeItemIndex()+this._pageUpAndDown.delta,a=this._getItemsArray().length;this._setActiveItemByIndex(o<a?o:a-1,-1);break}else return;default:(i||Xr(r,"shiftKey"))&&this._typeahead?.handleKey(r);return}this._typeahead?.reset(),r.preventDefault()}get activeItemIndex(){return this._activeItemIndex()}get activeItem(){return this._activeItem()}isTyping(){return!!this._typeahead&&this._typeahead.isTyping()}setFirstItemActive(){this._setActiveItemByIndex(0,1)}setLastItemActive(){this._setActiveItemByIndex(this._getItemsArray().length-1,-1)}setNextItemActive(){this._activeItemIndex()<0?this.setFirstItemActive():this._setActiveItemByDelta(1)}setPreviousItemActive(){this._activeItemIndex()<0&&this._wrap?this.setLastItemActive():this._setActiveItemByDelta(-1)}updateActiveItem(r){let e=this._getItemsArray(),t=typeof r=="number"?r:e.indexOf(r),i=e[t];this._activeItem.set(i??null),this._activeItemIndex.set(t),this._typeahead?.setCurrentSelectedItemIndex(t)}destroy(){this._typeaheadSubscription.unsubscribe(),this._itemChangesSubscription?.unsubscribe(),this._effectRef?.destroy(),this._typeahead?.destroy(),this.tabOut.complete(),this.change.complete()}_setActiveItemByDelta(r){this._wrap?this._setActiveInWrapMode(r):this._setActiveInDefaultMode(r)}_setActiveInWrapMode(r){let e=this._getItemsArray();for(let t=1;t<=e.length;t++){let i=(this._activeItemIndex()+r*t+e.length)%e.length,o=e[i];if(!this._skipPredicateFn(o)){this.setActiveItem(i);return}}}_setActiveInDefaultMode(r){this._setActiveItemByIndex(this._activeItemIndex()+r,r)}_setActiveItemByIndex(r,e){let t=this._getItemsArray();if(t[r]){for(;this._skipPredicateFn(t[r]);)if(r+=e,!t[r])return;this.setActiveItem(r)}}_getItemsArray(){return sr(this._items)?this._items():this._items instanceof dn?this._items.toArray():this._items}_itemsChanged(r){this._typeahead?.setItems(r);let e=this._activeItem();if(e){let t=r.indexOf(e);t>-1&&t!==this._activeItemIndex()&&(this._activeItemIndex.set(t),this._typeahead?.setCurrentSelectedItemIndex(t))}}};var Wn=class extends Qr{_origin="program";setFocusOrigin(r){return this._origin=r,this}setActiveItem(r){super.setActiveItem(r),this.activeItem&&this.activeItem.focus(this._origin)}};var yo={},it=class n{_appId=d(ln);static _infix=`a${Math.floor(Math.random()*1e5).toString()}`;getId(r,e=!1){return this._appId!=="ng"&&(r+=this._appId),yo.hasOwnProperty(r)||(yo[r]=0),`${r}${e?n._infix+"-":""}${yo[r]++}`}static \u0275fac=function(e){return new(e||n)};static \u0275prov=p({token:n,factory:n.\u0275fac,providedIn:"root"})};var ve=(function(n){return n[n.FADING_IN=0]="FADING_IN",n[n.VISIBLE=1]="VISIBLE",n[n.FADING_OUT=2]="FADING_OUT",n[n.HIDDEN=3]="HIDDEN",n})(ve||{}),_o=class{_renderer;element;config;_animationForciblyDisabledThroughCss;state=ve.HIDDEN;constructor(r,e,t,i=!1){this._renderer=r,this.element=e,this.config=t,this._animationForciblyDisabledThroughCss=i}fadeOut(){this._renderer.fadeOutRipple(this)}},nc=Zt({passive:!0,capture:!0}),Do=class{_events=new Map;addHandler(r,e,t,i){let o=this._events.get(e);if(o){let a=o.get(t);a?a.add(i):o.set(t,new Set([i]))}else this._events.set(e,new Map([[t,new Set([i])]])),r.runOutsideAngular(()=>{document.addEventListener(e,this._delegateEventHandler,nc)})}removeHandler(r,e,t){let i=this._events.get(r);if(!i)return;let o=i.get(e);o&&(o.delete(t),o.size===0&&i.delete(e),i.size===0&&(this._events.delete(r),document.removeEventListener(r,this._delegateEventHandler,nc)))}_delegateEventHandler=r=>{let e=De(r);e&&this._events.get(r.type)?.forEach((t,i)=>{(i===e||i.contains(e))&&t.forEach(o=>o.handleEvent(r))})}},qn={enterDuration:225,exitDuration:150},Pu=800,rc=Zt({passive:!0,capture:!0}),ic=["mousedown","touchstart"],oc=["mouseup","mouseleave","touchend","touchcancel"],Nu=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275cmp=x({type:n,selectors:[["ng-component"]],hostAttrs:["mat-ripple-style-loader",""],decls:0,vars:0,template:function(t,i){},styles:[`.mat-ripple {
  overflow: hidden;
  position: relative;
}
.mat-ripple:not(:empty) {
  transform: translateZ(0);
}

.mat-ripple.mat-ripple-unbounded {
  overflow: visible;
}

.mat-ripple-element {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  transition: opacity, transform 0ms cubic-bezier(0, 0, 0.2, 1);
  transform: scale3d(0, 0, 0);
  background-color: var(--mat-ripple-color, color-mix(in srgb, var(--mat-sys-on-surface) 10%, transparent));
}
@media (forced-colors: active) {
  .mat-ripple-element {
    display: none;
  }
}
.cdk-drag-preview .mat-ripple-element, .cdk-drag-placeholder .mat-ripple-element {
  display: none;
}
`],encapsulation:2,changeDetection:0})}return n})(),Jr=class n{_target;_ngZone;_platform;_containerElement;_triggerElement=null;_isPointerDown=!1;_activeRipples=new Map;_mostRecentTransientRipple=null;_lastTouchStartEvent;_pointerUpEventsRegistered=!1;_containerRect=null;static _eventManager=new Do;constructor(r,e,t,i,o){this._target=r,this._ngZone=e,this._platform=i,i.isBrowser&&(this._containerElement=rt(t)),o&&o.get(_t).load(Nu)}fadeInRipple(r,e,t={}){let i=this._containerRect=this._containerRect||this._containerElement.getBoundingClientRect(),o=h(h({},qn),t.animation);t.centered&&(r=i.left+i.width/2,e=i.top+i.height/2);let a=t.radius||ku(r,e,i),s=r-i.left,c=e-i.top,l=o.enterDuration,u=document.createElement("div");u.classList.add("mat-ripple-element"),u.style.left=`${s-a}px`,u.style.top=`${c-a}px`,u.style.height=`${a*2}px`,u.style.width=`${a*2}px`,t.color!=null&&(u.style.backgroundColor=t.color),u.style.transitionDuration=`${l}ms`,this._containerElement.appendChild(u);let m=window.getComputedStyle(u),E=m.transitionProperty,J=m.transitionDuration,z=E==="none"||J==="0s"||J==="0s, 0s"||i.width===0&&i.height===0,L=new _o(this,u,t,z);u.style.transform="scale3d(1, 1, 1)",L.state=ve.FADING_IN,t.persistent||(this._mostRecentTransientRipple=L);let w=null;return!z&&(l||o.exitDuration)&&this._ngZone.runOutsideAngular(()=>{let A=()=>{w&&(w.fallbackTimer=null),clearTimeout(re),this._finishRippleTransition(L)},U=()=>this._destroyRipple(L),re=setTimeout(U,l+100);u.addEventListener("transitionend",A),u.addEventListener("transitioncancel",U),w={onTransitionEnd:A,onTransitionCancel:U,fallbackTimer:re}}),this._activeRipples.set(L,w),(z||!l)&&this._finishRippleTransition(L),L}fadeOutRipple(r){if(r.state===ve.FADING_OUT||r.state===ve.HIDDEN)return;let e=r.element,t=h(h({},qn),r.config.animation);e.style.transitionDuration=`${t.exitDuration}ms`,e.style.opacity="0",r.state=ve.FADING_OUT,(r._animationForciblyDisabledThroughCss||!t.exitDuration)&&this._finishRippleTransition(r)}fadeOutAll(){this._getActiveRipples().forEach(r=>r.fadeOut())}fadeOutAllNonPersistent(){this._getActiveRipples().forEach(r=>{r.config.persistent||r.fadeOut()})}setupTriggerEvents(r){let e=rt(r);!this._platform.isBrowser||!e||e===this._triggerElement||(this._removeTriggerEvents(),this._triggerElement=e,ic.forEach(t=>{n._eventManager.addHandler(this._ngZone,t,e,this)}))}handleEvent(r){r.type==="mousedown"?this._onMousedown(r):r.type==="touchstart"?this._onTouchStart(r):this._onPointerUp(),this._pointerUpEventsRegistered||(this._ngZone.runOutsideAngular(()=>{oc.forEach(e=>{this._triggerElement.addEventListener(e,this,rc)})}),this._pointerUpEventsRegistered=!0)}_finishRippleTransition(r){r.state===ve.FADING_IN?this._startFadeOutTransition(r):r.state===ve.FADING_OUT&&this._destroyRipple(r)}_startFadeOutTransition(r){let e=r===this._mostRecentTransientRipple,{persistent:t}=r.config;r.state=ve.VISIBLE,!t&&(!e||!this._isPointerDown)&&r.fadeOut()}_destroyRipple(r){let e=this._activeRipples.get(r)??null;this._activeRipples.delete(r),this._activeRipples.size||(this._containerRect=null),r===this._mostRecentTransientRipple&&(this._mostRecentTransientRipple=null),r.state=ve.HIDDEN,e!==null&&(r.element.removeEventListener("transitionend",e.onTransitionEnd),r.element.removeEventListener("transitioncancel",e.onTransitionCancel),e.fallbackTimer!==null&&clearTimeout(e.fallbackTimer)),r.element.remove()}_onMousedown(r){let e=zn(r),t=this._lastTouchStartEvent&&Date.now()<this._lastTouchStartEvent+Pu;!this._target.rippleDisabled&&!e&&!t&&(this._isPointerDown=!0,this.fadeInRipple(r.clientX,r.clientY,this._target.rippleConfig))}_onTouchStart(r){if(!this._target.rippleDisabled&&!$n(r)){this._lastTouchStartEvent=Date.now(),this._isPointerDown=!0;let e=r.changedTouches;if(e)for(let t=0;t<e.length;t++)this.fadeInRipple(e[t].clientX,e[t].clientY,this._target.rippleConfig)}}_onPointerUp(){this._isPointerDown&&(this._isPointerDown=!1,this._getActiveRipples().forEach(r=>{let e=r.state===ve.VISIBLE||r.config.terminateOnPointerUp&&r.state===ve.FADING_IN;!r.config.persistent&&e&&r.fadeOut()}))}_getActiveRipples(){return Array.from(this._activeRipples.keys())}_removeTriggerEvents(){let r=this._triggerElement;r&&(ic.forEach(e=>n._eventManager.removeHandler(e,r,this)),this._pointerUpEventsRegistered&&(oc.forEach(e=>r.removeEventListener(e,this,rc)),this._pointerUpEventsRegistered=!1))}};function ku(n,r,e){let t=Math.max(Math.abs(n-e.left),Math.abs(n-e.right)),i=Math.max(Math.abs(r-e.top),Math.abs(r-e.bottom));return Math.sqrt(t*t+i*i)}var ac=new f("mat-ripple-global-options");var Lu={capture:!0},Uu=["focus","mousedown","mouseenter","touchstart"],wo="mat-ripple-loader-uninitialized",Eo="mat-ripple-loader-class-name",sc="mat-ripple-loader-centered",ei="mat-ripple-loader-disabled",cc=(()=>{class n{_document=d(I);_animationsDisabled=Yt();_globalRippleOptions=d(ac,{optional:!0});_platform=d(Ue);_ngZone=d(j);_injector=d(K);_eventCleanups;_hosts=new Map;constructor(){let e=d(Ge).createRenderer(null,null);this._eventCleanups=this._ngZone.runOutsideAngular(()=>Uu.map(t=>e.listen(this._document,t,this._onInteraction,Lu)))}ngOnDestroy(){let e=this._hosts.keys();for(let t of e)this.destroyRipple(t);this._eventCleanups.forEach(t=>t())}configureRipple(e,t){e.setAttribute(wo,this._globalRippleOptions?.namespace??""),(t.className||!e.hasAttribute(Eo))&&e.setAttribute(Eo,t.className||""),t.centered&&e.setAttribute(sc,""),t.disabled&&e.setAttribute(ei,"")}setDisabled(e,t){let i=this._hosts.get(e);i?(i.target.rippleDisabled=t,!t&&!i.hasSetUpEvents&&(i.hasSetUpEvents=!0,i.renderer.setupTriggerEvents(e))):t?e.setAttribute(ei,""):e.removeAttribute(ei)}_onInteraction=e=>{let t=De(e);if(t instanceof HTMLElement){let i=t.closest(`[${wo}="${this._globalRippleOptions?.namespace??""}"]`);i&&this._createRipple(i)}};_createRipple(e){if(!this._document||this._hosts.has(e))return;e.querySelector(".mat-ripple")?.remove();let t=this._document.createElement("span");t.classList.add("mat-ripple",e.getAttribute(Eo)),e.append(t);let i=this._globalRippleOptions,o=this._animationsDisabled?0:i?.animation?.enterDuration??qn.enterDuration,a=this._animationsDisabled?0:i?.animation?.exitDuration??qn.exitDuration,s={rippleDisabled:this._animationsDisabled||i?.disabled||e.hasAttribute(ei),rippleConfig:{centered:e.hasAttribute(sc),terminateOnPointerUp:i?.terminateOnPointerUp,animation:{enterDuration:o,exitDuration:a}}},c=new Jr(s,this._ngZone,t,this._platform,this._injector),l=!s.rippleDisabled;l&&c.setupTriggerEvents(e),this._hosts.set(e,{target:s,renderer:c,hasSetUpEvents:l}),e.removeAttribute(wo)}destroyRipple(e){let t=this._hosts.get(e);t&&(t.renderer._removeTriggerEvents(),this._hosts.delete(e))}static \u0275fac=function(t){return new(t||n)};static \u0275prov=p({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();var ti=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275cmp=x({type:n,selectors:[["structural-styles"]],decls:0,vars:0,template:function(t,i){},styles:[`.mat-focus-indicator {
  position: relative;
}
.mat-focus-indicator::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  box-sizing: border-box;
  pointer-events: none;
  display: var(--mat-focus-indicator-display, none);
  border-width: var(--mat-focus-indicator-border-width, 3px);
  border-style: var(--mat-focus-indicator-border-style, solid);
  border-color: var(--mat-focus-indicator-border-color, transparent);
  border-radius: var(--mat-focus-indicator-border-radius, 4px);
}
.mat-focus-indicator:focus-visible::before {
  content: "";
}

@media (forced-colors: active) {
  html {
    --mat-focus-indicator-display: block;
  }
}
`],encapsulation:2,changeDetection:0})}return n})();var ju=["mat-icon-button",""],Bu=["*"],zu=new f("MAT_BUTTON_CONFIG");function dc(n){return n==null?void 0:Xe(n)}var Co=(()=>{class n{_elementRef=d(Y);_ngZone=d(j);_animationsDisabled=Yt();_config=d(zu,{optional:!0});_focusMonitor=d(Gn);_cleanupClick;_renderer=d(un);_rippleLoader=d(cc);_isAnchor;_isFab=!1;color;get disableRipple(){return this._disableRipple}set disableRipple(e){this._disableRipple=e,this._updateRippleDisabled()}_disableRipple=!1;get disabled(){return this._disabled}set disabled(e){this._disabled=e,this._updateRippleDisabled()}_disabled=!1;ariaDisabled;disabledInteractive;tabIndex;set _tabindex(e){this.tabIndex=e}constructor(){d(_t).load(ti);let e=this._elementRef.nativeElement;this._isAnchor=e.tagName==="A",this.disabledInteractive=this._config?.disabledInteractive??!1,this.color=this._config?.color??null,this._rippleLoader?.configureRipple(e,{className:"mat-mdc-button-ripple"})}ngAfterViewInit(){this._focusMonitor.monitor(this._elementRef,!0),this._isAnchor&&this._setupAsAnchor()}ngOnDestroy(){this._cleanupClick?.(),this._focusMonitor.stopMonitoring(this._elementRef),this._rippleLoader?.destroyRipple(this._elementRef.nativeElement)}focus(e="program",t){e?this._focusMonitor.focusVia(this._elementRef.nativeElement,e,t):this._elementRef.nativeElement.focus(t)}_getAriaDisabled(){return this.ariaDisabled!=null?this.ariaDisabled:this._isAnchor?this.disabled||null:this.disabled&&this.disabledInteractive?!0:null}_getDisabledAttribute(){return this.disabledInteractive||!this.disabled?null:!0}_updateRippleDisabled(){this._rippleLoader?.setDisabled(this._elementRef.nativeElement,this.disableRipple||this.disabled)}_getTabIndex(){return this._isAnchor?this.disabled&&!this.disabledInteractive?-1:this.tabIndex:this.tabIndex}_setupAsAnchor(){this._cleanupClick=this._ngZone.runOutsideAngular(()=>this._renderer.listen(this._elementRef.nativeElement,"click",e=>{this.disabled&&(e.preventDefault(),e.stopImmediatePropagation())}))}static \u0275fac=function(t){return new(t||n)};static \u0275dir=k({type:n,hostAttrs:[1,"mat-mdc-button-base"],hostVars:13,hostBindings:function(t,i){t&2&&(te("disabled",i._getDisabledAttribute())("aria-disabled",i._getAriaDisabled())("tabindex",i._getTabIndex()),Tt(i.color?"mat-"+i.color:""),X("mat-mdc-button-disabled",i.disabled)("mat-mdc-button-disabled-interactive",i.disabledInteractive)("mat-unthemed",!i.color)("_mat-animation-noopable",i._animationsDisabled))},inputs:{color:"color",disableRipple:[2,"disableRipple","disableRipple",ne],disabled:[2,"disabled","disabled",ne],ariaDisabled:[2,"aria-disabled","ariaDisabled",ne],disabledInteractive:[2,"disabledInteractive","disabledInteractive",ne],tabIndex:[2,"tabIndex","tabIndex",dc],_tabindex:[2,"tabindex","_tabindex",dc]}})}return n})(),So=(()=>{class n extends Co{constructor(){super(),this._rippleLoader.configureRipple(this._elementRef.nativeElement,{centered:!0})}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=x({type:n,selectors:[["button","mat-icon-button",""],["a","mat-icon-button",""],["button","matIconButton",""],["a","matIconButton",""]],hostAttrs:[1,"mdc-icon-button","mat-mdc-icon-button"],exportAs:["matButton","matAnchor"],features:[xe],attrs:ju,ngContentSelectors:Bu,decls:4,vars:0,consts:[[1,"mat-mdc-button-persistent-ripple","mdc-icon-button__ripple"],[1,"mat-focus-indicator"],[1,"mat-mdc-button-touch-target"]],template:function(t,i){t&1&&(ye(),Ce(0,"span",0),W(1),Ce(2,"span",1)(3,"span",2))},styles:[`.mat-mdc-icon-button {
  -webkit-user-select: none;
  user-select: none;
  display: inline-block;
  position: relative;
  box-sizing: border-box;
  border: none;
  outline: none;
  background-color: transparent;
  fill: currentColor;
  text-decoration: none;
  cursor: pointer;
  z-index: 0;
  overflow: visible;
  border-radius: var(--mat-icon-button-container-shape, var(--mat-sys-corner-full, 50%));
  flex-shrink: 0;
  text-align: center;
  width: var(--mat-icon-button-state-layer-size, 40px);
  height: var(--mat-icon-button-state-layer-size, 40px);
  padding: calc(calc(var(--mat-icon-button-state-layer-size, 40px) - var(--mat-icon-button-icon-size, 24px)) / 2);
  font-size: var(--mat-icon-button-icon-size, 24px);
  color: var(--mat-icon-button-icon-color, var(--mat-sys-on-surface-variant));
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-icon-button .mat-mdc-button-ripple,
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple,
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}
.mat-mdc-icon-button .mat-mdc-button-ripple {
  overflow: hidden;
}
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple::before {
  content: "";
  opacity: 0;
}
.mat-mdc-icon-button .mdc-button__label,
.mat-mdc-icon-button .mat-icon {
  z-index: 1;
  position: relative;
}
.mat-mdc-icon-button .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: inherit;
}
.mat-mdc-icon-button:focus-visible > .mat-focus-indicator::before {
  content: "";
  border-radius: inherit;
}
.mat-mdc-icon-button .mat-ripple-element {
  background-color: var(--mat-icon-button-ripple-color, color-mix(in srgb, var(--mat-sys-on-surface-variant) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-icon-button-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-icon-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-icon-button-disabled-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-icon-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-icon-button-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-icon-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-icon-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-icon-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-icon-button-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-mdc-icon-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-icon-button-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-icon-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--mat-icon-button-touch-target-size, 48px);
  display: var(--mat-icon-button-touch-target-display, block);
  left: 50%;
  width: var(--mat-icon-button-touch-target-size, 48px);
  transform: translate(-50%, -50%);
}
.mat-mdc-icon-button._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-mdc-icon-button[disabled], .mat-mdc-icon-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--mat-icon-button-disabled-icon-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-icon-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-icon-button img,
.mat-mdc-icon-button svg {
  width: var(--mat-icon-button-icon-size, 24px);
  height: var(--mat-icon-button-icon-size, 24px);
  vertical-align: baseline;
}
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple {
  border-radius: var(--mat-icon-button-container-shape, var(--mat-sys-corner-full, 50%));
}
.mat-mdc-icon-button[hidden] {
  display: none;
}
.mat-mdc-icon-button.mat-unthemed:not(.mdc-ripple-upgraded):focus::before, .mat-mdc-icon-button.mat-primary:not(.mdc-ripple-upgraded):focus::before, .mat-mdc-icon-button.mat-accent:not(.mdc-ripple-upgraded):focus::before, .mat-mdc-icon-button.mat-warn:not(.mdc-ripple-upgraded):focus::before {
  background: transparent;
  opacity: 1;
}
`,`@media (forced-colors: active) {
  .mat-mdc-button:not(.mdc-button--outlined),
  .mat-mdc-unelevated-button:not(.mdc-button--outlined),
  .mat-mdc-raised-button:not(.mdc-button--outlined),
  .mat-mdc-outlined-button:not(.mdc-button--outlined),
  .mat-mdc-button-base.mat-tonal-button,
  .mat-mdc-icon-button.mat-mdc-icon-button,
  .mat-mdc-outlined-button .mdc-button__ripple {
    outline: solid 1px;
  }
}
`],encapsulation:2,changeDetection:0})}return n})();var lc=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=P({type:n});static \u0275inj=O({imports:[ge]})}return n})();var $u=["matButton",""],Hu=[[["",8,"material-icons",3,"iconPositionEnd",""],["mat-icon",3,"iconPositionEnd",""],["","matButtonIcon","",3,"iconPositionEnd",""]],"*",[["","iconPositionEnd","",8,"material-icons"],["mat-icon","iconPositionEnd",""],["","matButtonIcon","","iconPositionEnd",""]]],Vu=[".material-icons:not([iconPositionEnd]), mat-icon:not([iconPositionEnd]), [matButtonIcon]:not([iconPositionEnd])","*",".material-icons[iconPositionEnd], mat-icon[iconPositionEnd], [matButtonIcon][iconPositionEnd]"];var uc=new Map([["text",["mat-mdc-button"]],["filled",["mdc-button--unelevated","mat-mdc-unelevated-button"]],["elevated",["mdc-button--raised","mat-mdc-raised-button"]],["outlined",["mdc-button--outlined","mat-mdc-outlined-button"]],["tonal",["mat-tonal-button"]]]),hc=(()=>{class n extends Co{get appearance(){return this._appearance}set appearance(e){this.setAppearance(e||this._config?.defaultAppearance||"text")}_appearance=null;constructor(){super();let e=Gu(this._elementRef.nativeElement);e&&this.setAppearance(e)}setAppearance(e){if(e===this._appearance)return;let t=this._elementRef.nativeElement.classList,i=this._appearance?uc.get(this._appearance):null,o=uc.get(e);i&&t.remove(...i),t.add(...o),this._appearance=e}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=x({type:n,selectors:[["button","matButton",""],["a","matButton",""],["button","mat-button",""],["button","mat-raised-button",""],["button","mat-flat-button",""],["button","mat-stroked-button",""],["a","mat-button",""],["a","mat-raised-button",""],["a","mat-flat-button",""],["a","mat-stroked-button",""]],hostAttrs:[1,"mdc-button"],inputs:{appearance:[0,"matButton","appearance"]},exportAs:["matButton","matAnchor"],features:[xe],attrs:$u,ngContentSelectors:Vu,decls:7,vars:4,consts:[[1,"mat-mdc-button-persistent-ripple"],[1,"mdc-button__label"],[1,"mat-focus-indicator"],[1,"mat-mdc-button-touch-target"]],template:function(t,i){t&1&&(ye(Hu),Ce(0,"span",0),W(1),pe(2,"span",1),W(3,1),Ee(),W(4,2),Ce(5,"span",2)(6,"span",3)),t&2&&X("mdc-button__ripple",!i._isFab)("mdc-fab__ripple",i._isFab)},styles:[`.mat-mdc-button-base {
  text-decoration: none;
}
.mat-mdc-button-base .mat-icon {
  min-height: fit-content;
  flex-shrink: 0;
}
@media (hover: none) {
  .mat-mdc-button-base:hover > span.mat-mdc-button-persistent-ripple::before {
    opacity: 0;
  }
}

.mdc-button {
  -webkit-user-select: none;
  user-select: none;
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  min-width: 64px;
  border: none;
  outline: none;
  line-height: inherit;
  -webkit-appearance: none;
  overflow: visible;
  vertical-align: middle;
  background: transparent;
  padding: 0 8px;
}
.mdc-button::-moz-focus-inner {
  padding: 0;
  border: 0;
}
.mdc-button:active {
  outline: none;
}
.mdc-button:hover {
  cursor: pointer;
}
.mdc-button:disabled {
  cursor: default;
  pointer-events: none;
}
.mdc-button[hidden] {
  display: none;
}
.mdc-button .mdc-button__label {
  position: relative;
}

.mat-mdc-button {
  padding: 0 var(--mat-button-text-horizontal-padding, 12px);
  height: var(--mat-button-text-container-height, 40px);
  font-family: var(--mat-button-text-label-text-font, var(--mat-sys-label-large-font));
  font-size: var(--mat-button-text-label-text-size, var(--mat-sys-label-large-size));
  letter-spacing: var(--mat-button-text-label-text-tracking, var(--mat-sys-label-large-tracking));
  text-transform: var(--mat-button-text-label-text-transform);
  font-weight: var(--mat-button-text-label-text-weight, var(--mat-sys-label-large-weight));
}
.mat-mdc-button, .mat-mdc-button .mdc-button__ripple {
  border-radius: var(--mat-button-text-container-shape, var(--mat-sys-corner-full));
}
.mat-mdc-button:not(:disabled) {
  color: var(--mat-button-text-label-text-color, var(--mat-sys-primary));
}
.mat-mdc-button[disabled], .mat-mdc-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--mat-button-text-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-button:has(.material-icons, mat-icon, [matButtonIcon]) {
  padding: 0 var(--mat-button-text-with-icon-horizontal-padding, 16px);
}
.mat-mdc-button > .mat-icon {
  margin-right: var(--mat-button-text-icon-spacing, 8px);
  margin-left: var(--mat-button-text-icon-offset, -4px);
}
[dir=rtl] .mat-mdc-button > .mat-icon {
  margin-right: var(--mat-button-text-icon-offset, -4px);
  margin-left: var(--mat-button-text-icon-spacing, 8px);
}
.mat-mdc-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-text-icon-offset, -4px);
  margin-left: var(--mat-button-text-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-text-icon-spacing, 8px);
  margin-left: var(--mat-button-text-icon-offset, -4px);
}
.mat-mdc-button .mat-ripple-element {
  background-color: var(--mat-button-text-ripple-color, color-mix(in srgb, var(--mat-sys-primary) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-text-state-layer-color, var(--mat-sys-primary));
}
.mat-mdc-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-text-disabled-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-text-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-text-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-mdc-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-text-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--mat-button-text-touch-target-size, 48px);
  display: var(--mat-button-text-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}

.mat-mdc-unelevated-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--mat-button-filled-container-height, 40px);
  font-family: var(--mat-button-filled-label-text-font, var(--mat-sys-label-large-font));
  font-size: var(--mat-button-filled-label-text-size, var(--mat-sys-label-large-size));
  letter-spacing: var(--mat-button-filled-label-text-tracking, var(--mat-sys-label-large-tracking));
  text-transform: var(--mat-button-filled-label-text-transform);
  font-weight: var(--mat-button-filled-label-text-weight, var(--mat-sys-label-large-weight));
  padding: 0 var(--mat-button-filled-horizontal-padding, 24px);
}
.mat-mdc-unelevated-button > .mat-icon {
  margin-right: var(--mat-button-filled-icon-spacing, 8px);
  margin-left: var(--mat-button-filled-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-unelevated-button > .mat-icon {
  margin-right: var(--mat-button-filled-icon-offset, -8px);
  margin-left: var(--mat-button-filled-icon-spacing, 8px);
}
.mat-mdc-unelevated-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-filled-icon-offset, -8px);
  margin-left: var(--mat-button-filled-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-unelevated-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-filled-icon-spacing, 8px);
  margin-left: var(--mat-button-filled-icon-offset, -8px);
}
.mat-mdc-unelevated-button .mat-ripple-element {
  background-color: var(--mat-button-filled-ripple-color, color-mix(in srgb, var(--mat-sys-on-primary) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-filled-state-layer-color, var(--mat-sys-on-primary));
}
.mat-mdc-unelevated-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-filled-disabled-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-unelevated-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-filled-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-unelevated-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-unelevated-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-unelevated-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-filled-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-mdc-unelevated-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-filled-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-unelevated-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--mat-button-filled-touch-target-size, 48px);
  display: var(--mat-button-filled-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-unelevated-button:not(:disabled) {
  color: var(--mat-button-filled-label-text-color, var(--mat-sys-on-primary));
  background-color: var(--mat-button-filled-container-color, var(--mat-sys-primary));
}
.mat-mdc-unelevated-button, .mat-mdc-unelevated-button .mdc-button__ripple {
  border-radius: var(--mat-button-filled-container-shape, var(--mat-sys-corner-full));
}
.mat-mdc-unelevated-button[disabled], .mat-mdc-unelevated-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--mat-button-filled-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
  background-color: var(--mat-button-filled-disabled-container-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-unelevated-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-raised-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: var(--mat-button-protected-container-elevation-shadow, var(--mat-sys-level1));
  height: var(--mat-button-protected-container-height, 40px);
  font-family: var(--mat-button-protected-label-text-font, var(--mat-sys-label-large-font));
  font-size: var(--mat-button-protected-label-text-size, var(--mat-sys-label-large-size));
  letter-spacing: var(--mat-button-protected-label-text-tracking, var(--mat-sys-label-large-tracking));
  text-transform: var(--mat-button-protected-label-text-transform);
  font-weight: var(--mat-button-protected-label-text-weight, var(--mat-sys-label-large-weight));
  padding: 0 var(--mat-button-protected-horizontal-padding, 24px);
}
.mat-mdc-raised-button > .mat-icon {
  margin-right: var(--mat-button-protected-icon-spacing, 8px);
  margin-left: var(--mat-button-protected-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-raised-button > .mat-icon {
  margin-right: var(--mat-button-protected-icon-offset, -8px);
  margin-left: var(--mat-button-protected-icon-spacing, 8px);
}
.mat-mdc-raised-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-protected-icon-offset, -8px);
  margin-left: var(--mat-button-protected-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-raised-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-protected-icon-spacing, 8px);
  margin-left: var(--mat-button-protected-icon-offset, -8px);
}
.mat-mdc-raised-button .mat-ripple-element {
  background-color: var(--mat-button-protected-ripple-color, color-mix(in srgb, var(--mat-sys-primary) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-protected-state-layer-color, var(--mat-sys-primary));
}
.mat-mdc-raised-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-protected-disabled-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-raised-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-protected-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-raised-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-raised-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-raised-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-protected-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-mdc-raised-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-protected-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-raised-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--mat-button-protected-touch-target-size, 48px);
  display: var(--mat-button-protected-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-raised-button:not(:disabled) {
  color: var(--mat-button-protected-label-text-color, var(--mat-sys-primary));
  background-color: var(--mat-button-protected-container-color, var(--mat-sys-surface));
}
.mat-mdc-raised-button, .mat-mdc-raised-button .mdc-button__ripple {
  border-radius: var(--mat-button-protected-container-shape, var(--mat-sys-corner-full));
}
@media (hover: hover) {
  .mat-mdc-raised-button:hover {
    box-shadow: var(--mat-button-protected-hover-container-elevation-shadow, var(--mat-sys-level2));
  }
}
.mat-mdc-raised-button:focus {
  box-shadow: var(--mat-button-protected-focus-container-elevation-shadow, var(--mat-sys-level1));
}
.mat-mdc-raised-button:active, .mat-mdc-raised-button:focus:active {
  box-shadow: var(--mat-button-protected-pressed-container-elevation-shadow, var(--mat-sys-level1));
}
.mat-mdc-raised-button[disabled], .mat-mdc-raised-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--mat-button-protected-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
  background-color: var(--mat-button-protected-disabled-container-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-raised-button[disabled].mat-mdc-button-disabled, .mat-mdc-raised-button.mat-mdc-button-disabled.mat-mdc-button-disabled {
  box-shadow: var(--mat-button-protected-disabled-container-elevation-shadow, var(--mat-sys-level0));
}
.mat-mdc-raised-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-outlined-button {
  border-style: solid;
  transition: border 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--mat-button-outlined-container-height, 40px);
  font-family: var(--mat-button-outlined-label-text-font, var(--mat-sys-label-large-font));
  font-size: var(--mat-button-outlined-label-text-size, var(--mat-sys-label-large-size));
  letter-spacing: var(--mat-button-outlined-label-text-tracking, var(--mat-sys-label-large-tracking));
  text-transform: var(--mat-button-outlined-label-text-transform);
  font-weight: var(--mat-button-outlined-label-text-weight, var(--mat-sys-label-large-weight));
  border-radius: var(--mat-button-outlined-container-shape, var(--mat-sys-corner-full));
  border-width: var(--mat-button-outlined-outline-width, 1px);
  padding: 0 var(--mat-button-outlined-horizontal-padding, 24px);
}
.mat-mdc-outlined-button > .mat-icon {
  margin-right: var(--mat-button-outlined-icon-spacing, 8px);
  margin-left: var(--mat-button-outlined-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-outlined-button > .mat-icon {
  margin-right: var(--mat-button-outlined-icon-offset, -8px);
  margin-left: var(--mat-button-outlined-icon-spacing, 8px);
}
.mat-mdc-outlined-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-outlined-icon-offset, -8px);
  margin-left: var(--mat-button-outlined-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-outlined-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-outlined-icon-spacing, 8px);
  margin-left: var(--mat-button-outlined-icon-offset, -8px);
}
.mat-mdc-outlined-button .mat-ripple-element {
  background-color: var(--mat-button-outlined-ripple-color, color-mix(in srgb, var(--mat-sys-primary) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-outlined-state-layer-color, var(--mat-sys-primary));
}
.mat-mdc-outlined-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-outlined-disabled-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-outlined-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-outlined-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-outlined-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-outlined-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-outlined-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-outlined-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-mdc-outlined-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-outlined-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-outlined-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--mat-button-outlined-touch-target-size, 48px);
  display: var(--mat-button-outlined-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-outlined-button:not(:disabled) {
  color: var(--mat-button-outlined-label-text-color, var(--mat-sys-primary));
  border-color: var(--mat-button-outlined-outline-color, var(--mat-sys-outline));
}
.mat-mdc-outlined-button[disabled], .mat-mdc-outlined-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--mat-button-outlined-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
  border-color: var(--mat-button-outlined-disabled-outline-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-outlined-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-tonal-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--mat-button-tonal-container-height, 40px);
  font-family: var(--mat-button-tonal-label-text-font, var(--mat-sys-label-large-font));
  font-size: var(--mat-button-tonal-label-text-size, var(--mat-sys-label-large-size));
  letter-spacing: var(--mat-button-tonal-label-text-tracking, var(--mat-sys-label-large-tracking));
  text-transform: var(--mat-button-tonal-label-text-transform);
  font-weight: var(--mat-button-tonal-label-text-weight, var(--mat-sys-label-large-weight));
  padding: 0 var(--mat-button-tonal-horizontal-padding, 24px);
}
.mat-tonal-button:not(:disabled) {
  color: var(--mat-button-tonal-label-text-color, var(--mat-sys-on-secondary-container));
  background-color: var(--mat-button-tonal-container-color, var(--mat-sys-secondary-container));
}
.mat-tonal-button, .mat-tonal-button .mdc-button__ripple {
  border-radius: var(--mat-button-tonal-container-shape, var(--mat-sys-corner-full));
}
.mat-tonal-button[disabled], .mat-tonal-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--mat-button-tonal-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
  background-color: var(--mat-button-tonal-disabled-container-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
.mat-tonal-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-tonal-button > .mat-icon {
  margin-right: var(--mat-button-tonal-icon-spacing, 8px);
  margin-left: var(--mat-button-tonal-icon-offset, -8px);
}
[dir=rtl] .mat-tonal-button > .mat-icon {
  margin-right: var(--mat-button-tonal-icon-offset, -8px);
  margin-left: var(--mat-button-tonal-icon-spacing, 8px);
}
.mat-tonal-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-tonal-icon-offset, -8px);
  margin-left: var(--mat-button-tonal-icon-spacing, 8px);
}
[dir=rtl] .mat-tonal-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-tonal-icon-spacing, 8px);
  margin-left: var(--mat-button-tonal-icon-offset, -8px);
}
.mat-tonal-button .mat-ripple-element {
  background-color: var(--mat-button-tonal-ripple-color, color-mix(in srgb, var(--mat-sys-on-secondary-container) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-tonal-state-layer-color, var(--mat-sys-on-secondary-container));
}
.mat-tonal-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-tonal-disabled-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-tonal-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-tonal-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-tonal-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-tonal-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-tonal-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-tonal-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-tonal-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-tonal-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
}
.mat-tonal-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--mat-button-tonal-touch-target-size, 48px);
  display: var(--mat-button-tonal-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}

.mat-mdc-button,
.mat-mdc-unelevated-button,
.mat-mdc-raised-button,
.mat-mdc-outlined-button,
.mat-tonal-button {
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-button .mat-mdc-button-ripple,
.mat-mdc-button .mat-mdc-button-persistent-ripple,
.mat-mdc-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-unelevated-button .mat-mdc-button-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-raised-button .mat-mdc-button-ripple,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before,
.mat-tonal-button .mat-mdc-button-ripple,
.mat-tonal-button .mat-mdc-button-persistent-ripple,
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}
.mat-mdc-button .mat-mdc-button-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-ripple,
.mat-mdc-raised-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-tonal-button .mat-mdc-button-ripple {
  overflow: hidden;
}
.mat-mdc-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before,
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  content: "";
  opacity: 0;
}
.mat-mdc-button .mdc-button__label,
.mat-mdc-button .mat-icon,
.mat-mdc-unelevated-button .mdc-button__label,
.mat-mdc-unelevated-button .mat-icon,
.mat-mdc-raised-button .mdc-button__label,
.mat-mdc-raised-button .mat-icon,
.mat-mdc-outlined-button .mdc-button__label,
.mat-mdc-outlined-button .mat-icon,
.mat-tonal-button .mdc-button__label,
.mat-tonal-button .mat-icon {
  z-index: 1;
  position: relative;
}
.mat-mdc-button .mat-focus-indicator,
.mat-mdc-unelevated-button .mat-focus-indicator,
.mat-mdc-raised-button .mat-focus-indicator,
.mat-mdc-outlined-button .mat-focus-indicator,
.mat-tonal-button .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: inherit;
}
.mat-mdc-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-unelevated-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-raised-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-outlined-button:focus-visible > .mat-focus-indicator::before,
.mat-tonal-button:focus-visible > .mat-focus-indicator::before {
  content: "";
  border-radius: inherit;
}
.mat-mdc-button._mat-animation-noopable,
.mat-mdc-unelevated-button._mat-animation-noopable,
.mat-mdc-raised-button._mat-animation-noopable,
.mat-mdc-outlined-button._mat-animation-noopable,
.mat-tonal-button._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-mdc-button > .mat-icon,
.mat-mdc-unelevated-button > .mat-icon,
.mat-mdc-raised-button > .mat-icon,
.mat-mdc-outlined-button > .mat-icon,
.mat-tonal-button > .mat-icon {
  display: inline-block;
  position: relative;
  vertical-align: top;
  font-size: 1.125rem;
  height: 1.125rem;
  width: 1.125rem;
}

.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mdc-button__ripple {
  top: -1px;
  left: -1px;
  bottom: -1px;
  right: -1px;
}

.mat-mdc-unelevated-button .mat-focus-indicator::before,
.mat-tonal-button .mat-focus-indicator::before,
.mat-mdc-raised-button .mat-focus-indicator::before {
  margin: calc(calc(var(--mat-focus-indicator-border-width, 3px) + 2px) * -1);
}

.mat-mdc-outlined-button .mat-focus-indicator::before {
  margin: calc(calc(var(--mat-focus-indicator-border-width, 3px) + 3px) * -1);
}
`,`@media (forced-colors: active) {
  .mat-mdc-button:not(.mdc-button--outlined),
  .mat-mdc-unelevated-button:not(.mdc-button--outlined),
  .mat-mdc-raised-button:not(.mdc-button--outlined),
  .mat-mdc-outlined-button:not(.mdc-button--outlined),
  .mat-mdc-button-base.mat-tonal-button,
  .mat-mdc-icon-button.mat-mdc-icon-button,
  .mat-mdc-outlined-button .mdc-button__ripple {
    outline: solid 1px;
  }
}
`],encapsulation:2,changeDetection:0})}return n})();function Gu(n){return n.hasAttribute("mat-raised-button")?"elevated":n.hasAttribute("mat-stroked-button")?"outlined":n.hasAttribute("mat-flat-button")?"filled":n.hasAttribute("mat-button")?"text":null}var ni=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=P({type:n});static \u0275inj=O({imports:[lc,ge]})}return n})();function mc(n){return Error(`Unable to find icon with the name "${n}"`)}function Wu(){return Error("Could not find HttpClient for use with Angular Material icons. Please add provideHttpClient() to your providers.")}function fc(n){return Error(`The URL provided to MatIconRegistry was not trusted as a resource URL via Angular's DomSanitizer. Attempted URL was "${n}".`)}function gc(n){return Error(`The literal provided to MatIconRegistry was not trusted as safe HTML by Angular's DomSanitizer. Attempted literal was "${n}".`)}var je=class{url;svgText;options;svgElement=null;constructor(r,e,t){this.url=r,this.svgText=e,this.options=t}},bc=(()=>{class n{_httpClient;_sanitizer;_errorHandler;_document;_svgIconConfigs=new Map;_iconSetConfigs=new Map;_cachedIconsByUrl=new Map;_inProgressUrlFetches=new Map;_fontCssClassesByAlias=new Map;_resolvers=[];_defaultFontSetClass=["material-icons","mat-ligature-font"];constructor(e,t,i,o){this._httpClient=e,this._sanitizer=t,this._errorHandler=o,this._document=i}addSvgIcon(e,t,i){return this.addSvgIconInNamespace("",e,t,i)}addSvgIconLiteral(e,t,i){return this.addSvgIconLiteralInNamespace("",e,t,i)}addSvgIconInNamespace(e,t,i,o){return this._addSvgIconConfig(e,t,new je(i,null,o))}addSvgIconResolver(e){return this._resolvers.push(e),this}addSvgIconLiteralInNamespace(e,t,i,o){let a=this._sanitizer.sanitize(ce.HTML,i);if(!a)throw gc(i);let s=Xt(a);return this._addSvgIconConfig(e,t,new je("",s,o))}addSvgIconSet(e,t){return this.addSvgIconSetInNamespace("",e,t)}addSvgIconSetLiteral(e,t){return this.addSvgIconSetLiteralInNamespace("",e,t)}addSvgIconSetInNamespace(e,t,i){return this._addSvgIconSetConfig(e,new je(t,null,i))}addSvgIconSetLiteralInNamespace(e,t,i){let o=this._sanitizer.sanitize(ce.HTML,t);if(!o)throw gc(t);let a=Xt(o);return this._addSvgIconSetConfig(e,new je("",a,i))}registerFontClassAlias(e,t=e){return this._fontCssClassesByAlias.set(e,t),this}classNameForFontAlias(e){return this._fontCssClassesByAlias.get(e)||e}setDefaultFontSetClass(...e){return this._defaultFontSetClass=e,this}getDefaultFontSetClass(){return this._defaultFontSetClass}getSvgIconFromUrl(e){let t=this._sanitizer.sanitize(ce.RESOURCE_URL,e);if(!t)throw fc(e);let i=this._cachedIconsByUrl.get(t);return i?g(ri(i)):this._loadSvgIconFromConfig(new je(e,null)).pipe(B(o=>this._cachedIconsByUrl.set(t,o)),_(o=>ri(o)))}getNamedSvgIcon(e,t=""){let i=vc(t,e),o=this._svgIconConfigs.get(i);if(o)return this._getSvgFromConfig(o);if(o=this._getIconConfigFromResolvers(t,e),o)return this._svgIconConfigs.set(i,o),this._getSvgFromConfig(o);let a=this._iconSetConfigs.get(t);return a?this._getSvgFromIconSetConfigs(e,a):Qn(mc(i))}ngOnDestroy(){this._resolvers=[],this._svgIconConfigs.clear(),this._iconSetConfigs.clear(),this._cachedIconsByUrl.clear()}_getSvgFromConfig(e){return e.svgText?g(ri(this._svgElementFromConfig(e))):this._loadSvgIconFromConfig(e).pipe(_(t=>ri(t)))}_getSvgFromIconSetConfigs(e,t){let i=this._extractIconWithNameFromAnySet(e,t);if(i)return g(i);let o=t.filter(a=>!a.svgText).map(a=>this._loadSvgIconSetFromConfig(a).pipe(nn(s=>{let l=`Loading icon set URL: ${this._sanitizer.sanitize(ce.RESOURCE_URL,a.url)} failed: ${s.message}`;return this._errorHandler.handleError(new Error(l)),g(null)})));return Uo(o).pipe(_(()=>{let a=this._extractIconWithNameFromAnySet(e,t);if(!a)throw mc(e);return a}))}_extractIconWithNameFromAnySet(e,t){for(let i=t.length-1;i>=0;i--){let o=t[i];if(o.svgText&&o.svgText.toString().indexOf(e)>-1){let a=this._svgElementFromConfig(o),s=this._extractSvgIconFromSet(a,e,o.options);if(s)return s}}return null}_loadSvgIconFromConfig(e){return this._fetchIcon(e).pipe(B(t=>e.svgText=t),_(()=>this._svgElementFromConfig(e)))}_loadSvgIconSetFromConfig(e){return e.svgText?g(null):this._fetchIcon(e).pipe(B(t=>e.svgText=t))}_extractSvgIconFromSet(e,t,i){let o=e.querySelector(`[id="${t}"]`);if(!o)return null;let a=o.cloneNode(!0);if(a.removeAttribute("id"),a.nodeName.toLowerCase()==="svg")return this._setSvgAttributes(a,i);if(a.nodeName.toLowerCase()==="symbol")return this._setSvgAttributes(this._toSvgElement(a),i);let s=this._svgElementFromString(Xt("<svg></svg>"));return s.appendChild(a),this._setSvgAttributes(s,i)}_svgElementFromString(e){let t=this._document.createElement("DIV");t.innerHTML=e;let i=t.querySelector("svg");if(!i)throw Error("<svg> tag not found");return i}_toSvgElement(e){let t=this._svgElementFromString(Xt("<svg></svg>")),i=e.attributes;for(let o=0;o<i.length;o++){let{name:a,value:s}=i[o];a!=="id"&&t.setAttribute(a,s)}for(let o=0;o<e.childNodes.length;o++)e.childNodes[o].nodeType===this._document.ELEMENT_NODE&&t.appendChild(e.childNodes[o].cloneNode(!0));return t}_setSvgAttributes(e,t){return e.setAttribute("fit",""),e.setAttribute("height","100%"),e.setAttribute("width","100%"),e.setAttribute("preserveAspectRatio","xMidYMid meet"),e.setAttribute("focusable","false"),t&&t.viewBox&&e.setAttribute("viewBox",t.viewBox),e}_fetchIcon(e){let{url:t,options:i}=e,o=i?.withCredentials??!1;if(!this._httpClient)throw Wu();if(t==null)throw Error(`Cannot fetch icon from URL "${t}".`);let a=this._sanitizer.sanitize(ce.RESOURCE_URL,t);if(!a)throw fc(t);let s=this._inProgressUrlFetches.get(a);if(s)return s;let c=this._httpClient.get(a,{responseType:"text",withCredentials:o}).pipe(_(l=>Xt(l)),Dt(()=>this._inProgressUrlFetches.delete(a)),$o());return this._inProgressUrlFetches.set(a,c),c}_addSvgIconConfig(e,t,i){return this._svgIconConfigs.set(vc(e,t),i),this}_addSvgIconSetConfig(e,t){let i=this._iconSetConfigs.get(e);return i?i.push(t):this._iconSetConfigs.set(e,[t]),this}_svgElementFromConfig(e){if(!e.svgElement){let t=this._svgElementFromString(e.svgText);this._setSvgAttributes(t,e.options),e.svgElement=t}return e.svgElement}_getIconConfigFromResolvers(e,t){for(let i=0;i<this._resolvers.length;i++){let o=this._resolvers[i](t,e);if(o)return qu(o)?new je(o.url,null,o.options):new je(o,null)}}static \u0275fac=function(t){return new(t||n)(v(Lt,8),v(Li),v(I,8),v(st))};static \u0275prov=p({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();function ri(n){return n.cloneNode(!0)}function vc(n,r){return n+":"+r}function qu(n){return!!(n.url&&n.options)}var Ku=["*"],Yu=new f("MAT_ICON_DEFAULT_OPTIONS"),Zu=new f("mat-icon-location",{providedIn:"root",factory:()=>{let n=d(I),r=n?n.location:null;return{getPathname:()=>r?r.pathname+r.search:""}}}),yc=["clip-path","color-profile","src","cursor","fill","filter","marker","marker-start","marker-mid","marker-end","mask","stroke"],Xu=yc.map(n=>`[${n}]`).join(", "),Qu=/^url\(['"]?#(.*?)['"]?\)$/,_c=(()=>{class n{_elementRef=d(Y);_iconRegistry=d(bc);_location=d(Zu);_errorHandler=d(st);_defaultColor;get color(){return this._color||this._defaultColor}set color(e){this._color=e}_color;inline=!1;get svgIcon(){return this._svgIcon}set svgIcon(e){e!==this._svgIcon&&(e?this._updateSvgIcon(e):this._svgIcon&&this._clearSvgElement(),this._svgIcon=e)}_svgIcon;get fontSet(){return this._fontSet}set fontSet(e){let t=this._cleanupFontValue(e);t!==this._fontSet&&(this._fontSet=t,this._updateFontIconClasses())}_fontSet;get fontIcon(){return this._fontIcon}set fontIcon(e){let t=this._cleanupFontValue(e);t!==this._fontIcon&&(this._fontIcon=t,this._updateFontIconClasses())}_fontIcon;_previousFontSetClass=[];_previousFontIconClass;_svgName=null;_svgNamespace=null;_previousPath;_elementsWithExternalReferences;_currentIconFetch=we.EMPTY;constructor(){let e=d(new pn("aria-hidden"),{optional:!0}),t=d(Yu,{optional:!0});t&&(t.color&&(this.color=this._defaultColor=t.color),t.fontSet&&(this.fontSet=t.fontSet)),e||this._elementRef.nativeElement.setAttribute("aria-hidden","true")}_splitIconName(e){if(!e)return["",""];let t=e.split(":");switch(t.length){case 1:return["",t[0]];case 2:return t;default:throw Error(`Invalid icon name: "${e}"`)}}ngOnInit(){this._updateFontIconClasses()}ngAfterViewChecked(){let e=this._elementsWithExternalReferences;if(e&&e.size){let t=this._location.getPathname();t!==this._previousPath&&(this._previousPath=t,this._prependPathToReferences(t))}}ngOnDestroy(){this._currentIconFetch.unsubscribe(),this._elementsWithExternalReferences&&this._elementsWithExternalReferences.clear()}_usingFontIcon(){return!this.svgIcon}_setSvgElement(e){this._clearSvgElement();let t=this._location.getPathname();this._previousPath=t,this._cacheChildrenWithExternalReferences(e),this._prependPathToReferences(t),this._elementRef.nativeElement.appendChild(e)}_clearSvgElement(){let e=this._elementRef.nativeElement,t=e.childNodes.length;for(this._elementsWithExternalReferences&&this._elementsWithExternalReferences.clear();t--;){let i=e.childNodes[t];(i.nodeType!==1||i.nodeName.toLowerCase()==="svg")&&i.remove()}}_updateFontIconClasses(){if(!this._usingFontIcon())return;let e=this._elementRef.nativeElement,t=(this.fontSet?this._iconRegistry.classNameForFontAlias(this.fontSet).split(/ +/):this._iconRegistry.getDefaultFontSetClass()).filter(i=>i.length>0);this._previousFontSetClass.forEach(i=>e.classList.remove(i)),t.forEach(i=>e.classList.add(i)),this._previousFontSetClass=t,this.fontIcon!==this._previousFontIconClass&&!t.includes("mat-ligature-font")&&(this._previousFontIconClass&&e.classList.remove(this._previousFontIconClass),this.fontIcon&&e.classList.add(this.fontIcon),this._previousFontIconClass=this.fontIcon)}_cleanupFontValue(e){return typeof e=="string"?e.trim().split(" ")[0]:e}_prependPathToReferences(e){let t=this._elementsWithExternalReferences;t&&t.forEach((i,o)=>{i.forEach(a=>{o.setAttribute(a.name,`url('${e}#${a.value}')`)})})}_cacheChildrenWithExternalReferences(e){let t=e.querySelectorAll(Xu),i=this._elementsWithExternalReferences=this._elementsWithExternalReferences||new Map;for(let o=0;o<t.length;o++)yc.forEach(a=>{let s=t[o],c=s.getAttribute(a),l=c?c.match(Qu):null;if(l){let u=i.get(s);u||(u=[],i.set(s,u)),u.push({name:a,value:l[1]})}})}_updateSvgIcon(e){if(this._svgNamespace=null,this._svgName=null,this._currentIconFetch.unsubscribe(),e){let[t,i]=this._splitIconName(e);t&&(this._svgNamespace=t),i&&(this._svgName=i),this._currentIconFetch=this._iconRegistry.getNamedSvgIcon(i,t).pipe(q(1)).subscribe(o=>this._setSvgElement(o),o=>{let a=`Error retrieving icon ${t}:${i}! ${o.message}`;this._errorHandler.handleError(new Error(a))})}}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=x({type:n,selectors:[["mat-icon"]],hostAttrs:["role","img",1,"mat-icon","notranslate"],hostVars:10,hostBindings:function(t,i){t&2&&(te("data-mat-icon-type",i._usingFontIcon()?"font":"svg")("data-mat-icon-name",i._svgName||i.fontIcon)("data-mat-icon-namespace",i._svgNamespace||i.fontSet)("fontIcon",i._usingFontIcon()?i.fontIcon:null),Tt(i.color?"mat-"+i.color:""),X("mat-icon-inline",i.inline)("mat-icon-no-color",i.color!=="primary"&&i.color!=="accent"&&i.color!=="warn"))},inputs:{color:"color",inline:[2,"inline","inline",ne],svgIcon:"svgIcon",fontSet:"fontSet",fontIcon:"fontIcon"},exportAs:["matIcon"],ngContentSelectors:Ku,decls:1,vars:0,template:function(t,i){t&1&&(ye(),W(0))},styles:[`mat-icon, mat-icon.mat-primary, mat-icon.mat-accent, mat-icon.mat-warn {
  color: var(--mat-icon-color, inherit);
}

.mat-icon {
  -webkit-user-select: none;
  user-select: none;
  background-repeat: no-repeat;
  display: inline-block;
  fill: currentColor;
  height: 24px;
  width: 24px;
  overflow: hidden;
}
.mat-icon.mat-icon-inline {
  font-size: inherit;
  height: inherit;
  line-height: inherit;
  width: inherit;
}
.mat-icon.mat-ligature-font[fontIcon]::before {
  content: attr(fontIcon);
}

[dir=rtl] .mat-icon-rtl-mirror {
  transform: scale(-1, 1);
}

.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-prefix .mat-icon,
.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-suffix .mat-icon {
  display: block;
}
.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-prefix .mat-icon-button .mat-icon,
.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-suffix .mat-icon-button .mat-icon {
  margin: auto;
}
`],encapsulation:2,changeDetection:0})}return n})(),Dc=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=P({type:n});static \u0275inj=O({imports:[ge]})}return n})();var Qt=class n{http=d(Lt);apiUrl="https://api.artic.edu/api/v1/artworks?fields=id,title,artist_display,date_display,image_id,thumbnail,description,credit_line&limit=10";cachedArtworks=[];getArtworks(){return this.cachedArtworks.length?g(this.cachedArtworks):this.http.get(this.apiUrl).pipe(_(r=>r.data),B(r=>{this.cachedArtworks=r}))}getById(r){return this.cachedArtworks.find(e=>e.id===r)}static \u0275fac=function(e){return new(e||n)};static \u0275prov=p({token:n,factory:n.\u0275fac,providedIn:"root"})};var eh=["*"];var th=new f("MAT_CARD_CONFIG"),wc=(()=>{class n{appearance;constructor(){let e=d(th,{optional:!0});this.appearance=e?.appearance||"raised"}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=x({type:n,selectors:[["mat-card"]],hostAttrs:[1,"mat-mdc-card","mdc-card"],hostVars:8,hostBindings:function(t,i){t&2&&X("mat-mdc-card-outlined",i.appearance==="outlined")("mdc-card--outlined",i.appearance==="outlined")("mat-mdc-card-filled",i.appearance==="filled")("mdc-card--filled",i.appearance==="filled")},inputs:{appearance:"appearance"},exportAs:["matCard"],ngContentSelectors:eh,decls:1,vars:0,template:function(t,i){t&1&&(ye(),W(0))},styles:[`.mat-mdc-card {
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  position: relative;
  border-style: solid;
  border-width: 0;
  background-color: var(--mat-card-elevated-container-color, var(--mat-sys-surface-container-low));
  border-color: var(--mat-card-elevated-container-color, var(--mat-sys-surface-container-low));
  border-radius: var(--mat-card-elevated-container-shape, var(--mat-sys-corner-medium));
  box-shadow: var(--mat-card-elevated-container-elevation, var(--mat-sys-level1));
}
.mat-mdc-card::after {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border: solid 1px transparent;
  content: "";
  display: block;
  pointer-events: none;
  box-sizing: border-box;
  border-radius: var(--mat-card-elevated-container-shape, var(--mat-sys-corner-medium));
}

.mat-mdc-card-outlined {
  background-color: var(--mat-card-outlined-container-color, var(--mat-sys-surface));
  border-radius: var(--mat-card-outlined-container-shape, var(--mat-sys-corner-medium));
  border-width: var(--mat-card-outlined-outline-width, 1px);
  border-color: var(--mat-card-outlined-outline-color, var(--mat-sys-outline-variant));
  box-shadow: var(--mat-card-outlined-container-elevation, var(--mat-sys-level0));
}
.mat-mdc-card-outlined::after {
  border: none;
}

.mat-mdc-card-filled {
  background-color: var(--mat-card-filled-container-color, var(--mat-sys-surface-container-highest));
  border-radius: var(--mat-card-filled-container-shape, var(--mat-sys-corner-medium));
  box-shadow: var(--mat-card-filled-container-elevation, var(--mat-sys-level0));
}

.mdc-card__media {
  position: relative;
  box-sizing: border-box;
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
}
.mdc-card__media::before {
  display: block;
  content: "";
}
.mdc-card__media:first-child {
  border-top-left-radius: inherit;
  border-top-right-radius: inherit;
}
.mdc-card__media:last-child {
  border-bottom-left-radius: inherit;
  border-bottom-right-radius: inherit;
}

.mat-mdc-card-actions {
  display: flex;
  flex-direction: row;
  align-items: center;
  box-sizing: border-box;
  min-height: 52px;
  padding: 8px;
}

.mat-mdc-card-title {
  font-family: var(--mat-card-title-text-font, var(--mat-sys-title-large-font));
  line-height: var(--mat-card-title-text-line-height, var(--mat-sys-title-large-line-height));
  font-size: var(--mat-card-title-text-size, var(--mat-sys-title-large-size));
  letter-spacing: var(--mat-card-title-text-tracking, var(--mat-sys-title-large-tracking));
  font-weight: var(--mat-card-title-text-weight, var(--mat-sys-title-large-weight));
}

.mat-mdc-card-subtitle {
  color: var(--mat-card-subtitle-text-color, var(--mat-sys-on-surface));
  font-family: var(--mat-card-subtitle-text-font, var(--mat-sys-title-medium-font));
  line-height: var(--mat-card-subtitle-text-line-height, var(--mat-sys-title-medium-line-height));
  font-size: var(--mat-card-subtitle-text-size, var(--mat-sys-title-medium-size));
  letter-spacing: var(--mat-card-subtitle-text-tracking, var(--mat-sys-title-medium-tracking));
  font-weight: var(--mat-card-subtitle-text-weight, var(--mat-sys-title-medium-weight));
}

.mat-mdc-card-title,
.mat-mdc-card-subtitle {
  display: block;
  margin: 0;
}
.mat-mdc-card-avatar ~ .mat-mdc-card-header-text .mat-mdc-card-title,
.mat-mdc-card-avatar ~ .mat-mdc-card-header-text .mat-mdc-card-subtitle {
  padding: 16px 16px 0;
}

.mat-mdc-card-header {
  display: flex;
  padding: 16px 16px 0;
}

.mat-mdc-card-content {
  display: block;
  padding: 0 16px;
}
.mat-mdc-card-content:first-child {
  padding-top: 16px;
}
.mat-mdc-card-content:last-child {
  padding-bottom: 16px;
}

.mat-mdc-card-title-group {
  display: flex;
  justify-content: space-between;
  width: 100%;
}

.mat-mdc-card-avatar {
  height: 40px;
  width: 40px;
  border-radius: 50%;
  flex-shrink: 0;
  margin-bottom: 16px;
  object-fit: cover;
}
.mat-mdc-card-avatar ~ .mat-mdc-card-header-text .mat-mdc-card-subtitle,
.mat-mdc-card-avatar ~ .mat-mdc-card-header-text .mat-mdc-card-title {
  line-height: normal;
}

.mat-mdc-card-sm-image {
  width: 80px;
  height: 80px;
}

.mat-mdc-card-md-image {
  width: 112px;
  height: 112px;
}

.mat-mdc-card-lg-image {
  width: 152px;
  height: 152px;
}

.mat-mdc-card-xl-image {
  width: 240px;
  height: 240px;
}

.mat-mdc-card-subtitle ~ .mat-mdc-card-title,
.mat-mdc-card-title ~ .mat-mdc-card-subtitle,
.mat-mdc-card-header .mat-mdc-card-header-text .mat-mdc-card-title,
.mat-mdc-card-header .mat-mdc-card-header-text .mat-mdc-card-subtitle,
.mat-mdc-card-title-group .mat-mdc-card-title,
.mat-mdc-card-title-group .mat-mdc-card-subtitle {
  padding-top: 0;
}

.mat-mdc-card-content > :last-child:not(.mat-mdc-card-footer) {
  margin-bottom: 0;
}

.mat-mdc-card-actions-align-end {
  justify-content: flex-end;
}
`],encapsulation:2,changeDetection:0})}return n})();var Ec=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275dir=k({type:n,selectors:[["mat-card-content"]],hostAttrs:[1,"mat-mdc-card-content"]})}return n})();var Cc=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275dir=k({type:n,selectors:[["","mat-card-image",""],["","matCardImage",""]],hostAttrs:[1,"mat-mdc-card-image","mdc-card__media"]})}return n})();var Sc=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=P({type:n});static \u0275inj=O({imports:[ge]})}return n})();var ii=class n{artwork;artworkClick=new N;get imageUrl(){return this.artwork.image_id?`https://www.artic.edu/iiif/2/${this.artwork.image_id}/full/400,/0/default.jpg`:this.artwork.thumbnail?.lqip??""}onClick(){this.artworkClick.emit(this.artwork.id)}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=x({type:n,selectors:[["app-card"]],inputs:{artwork:"artwork"},outputs:{artworkClick:"artworkClick"},decls:9,vars:5,consts:[[1,"artwork-card",3,"click"],["mat-card-image","",3,"src","alt"],[1,"id"],[1,"title"],[1,"artist"]],template:function(e,t){e&1&&(M(0,"mat-card",0),be("click",function(){return t.onClick()}),de(1,"img",1),M(2,"mat-card-content")(3,"p",2),F(4),C(),M(5,"h3",3),F(6),C(),M(7,"p",4),F(8),C()()()),e&2&&(D(),Z("src",t.imageUrl,At)("alt",(t.artwork.thumbnail==null?null:t.artwork.thumbnail.alt_text)||t.artwork.title),D(3),lt("ID: ",t.artwork.id),D(2),Te(t.artwork.title),D(2),Te(t.artwork.artist_display))},dependencies:[Sc,wc,Ec,Cc],styles:[".artwork-card[_ngcontent-%COMP%]{cursor:pointer;transition:box-shadow .2s ease}.artwork-card[_ngcontent-%COMP%]:hover{box-shadow:0 6px 24px #0000002e}.artwork-card[_ngcontent-%COMP%]   img[mat-card-image][_ngcontent-%COMP%]{height:160px;object-fit:cover}.artwork-card[_ngcontent-%COMP%]   .id[_ngcontent-%COMP%]{font-size:.75rem;color:#888;margin:0}.artwork-card[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%]{font-size:1rem;font-weight:600;margin:4px 0}.artwork-card[_ngcontent-%COMP%]   .artist[_ngcontent-%COMP%]{font-size:.85rem;color:#555;margin:0}"]})};var ai=class n{artwork;artworkClick=new N;get imageUrl(){return this.artwork.image_id?`https://www.artic.edu/iiif/2/${this.artwork.image_id}/full/100,/0/default.jpg`:this.artwork.thumbnail?.lqip??""}onClick(){this.artworkClick.emit(this.artwork.id)}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=x({type:n,selectors:[["app-grid"]],inputs:{artwork:"artwork"},outputs:{artworkClick:"artworkClick"},decls:8,vars:5,consts:[[1,"grid-row",3,"click"],[1,"thumbnail",3,"src","alt"],[1,"id"],[1,"title"],[1,"artist"]],template:function(e,t){e&1&&(pe(0,"div",0),pa("click",function(){return t.onClick()}),Ce(1,"img",1),pe(2,"span",2),F(3),Ee(),pe(4,"span",3),F(5),Ee(),pe(6,"span",4),F(7),Ee()()),e&2&&(D(),ha("src",t.imageUrl,At)("alt",(t.artwork.thumbnail==null?null:t.artwork.thumbnail.alt_text)||t.artwork.title),D(2),Te(t.artwork.id),D(2),Te(t.artwork.title),D(2),Te(t.artwork.artist_display))},styles:[".grid-row[_ngcontent-%COMP%]{display:flex;align-items:center;gap:16px;padding:12px 16px;border-bottom:1px solid #e0e0e0;cursor:pointer;transition:background-color .15s}.grid-row[_ngcontent-%COMP%]:hover{background-color:#f5f5f5}.grid-row[_ngcontent-%COMP%]   .thumbnail[_ngcontent-%COMP%]{width:48px;height:48px;object-fit:cover;border-radius:4px;flex-shrink:0}.grid-row[_ngcontent-%COMP%]   .id[_ngcontent-%COMP%]{font-size:.75rem;color:#888;min-width:60px}.grid-row[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%]{flex:1;font-weight:500}.grid-row[_ngcontent-%COMP%]   .artist[_ngcontent-%COMP%]{font-size:.85rem;color:#555;min-width:180px}"]})};var Ic=(n,r)=>r.id;function rh(n,r){n&1&&(M(0,"div",4),de(1,"mat-spinner"),C())}function ih(n,r){if(n&1){let e=hn();M(0,"app-card",8),be("artworkClick",function(i){an(e);let o=Se(2);return sn(o.navigateTo(i))}),C()}if(n&2){let e=r.$implicit;Z("artwork",e)}}function oh(n,r){if(n&1&&(M(0,"div",5),bi(1,ih,1,1,"app-card",7,Ic),C()),n&2){let e=Se();D(),yi(e.artworks)}}function ah(n,r){if(n&1){let e=hn();M(0,"app-grid",8),be("artworkClick",function(i){an(e);let o=Se(2);return sn(o.navigateTo(i))}),C()}if(n&2){let e=r.$implicit;Z("artwork",e)}}function sh(n,r){if(n&1&&(M(0,"div",6),bi(1,ah,1,1,"app-grid",7,Ic),C()),n&2){let e=Se();D(),yi(e.artworks)}}var si=class n{artworkService=d(Qt);router=d(nt);cdr=d(Fe);artworks=[];loading=!0;viewMode="cards";ngOnInit(){this.artworkService.getArtworks().subscribe({next:r=>{this.artworks=r,this.loading=!1,this.cdr.detectChanges()},error:()=>{this.loading=!1,this.cdr.detectChanges()}})}setView(r){this.viewMode=r}navigateTo(r){this.router.navigate(["/detail",r])}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=x({type:n,selectors:[["app-component-list"]],decls:14,vars:5,consts:[[1,"list-container"],[1,"toolbar"],[1,"view-toggle"],["mat-icon-button","",3,"click","color"],[1,"spinner-wrapper"],[1,"cards-grid"],[1,"table-view"],[3,"artwork"],[3,"artworkClick","artwork"]],template:function(e,t){e&1&&(M(0,"div",0)(1,"div",1)(2,"h1"),F(3,"Art Institute of Chicago"),C(),M(4,"div",2)(5,"button",3),be("click",function(){return t.setView("cards")}),M(6,"mat-icon"),F(7,"view_module"),C()(),M(8,"button",3),be("click",function(){return t.setView("table")}),M(9,"mat-icon"),F(10,"view_list"),C()()()(),Ke(11,rh,2,0,"div",4),Ke(12,oh,3,0,"div",5),Ke(13,sh,3,0,"div",6),C()),e&2&&(D(5),Z("color",t.viewMode==="cards"?"primary":void 0),D(3),Z("color",t.viewMode==="table"?"primary":void 0),D(3),Ye(t.loading?11:-1),D(),Ye(!t.loading&&t.viewMode==="cards"?12:-1),D(),Ye(!t.loading&&t.viewMode==="table"?13:-1))},dependencies:[Ks,qs,ni,So,Dc,_c,ii,ai],styles:[".list-container[_ngcontent-%COMP%]{max-width:1200px;margin:0 auto;padding:24px 16px}.toolbar[_ngcontent-%COMP%]{display:flex;justify-content:space-between;align-items:center;margin-bottom:24px}.toolbar[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]{margin:0;font-size:1.8rem}.view-toggle[_ngcontent-%COMP%]{display:flex;gap:4px}.spinner-wrapper[_ngcontent-%COMP%]{display:flex;justify-content:center;padding:64px 0}@keyframes _ngcontent-%COMP%_listFadeIn{0%{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}.cards-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:20px;animation:_ngcontent-%COMP%_listFadeIn .4s ease-out}.table-view[_ngcontent-%COMP%]{border:1px solid #e0e0e0;border-radius:8px;overflow:hidden;animation:_ngcontent-%COMP%_listFadeIn .4s ease-out}"]})};var Kn=(()=>{class n{_listeners=[];notify(e,t){for(let i of this._listeners)i(e,t)}listen(e){return this._listeners.push(e),()=>{this._listeners=this._listeners.filter(t=>e!==t)}}ngOnDestroy(){this._listeners=[]}static \u0275fac=function(t){return new(t||n)};static \u0275prov=p({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();var Io=new f("CdkAccordion"),Mc=(()=>{class n{_stateChanges=new T;_openCloseAllActions=new T;id=d(it).getId("cdk-accordion-");multi=!1;openAll(){this.multi&&this._openCloseAllActions.next(!0)}closeAll(){this._openCloseAllActions.next(!1)}ngOnChanges(e){this._stateChanges.next(e)}ngOnDestroy(){this._stateChanges.complete(),this._openCloseAllActions.complete()}static \u0275fac=function(t){return new(t||n)};static \u0275dir=k({type:n,selectors:[["cdk-accordion"],["","cdkAccordion",""]],inputs:{multi:[2,"multi","multi",ne]},exportAs:["cdkAccordion"],features:[ut([{provide:Io,useExisting:n}]),Ve]})}return n})(),Ac=(()=>{class n{accordion=d(Io,{optional:!0,skipSelf:!0});_changeDetectorRef=d(Fe);_expansionDispatcher=d(Kn);_openCloseAllSubscription=we.EMPTY;closed=new N;opened=new N;destroyed=new N;expandedChange=new N;id=d(it).getId("cdk-accordion-child-");get expanded(){return this._expanded}set expanded(e){if(this._expanded!==e){if(this._expanded=e,this.expandedChange.emit(e),e){this.opened.emit();let t=this.accordion?this.accordion.id:this.id;this._expansionDispatcher.notify(this.id,t)}else this.closed.emit();this._changeDetectorRef.markForCheck()}}_expanded=!1;get disabled(){return this._disabled()}set disabled(e){this._disabled.set(e)}_disabled=Re(!1);_removeUniqueSelectionListener=()=>{};constructor(){}ngOnInit(){this._removeUniqueSelectionListener=this._expansionDispatcher.listen((e,t)=>{this.accordion&&!this.accordion.multi&&this.accordion.id===t&&this.id!==e&&(this.expanded=!1)}),this.accordion&&(this._openCloseAllSubscription=this._subscribeToOpenCloseAllActions())}ngOnDestroy(){this.opened.complete(),this.closed.complete(),this.destroyed.emit(),this.destroyed.complete(),this._removeUniqueSelectionListener(),this._openCloseAllSubscription.unsubscribe()}toggle(){this.disabled||(this.expanded=!this.expanded)}close(){this.disabled||(this.expanded=!1)}open(){this.disabled||(this.expanded=!0)}_subscribeToOpenCloseAllActions(){return this.accordion._openCloseAllActions.subscribe(e=>{this.disabled||(this.expanded=e)})}static \u0275fac=function(t){return new(t||n)};static \u0275dir=k({type:n,selectors:[["cdk-accordion-item"],["","cdkAccordionItem",""]],inputs:{expanded:[2,"expanded","expanded",ne],disabled:[2,"disabled","disabled",ne]},outputs:{closed:"closed",opened:"opened",destroyed:"destroyed",expandedChange:"expandedChange"},exportAs:["cdkAccordionItem"],features:[ut([{provide:Io,useValue:void 0}])]})}return n})(),Rc=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=P({type:n});static \u0275inj=O({})}return n})();var Yn=class{_attachedHost=null;attach(r){return this._attachedHost=r,r.attach(this)}detach(){let r=this._attachedHost;r!=null&&(this._attachedHost=null,r.detach())}get isAttached(){return this._attachedHost!=null}setAttachedHost(r){this._attachedHost=r}},Mo=class extends Yn{component;viewContainerRef;injector;projectableNodes;bindings;constructor(r,e,t,i,o){super(),this.component=r,this.viewContainerRef=e,this.injector=t,this.projectableNodes=i,this.bindings=o||null}},Zn=class extends Yn{templateRef;viewContainerRef;context;injector;constructor(r,e,t,i){super(),this.templateRef=r,this.viewContainerRef=e,this.context=t,this.injector=i}get origin(){return this.templateRef.elementRef}attach(r,e=this.context){return this.context=e,super.attach(r)}detach(){return this.context=void 0,super.detach()}},Ao=class extends Yn{element;constructor(r){super(),this.element=r instanceof Y?r.nativeElement:r}},Ro=class{_attachedPortal=null;_disposeFn=null;_isDisposed=!1;hasAttached(){return!!this._attachedPortal}attach(r){if(r instanceof Mo)return this._attachedPortal=r,this.attachComponentPortal(r);if(r instanceof Zn)return this._attachedPortal=r,this.attachTemplatePortal(r);if(this.attachDomPortal&&r instanceof Ao)return this._attachedPortal=r,this.attachDomPortal(r)}attachDomPortal=null;detach(){this._attachedPortal&&(this._attachedPortal.setAttachedHost(null),this._attachedPortal=null),this._invokeDisposeFn()}dispose(){this.hasAttached()&&this.detach(),this._invokeDisposeFn(),this._isDisposed=!0}setDisposeFn(r){this._disposeFn=r}_invokeDisposeFn(){this._disposeFn&&(this._disposeFn(),this._disposeFn=null)}};var xc=(()=>{class n extends Ro{_moduleRef=d(pi,{optional:!0});_document=d(I);_viewContainerRef=d(We);_isInitialized=!1;_attachedRef=null;constructor(){super()}get portal(){return this._attachedPortal}set portal(e){this.hasAttached()&&!e&&!this._isInitialized||(this.hasAttached()&&super.detach(),e&&super.attach(e),this._attachedPortal=e||null)}attached=new N;get attachedRef(){return this._attachedRef}ngOnInit(){this._isInitialized=!0}ngOnDestroy(){super.dispose(),this._attachedRef=this._attachedPortal=null}attachComponentPortal(e){e.setAttachedHost(this);let t=e.viewContainerRef!=null?e.viewContainerRef:this._viewContainerRef,i=t.createComponent(e.component,{index:t.length,injector:e.injector||t.injector,projectableNodes:e.projectableNodes||void 0,ngModuleRef:this._moduleRef||void 0,bindings:e.bindings||void 0});return t!==this._viewContainerRef&&this._getRootNode().appendChild(i.hostView.rootNodes[0]),super.setDisposeFn(()=>i.destroy()),this._attachedPortal=e,this._attachedRef=i,this.attached.emit(i),i}attachTemplatePortal(e){e.setAttachedHost(this);let t=this._viewContainerRef.createEmbeddedView(e.templateRef,e.context,{injector:e.injector});return super.setDisposeFn(()=>this._viewContainerRef.clear()),this._attachedPortal=e,this._attachedRef=t,this.attached.emit(t),t}attachDomPortal=e=>{let t=e.element;t.parentNode;let i=this._document.createComment("dom-portal");e.setAttachedHost(this),t.parentNode.insertBefore(i,t),this._getRootNode().appendChild(t),this._attachedPortal=e,super.setDisposeFn(()=>{i.parentNode&&i.parentNode.replaceChild(t,i)})};_getRootNode(){let e=this._viewContainerRef.element.nativeElement;return e.nodeType===e.ELEMENT_NODE?e:e.parentNode}static \u0275fac=function(t){return new(t||n)};static \u0275dir=k({type:n,selectors:[["","cdkPortalOutlet",""]],inputs:{portal:[0,"cdkPortalOutlet","portal"]},outputs:{attached:"attached"},exportAs:["cdkPortalOutlet"],features:[xe]})}return n})(),Tc=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=P({type:n});static \u0275inj=O({})}return n})();var lh=["body"],uh=["bodyWrapper"],hh=[[["mat-expansion-panel-header"]],"*",[["mat-action-row"]]],ph=["mat-expansion-panel-header","*","mat-action-row"];function mh(n,r){}var fh=[[["mat-panel-title"]],[["mat-panel-description"]],"*"],gh=["mat-panel-title","mat-panel-description","*"];function vh(n,r){n&1&&(pe(0,"span",1),cn(),pe(1,"svg",2),Ce(2,"path",3),Ee()())}var xo=new f("MAT_ACCORDION"),Fc=new f("MAT_EXPANSION_PANEL"),bh=(()=>{class n{_template=d(or);_expansionPanel=d(Fc,{optional:!0});constructor(){}static \u0275fac=function(t){return new(t||n)};static \u0275dir=k({type:n,selectors:[["ng-template","matExpansionPanelContent",""]]})}return n})(),Oc=new f("MAT_EXPANSION_PANEL_DEFAULT_OPTIONS"),To=(()=>{class n extends Ac{_viewContainerRef=d(We);_animationsDisabled=Yt();_document=d(I);_ngZone=d(j);_elementRef=d(Y);_renderer=d(un);_cleanupTransitionEnd;get hideToggle(){return this._hideToggle||this.accordion&&this.accordion.hideToggle}set hideToggle(e){this._hideToggle=e}_hideToggle=!1;get togglePosition(){return this._togglePosition||this.accordion&&this.accordion.togglePosition}set togglePosition(e){this._togglePosition=e}_togglePosition;afterExpand=new N;afterCollapse=new N;_inputChanges=new T;accordion=d(xo,{optional:!0,skipSelf:!0});_lazyContent;_body;_bodyWrapper;_portal;_headerId=d(it).getId("mat-expansion-panel-header-");constructor(){super();let e=d(Oc,{optional:!0});this._expansionDispatcher=d(Kn),e&&(this.hideToggle=e.hideToggle)}_hasSpacing(){return this.accordion?this.expanded&&this.accordion.displayMode==="default":!1}_getExpandedState(){return this.expanded?"expanded":"collapsed"}toggle(){this.expanded=!this.expanded}close(){this.expanded=!1}open(){this.expanded=!0}ngAfterContentInit(){this._lazyContent&&this._lazyContent._expansionPanel===this&&this.opened.pipe(on(null),H(()=>this.expanded&&!this._portal),q(1)).subscribe(()=>{this._portal=new Zn(this._lazyContent._template,this._viewContainerRef)}),this._setupAnimationEvents()}ngOnChanges(e){this._inputChanges.next(e)}ngOnDestroy(){super.ngOnDestroy(),this._cleanupTransitionEnd?.(),this._inputChanges.complete()}_containsFocus(){if(this._body){let e=this._document.activeElement,t=this._body.nativeElement;return e===t||t.contains(e)}return!1}_transitionEndListener=({target:e,propertyName:t})=>{e===this._bodyWrapper?.nativeElement&&t==="grid-template-rows"&&this._ngZone.run(()=>{this.expanded?this.afterExpand.emit():this.afterCollapse.emit()})};_setupAnimationEvents(){this._ngZone.runOutsideAngular(()=>{this._animationsDisabled?(this.opened.subscribe(()=>this._ngZone.run(()=>this.afterExpand.emit())),this.closed.subscribe(()=>this._ngZone.run(()=>this.afterCollapse.emit()))):setTimeout(()=>{let e=this._elementRef.nativeElement;this._cleanupTransitionEnd=this._renderer.listen(e,"transitionend",this._transitionEndListener),e.classList.add("mat-expansion-panel-animations-enabled")},200)})}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=x({type:n,selectors:[["mat-expansion-panel"]],contentQueries:function(t,i,o){if(t&1&&_i(o,bh,5),t&2){let a;ct(a=dt())&&(i._lazyContent=a.first)}},viewQuery:function(t,i){if(t&1&&dr(lh,5)(uh,5),t&2){let o;ct(o=dt())&&(i._body=o.first),ct(o=dt())&&(i._bodyWrapper=o.first)}},hostAttrs:[1,"mat-expansion-panel"],hostVars:4,hostBindings:function(t,i){t&2&&X("mat-expanded",i.expanded)("mat-expansion-panel-spacing",i._hasSpacing())},inputs:{hideToggle:[2,"hideToggle","hideToggle",ne],togglePosition:"togglePosition"},outputs:{afterExpand:"afterExpand",afterCollapse:"afterCollapse"},exportAs:["matExpansionPanel"],features:[ut([{provide:xo,useValue:void 0},{provide:Fc,useExisting:n}]),xe,Ve],ngContentSelectors:ph,decls:9,vars:4,consts:[["bodyWrapper",""],["body",""],[1,"mat-expansion-panel-content-wrapper"],["role","region",1,"mat-expansion-panel-content",3,"id"],[1,"mat-expansion-panel-body"],[3,"cdkPortalOutlet"]],template:function(t,i){t&1&&(ye(hh),W(0),M(1,"div",2,0)(3,"div",3,1)(5,"div",4),W(6,1),ar(7,mh,0,0,"ng-template",5),C(),W(8,2),C()()),t&2&&(D(),te("inert",i.expanded?null:""),D(2),Z("id",i.id),te("aria-labelledby",i._headerId),D(4),Z("cdkPortalOutlet",i._portal))},dependencies:[xc],styles:[`.mat-expansion-panel {
  box-sizing: content-box;
  display: block;
  margin: 0;
  overflow: hidden;
}
.mat-expansion-panel.mat-expansion-panel-animations-enabled {
  transition: margin 225ms cubic-bezier(0.4, 0, 0.2, 1), box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-expansion-panel {
  position: relative;
  background: var(--mat-expansion-container-background-color, var(--mat-sys-surface));
  color: var(--mat-expansion-container-text-color, var(--mat-sys-on-surface));
  border-radius: var(--mat-expansion-container-shape, 12px);
}
.mat-expansion-panel:not([class*=mat-elevation-z]) {
  box-shadow: var(--mat-expansion-container-elevation-shadow, 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12));
}
.mat-accordion .mat-expansion-panel:not(.mat-expanded), .mat-accordion .mat-expansion-panel:not(.mat-expansion-panel-spacing) {
  border-radius: 0;
}
.mat-accordion .mat-expansion-panel:first-of-type {
  border-top-right-radius: var(--mat-expansion-container-shape, 12px);
  border-top-left-radius: var(--mat-expansion-container-shape, 12px);
}
.mat-accordion .mat-expansion-panel:last-of-type {
  border-bottom-right-radius: var(--mat-expansion-container-shape, 12px);
  border-bottom-left-radius: var(--mat-expansion-container-shape, 12px);
}
@media (forced-colors: active) {
  .mat-expansion-panel {
    outline: solid 1px;
  }
}

.mat-expansion-panel-content-wrapper {
  display: grid;
  grid-template-rows: 0fr;
  grid-template-columns: 100%;
}
.mat-expansion-panel-animations-enabled .mat-expansion-panel-content-wrapper {
  transition: grid-template-rows 225ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-expansion-panel.mat-expanded > .mat-expansion-panel-content-wrapper {
  grid-template-rows: 1fr;
}
@supports not (grid-template-rows: 0fr) {
  .mat-expansion-panel-content-wrapper {
    height: 0;
  }
  .mat-expansion-panel.mat-expanded > .mat-expansion-panel-content-wrapper {
    height: auto;
  }
}
@media print {
  .mat-expansion-panel-content-wrapper {
    height: 0;
  }
  .mat-expansion-panel.mat-expanded > .mat-expansion-panel-content-wrapper {
    height: auto;
  }
}

.mat-expansion-panel-content {
  display: flex;
  flex-direction: column;
  overflow: visible;
  min-height: 0;
  visibility: hidden;
}
.mat-expansion-panel-animations-enabled .mat-expansion-panel-content {
  transition: visibility 190ms linear;
}
.mat-expansion-panel.mat-expanded > .mat-expansion-panel-content-wrapper > .mat-expansion-panel-content {
  visibility: visible;
}
.mat-expansion-panel-content {
  font-family: var(--mat-expansion-container-text-font, var(--mat-sys-body-large-font));
  font-size: var(--mat-expansion-container-text-size, var(--mat-sys-body-large-size));
  font-weight: var(--mat-expansion-container-text-weight, var(--mat-sys-body-large-weight));
  line-height: var(--mat-expansion-container-text-line-height, var(--mat-sys-body-large-line-height));
  letter-spacing: var(--mat-expansion-container-text-tracking, var(--mat-sys-body-large-tracking));
}

.mat-expansion-panel-body {
  padding: 0 24px 16px;
}

.mat-expansion-panel-spacing {
  margin: 16px 0;
}
.mat-accordion > .mat-expansion-panel-spacing:first-child, .mat-accordion > *:first-child:not(.mat-expansion-panel) .mat-expansion-panel-spacing {
  margin-top: 0;
}
.mat-accordion > .mat-expansion-panel-spacing:last-child, .mat-accordion > *:last-child:not(.mat-expansion-panel) .mat-expansion-panel-spacing {
  margin-bottom: 0;
}

.mat-action-row {
  border-top-style: solid;
  border-top-width: 1px;
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
  padding: 16px 8px 16px 24px;
  border-top-color: var(--mat-expansion-actions-divider-color, var(--mat-sys-outline));
}
.mat-action-row .mat-button-base,
.mat-action-row .mat-mdc-button-base {
  margin-left: 8px;
}
[dir=rtl] .mat-action-row .mat-button-base,
[dir=rtl] .mat-action-row .mat-mdc-button-base {
  margin-left: 0;
  margin-right: 8px;
}
`],encapsulation:2,changeDetection:0})}return n})();var Fo=(()=>{class n{panel=d(To,{host:!0});_element=d(Y);_focusMonitor=d(Gn);_changeDetectorRef=d(Fe);_parentChangeSubscription=we.EMPTY;constructor(){d(_t).load(ti);let e=this.panel,t=d(Oc,{optional:!0}),i=d(new pn("tabindex"),{optional:!0}),o=e.accordion?e.accordion._stateChanges.pipe(H(a=>!!(a.hideToggle||a.togglePosition))):oe;this.tabIndex=parseInt(i||"")||0,this._parentChangeSubscription=jo(e.opened,e.closed,o,e._inputChanges.pipe(H(a=>!!(a.hideToggle||a.disabled||a.togglePosition)))).subscribe(()=>this._changeDetectorRef.markForCheck()),e.closed.pipe(H(()=>e._containsFocus())).subscribe(()=>this._focusMonitor.focusVia(this._element,"program")),t&&(this.expandedHeight=t.expandedHeight,this.collapsedHeight=t.collapsedHeight)}expandedHeight;collapsedHeight;tabIndex=0;get disabled(){return this.panel.disabled}_toggle(){this.disabled||this.panel.toggle()}_isExpanded(){return this.panel.expanded}_getExpandedState(){return this.panel._getExpandedState()}_getPanelId(){return this.panel.id}_getTogglePosition(){return this.panel.togglePosition}_showToggle(){return!this.panel.hideToggle&&!this.panel.disabled}_getHeaderHeight(){let e=this._isExpanded();return e&&this.expandedHeight?this.expandedHeight:!e&&this.collapsedHeight?this.collapsedHeight:null}_keydown(e){switch(e.keyCode){case 32:case 13:Xr(e)||(e.preventDefault(),this._toggle());break;default:this.panel.accordion&&this.panel.accordion._handleHeaderKeydown(e);return}}focus(e,t){e?this._focusMonitor.focusVia(this._element,e,t):this._element.nativeElement.focus(t)}ngAfterViewInit(){this._focusMonitor.monitor(this._element).subscribe(e=>{e&&this.panel.accordion&&this.panel.accordion._handleHeaderFocus(this)})}ngOnDestroy(){this._parentChangeSubscription.unsubscribe(),this._focusMonitor.stopMonitoring(this._element)}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=x({type:n,selectors:[["mat-expansion-panel-header"]],hostAttrs:["role","button",1,"mat-expansion-panel-header","mat-focus-indicator"],hostVars:13,hostBindings:function(t,i){t&1&&be("click",function(){return i._toggle()})("keydown",function(a){return i._keydown(a)}),t&2&&(te("id",i.panel._headerId)("tabindex",i.disabled?-1:i.tabIndex)("aria-controls",i._getPanelId())("aria-expanded",i._isExpanded())("aria-disabled",i.panel.disabled),xt("height",i._getHeaderHeight()),X("mat-expanded",i._isExpanded())("mat-expansion-toggle-indicator-after",i._getTogglePosition()==="after")("mat-expansion-toggle-indicator-before",i._getTogglePosition()==="before"))},inputs:{expandedHeight:"expandedHeight",collapsedHeight:"collapsedHeight",tabIndex:[2,"tabIndex","tabIndex",e=>e==null?0:Xe(e)]},ngContentSelectors:gh,decls:5,vars:3,consts:[[1,"mat-content"],[1,"mat-expansion-indicator"],["xmlns","http://www.w3.org/2000/svg","viewBox","0 -960 960 960","aria-hidden","true","focusable","false"],["d","M480-345 240-585l56-56 184 184 184-184 56 56-240 240Z"]],template:function(t,i){t&1&&(ye(fh),pe(0,"span",0),W(1),W(2,1),W(3,2),Ee(),Ke(4,vh,3,0,"span",1)),t&2&&(X("mat-content-hide-toggle",!i._showToggle()),D(4),Ye(i._showToggle()?4:-1))},styles:[`.mat-expansion-panel-header {
  display: flex;
  flex-direction: row;
  align-items: center;
  padding: 0 24px;
  border-radius: inherit;
}
.mat-expansion-panel-animations-enabled .mat-expansion-panel-header {
  transition: height 225ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-expansion-panel-header::before {
  border-radius: inherit;
}
.mat-expansion-panel-header {
  height: var(--mat-expansion-header-collapsed-state-height, 48px);
  font-family: var(--mat-expansion-header-text-font, var(--mat-sys-title-medium-font));
  font-size: var(--mat-expansion-header-text-size, var(--mat-sys-title-medium-size));
  font-weight: var(--mat-expansion-header-text-weight, var(--mat-sys-title-medium-weight));
  line-height: var(--mat-expansion-header-text-line-height, var(--mat-sys-title-medium-line-height));
  letter-spacing: var(--mat-expansion-header-text-tracking, var(--mat-sys-title-medium-tracking));
}
.mat-expansion-panel-header.mat-expanded {
  height: var(--mat-expansion-header-expanded-state-height, 64px);
}
.mat-expansion-panel-header[aria-disabled=true] {
  color: var(--mat-expansion-header-disabled-state-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-expansion-panel-header:not([aria-disabled=true]) {
  cursor: pointer;
}
.mat-expansion-panel:not(.mat-expanded) .mat-expansion-panel-header:not([aria-disabled=true]):hover {
  background: var(--mat-expansion-header-hover-state-layer-color, color-mix(in srgb, var(--mat-sys-on-surface) calc(var(--mat-sys-hover-state-layer-opacity) * 100%), transparent));
}
@media (hover: none) {
  .mat-expansion-panel:not(.mat-expanded) .mat-expansion-panel-header:not([aria-disabled=true]):hover {
    background: var(--mat-expansion-container-background-color, var(--mat-sys-surface));
  }
}
.mat-expansion-panel .mat-expansion-panel-header:not([aria-disabled=true]).cdk-keyboard-focused, .mat-expansion-panel .mat-expansion-panel-header:not([aria-disabled=true]).cdk-program-focused {
  background: var(--mat-expansion-header-focus-state-layer-color, color-mix(in srgb, var(--mat-sys-on-surface) calc(var(--mat-sys-focus-state-layer-opacity) * 100%), transparent));
}
.mat-expansion-panel-header._mat-animation-noopable {
  transition: none;
}
.mat-expansion-panel-header:focus, .mat-expansion-panel-header:hover {
  outline: none;
}
.mat-expansion-panel-header.mat-expanded:focus, .mat-expansion-panel-header.mat-expanded:hover {
  background: inherit;
}
.mat-expansion-panel-header.mat-expansion-toggle-indicator-before {
  flex-direction: row-reverse;
}
.mat-expansion-panel-header.mat-expansion-toggle-indicator-before .mat-expansion-indicator {
  margin: 0 16px 0 0;
}
[dir=rtl] .mat-expansion-panel-header.mat-expansion-toggle-indicator-before .mat-expansion-indicator {
  margin: 0 0 0 16px;
}

.mat-content {
  display: flex;
  flex: 1;
  flex-direction: row;
  overflow: hidden;
}
.mat-content.mat-content-hide-toggle {
  margin-right: 8px;
}
[dir=rtl] .mat-content.mat-content-hide-toggle {
  margin-right: 0;
  margin-left: 8px;
}
.mat-expansion-toggle-indicator-before .mat-content.mat-content-hide-toggle {
  margin-left: 24px;
  margin-right: 0;
}
[dir=rtl] .mat-expansion-toggle-indicator-before .mat-content.mat-content-hide-toggle {
  margin-right: 24px;
  margin-left: 0;
}

.mat-expansion-panel-header-title {
  color: var(--mat-expansion-header-text-color, var(--mat-sys-on-surface));
}

.mat-expansion-panel-header-title,
.mat-expansion-panel-header-description {
  display: flex;
  flex-grow: 1;
  flex-basis: 0;
  margin-right: 16px;
  align-items: center;
}
[dir=rtl] .mat-expansion-panel-header-title,
[dir=rtl] .mat-expansion-panel-header-description {
  margin-right: 0;
  margin-left: 16px;
}
.mat-expansion-panel-header[aria-disabled=true] .mat-expansion-panel-header-title,
.mat-expansion-panel-header[aria-disabled=true] .mat-expansion-panel-header-description {
  color: inherit;
}

.mat-expansion-panel-header-description {
  flex-grow: 2;
  color: var(--mat-expansion-header-description-color, var(--mat-sys-on-surface-variant));
}

.mat-expansion-panel-animations-enabled .mat-expansion-indicator {
  transition: transform 225ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-expansion-panel-header.mat-expanded .mat-expansion-indicator {
  transform: rotate(180deg);
}
.mat-expansion-indicator::after {
  border-style: solid;
  border-width: 0 2px 2px 0;
  content: "";
  padding: 3px;
  transform: rotate(45deg);
  vertical-align: middle;
  color: var(--mat-expansion-header-indicator-color, var(--mat-sys-on-surface-variant));
  display: var(--mat-expansion-legacy-header-indicator-display, none);
}
.mat-expansion-indicator svg {
  width: 24px;
  height: 24px;
  margin: 0 -8px;
  vertical-align: middle;
  fill: var(--mat-expansion-header-indicator-color, var(--mat-sys-on-surface-variant));
  display: var(--mat-expansion-header-indicator-display, inline-block);
}

@media (forced-colors: active) {
  .mat-expansion-panel-content {
    border-top: 1px solid;
    border-top-left-radius: 0;
    border-top-right-radius: 0;
  }
}
`],encapsulation:2,changeDetection:0})}return n})();var Pc=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275dir=k({type:n,selectors:[["mat-panel-title"]],hostAttrs:[1,"mat-expansion-panel-header-title"]})}return n})(),Nc=(()=>{class n extends Mc{_keyManager;_ownHeaders=new dn;_headers;hideToggle=!1;displayMode="default";togglePosition="after";ngAfterContentInit(){this._headers.changes.pipe(on(this._headers)).subscribe(e=>{this._ownHeaders.reset(e.filter(t=>t.panel.accordion===this)),this._ownHeaders.notifyOnChanges()}),this._keyManager=new Wn(this._ownHeaders).withWrap().withHomeAndEnd()}_handleHeaderKeydown(e){this._keyManager.onKeydown(e)}_handleHeaderFocus(e){this._keyManager.updateActiveItem(e)}ngOnDestroy(){super.ngOnDestroy(),this._keyManager?.destroy(),this._ownHeaders.destroy()}static \u0275fac=(()=>{let e;return function(i){return(e||(e=Et(n)))(i||n)}})();static \u0275dir=k({type:n,selectors:[["mat-accordion"]],contentQueries:function(t,i,o){if(t&1&&_i(o,Fo,5),t&2){let a;ct(a=dt())&&(i._headers=a)}},hostAttrs:[1,"mat-accordion"],hostVars:2,hostBindings:function(t,i){t&2&&X("mat-accordion-multi",i.multi)},inputs:{hideToggle:[2,"hideToggle","hideToggle",ne],displayMode:"displayMode",togglePosition:"togglePosition"},exportAs:["matAccordion"],features:[ut([{provide:xo,useExisting:n}]),xe]})}return n})(),kc=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=P({type:n});static \u0275inj=O({imports:[Rc,Tc,ge]})}return n})();function _h(n,r){if(n&1){let e=hn();M(0,"div",0)(1,"div",1)(2,"h1"),F(3),C(),M(4,"button",2),be("click",function(){an(e);let i=Se();return sn(i.goBack())}),F(5,"Back"),C()(),de(6,"img",3),M(7,"mat-accordion",4)(8,"mat-expansion-panel")(9,"mat-expansion-panel-header")(10,"mat-panel-title"),F(11,"Show all details"),C()(),M(12,"div",5)(13,"p")(14,"strong"),F(15,"Artist:"),C(),F(16),C(),M(17,"p")(18,"strong"),F(19,"Date:"),C(),F(20),C(),M(21,"p")(22,"strong"),F(23,"Description:"),C(),F(24),C(),M(25,"p")(26,"strong"),F(27,"Credit line:"),C(),F(28),C()()()()()}if(n&2){let e=Se();D(3),Te(e.artwork.title),D(3),Z("src",e.imageUrl,At)("alt",e.artwork.title),D(10),lt(" ",e.artwork.artist_display),D(4),lt(" ",e.artwork.date_display),D(4),lt(" ",e.artwork.description),D(4),lt(" ",e.artwork.credit_line)}}var ci=class n{route=d(Me);router=d(nt);artworkService=d(Qt);artwork;imageUrl="";ngOnInit(){let r=Number(this.route.snapshot.paramMap.get("id"));this.artwork=this.artworkService.getById(r),this.artwork?.image_id&&(this.imageUrl=`https://www.artic.edu/iiif/2/${this.artwork.image_id}/full/843,/0/default.jpg`),this.artwork||this.router.navigate(["/list"])}goBack(){this.router.navigate(["/list"])}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=x({type:n,selectors:[["app-component-detail"]],decls:1,vars:1,consts:[[1,"detail-container"],[1,"detail-header"],["mat-raised-button","","color","primary",3,"click"],[1,"full-image",3,"src","alt"],[1,"details-accordion"],[1,"details-body"]],template:function(e,t){e&1&&Ke(0,_h,29,7,"div",0),e&2&&Ye(t.artwork?0:-1)},dependencies:[ni,hc,kc,Nc,To,Fo,Pc],styles:[".detail-container[_ngcontent-%COMP%]{max-width:900px;margin:0 auto;padding:24px 16px}.detail-header[_ngcontent-%COMP%]{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:24px;gap:16px}.detail-header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]{margin:0;font-size:1.6rem;line-height:1.3;flex:1}.full-image[_ngcontent-%COMP%]{width:100%;max-width:843px;height:auto;display:block;margin-bottom:24px;border-radius:4px}.details-accordion[_ngcontent-%COMP%]{margin-top:8px}.details-body[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:8px 0;line-height:1.6}"]})};var Lc=[{path:"",redirectTo:"list",pathMatch:"full"},{path:"list",component:si},{path:"detail/:id",component:ci},{path:"**",redirectTo:"list"}];var Oo="Service workers are disabled or not supported by this browser",Jt=class{serviceWorker;worker;registration;events;constructor(r,e){if(this.serviceWorker=r,!r)this.worker=this.events=this.registration=new Be(t=>t.error(new b(5601,!1)));else{let t=null,i=new T;this.worker=new Be(l=>(t!==null&&l.next(t),i.subscribe(u=>l.next(u))));let o=()=>{let{controller:l}=r;l!==null&&(t=l,i.next(t))};r.addEventListener("controllerchange",o),o(),this.registration=this.worker.pipe(G(()=>r.getRegistration().then(l=>{if(!l)throw new b(5601,!1);return l})));let a=new T;this.events=a.asObservable();let s=l=>{let{data:u}=l;u?.type&&a.next(u)};r.addEventListener("message",s),e?.get(qe,null,{optional:!0})?.onDestroy(()=>{r.removeEventListener("controllerchange",o),r.removeEventListener("message",s)})}}postMessage(r,e){return new Promise(t=>{this.worker.pipe(q(1)).subscribe(i=>{i.postMessage(h({action:r},e)),t()})})}postMessageWithOperation(r,e,t){let i=this.waitForOperationCompleted(t),o=this.postMessage(r,e);return Promise.all([o,i]).then(([,a])=>a)}generateNonce(){return Math.round(Math.random()*1e7)}eventsOfType(r){let e;return typeof r=="string"?e=t=>t.type===r:e=t=>r.includes(t.type),this.events.pipe(H(e))}nextEventOfType(r){return this.eventsOfType(r).pipe(q(1))}waitForOperationCompleted(r){return new Promise((e,t)=>{this.eventsOfType("OPERATION_COMPLETED").pipe(H(i=>i.nonce===r),q(1),_(i=>{if(i.result!==void 0)return i.result;throw new Error(i.error)})).subscribe({next:e,error:t})})}get isEnabled(){return!!this.serviceWorker}},Dh=(()=>{class n{sw;messages;notificationClicks;notificationCloses;pushSubscriptionChanges;subscription;get isEnabled(){return this.sw.isEnabled}pushManager=null;subscriptionChanges=new T;constructor(e){if(this.sw=e,!e.isEnabled){this.messages=$e,this.notificationClicks=$e,this.notificationCloses=$e,this.pushSubscriptionChanges=$e,this.subscription=$e;return}this.messages=this.sw.eventsOfType("PUSH").pipe(_(i=>i.data)),this.notificationClicks=this.sw.eventsOfType("NOTIFICATION_CLICK").pipe(_(i=>i.data)),this.notificationCloses=this.sw.eventsOfType("NOTIFICATION_CLOSE").pipe(_(i=>i.data)),this.pushSubscriptionChanges=this.sw.eventsOfType("PUSH_SUBSCRIPTION_CHANGE").pipe(_(i=>i.data)),this.pushManager=this.sw.registration.pipe(_(i=>i.pushManager));let t=this.pushManager.pipe(G(i=>i.getSubscription()));this.subscription=new Be(i=>{let o=t.subscribe(i),a=this.subscriptionChanges.subscribe(i);return()=>{o.unsubscribe(),a.unsubscribe()}})}requestSubscription(e){if(!this.sw.isEnabled||this.pushManager===null)return Promise.reject(new Error(Oo));let t={userVisibleOnly:!0},i=this.decodeBase64(e.serverPublicKey.replace(/_/g,"/").replace(/-/g,"+")),o=new Uint8Array(new ArrayBuffer(i.length));for(let a=0;a<i.length;a++)o[a]=i.charCodeAt(a);return t.applicationServerKey=o,new Promise((a,s)=>{this.pushManager.pipe(G(c=>c.subscribe(t)),q(1)).subscribe({next:c=>{this.subscriptionChanges.next(c),a(c)},error:s})})}unsubscribe(){if(!this.sw.isEnabled)return Promise.reject(new Error(Oo));let e=t=>{if(t===null)throw new b(5602,!1);return t.unsubscribe().then(i=>{if(!i)throw new b(5603,!1);this.subscriptionChanges.next(null)})};return new Promise((t,i)=>{this.subscription.pipe(q(1),G(e)).subscribe({next:t,error:i})})}decodeBase64(e){return atob(e)}static \u0275fac=function(t){return new(t||n)(v(Jt))};static \u0275prov=p({token:n,factory:n.\u0275fac})}return n})(),wh=(()=>{class n{sw;versionUpdates;unrecoverable;get isEnabled(){return this.sw.isEnabled}ongoingCheckForUpdate=null;constructor(e){if(this.sw=e,!e.isEnabled){this.versionUpdates=$e,this.unrecoverable=$e;return}this.versionUpdates=this.sw.eventsOfType(["VERSION_DETECTED","VERSION_INSTALLATION_FAILED","VERSION_READY","NO_NEW_VERSION_DETECTED"]),this.unrecoverable=this.sw.eventsOfType("UNRECOVERABLE_STATE")}checkForUpdate(){if(!this.sw.isEnabled)return Promise.reject(new Error(Oo));if(this.ongoingCheckForUpdate)return this.ongoingCheckForUpdate;let e=this.sw.generateNonce();return this.ongoingCheckForUpdate=this.sw.postMessageWithOperation("CHECK_FOR_UPDATES",{nonce:e},e).finally(()=>{this.ongoingCheckForUpdate=null}),this.ongoingCheckForUpdate}activateUpdate(){if(!this.sw.isEnabled)return Promise.reject(new b(5601,!1));let e=this.sw.generateNonce();return this.sw.postMessageWithOperation("ACTIVATE_UPDATE",{nonce:e},e)}static \u0275fac=function(t){return new(t||n)(v(Jt))};static \u0275prov=p({token:n,factory:n.\u0275fac})}return n})(),jc=new f("");function Eh(){let n=d(Xn);if(!("serviceWorker"in navigator&&n.enabled!==!1))return;let r=d(jc),e=d(j),t=d(qe);e.runOutsideAngular(()=>{let i=navigator.serviceWorker,o=()=>i.controller?.postMessage({action:"INITIALIZE"});i.addEventListener("controllerchange",o),t.onDestroy(()=>{i.removeEventListener("controllerchange",o)})}),e.runOutsideAngular(()=>{let i,{registrationStrategy:o}=n;if(typeof o=="function")i=new Promise(a=>o().subscribe(()=>a()));else{let[a,...s]=(o||"registerWhenStable:30000").split(":");switch(a){case"registerImmediately":i=Promise.resolve();break;case"registerWithDelay":i=Uc(+s[0]||0);break;case"registerWhenStable":i=Promise.race([t.whenStable(),Uc(+s[0])]);break;default:throw new b(5600,!1)}}i.then(()=>{t.destroyed||navigator.serviceWorker.register(r,{scope:n.scope,updateViaCache:n.updateViaCache,type:n.type}).catch(a=>console.error(at(5604,!1)))})})}function Uc(n){return new Promise(r=>setTimeout(r,n))}function Ch(){let n=d(Xn),r=d(K),e=!0;return new Jt(e&&n.enabled!==!1?navigator.serviceWorker:void 0,r)}var Xn=class{enabled;updateViaCache;type;scope;registrationStrategy};function Bc(n,r={}){return Ae([Dh,wh,{provide:jc,useValue:n},{provide:Xn,useValue:r},{provide:Jt,useFactory:Ch},vi(Eh)])}var zc={providers:[Ko(),uo(Lc),ki(),Hs(),Bc("ngsw-worker.js",{enabled:!ba(),registrationStrategy:"registerWhenStable:30000"})]};var di=class n{static \u0275fac=function(e){return new(e||n)};static \u0275cmp=x({type:n,selectors:[["app-root"]],decls:1,vars:0,template:function(e,t){e&1&&de(0,"router-outlet")},dependencies:[Ln],encapsulation:2})};Ti(di,zc).catch(n=>console.error(n));
