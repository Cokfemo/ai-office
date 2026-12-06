const fs=require('fs');
const el={style:{},setAttribute:function(){},appendChild:function(){},addEventListener:function(){},querySelectorAll:function(){return [];},classList:{add:function(){},remove:function(){}},firstChild:null,children:[],insertBefore:function(){},removeChild:function(){}};
const doc={documentElement:{getAttribute:function(){return 'en';},setAttribute:function(){},lang:'en'},body:el,head:el,createElement:function(){return el;},querySelectorAll:function(){return [];},addEventListener:function(){},readyState:'complete',getElementById:function(){return null;}};
const win={document:doc,navigator:{language:'en',languages:['en']},localStorage:{getItem:function(){return null;},setItem:function(){}},addEventListener:function(){},location:{search:'',href:''},setTimeout:setTimeout,console:console};
const src=fs.readFileSync('/downloads/w/aio/build/i18n.js','utf8');
try{ new Function('window','document','navigator','localStorage','location','setTimeout','console',src)(win,doc,win.navigator,win.localStorage,win.location,setTimeout,console); }
catch(e){ console.log('ERR',String(e).slice(0,200)); }
const D=win.__bzI18N.D;
for(const l of ['ar','es','fr','zh','ko','hi','ru']) console.log(l,Object.keys(D[l]).length);
console.log('es Continue with Pi ->',D.es['Continue with Pi']);
console.log('es Wrong email ->',D.es['Wrong email or password.']);
console.log('hi Public profile ->',D.hi['Public profile']);
console.log('ko Too many ->',D.ko['Too many tries. Wait a few minutes and try again.']);
