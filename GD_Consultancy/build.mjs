
import {mkdirSync, readFileSync, writeFileSync} from 'node:fs';

const read = name => JSON.parse(readFileSync(new URL('src/' + name + '.json', import.meta.url)));
const courses = read('courses');
const colleges = read('colleges');

const origin = (process.env.SITE_ORIGIN || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL : 'http://localhost:8000')).replace(/\/$/, '');
const chat = 'https://wa.me/918985801219';
const aiApi = 'https://gd-consultancy-ai-agent.vercel.app/api/chat';

const escape = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const nav = [['/','Home'],['/about/','About'],['/services/','Services'],['/courses/','Courses'],['/colleges/','Colleges'],['/guides/','Guides']];
const paths = [];
const button = (path, text) => `<a class="button" href="${escape(path)}">${escape(text)}</a>`;
const enquiry = subject => '/contact/?course=' + encodeURIComponent(subject);
const heading = (label, title, description) => `<section class="intro"><div class="wrap"><p class="label">${label}</p><h1>${title}</h1><p>${description}</p></div></section>`;
const card = (title, description, url, action) => `<article><h3>${title}</h3><p>${description}</p>${url ? `<a class="text-link" href="${escape(url)}">${action}</a>` : ''}</article>`;
const section = (title, content) => `<section class="wrap section"><h2>${title}</h2>${content}</section>`;
const grid = cards => '<div class="grid">' + cards.join('') + '</div>';

