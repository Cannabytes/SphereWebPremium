import{a as e,n as t,t as n}from"./jsx-runtime-OQpaS_Dv.js";import{i as r,r as i}from"./RichTextEditor-BxFugnHo.js";import{t as a}from"./file-up-B4lMObg_.js";import{t as o}from"./useTranslation-jDv0vYm1.js";import{t as s}from"./Button-Cv_dnm0O.js";import{t as c}from"./Modal-Bkw9iBxY.js";import{n as l,r as u,s as d,t as f}from"./useHtmlBlockFrames-CwmCg59V.js";import{n as p,o as m,r as h,s as g,t as _}from"./dist-DkzU1gXL.js";import{t as v}from"./useDebounce-quKo112D.js";var y=e(t(),1),b=`.scroll { overflow-x: auto; }
table { width: 100%; border-collapse: collapse; }
th, td { padding: 10px 12px; border: 1px solid var(--border); text-align: left; vertical-align: top; }
th { background: var(--bg-secondary); }
tr:hover td { background: color-mix(in srgb, var(--accent) 8%, transparent); }
`,x=`Уровень;Где качаться;Описание
1–20;Стартовая деревня;Как начать = /docs
20–40;Глудио и Дион;Куда идти дальше = /docs
`,S=`<div class="scroll"><table id="table"></table></div>
`,C=`// Первая строка CSV — заголовки. «Текст = /адрес» в ячейке станет ссылкой.
rows.forEach((row, index) => {
  const line = document.getElementById('table').insertRow()
  row.forEach((text) => {
    const cell = document.createElement(index ? 'td' : 'th')
    const [, name, link] = text.match(/^([^]*?)(?:\\s*=\\s*(\\/\\S*|https?:\\/\\/\\S+))?$/)
    if (link) {
      const node = document.createElement('a')
      node.href = link
      node.textContent = name
      cell.append(node)
    } else {
      cell.textContent = text
    }
    line.append(cell)
  })
})
`,w=`#tabs { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 18px; }
#tabs:empty { display: none; }
#tabs button {
  padding: 9px 16px; border: 1px solid var(--border); border-radius: 8px; background: var(--bg-card);
  color: var(--text-secondary); font: inherit; font-weight: 700; cursor: pointer;
}
#tabs button:hover { border-color: var(--accent); color: var(--text-primary); }
#tabs button[aria-selected="true"] { border-color: var(--accent); background: var(--accent); color: var(--bg-primary); }

/* --levels — сколько ступеней в дереве, --gap — место для стрелки, --y — высота стрелки от верха карточки */
#tree { --gap: clamp(30px, 4.5vw, 56px); --y: 40px; --line: color-mix(in srgb, var(--accent) 55%, transparent); }
#tree ul { position: relative; margin: 0; padding: 0; list-style: none; }
#tree li { position: relative; display: flex; align-items: flex-start; padding: 7px 0; }
#tree > ul > li + li { margin-top: 14px; padding-top: 21px; border-top: 1px dashed var(--border); }
#tree li > ul { padding-left: var(--gap); }

.card {
  position: relative; flex: none; padding: 11px 13px; border: 1px solid var(--border); border-radius: 10px;
  width: min(290px, calc((100vw - var(--gap) * (var(--levels) - 1)) / var(--levels)));
  background: var(--bg-card); line-height: 1.35; overflow-wrap: anywhere; transition: border-color .15s, box-shadow .15s;
}
.card .badge {
  display: inline-block; margin-bottom: 5px; padding: 1px 8px; border-radius: 99px; font-size: 12px; font-weight: 700;
  background: color-mix(in srgb, var(--accent) 18%, transparent); color: var(--accent);
}
.card .name { display: block; color: var(--text-primary); font-size: 16px; font-weight: 700; }
.card a.name { color: var(--accent); text-decoration: underline; text-underline-offset: 3px; }
.card .note { display: block; color: var(--text-secondary); font-size: 13px; }
.card .more { margin: 8px 0 0; padding: 8px 0 0; border-top: 1px solid var(--border); font-size: 14px; }
.card .more > * { display: block; padding: 3px 0; }
.card .more span { color: var(--text-secondary); font-size: 13px; }
.card .more a { text-underline-offset: 3px; }

/* Стрелки: выход из карточки, общая вертикальная линия и вход в каждую следующую карточку */
#tree li > ul::before, #tree li li::before, #tree li li::after { content: ""; position: absolute; background: var(--line); }
#tree li > ul::before { left: 0; top: var(--y); width: calc(var(--gap) / 2); height: 2px; }
#tree li li::before { left: calc(var(--gap) / -2 - 1px); top: var(--y); width: calc(var(--gap) / 2 - 3px); height: 2px; }
#tree li li::after { left: calc(var(--gap) / -2 - 1px); top: 0; bottom: 0; width: 2px; }
#tree li li:first-child::after { top: var(--y); }
#tree li li:last-child::after { bottom: auto; height: calc(var(--y) + 2px); }
#tree li li:only-child::after { display: none; }
#tree li li > .card::before {
  content: ""; position: absolute; left: -9px; top: calc(var(--y) - 13px);
  border: 6px solid transparent; border-left: 8px solid var(--accent); border-right: 0;
}

/* Весь путь до карточки под курсором */
#tree li:has(.card:hover) > .card, #tree li:has(.card:focus-within) > .card {
  border-color: var(--accent); box-shadow: 0 0 0 1px var(--accent);
}
#tree li li:has(.card:hover)::before { background: var(--accent); }

/* Телефон и узкая колонка: дерево сверху вниз */
@media (max-width: 760px) {
  #tabs button { padding: 8px 12px; font-size: 15px; }
  #tree { --gap: 24px; --y: 34px; }
  #tree li { display: block; }
  .card { width: auto; }
  #tree li > ul::before { display: none; }
  #tree li li:first-child::after { top: 0; }
  #tree li li:only-child::after { display: block; }
}
`,T=`Вкладка;Название;Подпись;Родитель;Метка;Ссылка;Дополнительно
Люди;Воин;Warrior;;20 уровень;/docs;
Люди;Гладиатор;Gladiator;Воин;40 уровень;;Нужны квесты: | Испытание Претендента = /docs | Испытание Дуэлянта = /docs
Люди;Копейщик;Warlord;Воин;40 уровень;;
Люди;Дуэлист;Duelist;Гладиатор;76 уровень;/docs;
Люди;Полководец;Dreadnought;Копейщик;76 уровень;/docs;
Гномы;Кладоискатель;Scavenger;;20 уровень;/docs;
Гномы;Охотник за Наградой;Bounty Hunter;Кладоискатель;40 уровень;;
`,E=`<div id="tabs" role="tablist"></div>
<div id="tree"></div>
`,D=`// Столбцы CSV: вкладка; название; подпись; родитель; метка; ссылка; дополнительно.
// Родитель — название карточки из той же вкладки. Пусто — карточка первой ступени.
// Дополнительно — строки через «|». «Текст = /адрес» станет ссылкой.
const cards = rows.slice(1).map(([tab, name, note, parent, badge, link, more]) => ({ tab, name, note, parent, badge, link, more }))
const tabs = [...new Set(cards.map((card) => card.tab))]

const element = (tag, className, text) => {
  const node = document.createElement(tag)
  if (className) node.className = className
  if (text) node.textContent = text
  return node
}
const linkOrText = (text, link, className) => {
  const node = element(link ? 'a' : 'span', className, text)
  if (link) node.href = link
  return node
}

const drawCard = (card) => {
  const node = element('div', 'card')
  if (card.badge) node.append(element('span', 'badge', card.badge))
  node.append(linkOrText(card.name, card.link, 'name'))
  if (card.note) node.append(element('span', 'note', card.note))
  if (card.more) {
    const more = element('div', 'more')
    card.more.split('|').forEach((item) => {
      const [, text, link] = item.trim().match(/^(.*?)(?:\\s*=\\s*(\\S+))?$/)
      more.append(linkOrText(text, link))
    })
    node.append(more)
  }
  return node
}

const drawLevel = (list, parent) => {
  const children = list.filter((card) => (card.parent || '') === parent)
  if (!children.length) return null
  const level = element('ul')
  children.forEach((card) => {
    const item = element('li')
    item.append(drawCard(card))
    const next = card.name === parent ? null : drawLevel(list, card.name)
    if (next) item.append(next)
    level.append(item)
  })
  return level
}

const depth = (node) => 1 + Math.max(0, ...[...node.children].map((item) => (item.lastElementChild.tagName === 'UL' ? depth(item.lastElementChild) : 0)))

const show = (tab) => {
  const tree = document.getElementById('tree')
  const level = drawLevel(cards.filter((card) => card.tab === tab), '')
  tree.replaceChildren(...(level ? [level] : []))
  if (level) tree.style.setProperty('--levels', depth(level))
  document.querySelectorAll('#tabs button').forEach((button) => button.setAttribute('aria-selected', button.textContent === tab))
}

if (tabs.length > 1) {
  tabs.forEach((tab) => {
    const button = element('button', '', tab)
    button.type = 'button'
    button.setAttribute('role', 'tab')
    button.onclick = () => show(tab)
    document.getElementById('tabs').append(button)
  })
}
if (tabs.length) show(tabs[0])
`,O=n(),k=[{field:`html`,label:`HTML`,extensions:[_()]},{field:`css`,label:`CSS`,extensions:[h()]},{field:`js`,label:`JavaScript`,extensions:[p()]},{field:`csv`,label:`CSV`,extensions:[]}],A=[{label:`editor.html_block.template.tree`,block:{html:E,css:w,js:D,csv:T}},{label:`editor.html_block.template.table`,block:{html:S,css:b,js:C,csv:x}}],j=async e=>{let t=await e.arrayBuffer();try{return new TextDecoder(`utf-8`,{fatal:!0}).decode(t)}catch{return new TextDecoder(`windows-1251`).decode(t)}},M=({initial:e=l,onSave:t,onClose:n})=>{let{t:p}=o(),[h,_]=(0,y.useState)(()=>({html:e.html,css:e.css,js:e.js,csv:e.csv})),[b,x]=(0,y.useState)(k[0]),[S,C]=(0,y.useState)(null),w=v(h,500),T=(0,y.useRef)(null),E=(0,y.useRef)(null),D=!(h.html+h.css+h.js+h.csv).trim(),M=d(h)>u;return f(!0,{onError:(e,t)=>{T.current?.contains(t)&&C({block:w,text:e})}}),(0,O.jsxs)(c,{isOpen:!0,title:p(`editor.html_block`),onClose:n,className:r.modal,children:[(0,O.jsxs)(`div`,{className:r.modalBody,children:[D?(0,O.jsxs)(`div`,{className:r.templates,children:[(0,O.jsx)(`span`,{children:p(`editor.html_block.templates`)}),A.map(e=>(0,O.jsx)(s,{type:`button`,variant:`secondary`,onClick:()=>{_(e.block),x(k[3])},children:p(e.label)},e.label))]}):null,(0,O.jsxs)(`div`,{className:r.tabs,role:`tablist`,children:[k.map(e=>(0,O.jsx)(`button`,{type:`button`,role:`tab`,"aria-selected":e===b,className:r.tab,onClick:()=>x(e),children:e.label},e.field)),b.field===`csv`?(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(`input`,{ref:E,type:`file`,accept:`.csv,.tsv,.txt,text/csv`,hidden:!0,onChange:async e=>{let t=e.target.files?.[0];if(e.target.value=``,!t)return;let n=await j(t);_(e=>({...e,csv:n}))}}),(0,O.jsx)(s,{type:`button`,variant:`ghost`,icon:(0,O.jsx)(a,{size:15}),onClick:()=>E.current?.click(),children:p(`editor.html_block.load_csv`)})]}):null]}),b.field===`csv`?(0,O.jsx)(`p`,{className:r.hint,children:p(`editor.html_block.csv_hint`)}):null,(0,O.jsx)(`div`,{className:r.code,children:(0,O.jsx)(m,{value:h[b.field],height:`260px`,extensions:[...b.extensions],theme:g,onChange:e=>_(t=>({...t,[b.field]:e}))},b.field)}),S?.block===w?(0,O.jsx)(`p`,{className:r.error,role:`alert`,children:p(`editor.html_block.error`).replace(`{text}`,()=>S.text)}):null,M?(0,O.jsx)(`p`,{className:r.error,role:`alert`,children:p(`editor.html_block.too_large`).replace(`{size}`,String(u/1024))}):null,(0,O.jsx)(`strong`,{children:p(`editor.preview`)}),(0,O.jsx)(`div`,{ref:T,className:r.preview,children:(0,O.jsx)(i,{block:w})}),(0,O.jsx)(`p`,{className:r.hint,children:p(`editor.html_block.isolated`)})]}),(0,O.jsxs)(`div`,{className:r.actions,children:[(0,O.jsx)(s,{type:`button`,variant:`secondary`,onClick:n,children:p(`common.cancel`)}),(0,O.jsx)(s,{type:`button`,disabled:D||M,onClick:()=>t(h),children:p(`editor.html_block.save`)})]})]})};export{M as default};