import{a as e,n as t,t as n}from"./jsx-runtime-OQpaS_Dv.js";import{b as r,f as i,n as a,t as o,y as s}from"./WorldMap-DsyZSdsE.js";import{t as c}from"./Modal-Bkw9iBxY.js";var l=e(t(),1),u={modal:`_modal_1j26z_73`},d=n(),f=()=>{let[e,t]=(0,l.useState)(null);return{openForumMap:e=>{if(`key`in e&&e.key!==`Enter`&&e.key!==` `)return!1;let n=e.target instanceof Element?e.target.closest(i):null,r=n?s(n):null;return r?(e.preventDefault(),t(r),!0):!1},forumMapModal:e?(0,d.jsx)(c,{isOpen:!0,title:e.name,onClose:()=>t(null),className:u.modal,children:(0,d.jsx)(o,{focus:e.coords.map(r),children:t=>(0,d.jsx)(a,{kind:e.kind,coords:e.coords,unit:t})})}):null}},p=`div[data-html-block="true"]`,m=`data-html-block-frame`,h=`allow-scripts allow-popups allow-popups-to-escape-sandbox`,g=524288,_={html:``,css:``,js:``,csv:``},v=[`--text-primary`,`--text-secondary`,`--text-muted`,`--accent`,`--accent-secondary`,`--bg-primary`,`--bg-secondary`,`--bg-card`,`--border`,`--shadow`,`--success`,`--warning`,`--font-heading`],y=e=>({html:e.getAttribute(`data-html`)??``,css:e.getAttribute(`data-css`)??``,js:e.getAttribute(`data-js`)??``,csv:e.getAttribute(`data-csv`)??``}),b=e=>new TextEncoder().encode(e.html+e.css+e.js+e.csv).length,x=e=>{let t=e.replace(/^\uFEFF/,``),n=t.split(/\r?\n/,1)[0],r=[`;`,`	`,`,`].reduce((e,t)=>n.split(t).length>n.split(e).length?t:e),i=[],a=[],o=``,s=!1,c=()=>{a.push(o.trim()),a.some(Boolean)&&i.push(a),a=[],o=``};for(let e=0;e<t.length;e++){let n=t[e];s?n===`"`?t[e+1]===`"`?o+=t[++e]:s=!1:o+=n:n===`"`&&o.trim()===``?(s=!0,o=``):n===r?(a.push(o.trim()),o=``):n===`
`?c():o+=n}return c(),i},S=()=>{let e=getComputedStyle(document.documentElement),t={"--font-body":getComputedStyle(document.body).fontFamily,"color-scheme":e.colorScheme};for(let n of v){let r=e.getPropertyValue(n).trim();r&&(t[n]=r)}let n=new Set;for(let e of Array.from(document.styleSheets))try{for(let t of Array.from(e.cssRules))t instanceof CSSImportRule&&t.href.startsWith(`https://fonts.googleapis.com/`)&&n.add(t.href)}catch{}return{vars:t,fonts:Array.from(n)}},C=`
(function () {
  var send = function (message) { parent.postMessage(Object.assign({ source: 'html-block' }, message), '*') }
  var applyTheme = function (theme) {
    Object.keys(theme.vars).forEach(function (name) { document.documentElement.style.setProperty(name, theme.vars[name]) })
    theme.fonts.forEach(function (href) {
      if (Array.prototype.some.call(document.querySelectorAll('link'), function (link) { return link.href === href })) return
      var link = document.createElement('link')
      link.rel = 'stylesheet'
      link.href = href
      document.head.append(link)
    })
  }
  applyTheme(THEME)
  window.addEventListener('message', function (event) {
    if (event.source === parent && event.data && event.data.source === 'html-block-theme') applyTheme(event.data.theme)
  })
  window.addEventListener('error', function (event) { if (event.message) send({ type: 'error', text: event.message }) })
  window.addEventListener('unhandledrejection', function (event) { send({ type: 'error', text: String(event.reason) }) })
  document.addEventListener('click', function (event) {
    var link = event.target instanceof Element && event.target.closest('a[href]')
    if (!link || event.defaultPrevented || event.button || event.ctrlKey || event.metaKey || event.shiftKey) return
    var href = link.getAttribute('href')
    if (href[0] === '#') {
      event.preventDefault()
      var target = document.getElementById(decodeURIComponent(href.slice(1)))
      if (target) target.scrollIntoView({ behavior: 'smooth' })
    } else if (href[0] === '/' && href[1] !== '/') {
      event.preventDefault()
      send({ type: 'navigate', href: href })
    }
  })
  addEventListener('DOMContentLoaded', function () {
    // The observer is silent in a background tab, and that is right: the frame has no layout there yet.
    new ResizeObserver(function () { send({ type: 'height', height: Math.ceil(document.body.getBoundingClientRect().height) }) }).observe(document.body)
  })
})()
`,w=e=>JSON.stringify(e).replace(/</g,`\\u003c`).replace(/\u2028/g,`\\u2028`).replace(/\u2029/g,`\\u2029`),T=(e,t,n=`ru`)=>`<!doctype html>
<html lang="${n.replace(/[^a-z-]/gi,``)}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><base target="_blank">
<style>*{box-sizing:border-box}html{overflow-y:hidden}body{margin:0;display:flow-root;background:transparent;color:var(--text-primary);font:16px/1.5 var(--font-body)}a{color:var(--accent)}</style>
<script>${C.replace(`THEME`,()=>w(t))}<\/script>
<style>${e.css.replace(/<\/style/gi,`<\\/style`)}</style></head>
<body>${e.html}
<script>var rows = ${w(x(e.csv))}<\/script>
<script>${e.js.replace(/<\/script/gi,`<\\/script`)}<\/script></body></html>`,E=(e,t,n)=>{if(!e.includes(`data-html-block`))return e;let r=new DOMParser().parseFromString(e,`text/html`).body,i=r.querySelectorAll(p);if(i.length===0)return e;let a=S();return i.forEach(e=>{let i=r.ownerDocument.createElement(`iframe`);i.setAttribute(m,`true`),i.setAttribute(`sandbox`,h),i.setAttribute(`title`,t),i.setAttribute(`srcdoc`,T(y(e),a,n)),e.replaceWith(i)}),r.innerHTML},D=2e4,O=(e,t={})=>{let n=(0,l.useRef)(t);(0,l.useEffect)(()=>{n.current=t}),(0,l.useEffect)(()=>{if(!e)return;let t=()=>Array.from(document.querySelectorAll(`iframe[${m}]`)),r=e=>{let r=e.data;if(typeof r!=`object`||!r||r.source!==`html-block`)return;let i=t().find(t=>t.contentWindow===e.source);if(!i)return;let a=r;if(a.type===`height`&&typeof a.height==`number`&&Number.isFinite(a.height))i.style.height=`${Math.min(Math.max(Math.ceil(a.height),1),D)}px`;else if(a.type===`navigate`&&typeof a.href==`string`){let e=new URL(a.href,window.location.origin);e.origin===window.location.origin&&n.current.onNavigate?.(e.pathname+e.search+e.hash)}else a.type===`error`&&typeof a.text==`string`&&n.current.onError?.(a.text.slice(0,500),i)};window.addEventListener(`message`,r);let i=0,a=()=>{let e=S();t().forEach(t=>t.contentWindow?.postMessage({source:`html-block-theme`,theme:e},`*`))},o=new MutationObserver(()=>{window.clearTimeout(i),i=window.setTimeout(a,150)});return o.observe(document.documentElement,{attributes:!0}),o.observe(document.head,{childList:!0}),document.head.addEventListener(`load`,a,!0),()=>{window.removeEventListener(`message`,r),window.clearTimeout(i),o.disconnect(),document.head.removeEventListener(`load`,a,!0)}},[e])};export{p as a,y as c,f as d,h as i,S as l,_ as n,T as o,g as r,b as s,O as t,E as u};