function page(path, title, description, content) {
  paths.push(path);
  mkdirSync('dist' + path, {recursive:true});

  const canonical = origin + path;
  const structured = {'@context':'https://schema.org','@type':path==='/'?'WebSite':'WebPage',name:title,url:canonical,description};

  writeFileSync('dist' + path + 'index.html', `<!doctype html><html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="google-site-verification" content="IBMEI5Vn2b3k3VjlwIGI7S63Ssi-HtxGiVRli95dTco"><title>${escape(title)} | GD Consultancy</title><meta name="description" content="${escape(description)}"><link rel="canonical" href="${canonical}"><meta property="og:type" content="website"><meta property="og:title" content="${escape(title)} | GD Consultancy"><meta property="og:description" content="${escape(description)}"><meta property="og:url" content="${canonical}"><meta property="og:site_name" content="GD Consultancy"><meta name="theme-color" content="#141310"><link rel="stylesheet" href="/style.css"><script async src="https://www.googletagmanager.com/gtag/js?id=G-NZE8W425TE"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-NZE8W425TE');</script><script type="application/ld+json">${JSON.stringify(structured)}</script><script defer src="/site.js"></script></head><body>
<a class="skip" href="#main">Skip to content</a><header><svg class="brand-filter" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg"><defs><filter id="gd-header-ink" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 -9 5.2 0"/></filter></defs></svg><div class="wrap mast"><a class="brand" href="/"><img src="/assets/gd-logo.jpg" width="72" height="56" alt="GD Consultancy"> GD Consultancy</a><nav aria-label="Main navigation">${nav.map(([url,label])=>`<a href="${url}"${path===url?' aria-current="page"':''}>${label}</a>`).join('')}</nav>${button('/contact/','Let’s connect')}</div></header>
<main id="main">${content}</main>
<footer><div class="wrap foot"><div class="footer-brand"><strong>GD Consultancy</strong><p>College admissions guidance · Bengaluru and Chennai</p><a href="/contact/">Contact us</a><address class="contact-details"><a href="mailto:gdpublicationsofficial@gmail.com">gdpublicationsofficial@gmail.com</a><a href="${chat}">WhatsApp +91 89858 01219</a></address></div><div class="footer-privacy"><h2>Your enquiry and privacy</h2><p>The form prepares your enquiry in your browser. When you continue to WhatsApp, you can review the message before sending it.</p><a href="/privacy/">Read our privacy policy</a></div></div></footer>

<a class="chat" href="${chat}?text=Hi%20GD%20Consultancy%2C%20I%20have%20an%20admissions%20question." data-whatsapp><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M20.52 3.45A11.85 11.85 0 0 0 12.04 0C5.46 0 .11 5.35.11 11.93c0 2.1.55 4.15 1.59 5.95L0 24l6.3-1.65a11.94 11.94 0 0 0 5.73 1.46h.01c6.58 0 11.94-5.35 11.94-11.93 0-3.19-1.24-6.18-3.46-8.43ZM12.04 21.8a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.74.98 1-3.65-.24-.38a9.9 9.9 0 1 1 8.39 4.64Zm5.43-7.43c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.2.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.8-1.49-1.78-1.66-2.08-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.2.3 2.1 3.2 5.09 4.49.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z"/></svg> WhatsApp</a>

<!-- GD Consultancy native AI chat -->
<div id="gd-ai-widget">
  <section id="gd-ai-panel" aria-label="GD Consultancy AI Chat" aria-hidden="true" hidden>
    <div class="gd-ai-header">
      <div class="gd-ai-brand">
        <span class="gd-ai-logo" aria-hidden="true">✦</span>
        <div>
          <strong>GD Consultancy AI</strong>
          <span id="gd-ai-status">Admissions &amp; career guidance</span>
        </div>
      </div>
      <button id="gd-ai-close" type="button" aria-label="Close AI chat">×</button>
    </div>

    <div id="gd-ai-messages" role="log" aria-live="polite" aria-label="Chat messages">
      <div class="gd-ai-message assistant">
        <div class="gd-ai-bubble">నమస్కారం! Welcome to GD Consultancy. 👋<br><br>I'm your AI counselling assistant. I can help you explore courses, admissions and career options.<br><br>మీకు ఏ course గురించి guidance కావాలి?</div>
      </div>
    </div>

    <div id="gd-ai-error" role="alert" hidden></div>

    <form id="gd-ai-form">
      <label class="gd-ai-sr-only" for="gd-ai-input">Type your message</label>
      <textarea id="gd-ai-input" name="message" rows="1" maxlength="2000" placeholder="Ask in Telugu or English..." required></textarea>
      <button id="gd-ai-send" type="submit" aria-label="Send message">
        <svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
      </button>
    </form>
    <div class="gd-ai-footnote">AI guidance can help you explore options. Confirm admissions details with the college.</div>
  </section>

  <button id="gd-ai-launcher" type="button" aria-expanded="false" aria-controls="gd-ai-panel">
    <span aria-hidden="true">✦</span> Chat with GD AI
  </button>
</div>

<style>
#gd-ai-widget {
  --gd-ai-gold: #e8b86d;
  --gd-ai-ink: #171612;
  --gd-ai-paper: #fffdf8;
  position: fixed;
  right: 22px;
  bottom: 88px;
  z-index: 9999;
  font-family: Arial, Helvetica, sans-serif;
  color: #201e19;
}
#gd-ai-widget * { box-sizing: border-box; }
#gd-ai-launcher {
  display: flex;
  align-items: center;
  gap: 8px;
  border: 1px solid #d7aa61;
  border-radius: 30px;
  padding: 14px 20px;
  background: #171612;
  color: #fff;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 6px 25px #0003;
}
#gd-ai-launcher span { color: var(--gd-ai-gold); font-size: 19px; }
#gd-ai-launcher:hover { background: #30291d; }
#gd-ai-panel {
  position: absolute;
  right: 0;
  bottom: 64px;
  display: flex;
  flex-direction: column;
  width: min(390px, calc(100vw - 28px));
  height: min(600px, calc(100dvh - 155px));
  min-height: 360px;
  overflow: hidden;
  background: var(--gd-ai-paper);
  border: 1px solid #e4d9c6;
  border-radius: 18px;
  box-shadow: 0 15px 55px #0004;
}
#gd-ai-panel[hidden] { display: none !important; }
.gd-ai-header {
  flex: 0 0 72px;
  padding: 12px 15px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: var(--gd-ai-ink);
  color: white;
  border-bottom: 2px solid var(--gd-ai-gold);
}
.gd-ai-brand { display: flex; align-items: center; gap: 11px; min-width: 0; }
.gd-ai-logo {
  display: grid;
  place-items: center;
  width: 39px;
  height: 39px;
  border: 1px solid var(--gd-ai-gold);
  border-radius: 12px;
  color: var(--gd-ai-gold);
  font-size: 24px;
}
.gd-ai-header strong, .gd-ai-header span { display: block; }
.gd-ai-header strong { font-size: 15px; line-height: 1.4; }
.gd-ai-header #gd-ai-status { margin-top: 3px; color: #d6d0c5; font-size: 11px; }
#gd-ai-close {
  flex: 0 0 auto;
  width: 36px;
  height: 36px;
  border: 0;
  border-radius: 50%;
  background: #ffffff12;
  color: white;
  font-size: 27px;
  line-height: 1;
  cursor: pointer;
}
#gd-ai-messages {
  flex: 1 1 auto;
  min-height: 0;
  padding: 17px 12px;
  overflow-y: auto;
  overscroll-behavior: contain;
  background:
    radial-gradient(ellipse at top right, #f2e4c82b, transparent 65%),
    var(--gd-ai-paper);
}
.gd-ai-message { display: flex; margin: 0 0 13px; }
.gd-ai-message.user { justify-content: flex-end; }
.gd-ai-bubble {
  max-width: 88%;
  padding: 11px 13px;
  border-radius: 14px 14px 14px 4px;
  background: #f0ece4;
  color: #26231d;
  font-size: 13px;
  line-height: 1.6;
  overflow-wrap: anywhere;
  white-space: normal;
}
.gd-ai-message.user .gd-ai-bubble {
  border-radius: 14px 14px 4px 14px;
  background: #242119;
  color: white;
}
.gd-ai-bubble a { color: #81520b; font-weight: 700; text-decoration: underline; }
.gd-ai-message.user .gd-ai-bubble a { color: #f6d28f; }
.gd-ai-bubble p { margin: 0 0 9px; }
.gd-ai-bubble p:last-child { margin-bottom: 0; }
.gd-ai-bubble ul, .gd-ai-bubble ol { margin: 6px 0; padding-left: 20px; }
.gd-ai-bubble li { margin: 3px 0; }
.gd-ai-bubble strong { font-weight: 700; }
.gd-ai-typing { color: #6c665a; font-style: italic; }
#gd-ai-error {
  flex: 0 0 auto;
  margin: 0 12px 8px;
  padding: 9px 10px;
  border: 1px solid #e5b8a7;
  border-radius: 8px;
  background: #fff1eb;
  color: #8c301d;
  font-size: 12px;
  line-height: 1.5;
}
#gd-ai-error[hidden] { display: none; }
#gd-ai-form {
  flex: 0 0 auto;
  display: flex;
  align-items: flex-end;
  gap: 8px;
  padding: 10px;
  border-top: 1px solid #e8e0d2;
  background: #fff;
}
#gd-ai-input {
  flex: 1 1 auto;
  min-width: 0;
  max-height: 100px;
  resize: none;
  border: 1px solid #ddd4c5;
  border-radius: 12px;
  padding: 11px 12px;
  outline: none;
  background: #fffdf9;
  color: #211f1a;
  font: inherit;
  font-size: 13px;
  line-height: 1.45;
}
#gd-ai-input:focus { border-color: #b78943; box-shadow: 0 0 0 2px #e8b86d35; }
#gd-ai-send {
  flex: 0 0 42px;
  width: 42px;
  height: 42px;
  display: grid;
  place-items: center;
  border: 0;
  border-radius: 12px;
  background: #211f19;
  color: var(--gd-ai-gold);
  cursor: pointer;
}
#gd-ai-send:disabled { opacity: .5; cursor: wait; }
.gd-ai-footnote {
  flex: 0 0 auto;
  padding: 0 10px 9px;
  background: white;
  color: #777064;
  font-size: 10px;
  line-height: 1.4;
  text-align: center;
}
.gd-ai-sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0,0,0,0);
  white-space: nowrap;
  border: 0;
}
@media (max-width: 480px) {
  #gd-ai-widget { right: 12px; bottom: 78px; }
  #gd-ai-panel {
    width: calc(100vw - 24px);
    height: min(590px, calc(100dvh - 130px));
    bottom: 61px;
  }
  #gd-ai-launcher { padding: 12px 16px; font-size: 13px; }
}
@media (prefers-reduced-motion: reduce) {
  #gd-ai-widget *, #gd-ai-widget *::before, #gd-ai-widget *::after {
    scroll-behavior: auto !important;
    animation: none !important;
    transition: none !important;
  }
}
</style>

<script>
(() => {
  const launcher = document.getElementById('gd-ai-launcher');
  const panel = document.getElementById('gd-ai-panel');
  const close = document.getElementById('gd-ai-close');
  const form = document.getElementById('gd-ai-form');
  const input = document.getElementById('gd-ai-input');
  const send = document.getElementById('gd-ai-send');
  const messages = document.getElementById('gd-ai-messages');
  const status = document.getElementById('gd-ai-status');
  const errorBox = document.getElementById('gd-ai-error');

  // Keep this API URL pointed at your existing deployed AI backend.
  const apiUrl = '${aiApi}';

  // The backend expects conversation history with role "user" or "model".
  const history = [];
  let isSending = false;

  function setOpen(open) {
    panel.hidden = !open;
    panel.setAttribute('aria-hidden', String(!open));
    launcher.setAttribute('aria-expanded', String(open));
    if (open) input.focus();
    else launcher.focus();
  }

  function scrollToBottom() {
    messages.scrollTop = messages.scrollHeight;
  }

  function hideError() {
    errorBox.hidden = true;
    errorBox.textContent = '';
  }

  function showError(message) {
    errorBox.textContent = message;
    errorBox.hidden = false;
  }

  // Render a small safe subset of Markdown. Text is inserted as text,
  // not as raw HTML, so AI responses cannot inject executable markup.
  function appendInline(parent, text) {
    const pattern = /\\[([^\\]]+)\\]\\((https?:\\/\\/[^\\s)]+)\\)|(\\*\\*[^*]+\\*\\*)|\\*([^*]+)\\*/g;
    let last = 0;
    let match;

    while ((match = pattern.exec(text)) !== null) {
      if (match.index > last) {
        parent.appendChild(document.createTextNode(text.slice(last, match.index)));
      }

      if (match[1] && match[2]) {
        try {
          const url = new URL(match[2]);
          if (url.protocol === 'https:' || url.protocol === 'http:') {
            const link = document.createElement('a');
            link.href = url.href;
            link.textContent = match[1];
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            parent.appendChild(link);
          } else {
            parent.appendChild(document.createTextNode(match[0]));
          }
        } catch {
          parent.appendChild(document.createTextNode(match[0]));
        }
      } else if (match[3]) {
        const strong = document.createElement('strong');
        strong.textContent = match[3].slice(2, -2);
        parent.appendChild(strong);
      } else if (match[4]) {
        const italic = document.createElement('em');
        italic.textContent = match[4];
        parent.appendChild(italic);
      }

      last = pattern.lastIndex;
    }

    if (last < text.length) {
      parent.appendChild(document.createTextNode(text.slice(last)));
    }
  }

  function renderResponse(bubble, text) {
    const lines = String(text || '').split('\\n');
    let paragraph = [];

    function flushParagraph() {
      if (!paragraph.length) return;
      const p = document.createElement('p');
      appendInline(p, paragraph.join(' '));
      bubble.appendChild(p);
      paragraph = [];
    }

    for (const line of lines) {
      const trimmed = line.trim();

      if (!trimmed) {
        flushParagraph();
        continue;
      }

      const bullet = trimmed.match(/^[-*]\\s+(.+)$/);
      const numbered = trimmed.match(/^\\d+[.)]\\s+(.+)$/);

      if (bullet || numbered) {
        flushParagraph();
        const list = document.createElement('ul');
        const li = document.createElement('li');
        appendInline(li, (bullet || numbered)[1]);
        list.appendChild(li);

        const previous = bubble.lastElementChild;
        if (previous && previous.tagName === 'UL') previous.appendChild(li);
        else bubble.appendChild(list);
      } else {
        paragraph.push(trimmed);
      }
    }

    flushParagraph();
  }

  function addMessage(role, text, options = {}) {
    const row = document.createElement('div');
    row.className = 'gd-ai-message ' + (role === 'user' ? 'user' : 'assistant');

    const bubble = document.createElement('div');
    bubble.className = 'gd-ai-bubble';

    if (options.typing) {
      bubble.classList.add('gd-ai-typing');
      bubble.textContent = text;
      row.dataset.typing = 'true';
    } else if (role === 'user') {
      bubble.textContent = text;
    } else {
      renderResponse(bubble, text);
    }

    row.appendChild(bubble);
    messages.appendChild(row);
    scrollToBottom();
    return row;
  }

  function removeTyping() {
    const typing = messages.querySelector('[data-typing="true"]');
    if (typing) typing.remove();
  }

  launcher.addEventListener('click', () => {
    setOpen(panel.hidden);
  });

  close.addEventListener('click', () => setOpen(false));

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !panel.hidden) setOpen(false);
  });

  input.addEventListener('input', () => {
    input.style.height = 'auto';
    input.style.height = Math.min(input.scrollHeight, 100) + 'px';
  });

  input.addEventListener('keydown', event => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      form.requestSubmit();
    }
  });

  form.addEventListener('submit', async event => {
    event.preventDefault();

    const message = input.value.trim();
    if (!message || isSending) return;

    hideError();
    isSending = true;
    send.disabled = true;
    input.disabled = true;
    status.textContent = 'Thinking…';

    addMessage('user', message);
    input.value = '';
    input.style.height = 'auto';

    const updatedHistory = [...history, {role: 'user', text: message}];
    addMessage('assistant', 'Preparing your answer…', {typing: true});

    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          message,
          history: history
        })
      });

      let data;
      try {
        data = await response.json();
      } catch {
        throw new Error('The AI server returned an unexpected response. Please try again.');
      }

      if (!response.ok) {
        throw new Error(data.error || 'The AI service is temporarily unavailable. Please try again.');
      }

      if (typeof data.answer !== 'string' || !data.answer.trim()) {
        throw new Error(data.error || 'The AI returned an empty response. Please try again.');
      }

      removeTyping();
      addMessage('assistant', data.answer);

      history.push({role: 'user', text: message});
      history.push({role: 'model', text: data.answer});

      status.textContent = 'Admissions & career guidance';
    } catch (error) {
      removeTyping();

      const messageText = error && error.message ? error.message : '';
      const likelyCors = error instanceof TypeError;

      showError(
        likelyCors
          ? 'Could not connect to the AI service. The backend may need CORS permission for this website. Please try again later or contact us on WhatsApp.'
          : messageText || 'Something went wrong. Please try again or contact us on WhatsApp.'
      );

      status.textContent = 'Connection issue';
    } finally {
      isSending = false;
      send.disabled = false;
      input.disabled = false;
      input.focus();
      scrollToBottom();
    }
  });
})();
</script>

</body></html>`);
}

