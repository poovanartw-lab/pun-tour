// PUN TOUR: OneSignal push + app offline cache in one service worker (scope /pun-tour/)
importScripts("https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js");
importScripts("sw.js");
// ตัวเลขแดงบนไอคอนแอป: เพิ่มทีละ 1 ทุกครั้งที่มีแจ้งเตือนเข้า (แอปจะตั้งค่าใหม่ให้ตรงเมื่อเปิด)
self.addEventListener("push",e=>{e.waitUntil((async()=>{try{
  const c=await caches.open("pun-badge");const r=await c.match("n");let n=r?parseInt(await r.text(),10)||0:0;n++;
  await c.put("n",new Response(String(n)));if(self.navigator.setAppBadge)await self.navigator.setAppBadge(n);
}catch(x){}})())});
