
import './style.css';

const $ = selector => document.querySelector(selector);

const desktop = $('#desktop');
const win = $('#app-window');
const content = $('#app-content');
const appName = $('#app-name');

$('#desktop-open').addEventListener('click', () => {
  desktop.classList.add('active');
  desktop.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
});

$('#desktop-close').addEventListener('click', closeDesktop);

function closeDesktop() {
  desktop.classList.remove('active');
  desktop.setAttribute('aria-hidden', 'true');
  win.classList.remove('open');
  document.body.style.overflow = '';
}

$('#app-close').addEventListener('click', () => {
  win.classList.remove('open');
});

const resumeUrl =
  'https://drive.google.com/file/d/1CwBIEa0J8m2Y8U1NwMcRcxFcGMm-_u8g/view?usp=sharing';

const apps = {
  about: ['ABOUT ME', `
    <h3>Curious by default. Engineer by choice.</h3>
    <p>Final-year Computer Science student focused on full-stack development, applied AI and intelligent systems.</p>
    <div class="app-row">CGPA · 8.49 / 10</div>
    <div class="app-row">Graduation · 2027</div>
    <div class="app-row">Location · India</div>
  `],

  projects: ['PROJECTS', `
    <h3>Selected builds</h3>
    <div class="app-row"><b>AgentCart</b><br>Explainable AI commerce · Python, FastAPI, React, Groq, SQLite, Docker</div>
    <div class="app-row"><b>Self-Healing Web Intelligence</b><br>Python, FastAPI, React, Bright Data, Groq</div>
    <div class="app-row"><b>CampusEdge</b><br>React, TypeScript, Vite, Supabase</div>
    <div class="app-row"><b>FinVoice-AI</b><br>Whisper base, pyttsx3, keyword routing and local knowledge base</div>
    <div class="app-row"><b>Student Dropout Risk Prediction</b><br>IBM Watsonx AutoAI, Streamlit and FastAPI</div>
    <p><a href="https://github.com/Satyanarayana001" target="_blank" rel="noreferrer">OPEN GITHUB ↗</a></p>
  `],

  experience: ['EXPERIENCE', `
    <h3>ASTRA Lab · IIT Madras</h3>
    <p>Research Intern · Forensics field-device project · Oct–Dec 2026</p>
    <p>Working on a field device intended to support police officers in forensic workflows. Associated repositories: ARTEMIS and LEAPP.</p>
    <div class="app-row"><b>Infosys Springboard 7.0</b><br>Python Developer Intern · Remote · Jul–Sep 2026</div>
    <div class="app-row"><b>VISWAM.AI × Meta · IIIT Hyderabad</b><br>Summer of AI program participant · Jun–Jul 2025</div>
    <div class="app-row"><b>Internshala</b><br>Student Partner · 2 months</div>
    <div class="app-row"><b>McKinsey Forward</b><br>Forward Learner · Professional development</div>
    <div class="app-row"><b>Research publication · JETNR · March 2026</b><br>Co-authored: A Comparative Study of Symmetric and Asymmetric Encryption Algorithms for Network Security.</div>
  `],

  terminal: ['TERMINAL', `
    <p>satya@portfolio:~$ help</p>
    <p>Available commands: <b>whoami</b>, <b>stack</b>, <b>projects</b>, <b>clear</b></p>
    <form id="term-form">
      <span style="color:#ccff00">satya@portfolio:~$ </span>
      <input id="term-input" aria-label="Terminal command" autocomplete="off" style="background:transparent;border:0;color:white;outline:0;width:60%">
    </form>
    <div id="term-output"></div>
  `],

  education: ['EDUCATION', `
    <h3>B.Tech · Computer Science & Engineering</h3>
    <p>Bonam Venkata Chalamayya Engineering College (BVCEC)</p>
    <p>Affiliated to JNTUK · Expected 2027</p>
    <div class="app-row">CGPA · 8.49 / 10</div>
  `],

  contact: ['CONTACT', `
    <h3>Let's build something.</h3>
    <p>Open to internships, entry-level engineering roles and collaborations.</p>
    <div class="app-row"><a href="mailto:veeravvenkatasatyanarayana.kotar@gmail.com">Email me ↗</a></div>
    <div class="app-row"><a href="https://github.com/Satyanarayana001" target="_blank" rel="noreferrer">GitHub ↗</a></div>
    <div class="app-row"><a href="https://www.linkedin.com/in/kotari-veera-venkata-satyanarayana-53b340292/" target="_blank" rel="noreferrer">LinkedIn ↗</a></div>
  `],

  resume: ['RESUME', `
    <h3>My Resume</h3>
    <p>View or download my latest resume.</p>
    <p><a href="${resumeUrl}" target="_blank" rel="noopener noreferrer">OPEN RESUME ↗</a></p>
  `],

  settings: ['SETTINGS', `
    <h3>System settings</h3>
    <p>Interface: Neon / Dark</p>
    <p>Motion: Respects your system reduced-motion preference.</p>
    <p>Sound: Off by default.</p>
    <button id="close-settings" style="background:#ccff00;color:#09090b;border:0;padding:9px 12px">RETURN TO SITE</button>
  `]
};

function openApp(key) {
  const app = apps[key];
  if (!app) return;

  appName.textContent = app[0];
  content.innerHTML = app[1];
  win.classList.add('open');

  if (key === 'terminal') {
    $('#term-form').addEventListener('submit', event => {
      event.preventDefault();

      const value = $('#term-input').value.trim().toLowerCase();
      const output = $('#term-output');

      const commands = {
        whoami: 'Satyanarayana — Full-Stack Developer and AI Explorer.',
        stack: 'Python · Java · React · FastAPI · Flask · SQL · Docker',
        projects: 'AgentCart · Self-Healing Web Intelligence · CampusEdge · FinVoice-AI · Student Dropout Risk Prediction'
      };

      if (value === 'clear') {
        output.innerHTML = '';
      } else {
        output.innerHTML += `
          <p>satya@portfolio:~$ ${escapeHTML(value)}</p>
          <p>${escapeHTML(commands[value] || 'Command not found. Try help.')}</p>
        `;
      }

      $('#term-input').value = '';
    });
  }

  if (key === 'settings') {
    $('#close-settings').addEventListener('click', closeDesktop);
  }
}

function escapeHTML(value) {
  return value.replace(/[&<>"']/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[character]);
}

document.querySelectorAll('[data-app]').forEach(button => {
  button.addEventListener('click', () => openApp(button.dataset.app));
});

$('#menu').addEventListener('click', () => {
  document.querySelector('.topbar nav').classList.toggle('show');
});

document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelector('.topbar nav').classList.remove('show');
  });
});