page('/', 'College Admissions Guidance in Bengaluru and Chennai', 'Explore college courses, compare admissions options, and send an enquiry to GD Consultancy.', `<section class="hero"><div class="wrap hero-grid"><div><p class="label">Bengaluru · Chennai</p><h1>Make your next<br>move <em>count.</em></h1><p>College admissions guidance for students and families choosing a course, comparing colleges, or preparing to apply.</p><div class="actions">${button('/courses/','Explore courses')}<a href="/colleges/">Browse colleges</a></div></div><aside><p class="label">Where are you in the process?</p><a href="/courses/"><strong>I’m choosing a course</strong><span>Compare degree and engineering paths</span></a><a href="/colleges/"><strong>I’m comparing colleges</strong><span>Build a shortlist and check costs</span></a><a href="/contact/"><strong>I have an admissions question</strong><span>Send an enquiry on WhatsApp</span></a></aside></div></section>` + section('Explore your next degree',grid([card('Undergraduate','BBA, BCA, B.Com, B.Sc. and BA.','/courses/#undergraduate','Browse undergraduate courses'),card('Engineering','Compare B.E. and B.Tech branches and what to check before applying.','/courses/engineering/','Explore engineering'),card('Postgraduate','MBA, MCA, M.Sc. and PGDM options.','/courses/#postgraduate','Browse postgraduate courses')])) + section('Prepare before you apply','<p>Compare the full cost, verify eligibility, and write down the questions you want each college to answer.</p>'+button('/guides/','Read the admissions guide')));

