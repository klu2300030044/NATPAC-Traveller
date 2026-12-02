import fs from 'node:fs';
import path from 'node:path';
const file = path.join(process.cwd(),'server','data','db.json');
const initial = {users:[],trips:[],favorites:[],notifications:[],activities:[],points:[]};
export function read(){ if(!fs.existsSync(file)){fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,JSON.stringify(initial,null,2));} return JSON.parse(fs.readFileSync(file,'utf8')); }
export function write(data){fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,JSON.stringify(data,null,2));}
