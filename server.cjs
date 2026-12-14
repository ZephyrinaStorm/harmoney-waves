const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const port = Number(process.env.SERVER_PORT || process.env.PORT || 3000);
const files = {'/':'index.html','/index.html':'index.html','/src.js':'src.js','/style.css':'style.css','/icon.svg':'icon.svg','/manifest.webmanifest':'manifest.webmanifest','/sw.js':'sw.js'};
const types = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.webmanifest':'application/manifest+json'};
http.createServer((req,res)=>{
  if (!['GET','HEAD'].includes(req.method)) {res.writeHead(405,{Allow:'GET, HEAD'});return res.end();}
  const file = Object.hasOwn(files,req.url.split('?')[0]) ? files[req.url.split('?')[0]] : null;
  if (!file) {res.writeHead(404);return res.end('Not found');}
  fs.readFile(path.join(__dirname,file),(err,data)=>{
    if(err){res.writeHead(500);return res.end('File unavailable');}
    res.writeHead(200,{'Content-Type':types[path.extname(file)],'Content-Length':data.length,'Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'});
    res.end(req.method==='HEAD'?undefined:data);
  });
}).listen(port,'0.0.0.0',()=>console.log(`Harmony Waves listening on 0.0.0.0:${port}`));