page('/about/','About GD Consultancy','Meet Giridhar and learn how GD Consultancy helps students explore college options.', `<section class="intro"><div class="wrap founder"><figure><img src="/assets/founder-360.webp" srcset="/assets/founder-360.webp 360w, /assets/founder-720.webp 720w, /assets/founder-1080.webp 1080w" sizes="(max-width: 360px) 90vw, (max-width: 750px) 320px, 360px" fetchpriority="high" width="1086" height="1448" alt="Giridhar Bandi seated at his desk"><figcaption>Giridhar Bandi · Founder &amp; CEO</figcaption></figure><div><p class="label">About GD Consultancy</p><h1>Meet Giridhar Bandi.</h1><p>Giridhar founded GD Consultancy to help students and families explore college options in Bengaluru and Chennai through referral-based admissions guidance.</p></div></div></section>`+section('What to bring to the conversation','<p>Tell us the courses and cities you are considering, your approximate annual tuition budget, and what you would like to clarify. If someone referred you, you can include their code.</p>'+button('/contact/','Send an enquiry')));

page('/services/','Admissions and Counselling Services','Explore course selection, college shortlisting, document preparation and scholarship questions.',heading('Admissions support','From course choice to application.','Explore the decisions and paperwork you may need to work through before applying.')+section('How we can help',grid([
  card('Degree admissions','Compare undergraduate options and course content.','/courses/#undergraduate','Explore undergraduate courses'),
  card('Engineering admissions','Understand the questions to ask about branches and admission routes.','/courses/engineering/','Read the engineering page'),
  card('MBA and postgraduate study','Compare specializations and check application prerequisites.','/courses/#postgraduate','Explore postgraduate courses'),
  card('Career and course guidance','Use your interests, preferred subjects and career goals to narrow your options.','/contact/','Ask about guidance'),
  card('Document preparation','Create a checklist of documents requested by each admissions office.','/guides/','See the checklist'),
  card('Scholarship questions','Ask about eligibility, application deadlines and renewal rules.','/guides/','Plan your questions')
])));

