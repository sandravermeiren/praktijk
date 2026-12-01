const html = `<!doctype html>
<html lang="nl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Sandra Vermeiren | Binnenkort meer</title>
<meta name="description" content="De nieuwe website van Sandra Vermeiren, coach in Beerse, is in de maak. Binnenkort meer.">
<meta property="og:title" content="Sandra Vermeiren | Binnenkort meer">
<meta property="og:description" content="De nieuwe website van Sandra Vermeiren, coach in Beerse, is in de maak.">
<meta property="og:image" content="https://sandravermeiren.be/img/og.jpg">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" href="/fonts/almendra.woff2" as="font" type="font/woff2" crossorigin>
<style>
@font-face{font-family:'Almendra';font-style:normal;font-weight:400;font-display:swap;src:url(/fonts/almendra.woff2) format('woff2')}
*{box-sizing:border-box}
html,body{margin:0;min-height:100%}
body{min-height:100vh;display:flex;align-items:center;justify-content:center;padding:1.5rem;background:#ead9bd;color:#2f1d10;font-family:'Almendra',Georgia,serif;font-size:1.15rem;line-height:1.7;text-align:center}
main{width:min(560px,100%);background:#fffaf0;border:1px solid #c9a98a;border-radius:18px;padding:2.4rem clamp(1.4rem,5vw,2.6rem);box-shadow:0 14px 40px rgba(47,29,16,.18)}
img{display:block;width:150px;height:150px;object-fit:cover;border-radius:50%;margin:0 auto 1.4rem;border:1px solid #c9a98a}
h1{margin:0 0 .3rem;font-weight:400;font-size:clamp(1.7rem,6vw,2.3rem);letter-spacing:.08em;text-transform:uppercase}
.orn{width:70px;height:2px;background:#c99a2e;margin:1rem auto 1.3rem}
p{margin:0 0 1rem}
.soon{font-size:1.5rem;color:#62442c}
a{color:#2f1d10;font-weight:700}
</style>
</head>
<body>
<main>
<img src="/img/logo.jpg" alt="Logo van Sandra Vermeiren, coach in Beerse: een hart met spiraal, omringd door bloemen en veren" width="150" height="150">
<h1>Sandra Vermeiren</h1>
<div class="orn" aria-hidden="true"></div>
<p class="soon">Binnenkort meer</p>
<p>Mijn nieuwe website is in de maak. Hier vind je binnenkort alles over mijn praktijk voor coaching en traumawerk.</p>
<p><a href="mailto:sandra@sandravermeiren.be">sandra@sandravermeiren.be</a></p>
</main>
</body>
</html>`;

module.exports = (req, res) => {
  res.statusCode = 503;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Retry-After', '86400');
  res.setHeader('Cache-Control', 'no-store');
  res.end(req.method === 'HEAD' ? '' : html);
};
