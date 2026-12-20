const http = require('node:http');
const fs = require('node:fs');
const page = fs.readFileSync('dist/Face-Recon.html');
http.createServer((req,res) => {
  if (!['GET','HEAD'].includes(req.method) || !['/','/Face-Recon.html'].includes(req.url)) {
    res.writeHead(404).end();
    return;
  }
  res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Content-Length':page.length,
    'Permissions-Policy':'camera=(self), microphone=()', 'X-Frame-Options':'DENY',
    'X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'});
  res.end(page);
}).listen(3076,'127.0.0.1',()=>console.log('Face Recon on http://127.0.0.1:3076'));