page('/courses/','Explore College Courses','Compare undergraduate degrees, engineering branches and postgraduate programs with dedicated course pages.',heading('Course directory','Which course fits you?','Browse by level and use each course page to prepare questions about eligibility, fees and what you’ll study.')+['Undergraduate','Engineering','Postgraduate'].map(group=>`<div id="${group.toLowerCase()}">`+section(group,grid(courses.filter(row=>row[3]===group).map(([slug,abbr,name,,description])=>card(abbr,escape(name+'. '+description),'/courses/'+slug+'/','Explore '+escape(abbr)))))+'</div>').join(''));

for(const [slug,abbr,name,group,description,compare] of courses) {
  page('/courses/'+slug+'/',abbr+' Admission Guidance',description,heading(group,escape(abbr+' admissions'),escape(name+'. '+description))+section('What to compare',`<p>${escape(compare)}</p><p>Check the official course page for current eligibility, duration, application deadlines and the full fee schedule.</p><div class="actions">${button(enquiry(abbr),'Ask about '+abbr)}<a href="/courses/">See all courses</a></div>`));
}

page('/colleges/','Bengaluru College Directory','Browse Bengaluru-area institutions to research and use a checklist to compare course fees and admissions requirements.',heading('College directory','Build your college shortlist.','Search the Bengaluru-area research list, then confirm the exact campus, programme and current fees directly with each institution.')+section('Bengaluru-area institutions',`<label for="search">Search by college name</label><input id="search" type="search" placeholder="Try PES or Alliance"><p id="match-count" role="status">${colleges.length} institutions</p><ul class="directory">${colleges.map(name=>`<li><span>${escape(name)}</span><a href="/contact/?college=${encodeURIComponent(name)}">Enquire<span class="sr-only"> about ${escape(name)}</span></a></li>`).join('')}</ul>`)+section('Looking at Chennai colleges?','<p>Include your preferred course and any institutions you’re considering in your enquiry.</p>'+button('/contact/?city=Chennai','Ask about Chennai options')));

