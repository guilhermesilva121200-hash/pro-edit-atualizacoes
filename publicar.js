/* Monta uma atualização do Pro Edit.
   node publicar.js <pasta do painel> <versão> "novidade 1" "novidade 2" ...
   Gera pacotes/pro-edit-<versão>.gz e versao.json nesta pasta. Depois é só enviar (commit + push).
   O motor (FFmpeg e transcrição), as músicas, os objetos e o recorte não entram: esses vêm só no instalador. */
'use strict';
var fs = require('fs'), P = require('path'), zlib = require('zlib'), crypto = require('crypto');
var dir = process.argv[2], v = process.argv[3], nov = process.argv.slice(4), FORA = /^(motor|musicas|objetos|recorte)$/;
if (!dir || !/^\d+(\.\d+){1,3}$/.test(v || '') || !nov.length) { console.error('uso: node publicar.js <pasta do painel> <versão, ex. 1.2> "novidade" ...'); process.exit(1); }
var arq = {}, n = 0;
(function anda(d, r) { fs.readdirSync(d).sort().forEach(function (x) { if (/^\./.test(x) || /\.(novo|part|bak|map)$/.test(x) || (!r && FORA.test(x)) || x === 'PPEditorial-Bold.otf') return; var p = P.join(d, x), k = r + x; if (fs.statSync(p).isDirectory()) return anda(p, k + '/'); arq[k] = fs.readFileSync(p).toString('base64'); n++; }); })(dir, '');
arq['versao.txt'] = Buffer.from(v + '\n').toString('base64');
['index.html', 'js/main.js', 'js/atualiza.js', 'css/style.css', 'host/host.jsx', 'CSXS/manifest.xml'].forEach(function (k) { if (!arq[k]) throw new Error('falta ' + k); });
if (/@USUARIO@/.test(Buffer.from(arq['js/atualiza.js'], 'base64').toString())) throw new Error('js/atualiza.js ainda sem o endereço do repositório');
var vj = P.join(__dirname, 'versao.json'), velha = null; try { velha = JSON.parse(fs.readFileSync(vj, 'utf8')); } catch (e) {}
function maior(a, b) { a = a.split('.'); b = b.split('.'); for (var i = 0; i < 4; i++) { var d = (+a[i] || 0) - (+b[i] || 0); if (d) return d > 0; } return false; }
if (velha && !maior(v, velha.versao)) throw new Error('a versão ' + v + ' precisa ser maior que a publicada (' + velha.versao + ')');
var gz = zlib.gzipSync(Buffer.from(JSON.stringify({ versao: v, arquivos: arq })), { level: 9 }), nome = 'pacotes/pro-edit-' + v + '.gz';
fs.mkdirSync(P.join(__dirname, 'pacotes'), { recursive: true }); fs.writeFileSync(P.join(__dirname, nome), gz);
fs.writeFileSync(vj, JSON.stringify({ versao: v, data: new Date().toISOString().slice(0, 10), novidades: nov, pacote: nome, sha256: crypto.createHash('sha256').update(gz).digest('hex'), tamanho: gz.length }, null, 1) + '\n');
console.log(n + ' arquivos, ' + (gz.length / 1048576).toFixed(1) + ' MB, versão ' + v);
