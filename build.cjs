const fs = require('node:fs');
const read = path => fs.readFileSync(path, 'utf8');
const assets = {};
function include(folder, file) {
  assets[file] = fs.readFileSync('node_modules/' + folder + '/' + file).toString('base64');
}
const mp = '@mediapipe/face_mesh';
for (const name of fs.readdirSync('node_modules/' + mp)) {
  if (/^face_mesh.*\.(js|wasm|binarypb|data)$/.test(name)) include(mp, name);
}
include('fflate/umd','index.js');
include('three/build','three.core.min.js');
include('three/build','three.module.min.js');
const notices = ['MediaPipe Face Mesh © Google, Apache-2.0', read('web/Apache-2.0.txt'),
  'Three.js',read('node_modules/three/LICENSE'),'fflate',read('node_modules/fflate/LICENSE')].join('\n');
const html = read('web/index.html')
  .replace('/*STYLE*/', () => read('web/style.css'))
  .replace('/*ASSETS*/', () => 'const assets=' + JSON.stringify(assets) + ';')
  .replace('/*APP*/', () => read('web/app.js'))
  .replace('<!--LICENSES-->', () => notices.replaceAll('&','&amp;').replaceAll('<','&lt;'));
fs.mkdirSync('dist',{recursive:true});
fs.writeFileSync('dist/Face-Recon.html',html);
