"use strict";
const fs=require("node:fs"),path=require("node:path");
const out=path.resolve(__dirname,"dist");
const read=f=>fs.readFileSync(path.join(__dirname,f),"utf8");
const en=require("./build-en.js");
const de=read("index.html");
const body=h=>h.split("<body>")[1].split("</body>")[0];
const ui=(page,button)=>body(page).replace("</nav>",'</nav><button id="language" type="button">'+button+'</button>');
const source=["rules","diet","atlas","snapshot-08","knowledge","app"].map(f=>read(f+".js")).join("\n");
const head=de.split("<body>")[0].replace(/  <script src=.*\n/g,"")
  .replace("script-src 'self'; style-src 'self';","script-src 'unsafe-inline'; style-src 'unsafe-inline';")
  .replace('<link rel="stylesheet" href="styles.css">',()=>"<style>"+read("styles.css")+"</style>");
fs.mkdirSync(out,{recursive:true});
for(const initial of ["de","en"]){
 const script=`
 (function(){
   "use strict";
   let lang="${initial}";
   window.switchLanguage=previous=>{
     lang=lang==="en"?"de":"en";
     start(previous);
   };
   function start(previous){
     document.documentElement.lang=lang;
     document.body.classList.remove("loaded");
     document.title=lang==="en"?"Nutrigen Local – 23andMe report":"Nutrigen Lokal – 23andMe-Auswertung";
     if(lang==="en"){
       document.body.innerHTML=${JSON.stringify(ui(en.page,"Deutsch"))};
       ${en.code}
     }else{
       document.body.innerHTML=${JSON.stringify(ui(de,"English"))};
       ${source}
     }
     window.startNutrigen(previous);
   }
   document.addEventListener("DOMContentLoaded",()=>start(null),{once:true});
 })();`;
 new Function(script);
 const html=head.replace('lang="de"','lang="'+initial+'"')+"<body><script>"+script+"</script></body></html>";
 fs.writeFileSync(path.join(out,initial==="de"?"nutrigen-local.html":"nutrigen-local-en.html"),html);
}
