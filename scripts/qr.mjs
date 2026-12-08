import QRCode from 'qrcode';

const [input, output = 'menu-qr.png'] = process.argv.slice(2);
const url = new URL(input);
if (url.protocol !== 'https:' || !url.hostname.includes('.') || url.username || url.password) {
  throw new Error('Une URL publique HTTPS sans identifiants est requise.');
}
const response = await fetch(url, { signal: AbortSignal.timeout(15000) });
if (!response.ok || !response.headers.get('content-type')?.includes('text/html')
  || !(await response.text()).includes('<title>Panda Crêpe')) {
  throw new Error('La page Panda Crêpe est introuvable à cette adresse.');
}
await QRCode.toFile(output, url.href, { width: 1024, margin: 4, errorCorrectionLevel: 'M' });
