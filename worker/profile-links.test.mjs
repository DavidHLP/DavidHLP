import assert from "node:assert/strict";
import worker,{BOXES,selectTarget,widthRange} from "./profile-links.mjs";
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