page('/guides/','College Admissions Checklist for Students and Parents','Prepare for college admissions with practical questions about eligibility, total fees, campus facilities and scholarships.',heading('Admissions guide','Questions worth asking early.','Use this checklist before a campus visit or admissions call.')+section('Before you shortlist',`<div class="checklist">${['Verify eligibility and application deadlines','Ask for tuition, one-time fees and hostel costs in writing','Compare branch syllabuses and practical facilities','Check scholarship eligibility and renewal conditions','Confirm documents and refund terms with admissions'].map(s=>`<label><input type="checkbox"> ${s}</label>`).join('')}</div>`)+section('Questions families ask',`<details><summary>How do we compare the total cost?</summary><p>Ask for a year-by-year breakdown of tuition, registration, exams, accommodation and travel. Check whether any one-time charges are refundable.</p></details><details><summary>What should we look for on a campus visit?</summary><p>Visit the labs or classrooms used by your course and ask about projects, internships and the commute.</p></details><details><summary>Where do we confirm application requirements?</summary><p>Use the college’s official admissions notice. Confirm dates, documents and entrance requirements for the specific course and intake.</p></details>`));

page('/contact/','Contact GD Consultancy on WhatsApp','Prepare a college admissions enquiry with your course, city, budget and optional referral code.',heading('Contact','Let’s talk through your options.','Share the course or college you’re considering and what you’d like to clarify.')+section('Start an admissions enquiry',`<form id="enquiry" data-chat="${chat}"><div class="fields"><label>First name (optional)<input name="name" maxlength="60" autocomplete="given-name"></label><label>Course<select name="course" required><option value="">Select a course</option>${courses.map(([,name])=>`<option>${escape(name)}</option>`).join('')}<option>Undecided / other</option></select></label><label>Preferred city<select name="city"><option>Undecided</option><option>Bengaluru</option><option>Chennai</option></select></label><label>Annual tuition budget (optional)<select name="budget"><option value="">Select a range</option><option>Under ₹50,000</option><option>₹50,000–₹1 lakh</option><option>₹1–₹2 lakhs</option><option>₹2–₹3 lakhs</option><option>Above ₹3 lakhs</option></select></label><label>College (optional)<input name="college" maxlength="120"></label><label>Referral code (optional)<input name="referral" maxlength="40"></label></div><label>Your question<textarea name="question" maxlength="800" rows="4"></textarea></label><button class="button" type="submit">Continue to WhatsApp</button><p>You can review and send the draft in WhatsApp. <a href="/privacy/">How this form works</a></p></form><noscript><a href="${chat}">Open WhatsApp directly</a></noscript>`));

page('/privacy/','Enquiry Form Privacy','See how the GD Consultancy website prepares WhatsApp enquiries.',heading('Privacy','How the enquiry form works.','The contact form prepares a message in your browser. When you choose Continue to WhatsApp, it opens WhatsApp with the draft. You decide whether to send it.')+section('What to include','<p>Share only what is needed for your question. Course preferences and broad budget ranges are usually enough to start. WhatsApp handles messages sent through its service.</p>'));

writeFileSync('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+paths.map(path=>'<url><loc>'+origin+path+'</loc></url>').join('')+'</urlset>');
writeFileSync('dist/robots.txt','User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n');
