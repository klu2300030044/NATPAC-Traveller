const read = (key, fallback) => { try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch { return fallback; } };
export const getStore = (key, fallback) => read(key, fallback);
export const setStore = (key, value) => localStorage.setItem(key, JSON.stringify(value));
export const removeStore = key => localStorage.removeItem(key);
export const uid = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2,7)}`;
export const seedDemo = () => {
 if (!localStorage.getItem('natpac_users')) setStore('natpac_users',[{name:'Alex Morgan',email:'demo@natpac.travel',password:'Travel123!',preferences:['Nature','Food'],joined:new Date().toISOString()}]);
 if (!localStorage.getItem('natpac_trips')) setStore('natpac_trips',[
  {id:'trip-demo-1',from:'Bengaluru',to:'Coorg',date:new Date(Date.now()+86400000*12).toISOString().slice(0,10),type:'Nature',notes:'A relaxed long weekend',status:'Upcoming',progress:0},
  {id:'trip-demo-2',from:'Hyderabad',to:'Goa',date:new Date(Date.now()-86400000*18).toISOString().slice(0,10),type:'Beach',notes:'Coastal escape',status:'Completed',progress:100}
 ]);
 if (!localStorage.getItem('natpac_favourites')) setStore('natpac_favourites',['manali','kerala']);
 if (!localStorage.getItem('natpac_points')) setStore('natpac_points',420);
 if (!localStorage.getItem('natpac_notifications')) setStore('natpac_notifications',[
  {id:'n1',title:'Your next escape is getting closer',body:'Your Coorg trip is coming up soon.',read:false,date:new Date().toISOString()},
  {id:'n2',title:'Explorer badge unlocked',body:'You saved your second destination.',read:true,date:new Date().toISOString()}
 ]);
};
