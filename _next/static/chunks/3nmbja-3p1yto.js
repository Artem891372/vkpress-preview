(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,50338,e=>{"use strict";var t=e.i(43476),s=e.i(71645),a=e.i(22016),r=e.i(45202),l=e.i(13003),i=e.i(11126),n=e.i(48777);let o=[{key:"all",label:"Все"},{key:"published",label:"Опубликованы"},{key:"review",label:"На проверке"},{key:"scheduled",label:"Запланированы"},{key:"draft",label:"Черновики"}];e.s(["MaterialsClient",0,function(){let[e,d]=(0,s.useState)("all"),[c,u]=(0,s.useState)(""),p=(0,s.useMemo)(()=>r.s.filter(t=>{let s="all"===e||t.status===e,a=c.trim().toLowerCase(),r=!a||`${t.title} ${t.author} ${t.section}`.toLowerCase().includes(a);return s&&r}),[e,c]);return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)("div",{className:"flex flex-col gap-2 border-b border-rule pb-3 sm:flex-row sm:items-center sm:justify-between",children:[(0,t.jsx)("div",{className:"flex gap-1 overflow-x-auto",children:o.map(s=>{let a="all"===s.key?r.s.length:r.s.filter(e=>e.status===s.key).length,l=e===s.key;return(0,t.jsxs)("button",{type:"button",onClick:()=>d(s.key),className:`shrink-0 rounded-[3px] px-3 py-1.5 text-[11px] font-semibold transition ${l?"bg-ink text-white":"text-ink-soft hover:bg-white hover:text-ink"}`,children:[s.label," ",(0,t.jsx)("span",{className:`ml-1 ${l?"text-white/45":"text-muted/70"}`,children:a})]},s.key)})}),(0,t.jsxs)("div",{className:"flex items-center gap-2",children:[(0,t.jsxs)("label",{className:"flex h-8 w-full items-center gap-2 rounded-[3px] border border-rule bg-white px-2.5 sm:w-[240px]",children:[(0,t.jsx)(n.O,{className:"h-3.5 w-3.5 text-muted"}),(0,t.jsx)("input",{type:"search",value:c,onChange:e=>u(e.target.value),placeholder:"Найти материал…",className:"w-full bg-transparent text-[11px] outline-none placeholder:text-muted/70"})]}),(0,t.jsx)("button",{type:"button",className:"flex h-8 w-8 shrink-0 items-center justify-center rounded-[3px] border border-rule bg-white text-ink-soft hover:border-rule-dark","aria-label":"Фильтры",children:(0,t.jsx)(n.r,{className:"h-3.5 w-3.5"})})]})]}),(0,t.jsxs)("div",{className:"mt-4 overflow-hidden rounded-[4px] border border-rule bg-white",children:[(0,t.jsx)("div",{className:"overflow-x-auto",children:(0,t.jsxs)("table",{className:"w-full min-w-[900px] text-left",children:[(0,t.jsx)("thead",{children:(0,t.jsxs)("tr",{className:"border-b border-rule bg-paper/70 text-[9px] uppercase tracking-[0.08em] text-muted",children:[(0,t.jsx)("th",{className:"w-8 px-3 py-2.5",children:(0,t.jsx)("input",{type:"checkbox","aria-label":"Выбрать все",className:"h-3 w-3 accent-[#559622]"})}),(0,t.jsx)("th",{className:"px-2 py-2.5 font-semibold",children:"Материал"}),(0,t.jsx)("th",{className:"px-3 py-2.5 font-semibold",children:"Раздел"}),(0,t.jsx)("th",{className:"px-3 py-2.5 font-semibold",children:"Автор"}),(0,t.jsx)("th",{className:"px-3 py-2.5 font-semibold",children:"Статус"}),(0,t.jsx)("th",{className:"px-3 py-2.5 font-semibold",children:"Каналы"}),(0,t.jsx)("th",{className:"px-3 py-2.5 font-semibold",children:"Просмотры"}),(0,t.jsx)("th",{className:"px-3 py-2.5 font-semibold",children:"Обновлён"}),(0,t.jsx)("th",{className:"w-8 px-3 py-2.5"})]})}),(0,t.jsx)("tbody",{className:"divide-y divide-rule",children:p.map(e=>(0,t.jsxs)("tr",{className:"group hover:bg-paper/60",children:[(0,t.jsx)("td",{className:"px-3 py-3",children:(0,t.jsx)("input",{type:"checkbox","aria-label":`Выбрать \xab${e.title}\xbb`,className:"h-3 w-3 accent-[#559622]"})}),(0,t.jsxs)("td",{className:"max-w-[340px] px-2 py-3",children:[(0,t.jsx)(a.default,{href:"/admin/editor",className:"block truncate text-[11.5px] font-semibold text-ink group-hover:text-brand-dark",children:e.title}),(0,t.jsxs)("div",{className:"mt-0.5 flex items-center gap-1.5",children:[e.ai&&(0,t.jsx)("span",{className:"rounded-[2px] bg-brand-soft px-1 py-0.5 text-[8px] font-bold uppercase tracking-[0.06em] text-brand-deep",children:"AI"}),(0,t.jsxs)("span",{className:"text-[9px] text-muted",children:["ID ",e.id]})]})]}),(0,t.jsx)("td",{className:"px-3 py-3 text-[10px] text-ink-soft",children:e.section}),(0,t.jsx)("td",{className:"px-3 py-3 text-[10px] text-ink-soft",children:e.author}),(0,t.jsx)("td",{className:"px-3 py-3",children:(0,t.jsx)(i.T,{status:e.status})}),(0,t.jsx)("td",{className:"px-3 py-3",children:(0,t.jsx)("div",{className:"flex flex-wrap gap-1",children:e.channels.map(e=>(0,t.jsx)(i.o,{channel:e},e))})}),(0,t.jsx)("td",{className:"px-3 py-3 text-[10px] tabular-nums text-ink-soft",children:e.views.toLocaleString("ru-RU")}),(0,t.jsx)("td",{className:"whitespace-nowrap px-3 py-3 text-[10px] text-muted",children:(0,l.r)(e.updatedAt)}),(0,t.jsx)("td",{className:"px-3 py-3",children:(0,t.jsx)("button",{type:"button",className:"text-muted hover:text-ink","aria-label":"Действия",children:(0,t.jsx)(n.Y,{className:"h-4 w-4"})})})]},e.id))})]})}),0===p.length&&(0,t.jsxs)("div",{className:"px-6 py-12 text-center",children:[(0,t.jsx)("p",{className:"text-[14px] font-bold text-ink",children:"Ничего не найдено"}),(0,t.jsx)("p",{className:"mt-1 text-[11px] text-muted",children:"Измените запрос или выберите другой статус."})]}),(0,t.jsxs)("div",{className:"flex flex-col gap-2 border-t border-rule px-4 py-2.5 text-[10px] text-muted sm:flex-row sm:items-center sm:justify-between",children:[(0,t.jsxs)("span",{children:["Показано ",p.length," из ",r.s.length," материалов"]}),(0,t.jsxs)("div",{className:"flex items-center gap-1",children:[(0,t.jsx)("button",{type:"button",className:"rounded-[2px] border border-rule px-2 py-1 text-muted hover:border-rule-dark",children:"←"}),(0,t.jsx)("span",{className:"rounded-[2px] bg-ink px-2 py-1 font-bold text-white",children:"1"}),(0,t.jsx)("button",{type:"button",className:"rounded-[2px] border border-rule px-2 py-1 text-muted hover:border-rule-dark",children:"→"})]})]})]})]})}])},48777,e=>{"use strict";var t=e.i(43476);let s={fill:"none",stroke:"currentColor",strokeWidth:1.7,strokeLinecap:"round",strokeLinejoin:"round",viewBox:"0 0 24 24","aria-hidden":!0};e.s(["q",0,function(e){return(0,t.jsxs)("svg",{...s,...e,children:[(0,t.jsx)("path",{d:"M7 17 17 7"}),(0,t.jsx)("path",{d:"M8 7h9v9"})]})},"a",0,function(e){return(0,t.jsxs)("svg",{...s,...e,children:[(0,t.jsx)("rect",{x:"3.5",y:"5.5",width:"17",height:"15",rx:"2"}),(0,t.jsx)("path",{d:"M7.5 3.5v4M16.5 3.5v4M3.5 10h17"})]})},"_",0,function(e){return(0,t.jsx)("svg",{...s,...e,children:(0,t.jsx)("path",{d:"m5 12.5 4.3 4.3L19 7"})})},"Z",0,function(e){return(0,t.jsx)("svg",{...s,...e,children:(0,t.jsx)("path",{d:"m6 9 6 6 6-6"})})},"P",0,function(e){return(0,t.jsxs)("svg",{...s,...e,children:[(0,t.jsx)("circle",{cx:"12",cy:"12",r:"8.5"}),(0,t.jsx)("path",{d:"M12 7.5V12l3 2"})]})},"Q",0,function(e){return(0,t.jsxs)("svg",{...s,...e,children:[(0,t.jsx)("path",{d:"M14 4h6v6M20 4l-8.5 8.5"}),(0,t.jsx)("path",{d:"M19 14v5.5H4.5V5H10"})]})},"r",0,function(e){return(0,t.jsx)("svg",{...s,...e,children:(0,t.jsx)("path",{d:"M4 6h16M7 12h10M10 18h4"})})},"Y",0,function(e){return(0,t.jsxs)("svg",{viewBox:"0 0 24 24",fill:"currentColor","aria-hidden":!0,...e,children:[(0,t.jsx)("circle",{cx:"5",cy:"12",r:"1.6"}),(0,t.jsx)("circle",{cx:"12",cy:"12",r:"1.6"}),(0,t.jsx)("circle",{cx:"19",cy:"12",r:"1.6"})]})},"O",0,function(e){return(0,t.jsxs)("svg",{...s,...e,children:[(0,t.jsx)("circle",{cx:"11",cy:"11",r:"6.5"}),(0,t.jsx)("path",{d:"m16 16 4.2 4.2"})]})},"g",0,function(e){return(0,t.jsxs)("svg",{...s,...e,children:[(0,t.jsx)("path",{d:"m21 3-7.5 18-3.2-7.3L3 10.5 21 3Z"}),(0,t.jsx)("path",{d:"m10.3 13.7 4.7-4.7"})]})},"p",0,function(e){return(0,t.jsxs)("svg",{...s,...e,children:[(0,t.jsx)("path",{d:"m12 3 1.4 4.1L17.5 8.5l-4.1 1.4L12 14l-1.4-4.1-4.1-1.4 4.1-1.4L12 3Z"}),(0,t.jsx)("path",{d:"m18.5 14 .8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Z"}),(0,t.jsx)("path",{d:"m5 14 .6 1.7 1.7.6-1.7.6L5 18.6l-.6-1.7-1.7-.6 1.7-.6L5 14Z"})]})}])},45202,11126,e=>{"use strict";var t=e.i(62403);let s=["published","review","scheduled","draft","published","review","published","archived"],a=t.e.slice(0,8).map((e,a)=>({id:e.id,slug:e.slug,title:e.title,section:(0,t.p)(e).name,author:e.author,status:s[a]??"published",channels:e.channels,updatedAt:e.publishedAt,ai:a%3==0,views:e.views}));e.s(["s",0,a,"N",0,[{time:"09:38",channel:"Telegram",title:"В Краснодаре продлили ограничения на воду",status:"Доставлено"},{time:"09:37",channel:"Дзен",title:"В Краснодаре продлили ограничения на воду",status:"Доставлено"},{time:"09:36",channel:"ВКонтакте",title:"В Краснодаре продлили ограничения на воду",status:"Доставлено"},{time:"08:50",channel:"Одноклассники",title:"В Краснодаре продлили ограничения на воду",status:"Ошибка токена"}]],45202);var r=e.i(43476);let l={published:{label:"Опубликован",className:"border-emerald-200 bg-emerald-50 text-emerald-800",dot:"bg-emerald-500"},review:{label:"На проверке",className:"border-amber-200 bg-amber-50 text-amber-800",dot:"bg-amber-500"},scheduled:{label:"Запланирован",className:"border-sky-200 bg-sky-50 text-sky-800",dot:"bg-sky-500"},draft:{label:"Черновик",className:"border-stone-200 bg-stone-50 text-stone-600",dot:"bg-stone-400"},archived:{label:"В архиве",className:"border-stone-200 bg-stone-100 text-stone-500",dot:"bg-stone-400"}},i={telegram:"Telegram",dzen:"Дзен",vk:"ВК",ok:"ОК",max:"MAX"};e.s(["o",0,function({channel:e}){return(0,r.jsx)("span",{className:"rounded-[2px] border border-rule bg-paper px-1.5 py-0.5 text-[9px] font-semibold text-ink-soft",children:i[e]??e})},"v",0,function({title:e,subtitle:t,action:s,children:a,className:l=""}){return(0,r.jsxs)("section",{className:`rounded-[4px] border border-rule bg-white ${l}`,children:[(0,r.jsxs)("header",{className:"flex items-start justify-between gap-3 border-b border-rule px-4 py-3",children:[(0,r.jsxs)("div",{children:[(0,r.jsx)("h2",{className:"text-[13px] font-bold text-ink",children:e}),t&&(0,r.jsx)("p",{className:"mt-0.5 text-[10px] text-muted",children:t})]}),s]}),a]})},"T",0,function({status:e}){let t=l[e];return(0,r.jsxs)("span",{className:`inline-flex items-center gap-1.5 rounded-[3px] border px-2 py-1 text-[10px] font-semibold ${t.className}`,children:[(0,r.jsx)("span",{className:`h-1.5 w-1.5 rounded-full ${t.dot}`}),t.label]})}],11126)},13003,e=>{"use strict";function t(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function s(e){let s=t(e);return(s=(s=s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g,(e,t,s)=>/^(https?:\/\/|\/|mailto:)/i.test(s.trim())?`<a href="${s}" rel="noopener">${t}</a>`:t)).replace(/\*\*([^*]+)\*\*/g,"<b>$1</b>")).replace(/(^|[^*])\*([^*\n]+)\*/g,"$1<i>$2</i>")}function a(e){return e.replace(/!\[[^\]]*\]\([^)]*\)/g,"").replace(/\[([^\]]+)\]\([^)]*\)/g,"$1").replace(/\*\*([^*]+)\*\*/g,"$1").replace(/\*([^*]+)\*/g,"$1")}function r(e){let t=[];for(let s of e.replace(/\r\n/g,"\n").split(/\n{2,}/)){let e=s.trim();if(!e)continue;let a=e.match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/);a?t.push({t:"img",alt:a[1],src:a[2]}):e.startsWith("## ")?t.push({t:"h",text:e.slice(3).trim()}):e.startsWith("> ")?t.push({t:"quote",text:e.replace(/^>\s?/gm,"").trim()}):/^[-*] /.test(e)?t.push({t:"ul",items:e.split("\n").map(e=>e.replace(/^[-*]\s+/,"").trim()).filter(Boolean)}):t.push({t:"p",text:e.replace(/\n/g," ")})}return t}new Intl.RelativeTimeFormat("ru",{numeric:"auto"}),e.s(["t",0,function(e,a={}){let l=a.absolute??(e=>e);return r(e).map(e=>{switch(e.t){case"p":return`<p>${s(e.text)}</p>`;case"h":return`<h2>${s(e.text)}</h2>`;case"quote":return`<blockquote>${s(e.text)}</blockquote>`;case"ul":return`<ul>${e.items.map(e=>`<li>${s(e)}</li>`).join("")}</ul>`;case"img":return a.figures?`<figure><img src="${t(l(e.src))}" />${e.alt?`<figcaption>${t(e.alt)}</figcaption>`:""}</figure>`:`<figure><img src="${t(e.src)}" alt="${t(e.alt)}" loading="lazy" />${e.alt?`<figcaption>${t(e.alt)}</figcaption>`:""}</figure>`}}).join("\n")},"r",0,function(e){return e?`${!e?"":("string"==typeof e?new Date(e):e).toLocaleDateString("ru-RU",{day:"numeric",month:"long",year:"numeric",timeZone:"Europe/Moscow"})}, ${!e?"":("string"==typeof e?new Date(e):e).toLocaleTimeString("ru-RU",{hour:"2-digit",minute:"2-digit",timeZone:"Europe/Moscow"})}`:"—"},"d",0,function(e){return Math.max(1,Math.round(r(e).map(e=>{switch(e.t){case"p":case"h":case"quote":return a(e.text);case"ul":return e.items.map(e=>`• ${a(e)}`).join("\n");case"img":return""}}).filter(Boolean).join("\n\n").split(/\s+/).filter(Boolean).length/180))}])},62403,e=>{"use strict";let t=[{slug:"politika",name:"Политика",shortName:"Политика",description:"Решения власти, законы и общественная повестка Краснодарского края."},{slug:"ekonomika",name:"Экономика",shortName:"Экономика",description:"Бизнес, бюджет, сельское хозяйство и всё, что влияет на кошелёк."},{slug:"obschestvo",name:"Общество",shortName:"Общество",description:"Городская среда, ЖКХ, образование и жизнь кубанских городов."},{slug:"proisshestviya",name:"Происшествия",shortName:"Происшествия",description:"Оперативные новости, ЧП и работа экстренных служб."},{slug:"kultura",name:"Культура",shortName:"Культура",description:"Театры, выставки, музыка и главные события культурной жизни Кубани."},{slug:"sport",name:"Спорт",shortName:"Спорт",description:"Матчи, турниры и достижения кубанских спортсменов."},{slug:"zhizn",name:"Жизнь",shortName:"Жизнь",description:"Погода, транспорт, путешествия и полезные городские истории."}],s=[{id:1,slug:"v-krasnodare-prodlili-ogranicheniya-na-podachu-vody",title:"В Краснодаре продлили ограничения на подачу воды в четырёх микрорайонах",lead:"Причиной стала повышенная нагрузка на сети после включения резервной ветки водовода. Коммунальщики обещают вернуть нормативный напор к утру 8 декабря.",body:`В Краснодаре ограничения на подачу воды в Прикубанском и Карасунском округах продлили до 06:00 8 декабря. Об этом сообщили в городском департаменте ЖКХ.

## Какие адреса попали в зону ограничений

По данным мэрии, напор снижен в микрорайонах Юбилейный, 40 лет Победы, Новознаменский и Музыкальный. В зону ограничений попали более 120 многоквартирных домов, шесть школ и три детских сада.

> Специалисты работают на резервной ветке водовода. Полностью восстановить давление планируется к утру понедельника, — уточнили в департаменте ЖКХ.

Коммунальщики организовали подвоз воды. График работы цистерн опубликован на сайте городской администрации. Жителям рекомендуют сделать запас воды на сутки.

## Что делают власти

В мэрии создали оперативный штаб. На месте дежурят аварийные бригады, которые проверяют давление в сетях и устраняют локальные утечки. Для социальных учреждений воду подвозят по отдельному графику.

> Ситуация находится на контроле. Мы понимаем, что для жителей это серьёзное неудобство, и делаем всё, чтобы вернуть воду как можно быстрее, — заявил заместитель главы города.

Специалисты не исключают, что ограничения могут затронуть ещё несколько улиц. Актуальную информацию обещают обновлять каждые два часа.`,sectionSlug:"obschestvo",cover:"/images/hero-city.webp",coverCredit:"Фото: пресс-служба администрации Краснодара",author:"Анна Смирнова",tags:["ЖКХ","Краснодар","вода","коммунальные сети"],publishedAt:"2026-12-07T10:20:00+03:00",views:14820,featured:!0,breaking:!0,status:"published",channels:["telegram","dzen","vk"]},{id:2,slug:"kuban-sobrala-rekordnyy-urozhay-risa",title:"Кубань собрала рекордный урожай риса: что это значит для цен",lead:"Аграрии намолотили более 1,1 миллиона тонн. Эксперты говорят, что рост производства сдержит цены, но не приведёт к резкому снижению стоимости крупы в магазинах.",body:`Краснодарский край собрал рекордный урожай риса — более 1,1 миллиона тонн в бункерном весе. Об этом сообщил министр сельского хозяйства региона.

## Какой урожай собрали

По предварительным данным, урожайность выросла на 4% по сравнению с прошлым годом. Основной вклад внесли хозяйства Красноармейского, Славянского и Калининского районов.

> Для Кубани это исторический результат. Мы не только закрываем внутренний рынок, но и наращиваем экспортный потенциал, — отметил министр.

## Повлияет ли это на цены

Эксперты считают, что рост производства сдержит рост цен, но ждать резкого снижения не стоит. На стоимость крупы влияют логистика, упаковка и торговые наценки.

> В структуре цены риса доля сырья составляет около 40%. Поэтому даже хороший урожай не даёт мгновенного эффекта в рознице, — объяснил аналитик аграрного рынка.

В регионе планируют увеличить мощности по хранению и переработке риса. На эти цели уже заложены средства в краевом бюджете.`,sectionSlug:"ekonomika",cover:"/images/rice.webp",coverCredit:"Фото: пресс-служба Минсельхоза Кубани",author:"Игорь Лебедев",tags:["сельское хозяйство","рис","урожай","экономика"],publishedAt:"2026-12-07T09:10:00+03:00",views:9340,featured:!0,status:"published",channels:["telegram","dzen","vk","ok"]},{id:3,slug:"v-tsentre-krasnodara-otkryli-obnovlennyy-skver",title:"В центре Краснодара открыли обновлённый сквер у Театральной площади",lead:"На благоустройство потратили около 80 миллионов рублей. В сквере появились новые дорожки, освещение, детская площадка и амфитеатр.",body:`В Краснодаре после реконструкции открыли сквер у Театральной площади. Работы шли почти год — часть территории была закрыта для посетителей.

## Что изменилось

В сквере обновили пешеходные дорожки, установили 120 фонарей и заменили систему полива. Для детей оборудовали площадку с безопасным покрытием, для взрослых — амфитеатр и зону с Wi-Fi.

> Мы старались сохранить исторический характер места и добавить современную инфраструктуру. Сквер должен стать точкой притяжения для семей с детьми, — рассказал главный архитектор города.

## Сколько стоило

По данным администрации, на благоустройство направили около 80 миллионов рублей. Из них 60 миллионов — из краевого бюджета, остальное — из городского.

Жители отмечают, что в сквере стало светлее, но просят добавить больше скамеек и урн. В мэрии пообещали рассмотреть предложения в рамках второго этапа.`,sectionSlug:"obschestvo",cover:"/images/park.webp",coverCredit:"Фото: пресс-служба администрации Краснодара",author:"Мария Ковалёва",tags:["благоустройство","Краснодар","сквер","городская среда"],publishedAt:"2026-12-07T08:30:00+03:00",views:7610,featured:!0,status:"published",channels:["telegram","dzen","vk"]},{id:4,slug:"na-kubani-ozhidayutsya-pervye-zamorozki",title:"На Кубани ожидаются первые заморозки: прогноз на неделю",lead:"В северных районах края температура опустится до −4 °C. В Краснодаре ожидаются дожди и сильный ветер.",body:`На Кубани на этой неделе ожидаются первые заморозки. По прогнозу Краснодарского центра по гидрометеорологии, в северных районах края температура ночью опустится до −4 \xb0C.

## Прогноз по городам

В Краснодаре ночью ожидается от 0 до +2 \xb0C, днём — от +4 до +6 \xb0C. В Армавире и Тихорецке возможны заморозки до −4 \xb0C. На побережье в Сочи и Анапе — до +9 \xb0C.

> Похолодание будет кратковременным. Уже к выходным температура вернётся к климатической норме, — сообщили синоптики.

## Что рекомендуют спасатели

Специалисты МЧС советуют водителям заранее перейти на зимние шины, а жителям частных домов — проверить отопительные приборы. В горах возможен гололёд.

В Краснодаре коммунальные службы перевели в режим повышенной готовности. На улицах будут дежурить бригады, которые займутся обработкой дорог.`,sectionSlug:"zhizn",cover:"/images/water.webp",coverCredit:"Фото: ИА «ВК Пресс»",author:"Редакция",tags:["погода","заморозки","Кубань","зима"],publishedAt:"2026-12-06T18:40:00+03:00",views:12110,featured:!0,status:"published",channels:["telegram","dzen","vk","ok"]},{id:5,slug:"sbornaya-kubani-pobedila-v-domashnem-matche",title:"Сборная Кубани выиграла домашний матч в Суперлиге",lead:"Краснодарские спортсмены обыграли соперников из Москвы со счётом 3:1. Победа позволила команде подняться на третье место в турнирной таблице.",body:`Сборная Краснодарского края победила команду Москвы в домашнем матче Суперлиги. Встреча прошла на стадионе \xabКубань\xbb и завершилась со счётом 3:1.

## Как прошёл матч

Первый тайм закончился вничью — 1:1. Во второй половине кубанские спортсмены прибавили и забили дважды. Лучшим игроком встречи признали нападающего Артёма Соколова, оформившего дубль.

> Мы понимали, что соперник силён, но выдержали тактический план и использовали свои моменты, — сказал главный тренер после игры.

## Что дальше

Победа позволила команде подняться на третье место в турнирной таблице. Следующий матч кубанцы проведут 12 декабря в Санкт-Петербурге.

На трибунах собралось более 12 тысяч зрителей. Клуб поблагодарил болельщиков за поддержку и анонсировал автограф-сессию с игроками.`,sectionSlug:"sport",cover:"/images/sport.webp",coverCredit:"Фото: пресс-служба клуба",author:"Дмитрий Орлов",tags:["Суперлига","футбол","Краснодар","спорт"],publishedAt:"2026-12-06T21:15:00+03:00",views:6890,status:"published",channels:["telegram","dzen","vk"]},{id:6,slug:"v-teatre-dramy-proshla-premera-tihogo-dona",title:"В Краснодарском театре драмы прошла премьера «Тихого Дона»",lead:"Режиссёр перенёс действие в середину XX века, сохранив текст Шолохова. Зрители увидели четырёхчасовой спектакль с живым оркестром.",body:`В Краснодарском академическом театре драмы прошла премьера спектакля \xabТихий Дон\xbb по роману Михаила Шолохова. Постановку приурочили к 120-летию со дня рождения писателя.

## Какой получилась постановка

Режиссёр перенёс действие в середину XX века, сохранив авторский текст. На сцене — более 30 актёров, живой оркестр и масштабные декорации. Спектакль идёт около четырёх часов с одним антрактом.

> Мы не пытались пересказать роман целиком. Для нас важно было сохранить чувство времени и судьбу человека на фоне большой истории, — рассказал режиссёр.

## Когда можно увидеть

Ближайшие показы запланированы на 12, 18 и 26 декабря. Билеты можно купить в кассе театра и на официальном сайте.

Перед премьерой в фойе открыли выставку костюмов и реквизита. Экспозиция будет работать до конца месяца.`,sectionSlug:"kultura",cover:"/images/theater.webp",coverCredit:"Фото: пресс-служба театра",author:"Ольга Павлова",tags:["театр","премьера","Шолохов","Краснодар"],publishedAt:"2026-12-06T20:05:00+03:00",views:5430,status:"published",channels:["telegram","dzen","vk"]},{id:7,slug:"na-trasse-m4-don-ogranichat-dvizhenie",title:"На трассе М-4 «Дон» ограничат движение из-за ремонта моста",lead:"С 8 по 12 декабря на участке в Ростовской области будет закрыта одна полоса. Водителей просят учитывать ограничения при планировании поездок.",body:`На федеральной трассе М-4 \xabДон\xbb с 8 по 12 декабря ограничат движение на участке в Ростовской области. Причина — плановый ремонт моста через реку.

## Где будет закрыта полоса

Ограничения введут на 897-м километре трассы. В дневное время будет закрыта одна полоса в направлении Москвы, ночью движение восстановят.

> Просим водителей заранее планировать маршрут и соблюдать скоростной режим. На участке будут работать временные знаки, — сообщили в ФКУ \xabУпрдор Москва — Волгоград\xbb.

## Как объехать

Альтернативный маршрут — через станицу Кущёвскую и город Азов. Время в пути увеличится примерно на 40 минут.

Для большегрузов организуют реверсивное движение. Водителей предупреждают о возможных пробках в утренние часы.`,sectionSlug:"obschestvo",cover:"/images/road.webp",coverCredit:"Фото: ИА «ВК Пресс»",author:"Сергей Козлов",tags:["транспорт","М-4 Дон","ремонт","дороги"],publishedAt:"2026-12-06T17:25:00+03:00",views:4380,status:"published",channels:["telegram","dzen","vk"]},{id:8,slug:"v-krasnodare-blagoustroyat-dvory-v-novyh-mikrorayonah",title:"В Краснодаре благоустроят дворы в новых микрорайонах",lead:"В 2027 году обновят 24 дворовые территории. Во дворах появятся детские площадки, освещение и места для парковки.",body:`В Краснодаре утвердили программу благоустройства дворов на 2027 год. В список вошли 24 территории в Прикубанском и Карасунском округах.

## Что сделают

Во дворах обновят асфальт, установят освещение и детские площадки. Там, где позволяет пространство, оборудуют места для парковки и велопарковки.

> В первую очередь приводим в порядок дворы, где больше всего обращений жителей, — пояснили в городской администрации.

## Сколько потратят

На программу направят около 180 миллионов рублей. Работы начнутся весной и завершатся до конца сентября.

Жители смогут обсудить проекты на встречах с представителями администрации. График опубликуют на сайте мэрии.`,sectionSlug:"obschestvo",cover:"/images/food.webp",coverCredit:"Фото: пресс-служба администрации Краснодара",author:"Мария Ковалёва",tags:["благоустройство","дворы","Краснодар","городская среда"],publishedAt:"2026-12-06T15:10:00+03:00",views:3870,status:"published",channels:["telegram","dzen","vk"]},{id:9,slug:"v-sochi-otkryli-novyy-peshehodnyy-marshrut",title:"В Сочи открыли новый пешеходный маршрут к водопадам",lead:"Тропа длиной 4,5 километра проходит через тисовую рощу и выходит к трём водопадам. Вход свободный, но нужна удобная обувь.",body:`В Сочи открыли новый пешеходный маршрут к водопадам в районе Хостинского заповедника. Протяжённость тропы — 4,5 километра.

## Что увидит турист

Маршрут начинается у села Воронцовка и проходит через тисовую рощу. По пути оборудованы смотровые площадки, деревянные настилы и места для отдыха. Конечная точка — три водопада высотой от 4 до 9 метров.

> Мы старались сделать маршрут доступным для неподготовленных туристов, но при этом сохранить природу. Настилы подняты над землёй, чтобы не повредить корни деревьев, — рассказали в администрации Сочи.

## Что важно знать

Вход на маршрут свободный. Проходить его рекомендуют в сухую погоду и в удобной обуви. В дождливые дни тропа может быть скользкой.

На маршруте работают два спасательных поста. В случае необходимости туристы могут вызвать помощь по телефону, указанному на стендах.`,sectionSlug:"zhizn",cover:"/images/frost.webp",coverCredit:"Фото: пресс-служба администрации Сочи",author:"Редакция",tags:["Сочи","туризм","водопады","маршруты"],publishedAt:"2026-12-06T13:45:00+03:00",views:8120,status:"published",channels:["telegram","dzen","vk","ok"]},{id:10,slug:"kubanskie-fermery-nachali-postavlyat-syr-v-moskvu",title:"Кубанские фермеры начали поставлять сыр в Москву",lead:"Первая партия — 12 тонн полутвёрдых сыров — уже отправлена в столичные торговые сети. Фермеры планируют выйти на рынки Санкт-Петербурга.",body:`Кубанские фермеры начали регулярные поставки сыра в Москву. Первая партия — 12 тонн полутвёрдых сортов — уже отправлена в столичные торговые сети.

## Что поставляют

В ассортименте — сыры \xabГауда\xbb, \xabМаасдам\xbb и \xabРоссийский\xbb. Продукцию производят на семейной сыроварне в Динском районе. Молоко закупают у местных хозяйств.

> Мы три года работали над качеством и только сейчас вышли на объемы, которые позволяют поставлять продукцию в крупные сети, — рассказал основатель сыроварни.

## Что дальше

Фермеры планируют увеличить производство на 30% и выйти на рынок Санкт-Петербурга. Для этого они строят новый цех и закупают оборудование.

В краевом Минсельхозе отметили, что поддерживают экспорт местной продукции. В 2027 году на эти цели предусмотрены субсидии.`,sectionSlug:"ekonomika",cover:"/images/cheese.webp",coverCredit:"Фото: ИА «ВК Пресс»",author:"Игорь Лебедев",tags:["сыр","фермеры","экспорт","Кубань"],publishedAt:"2026-12-05T12:20:00+03:00",views:6140,status:"published",channels:["telegram","dzen","vk"]},{id:11,slug:"v-krasnodare-zaderzhali-podozrevaemogo-v-serii-krazh",title:"В Краснодаре задержали подозреваемого в серии краж из магазинов",lead:"По версии следствия, мужчина похищал технику и продукты из сетевых магазинов. Ущерб оценивается в 300 тысяч рублей.",body:`Полиция Краснодара задержала 34-летнего мужчину, подозреваемого в серии краж из магазинов. Об этом сообщили в ГУ МВД по краю.

## Что установили следователи

По версии следствия, с октября по декабрь мужчина совершил не менее восьми краж. Он похищал технику, бытовую химию и продукты, выбирая магазины в разных районах города.

> Подозреваемый действовал в одиночку и старался не привлекать внимания. Часть похищенного он сдавал в ломбарды, — рассказали в полиции.

## Что грозит

Возбуждено уголовное дело по статье \xabКража\xbb. Мужчине грозит до пяти лет лишения свободы. Сейчас он находится под подпиской о невыезде.

Полиция проверяет причастность задержанного к другим эпизодам. Всех, кто пострадал от его действий, просят обратиться в ближайший отдел.`,sectionSlug:"proisshestviya",cover:"/images/incident.webp",coverCredit:"Фото: ГУ МВД по Краснодарскому краю",author:"Сергей Козлов",tags:["полиция","кражи","Краснодар","происшествия"],publishedAt:"2026-12-05T11:05:00+03:00",views:9780,status:"published",channels:["telegram","dzen","vk"]},{id:12,slug:"deputaty-zaksobraniia-priniali-biudzhet-kraia-na-2027-god",title:"Депутаты Заксобрания Кубани приняли бюджет края на 2027 год",lead:"Доходы бюджета составят 412 миллиардов рублей, расходы — 428 миллиардов. Дефицит планируют покрыть за счёт краевых заимствований.",body:`Депутаты Законодательного собрания Краснодарского края приняли бюджет на 2027 год в первом чтении. Доходы запланированы на уровне 412 миллиардов рублей, расходы — 428 миллиардов.

## На что потратят деньги

Основные направления — социальная сфера, дороги и ЖКХ. На образование предусмотрено 112 миллиардов рублей, на здравоохранение — 86 миллиардов, на дорожное хозяйство — 54 миллиарда.

> Бюджет сохраняет социальную направленность. Более 60% расходов пойдёт на развитие человеческого капитала и инфраструктуры, — отметил председатель профильного комитета.

## Что с дефицитом

Дефицит бюджета составит 16 миллиардов рублей. Его планируют покрыть за счёт краевых заимствований и остатков средств на начало года.

Во втором чтении депутаты рассмотрят поправки профильных комитетов. Ожидается, что документ будет принят до конца декабря.`,sectionSlug:"politika",cover:"/images/school.webp",coverCredit:"Фото: пресс-служба Заксобрания Кубани",author:"Елена Гриценко",tags:["бюджет","Заксобрание","Кубань","политика"],publishedAt:"2026-12-05T10:30:00+03:00",views:7210,status:"published",channels:["telegram","dzen","vk"]},{id:13,slug:"v-krasnodare-proydet-festival-ulichnoy-edy",title:"В Краснодаре пройдёт фестиваль уличной еды",lead:"На площадке у «Красной площади» соберутся 25 кубанских проектов. Гостей ждут дегустации, лекции и музыкальная программа.",body:`В Краснодаре 13 и 14 декабря пройдёт фестиваль уличной еды. Площадкой станет территория у торгового центра \xabКрасная площадь\xbb.

## Кто участвует

Свои блюда представят 25 кубанских проектов — от сыроварен и пекарен до кофеен и фуд-траков. В программе — дегустации, мастер-классы и лекции о локальной кухне.

> Мы хотим показать, что кубанская еда — это не только борщ и шашлык. Здесь есть сильные гастрономические проекты, которые стоит попробовать, — рассказала организатор фестиваля.

## Что ещё будет

Для гостей подготовили музыкальную программу: выступят местные группы и диджеи. Вход свободный, но на некоторые дегустации нужна предварительная регистрация.

Фестиваль будет работать с 11:00 до 21:00. Организаторы обещают отдельную зону для детей и парковку для велосипедов.`,sectionSlug:"kultura",cover:"/images/budget.webp",coverCredit:"Фото: ИА «ВК Пресс»",author:"Ольга Павлова",tags:["фестиваль","еда","Краснодар","выходные"],publishedAt:"2026-12-04T16:50:00+03:00",views:4560,status:"published",channels:["telegram","dzen","vk","ok"]},{id:14,slug:"na-kubani-vyros-spros-na-zagorodnye-doma",title:"На Кубани вырос спрос на загородные дома",lead:"За год количество сделок увеличилось на 18%. Покупатели всё чаще выбирают дома в пределах 30 километров от Краснодара.",body:`На Кубани вырос спрос на загородные дома. По данным риелторов, за год количество сделок увеличилось на 18%.

## Что покупают

Чаще всего выбирают дома площадью 100–150 квадратных метров в пределах 30 километров от Краснодара. Средняя стоимость такого объекта — 8,5 миллиона рублей.

> Люди хотят жить ближе к природе, но при этом иметь быстрый доступ к городу. Поэтому наиболее востребованы направления в сторону Динской и Северской, — объяснил эксперт рынка.

## Почему растёт спрос

Риелторы связывают рост с развитием удалённой работы и программами льготной ипотеки. Также на спрос влияет строительство новых дорог и социальной инфраструктуры.

По прогнозу аналитиков, в 2027 году спрос сохранится, но темпы роста замедлятся из-за высокой ключевой ставки.`,sectionSlug:"ekonomika",cover:"/images/family.webp",coverCredit:"Фото: ИА «ВК Пресс»",author:"Игорь Лебедев",tags:["недвижимость","загородные дома","Кубань","рынок"],publishedAt:"2026-12-04T14:15:00+03:00",views:5290,status:"published",channels:["telegram","dzen","vk"]},{id:15,slug:"v-krasnodarskoy-filarmonii-proydet-organnyy-festival",title:"В Краснодарской филармонии пройдёт органный фестиваль",lead:"С 10 по 20 декабря выступят музыканты из Москвы, Санкт-Петербурга и Казани. Откроет фестиваль программа из произведений Баха.",body:`В Краснодарской краевой филармонии с 10 по 20 декабря пройдёт органный фестиваль. В программе — шесть концертов с участием музыкантов из Москвы, Санкт-Петербурга и Казани.

## Кто выступит

Откроет фестиваль органистка из Москвы с программой из произведений Иоганна Себастьяна Баха. В следующие дни прозвучат сочинения французских и немецких композиторов.

> Орган — инструмент, который раскрывается в живом звучании. Мы хотим показать его разным — от классики до современных произведений, — рассказала художественный руководитель фестиваля.

## Как попасть

Билеты уже в продаже. Стоимость — от 800 до 2500 рублей. Для студентов и школьников действует скидка 30%.

Перед каждым концертом будут проходить короткие лекции об истории произведений. Вход на них свободный.`,sectionSlug:"kultura",cover:"/images/houses.webp",coverCredit:"Фото: пресс-служба филармонии",author:"Ольга Павлова",tags:["орган","филармония","фестиваль","Краснодар"],publishedAt:"2026-12-03T19:00:00+03:00",views:3420,status:"published",channels:["telegram","dzen","vk"]},{id:16,slug:"kazachya-stanitsa-pod-krasnodarom-otmetila-yubiley",title:"Казачья станица под Краснодаром отметила 230-летие",lead:"В станице Динской прошли праздничные мероприятия: парад, выставка ремёсел и концерт. Поздравить жителей приехали казачьи общества края.",body:`Станица Динская отметила 230-летие со дня основания. В праздничных мероприятиях приняли участие более пяти тысяч человек.

## Как прошёл праздник

Утром на центральной площади прошёл парад казачьих обществ. Затем открылась выставка народных ремёсел, где представили работы местных мастеров.

> Станица — это прежде всего люди. Мы гордимся теми, кто здесь живёт и работает, кто сохраняет традиции и передаёт их детям, — сказал атаман районного казачьего общества.

## Что ещё было

Вечером на площади выступили творческие коллективы. Для детей организовали спортивные площадки и мастер-классы.

В честь юбилея в станице высадили 230 деревьев. Также местные власти анонсировали ремонт дома культуры.`,sectionSlug:"obschestvo",cover:"/images/organ.webp",coverCredit:"Фото: пресс-служба администрации Динского района",author:"Елена Гриценко",tags:["казачество","Динская","юбилей","Кубань"],publishedAt:"2026-12-03T12:00:00+03:00",views:2980,status:"published",channels:["telegram","dzen","vk","ok"]}];function a(e){var s;return s=e.sectionSlug,t.find(e=>e.slug===s)??t[0]}e.s(["S",0,[{key:"seo",title:"SEO-заголовок и описание",description:"Предложить title до 60 символов и description до 155 символов.",output:"В Краснодаре продлили ограничения на воду до 8 декабря"},{key:"summary",title:"Короткая выжимка",description:"Собрать 3 главных факта из материала для ленты и Telegram.",output:"Вода: ограничения в четырёх микрорайонах. Причина — нагрузка на резервную ветку. Нормативный напор обещают вернуть к 06:00 8 декабря."},{key:"telegram",title:"Адаптация под Telegram",description:"Сократить текст, добавить эмодзи-маркер и ссылку с UTM.",output:"💧 В Краснодаре продлили ограничения на воду\n\nБез воды остаются четыре микрорайона. Коммунальщики обещают вернуть напор к утру 8 декабря.\n\nПодробности — по ссылке."},{key:"tags",title:"Теги и рубрики",description:"Определить тему, ключевые сущности и предложить теги.",output:"ЖКХ · Краснодар · водоснабжение · городская инфраструктура"}],"u",0,[{key:"telegram",name:"Telegram",handle:"@vkpressru",status:"ok",label:"Работает",detail:"12 публикаций сегодня · 3 480 подписчиков",format:"Заголовок + лид + фото + ссылка"},{key:"dzen",name:"Дзен",handle:"ВК Пресс",status:"ok",label:"Синхронизирован",detail:"RSS-фид обновлён 8 минут назад",format:"Полный текст + обложка"},{key:"vk",name:"ВКонтакте",handle:"vk.com/vkpressru",status:"ok",label:"Работает",detail:"8 публикаций сегодня · 12 100 подписчиков",format:"Короткий текст + ссылка"},{key:"ok",name:"Одноклассники",handle:"ВК Пресс",status:"warning",label:"Пауза",detail:"Последняя отправка — 3 дня назад",format:"Текст + фото + ссылка"},{key:"max",name:"MAX",handle:"не подключён",status:"off",label:"Готов к подключению",detail:"Нужен токен бота",format:"Заголовок + ссылка"}],"e",0,s,"I",0,function(e){let t=e.trim().toLowerCase();return t?s.filter(e=>"published"===e.status).sort((e,t)=>new Date(t.publishedAt)-new Date(e.publishedAt)).filter(e=>[e.title,e.lead,e.tags.join(" "),a(e).name].join(" ").toLowerCase().includes(t)):[]},"p",0,a])}]);