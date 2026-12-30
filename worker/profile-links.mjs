// Stateless server-side image map. All redirects are allowlisted.
// The browser supplies integer CSS-pixel coordinates via <img ismap>.
const BOXES = [
  {
    "key": "blog",
    "x1": 50,
    "y1": 672,
    "x2": 150,
    "y2": 700
  },
  {
    "key": "themis",
    "x1": 178,
    "y1": 734,
    "x2": 254,
    "y2": 758
  },
  {
    "key": "rss",
    "x1": 277,
    "y1": 672,
    "x2": 341,
    "y2": 700
  },
  {
    "key": "resicache",
    "x1": 410,
    "y1": 734,
    "x2": 498,
    "y2": 758
  },
  {
    "key": "lang",
    "x1": 494,
    "y1": 672,
    "x2": 550,
    "y2": 700
  },
  {
    "key": "ulticode",
    "x1": 629,
    "y1": 734,
    "x2": 701,
    "y2": 758
  },
  {
    "key": "artist",
    "x1": 689,
    "y1": 672,
    "x2": 745,
    "y2": 700
  },
  {
    "key": "projects",
    "x1": 863,
    "y1": 734,
    "x2": 941,
    "y2": 758
  }
];
const DEST = {
  "blog": "https://davidhlp.github.io/her-sunflower-smile/",
  "rss": "https://davidhlp.github.io/her-sunflower-smile/feed.xml",
  "themis": "https://github.com/DavidHLP/Themis",
  "resicache": "https://github.com/DavidHLP/ResiCache",
  "ulticode": "https://github.com/DavidHLP/UltiCode",
  "artist": "https://www.pixiv.net/users/2345928",
  "projects": "https://github.com/DavidHLP?tab=repositories",
  "lang": {
    "en": "https://github.com/DavidHLP/DavidHLP/blob/main/README.zh-CN.md",
    "zh": "https://github.com/DavidHLP"
  }
};
const CARD = {"en":"https://cdn.jsdelivr.net/gh/DavidHLP/DavidHLP@a82c6637d4c28103152ec0cc2f13a3e7d90c6357/assets/tilemoor-links-en.svg","zh":"https://cdn.jsdelivr.net/gh/DavidHLP/DavidHLP@a82c6637d4c28103152ec0cc2f13a3e7d90c6357/assets/tilemoor-links-zh.svg"};
const ALIGNED_BOXES = [
  {
    "key": "blog",
    "x1": 41,
    "y1": 716,
    "x2": 121,
    "y2": 744
  },
  {
    "key": "rss",
    "x1": 155,
    "y1": 716,
    "x2": 235,
    "y2": 744
  },
  {
    "key": "lang",
    "x1": 269,
    "y1": 716,
    "x2": 349,
    "y2": 744
  },
  {
    "key": "artist",
    "x1": 383,
    "y1": 716,
    "x2": 463,
    "y2": 744
  },
  {
    "key": "themis",
    "x1": 497,
    "y1": 716,
    "x2": 577,
    "y2": 744
  },
  {
    "key": "resicache",
    "x1": 611,
    "y1": 716,
    "x2": 691,
    "y2": 744
  },
  {
    "key": "ulticode",
    "x1": 725,
    "y1": 716,
    "x2": 805,
    "y2": 744
  },
  {
    "key": "projects",
    "x1": 839,
    "y1": 716,
    "x2": 919,
    "y2": 744
  }
];
const ALIGNED_CARD = {"en":"https://cdn.jsdelivr.net/gh/DavidHLP/DavidHLP@d3fbf65a387770c7852cff36a0bd8523935c6834/assets/tilemoor-aligned-en.svg","zh":"https://cdn.jsdelivr.net/gh/DavidHLP/DavidHLP@d3fbf65a387770c7852cff36a0bd8523935c6834/assets/tilemoor-aligned-zh.svg"};
function selectTarget(x,y,lo,hi,boxes){
 const EPS=1; if(!Number.isInteger(x)||!Number.isInteger(y)||x<0||y<0||lo>hi)return null;
 let found=[];
 for(const b of boxes) {
   const small=Math.max(lo/960,(x-EPS)/b.x2,(y-EPS)/b.y2);
   const large=Math.min(hi/960,(x+EPS)/b.x1,(y+EPS)/b.y1);
   if(small<=large)found.push(b.key);
 }
 return found.length===1?found[0]:null;
}
function widthRange(viewport){
 if(!Number.isFinite(viewport)||viewport<180)return [180,846];
 if(viewport>=1320)return [842,846];
 if(viewport<768)return [Math.max(180,viewport-110),Math.min(846,viewport-12)];
 return [Math.max(180,viewport*.55-40),Math.min(846,viewport*.84)];
}
export {BOXES,ALIGNED_BOXES,selectTarget,widthRange};
const headers = {'Cache-Control':'no-store','Referrer-Policy':'no-referrer','X-Content-Type-Options':'nosniff','X-Robots-Tag':'noindex'};
function destination(key,lang){return key==='lang'?DEST.lang[lang]:DEST[key]||CARD[lang];}
function redirect(to){return new Response(null,{status:302,headers:{...headers,Location:to}});}
export default {async fetch(request){
 const u=new URL(request.url), route=u.pathname.replace(/\/$/,'')||'/';
 if(request.method!=='GET'&&request.method!=='HEAD')return new Response('Method not allowed',{status:405,headers:{...headers,Allow:'GET, HEAD'}});
 if(route==='/healthz')return new Response('ok',{headers:{...headers,'Content-Type':'text/plain; charset=utf-8'}});
 // Versioned layout: all buttons share a horizontal baseline.
 // A scale-independent ray resolves clicks without guessing the viewport.
 // If several button rectangles are feasible, open the full card rather than guessing.
 const alignedLang=route==='/v2/en'?'en':route==='/v2/zh'?'zh':null;
 if(alignedLang){
   const m=/^\?(\d{1,4}),(\d{1,4})$/.exec(u.search);
   if(!m)return redirect(ALIGNED_CARD[alignedLang]);
   const x=Number(m[1]),y=Number(m[2]);
   if(x>846||y>817||y<1)return redirect(ALIGNED_CARD[alignedLang]);
   const hit=selectTarget(x,y,180,846,ALIGNED_BOXES);
   return redirect(hit?destination(hit,alignedLang):ALIGNED_CARD[alignedLang]);
 }
 const lang=route==='/zh'?'zh':route==='/en'?'en':null;
 if(!lang)return new Response('Not found',{status:404,headers});
 const m=/^\?(\d{1,4}),(\d{1,4})$/.exec(u.search);
 if(!m)return redirect(CARD[lang]);
 const x=Number(m[1]),y=Number(m[2]);
 if(x>846||y>817||y<1)return redirect(CARD[lang]);
 const dests=Object.fromEntries(BOXES.map(b=>[b.key,destination(b.key,lang)]));
 const hint=Number(request.headers.get('Sec-CH-Viewport-Width'));
 if(hint>=180){const [lo,hi]=widthRange(hint);const target=selectTarget(x,y,lo,hi,BOXES);return redirect(target?dests[target]:CARD[lang]);}
 const nonce=crypto.randomUUID();
 const script=`const selectTarget=${selectTarget.toString()}; const widthRange=${widthRange.toString()}; const boxes=${JSON.stringify(BOXES)}; const urls=${JSON.stringify(dests)}; const fallback=${JSON.stringify(CARD[lang])}; const [lo,hi]=widthRange(window.innerWidth); const match=selectTarget(${x},${y},lo,hi,boxes); location.replace(match?urls[match]:fallback);`;
 const label=lang==='zh'?'正在打开名片链接':'Opening profile link';
 const nav=Object.entries(dests).map(([k,v])=>'<li><a href="'+v.replaceAll('&','&amp;')+'">'+k+'</a></li>').join('');
 const html='<!doctype html><html lang="'+(lang==='zh'?'zh-CN':'en')+'"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+label+'</title><p>'+label+'…</p><p><a href="'+CARD[lang]+'">Open full card / 打开完整名片</a></p><noscript><ul>'+nav+'</ul></noscript><script nonce="'+nonce+'">'+script+'</script></html>';
 return new Response(request.method==='HEAD'?null:html,{headers:{...headers,'Content-Type':'text/html; charset=utf-8','Content-Security-Policy':"default-src 'none'; script-src 'nonce-"+nonce+"'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'",'Accept-CH':'Sec-CH-Viewport-Width'}});
}};
