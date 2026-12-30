import assert from "node:assert/strict";
import worker,{BOXES,ALIGNED_BOXES,selectTarget,widthRange} from "./profile-links.mjs";
const scenarios=[[320,260],[375,315],[390,330],[430,370],[600,540],[768,620],[900,570],[1024,680],[1200,800],[1280,846],[1348,846],[1894,846]];
let checked=0;
for(const [viewport,width] of scenarios){const [lo,hi]=widthRange(viewport);for(const box of BOXES)for(const fx of [.11,.5,.89])for(const fy of [.11,.5,.89]){const x=Math.round((box.x1+(box.x2-box.x1)*fx)*width/960),y=Math.round((box.y1+(box.y2-box.y1)*fy)*width/960);assert.equal(selectTarget(x,y,lo,hi,BOXES),box.key);checked++;}}
assert.equal(selectTarget(1,1,842,846,BOXES),null);
const request=(path,headers={},method="GET")=>worker.fetch(new Request("https://profile-links.davidhlp.dpdns.org"+path,{headers,method}));
let response=await request("/healthz");assert.equal(await response.text(),"ok");
let blog=BOXES.find(b=>b.key==="blog");let q="?"+Math.round((blog.x1+blog.x2)*.5*846/960)+","+Math.round((blog.y1+blog.y2)*.5*846/960);
response=await request("/en"+q,{"Sec-CH-Viewport-Width":"1348"});assert.equal(response.status,302);assert.equal(response.headers.get("Location"),"https://davidhlp.github.io/her-sunflower-smile/");
response=await request("/en"+q);assert.equal(response.status,200);let html=await response.text();assert.match(html,/location\.replace/);assert.ok(response.headers.get("Content-Security-Policy").includes("nonce-"));
response=await request("/en?url=https://evil.example");assert.equal(response.status,302);assert.match(response.headers.get("Location"),/^https:\/\/cdn\.jsdelivr\.net\//);
response=await request("/anything");assert.equal(response.status,404);response=await request("/en",{},"POST");assert.equal(response.status,405);
console.log(checked+" projected hit tests + request and fallback tests passed");

let alignedChecked=0, fallback=0;
for(let width=180;width<=846;width++)for(const box of ALIGNED_BOXES)for(const fx of [.1,.5,.9])for(const fy of [.1,.5,.9]){
 const x=Math.round((box.x1+(box.x2-box.x1)*fx)*width/960),y=Math.round((box.y1+(box.y2-box.y1)*fy)*width/960);
 const got=selectTarget(x,y,180,846,ALIGNED_BOXES); if(got===null){fallback++; assert.ok(fx!==.5||fy!==.5);}else assert.equal(got,box.key);alignedChecked++;
}
assert.equal(fallback,3); // three extreme edge projections safely fall back; no misroutes.
for(const width of [260,330,552,846])for(const lang of ['en','zh'])for(const b of ALIGNED_BOXES){
 const x=Math.round((b.x1+b.x2)*.5*width/960),y=Math.round((b.y1+b.y2)*.5*width/960);
 const r=await request('/v2/'+lang+'?'+x+','+y);assert.equal(r.status,302);assert.ok(!r.headers.get('Location').includes('tilemoor-aligned'));
 const expected={blog:'https://davidhlp.github.io/her-sunflower-smile/',rss:'https://davidhlp.github.io/her-sunflower-smile/feed.xml',lang:lang==='en'?'https://github.com/DavidHLP/DavidHLP/blob/main/README.zh-CN.md':'https://github.com/DavidHLP',artist:'https://www.pixiv.net/users/2345928',themis:'https://github.com/DavidHLP/Themis',resicache:'https://github.com/DavidHLP/ResiCache',ulticode:'https://github.com/DavidHLP/UltiCode',projects:'https://github.com/DavidHLP?tab=repositories'};assert.equal(r.headers.get('Location'),expected[b.key]);
}
assert.match((await request('/v2/en?1,1')).headers.get('Location'),/tilemoor-aligned-en\.svg$/);
assert.match((await request('/v2/zh')).headers.get('Location'),/tilemoor-aligned-zh\.svg$/);
console.log(alignedChecked+' aligned layout projections; '+fallback+' safe edge fallbacks, all centers direct');
