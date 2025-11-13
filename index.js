const http = require('http');
const port = 2000;

function renderPage(title, heading, content = '') {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>${title}</title>
  <style>
    /* Base reset */
    * { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      font-family: Inter, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;
      background: linear-gradient(180deg, #0f172a 0%, #071029 100%);
      color: #e6eef8;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
    }

    .card {
      width: 100%;
      max-width: 880px;
      background: linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.02));
      border: 1px solid rgba(255,255,255,0.06);
      border-radius: 12px;
      box-shadow: 0 8px 30px rgba(2,6,23,0.6);
      padding: 28px;
      backdrop-filter: blur(6px);
    }

    header {
      display: flex;
      align-items: center;
      gap: 16px;
      margin-bottom: 18px;
    }

    .logo {
      width: 48px;
      height: 48px;
      border-radius: 10px;
      background: linear-gradient(135deg,#7c3aed,#06b6d4);
      display:inline-grid;
      place-items:center;
      font-weight:700;
      color:white;
      font-family: monospace;
    }

    h1 {
      font-size: 20px;
      letter-spacing: -0.2px;
    }

    nav {
      margin-top: 14px;
      display:flex;
      gap: 12px;
      flex-wrap:wrap;
    }

    a.nav {
      color: #9fb7d9;
      text-decoration: none;
      padding: 8px 12px;
      border-radius: 8px;
      transition: all .12s ease;
      font-size: 14px;
      background: transparent;
    }

    a.nav:hover {
      background: rgba(255,255,255,0.03);
      color: #fff;
      transform: translateY(-2px);
    }

    .content {
      margin-top: 18px;
      padding: 18px;
      border-radius: 8px;
      background: linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01));
      border: 1px solid rgba(255,255,255,0.02);
    }

    .muted { color: #9fb7d9; font-size: 13px; }

    footer {
      margin-top: 18px;
      display:flex;
      justify-content:space-between;
      align-items:center;
      gap:12px;
      color: #9fb7d9;
      font-size: 13px;
    }

    @media (max-width:560px) {
      .card { padding: 18px; }
      header { gap:10px; }
      h1 { font-size:18px }
      .logo { width:40px; height:40px; font-size:14px; }
    }
  </style>
</head>
<body>
  <main class="card" role="main">
    <header>
      <div class="logo">YS</div>
      <div>
        <h1>${heading}</h1>
        <div class="muted">${title}</div>
      </div>
    </header>

    <nav aria-label="main navigation">
      <a class="nav" href="/">Home</a>
      <a class="nav" href="/about">About</a>
      <a class="nav" href="/contact">Contact</a>
    </nav>

    <section class="content">
      ${content}
    </section>

    <footer>
      <div>Server Port ${port}</div>
    </footer>
  </main>
</body>
</html>`;
}

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'text/html; charset=utf-8');

  if (req.url === '/') {
    res.write(renderPage('Home', 'Welcome to the Home Page', '<p class="muted">This is the homepage — simple, fast, and styled.</p>'));
  } else if (req.url === '/about') {
    res.write(renderPage('About', 'About Us', `<p class="muted">We are a sample Node.js server demonstrating simple routing with styled HTML. No frameworks required.</p>
      <ul class="muted">
        <li>Static routing with <code>http.createServer</code></li>
        <li>Lightweight CSS for responsive view</li>
      </ul>`));
  } else if (req.url === '/contact') {
    res.write(renderPage('Contact', 'Contact Us', `<p class="muted">Email: <a href="mailto:bishtyash069@gmail.com">bishtyash069@gmail.com</a></p>
      <p class="muted">Phone: +91 88606 43975</p>`));
  } else {
    res.statusCode = 404;
    res.write(renderPage('404 Not Found', '404 — Page Not Found', '<p class="muted">Sorry, the page you requested does not exist.</p>'));
  }

  res.end();
});

server.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
