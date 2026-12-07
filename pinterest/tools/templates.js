// Pin layouts for The Invite Affair. Every layout is 1000x1500 with an 80px safe margin.
// Brand values copied from groomfit.in/invite-affair/style.css.
const SITE = '/Users/uditsahai/groomfit-website/invite-affair/';
const SHOTS = __dirname + '/shots/';
const img = p => 'file://' + (p.startsWith('shots/') ? SHOTS + p.slice(6) : SITE + p);

const BASE_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600&family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Pinyon+Script&display=block');
:root{--mar:#6B2131;--mar-d:#4A1421;--mar-l:#8A3446;--ivory:#F7F2EA;--cream:#EEE6D8;--sand:#E4D9C6;--gold:#B98A2E;--gold-l:#D9B05A;--ink:#2B1418;--mute:#7A6468;
--serif:'Playfair Display',Georgia,serif;--sans:'Montserrat',system-ui,sans-serif;--script:'Pinyon Script',cursive}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1000px;height:1500px;overflow:hidden}
body{font-family:var(--sans);-webkit-font-smoothing:antialiased;position:relative}
em{font-style:italic}
.pin{position:absolute;inset:0;padding:80px;display:flex;flex-direction:column}
.dark{background:radial-gradient(120% 80% at 50% 0%,#7a2739 0%,var(--mar) 45%,var(--mar-d) 100%);color:#fff}
.light{background:var(--ivory);color:var(--ink)}
.frame{position:absolute;inset:34px;border:2px solid rgba(217,176,90,.55);border-radius:6px;pointer-events:none}
.frame::after{content:"";position:absolute;inset:10px;border:1px solid rgba(217,176,90,.3);border-radius:3px}
.light .frame{border-color:rgba(185,138,46,.5)}.light .frame::after{border-color:rgba(185,138,46,.28)}
.eyebrow{font:600 26px var(--sans);letter-spacing:.26em;text-transform:uppercase;color:var(--gold-l)}
.light .eyebrow{color:var(--gold)}
h1{font:500 84px/1.04 var(--serif);letter-spacing:-.01em;margin-top:22px}
h1 em{color:var(--gold-l);font-weight:400}
.light h1 em{color:var(--mar)}
.sub{font:400 32px/1.35 var(--sans);opacity:.9;margin-top:22px}
.foot{position:absolute;left:80px;right:80px;bottom:62px;display:flex;justify-content:center;gap:18px;align-items:center;font:500 24px var(--sans);letter-spacing:.14em;color:rgba(255,255,255,.82)}
.light .foot{color:var(--mute)}
.foot .logo{width:68px;height:68px;border-radius:50%;overflow:hidden;border:2px solid var(--gold-l);flex:none}
.foot .logo img{width:100%;height:100%;display:block;transform:scale(1.14)}
.foot b{font-weight:600;letter-spacing:.24em;text-transform:uppercase}
.foot .dot{color:var(--gold-l)}
.phone{width:var(--pw);height:calc(var(--pw)*2.1333);border-radius:calc(var(--pw)*.15);background:#17100f;padding:calc(var(--pw)*.034);position:relative;flex:none;
 box-shadow:0 0 0 2px #3a2a2b inset,0 50px 80px -30px rgba(20,5,8,.75),0 10px 24px rgba(20,5,8,.35)}
.phone .scr{width:100%;height:100%;border-radius:calc(var(--pw)*.12);overflow:hidden;background:#000 center/cover no-repeat;position:relative}
.phone .scr img{width:100%;height:100%;object-fit:cover;display:block}
.cta{display:inline-flex;align-items:center;gap:14px;background:var(--gold-l);color:var(--mar-d);font:600 27px var(--sans);letter-spacing:.14em;text-transform:uppercase;padding:24px 38px;border-radius:8px}
.light .cta{background:var(--mar);color:#fff}
.tag{display:inline-block;font:600 22px var(--sans);letter-spacing:.2em;text-transform:uppercase;border:2px solid currentColor;padding:10px 18px;border-radius:6px}
`;

const LOGO = 'file://' + __dirname + '/../media/profile/profile-picture.jpg';
const foot = () => `<div class="foot"><span class="logo"><img src="${LOGO}" alt=""></span><b>theinviteaffair</b><span class="dot">·</span><span>groomfit.in</span></div>`;
const page = (body, extra = '') => `<!doctype html><html><head><meta charset="utf-8"><style>${BASE_CSS}${extra}</style></head><body>${body}</body></html>`;

// (a) phone mockup + headline
const phoneHeadline = d => page(`
<div class="pin ${d.theme || 'dark'}"><div class="frame"></div>
  <div class="eyebrow">${d.eyebrow}</div>
  <h1>${d.headline}</h1>
  ${d.sub ? `<p class="sub">${d.sub}</p>` : ''}
  <div class="stage"><div class="phone" style="--pw:${d.pw || 430}px"><div class="scr"><img src="${img(d.screen)}"></div></div>
  ${d.note ? `<div class="note">${d.note}</div>` : ''}</div>
  ${foot()}
</div>`, `.stage{flex:1;display:flex;align-items:flex-end;justify-content:center;gap:40px;margin-bottom:96px;position:relative}
.note{position:absolute;right:0;bottom:120px;width:250px;font:italic 400 38px/1.2 var(--serif);color:var(--gold-l);text-align:right}
.light .note{color:var(--mar)}`);

// (b) printed card vs one link
const beforeAfter = d => page(`
<div class="pin light"><div class="frame"></div>
  <div class="eyebrow">${d.eyebrow}</div>
  <h1>${d.headline}</h1>
  <div class="ba">
    <div class="col old">
      <div class="card"><div class="env"></div><div class="paper"><span>Shubh Vivah</span><i></i><i></i><i style="width:60%"></i><i style="width:75%"></i></div></div>
      <b>${d.leftTitle}</b>
      <ul>${d.left.map(x => `<li>${x}</li>`).join('')}</ul>
    </div>
    <div class="vs">vs</div>
    <div class="col new">
      <div class="phone" style="--pw:250px"><div class="scr"><img src="${img(d.screen)}"></div></div>
      <b>${d.rightTitle}</b>
      <ul>${d.right.map(x => `<li>${x}</li>`).join('')}</ul>
    </div>
  </div>
  ${foot()}
</div>`, `.ba{flex:1;display:flex;align-items:flex-start;justify-content:space-between;margin:56px 0 110px;gap:10px}
.col{width:370px;display:flex;flex-direction:column;align-items:center;text-align:center}
.col b{font:500 44px/1.1 var(--serif);margin:34px 0 18px}
.old b{color:var(--mute)}.new b{color:var(--mar)}
.col ul{list-style:none;font:500 28px/1.35 var(--sans)}
.col li{padding:10px 0;border-top:1px solid rgba(43,20,24,.12)}
.old li{color:var(--mute);text-decoration:line-through;text-decoration-color:rgba(107,33,49,.45)}
.new li{color:var(--ink)}
.vs{align-self:center;margin-top:-260px;font:italic 400 54px var(--serif);color:var(--gold)}
.card{width:300px;height:533px;position:relative;display:flex;align-items:center;justify-content:center}
.env{position:absolute;inset:auto 0 30px 0;height:260px;background:#e4d6bf;border-radius:6px;box-shadow:0 20px 40px -20px rgba(43,20,24,.4)}
.env::before{content:"";position:absolute;inset:0;background:linear-gradient(160deg,transparent 49.5%,#d6c5a8 50%),linear-gradient(200deg,transparent 49.5%,#d6c5a8 50%);opacity:.7}
.paper{position:relative;width:230px;height:330px;margin-bottom:120px;background:#fffaf2;border:8px double #c9a560;transform:rotate(-5deg);display:flex;flex-direction:column;align-items:center;padding:40px 26px;gap:16px;box-shadow:0 14px 30px -14px rgba(43,20,24,.4)}
.paper span{font:400 44px var(--script);color:#a07a3a}
.paper i{display:block;height:8px;width:100%;background:#e9dcc5;border-radius:4px}`);

// (c) list / checklist
const checklist = d => page(`
<div class="pin ${d.theme || 'light'}"><div class="frame"></div>
  <div class="eyebrow">${d.eyebrow}</div>
  <h1>${d.headline}</h1>
  <ol class="ck n${Math.max(3, Math.min(7, d.items.length))}">${d.items.map((x, i) => `<li><b>${String(i + 1).padStart(2, '0')}</b><span>${x}</span></li>`).join('')}</ol>
  ${d.cta ? `<div class="cwrap"><span class="cta">${d.cta}</span></div>` : ''}
  ${foot()}
</div>`, `.ck{list-style:none;margin-top:56px;display:flex;flex-direction:column;gap:0}
.ck li{display:flex;align-items:center;gap:30px;padding:25px 0;border-top:1.5px solid rgba(185,138,46,.35)}
.ck li:last-child{border-bottom:1.5px solid rgba(185,138,46,.35)}
.ck b{font:500 46px var(--serif);color:var(--gold);width:70px;flex:none}
.ck span{font:500 40px/1.25 var(--sans)}
.dark .ck b{color:var(--gold-l)}
.ck.n3 li{padding:56px 0}.ck.n3 span{font-size:54px}.ck.n3 b{font-size:60px;width:90px}
.ck.n4 li{padding:44px 0}.ck.n4 span{font-size:46px}.ck.n4 b{font-size:54px;width:84px}
.ck.n5 li{padding:36px 0}.ck.n5 span{font-size:44px}.ck.n5 b{font-size:50px;width:80px}
.cwrap{margin-top:auto;padding-top:34px;margin-bottom:110px}`);

// (d) price / plan
const plans = d => page(`
<div class="pin dark"><div class="frame"></div>
  <div class="eyebrow">${d.eyebrow}</div>
  <h1>${d.headline}</h1>
  <div class="pl">${d.plans.map(p => `<div class="p ${p.pop ? 'pop' : ''}">
    ${p.pop ? '<span class="pk">Most chosen</span>' : ''}
    <div class="row"><b>${p.name}</b><span>${p.price}</span></div>
    <p>${p.line}</p></div>`).join('')}</div>
  ${d.note ? `<p class="pnote">${d.note}</p>` : ''}
  ${d.cta ? `<div class="cwrap"><span class="cta">${d.cta}</span></div>` : ''}
  ${foot()}
</div>`, `.pl{display:flex;flex-direction:column;gap:34px;margin-top:60px}
.p{position:relative;background:rgba(255,255,255,.06);border:1.5px solid rgba(217,176,90,.45);border-radius:14px;padding:40px 44px}
.p.pop{background:var(--ivory);color:var(--ink);border-color:var(--gold-l)}
.pk{position:absolute;top:-18px;right:36px;background:var(--gold-l);color:var(--mar-d);font:600 20px var(--sans);letter-spacing:.18em;text-transform:uppercase;padding:8px 16px;border-radius:5px}
.row{display:flex;justify-content:space-between;align-items:baseline}
.row b{font:500 54px var(--serif)}
.row span{font:600 54px var(--sans);color:var(--gold-l);letter-spacing:-.01em}
.pop .row span{color:var(--mar)}
.p p{font:400 32px/1.35 var(--sans);margin-top:12px;opacity:.9}
.cwrap{margin-top:auto;padding-top:34px;margin-bottom:110px}
.pnote{font:italic 400 34px/1.3 var(--serif);color:var(--gold-l);margin-top:36px}`);

// (e) design showcase
const design = d => page(`
<div class="pin dark"><div class="frame"></div>
  <div class="eyebrow">${d.eyebrow}</div>
  <h1>${d.headline}</h1>
  <div class="stage"><div class="phone" style="--pw:470px"><div class="scr"><img src="${img(d.screen)}"></div></div></div>
  <p class="cap">${d.caption}</p><p class="demo">Sample design · demo names</p>
  ${foot()}
</div>`, `.top{display:flex;justify-content:space-between;align-items:center}
.top .tag{color:rgba(255,255,255,.75);font-size:20px}
.stage{flex:1;display:flex;justify-content:center;align-items:center;margin-top:26px}
.cap{text-align:center;font:italic 400 38px/1.3 var(--serif);color:var(--gold-l);margin-top:26px}
.demo{text-align:center;font:500 22px var(--sans);letter-spacing:.2em;text-transform:uppercase;opacity:.65;margin:12px 0 110px}`);

// (f) save-the-date theme: full-bleed still with the site's own overlay
const saveTheDate = d => page(`
<div class="bg" style="background-image:url('${img(d.screen)}')"></div><div class="shade"></div>
<div class="pin" style="color:#fff"><div class="frame"></div>
  <div class="eyebrow">${d.eyebrow}</div>
  <h1>${d.headline}</h1>
  <div class="sd"><small>Save the date</small><b>${d.date}</b><span>Vivaan &amp; Kavya</span><i>demo names</i></div>
  <div class="theme"><b>${d.theme}</b><span>${d.themeLine}</span></div>
  ${foot()}
</div>`, `.bg{position:absolute;inset:0;background:center/cover no-repeat;filter:saturate(1.05)}
.shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(43,10,18,.88) 0%,rgba(43,10,18,.35) 34%,rgba(43,10,18,.2) 55%,rgba(43,10,18,.92) 88%)}
.pin{z-index:2}
h1{text-shadow:0 4px 30px rgba(0,0,0,.4)}
.sd{margin:auto auto 0;text-align:center;display:flex;flex-direction:column;align-items:center;gap:6px;text-shadow:0 2px 20px rgba(0,0,0,.5)}
.sd small{font:600 26px var(--sans);letter-spacing:.3em;text-transform:uppercase}
.sd b{font:500 110px var(--serif);letter-spacing:.04em}
.sd span{font:400 76px var(--script);color:var(--gold-l)}
.sd i{font:500 20px var(--sans);letter-spacing:.2em;text-transform:uppercase;opacity:.7;font-style:normal}
.theme{display:flex;justify-content:space-between;align-items:baseline;border-top:1.5px solid rgba(217,176,90,.6);margin:44px 0 104px;padding-top:24px}
.theme b{font:500 46px var(--serif)}
.theme span{font:italic 400 32px var(--serif);color:var(--gold-l)}`);

// profile picture 1000x1000
const avatar = () => `<!doctype html><html><head><style>${BASE_CSS}html,body{width:1000px;height:1000px}</style></head><body>
<div style="position:absolute;inset:0;background:radial-gradient(90% 90% at 50% 35%,#7a2739,#6B2131 50%,#4A1421);display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff">
 <div style="position:absolute;inset:150px;border:3px solid rgba(217,176,90,.7);border-radius:50%"></div>
 <div style="position:absolute;inset:170px;border:1.5px solid rgba(217,176,90,.35);border-radius:50%"></div>
 <div style="font:400 330px/1 var(--script);color:#D9B05A;margin-top:-30px">IA</div>
 <div style="font:600 34px var(--sans);letter-spacing:.32em;margin-top:6px">INVITE AFFAIR</div>
</div></body></html>`;

// profile cover 1920x1080 (Pinterest shows 16:9)
const cover = d => `<!doctype html><html><head><style>${BASE_CSS}html,body{width:1920px;height:1080px}
.cv{position:absolute;inset:0;background:radial-gradient(80% 120% at 30% 0%,#7a2739,#6B2131 45%,#4A1421);color:#fff;display:flex;align-items:center;padding:0 150px}
.txt{width:760px}.txt h1{font-size:92px}
.phs{flex:1;display:flex;justify-content:flex-end;align-items:center;gap:34px}
.phs .phone:nth-child(2){transform:translateY(-40px)}
</style></head><body><div class="cv"><div class="frame"></div>
<div class="txt"><div class="eyebrow">The Invite Affair · by GroomFit</div><h1>Every wedding has a story. <em>Let’s make its first impression unforgettable.</em></h1>
<p class="sub" style="margin-top:34px">WhatsApp video invites · RSVP · wedding websites</p></div>
<div class="phs">${d.screens.map(s => `<div class="phone" style="--pw:290px"><div class="scr"><img src="${img(s)}"></div></div>`).join('')}</div>
</div></body></html>`;

module.exports = { phoneHeadline, beforeAfter, checklist, plans, design, saveTheDate, avatar, cover };
