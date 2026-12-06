/* ==========================================================================
   Main UI Controller — Navigation, Theme, Telemetry, Case Modals, Playbooks
   ========================================================================== */

(function () {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  /* ---------- Theme Toggle ---------- */
  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('vg_theme');
  if (savedTheme === 'dark' || savedTheme === 'light') {
    root.setAttribute('data-theme', savedTheme);
  }
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem('vg_theme', next);
    });
  }

  /* ---------- Mobile Menu & Scroll Progress ---------- */
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const primaryNav = document.getElementById('primaryNav');
  if (mobileBtn && primaryNav) {
    mobileBtn.addEventListener('click', () => {
      const isOpen = primaryNav.classList.toggle('open');
      mobileBtn.setAttribute('aria-expanded', String(isOpen));
    });
    primaryNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        primaryNav.classList.remove('open');
        mobileBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const scrollProgress = document.getElementById('scrollProgress');
  const navLinks = Array.from(document.querySelectorAll('.primary-nav a'));
  const sections = navLinks
    .map(a => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  window.addEventListener('scroll', () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
    if (scrollProgress) scrollProgress.style.width = `${pct}%`;

    const y = window.scrollY + 120;
    sections.forEach((sec, idx) => {
      const active = y >= sec.offsetTop && y < sec.offsetTop + sec.offsetHeight;
      navLinks[idx].classList.toggle('active', active);
    });
  }, { passive: true });

  /* ---------- Audience Perspective Switcher ---------- */
  const heroStatusText = document.getElementById('heroStatusText');
  const heroTitle = document.getElementById('heroTitle');
  const heroSubtitle = document.getElementById('heroSubtitle');
  const heroPrimaryCta = document.getElementById('heroPrimaryCta');
  const heroSecondaryCta = document.getElementById('heroSecondaryCta');
  const heroTertiaryCta = document.getElementById('heroTertiaryCta');
  const contactEyebrow = document.getElementById('contactEyebrow');
  const contactTitle = document.getElementById('contactTitle');
  const contactDesc = document.getElementById('contactDesc');
  const contactFormTitle = document.getElementById('contactFormTitle');
  const contactFormSub = document.getElementById('contactFormSub');
  const contactTopicSelect = document.getElementById('cTopic');

  function activateTelemetryTab(pillarKey) {
    document.querySelectorAll('.telemetry-tab').forEach(t => {
      const match = t.dataset.pillar === pillarKey;
      t.classList.toggle('active', match);
      t.setAttribute('aria-selected', String(match));
    });
    renderTelemetry(pillarKey);
  }

  function applyPerspective(key) {
    const p = data.perspectives[key];
    if (!p) return;
    if (heroStatusText) heroStatusText.innerHTML = p.status;
    if (heroTitle) heroTitle.innerHTML = p.title;
    if (heroSubtitle) heroSubtitle.innerHTML = p.subtitle;

    if (heroPrimaryCta && p.primaryCta) {
      heroPrimaryCta.textContent = p.primaryCta.text;
      heroPrimaryCta.setAttribute('href', p.primaryCta.href);
    }
    if (heroSecondaryCta && p.secondaryCta) {
      heroSecondaryCta.textContent = p.secondaryCta.text;
      heroSecondaryCta.setAttribute('href', p.secondaryCta.href);
    }
    if (heroTertiaryCta && p.tertiaryCta) {
      heroTertiaryCta.innerHTML = p.tertiaryCta.text;
      heroTertiaryCta.setAttribute('href', p.tertiaryCta.href);
    }

    if (p.defaultPillar) activateTelemetryTab(p.defaultPillar);

    if (contactEyebrow) contactEyebrow.innerHTML = p.contactEyebrow;
    if (contactTitle) contactTitle.innerHTML = p.contactTitle;
    if (contactDesc) contactDesc.innerHTML = p.contactDesc;
    if (contactFormTitle) contactFormTitle.textContent = p.contactFormTitle;
    if (contactFormSub) contactFormSub.textContent = p.contactFormSub;
    if (contactTopicSelect && p.defaultTopic) {
      contactTopicSelect.value = p.defaultTopic;
    }
  }

  document.querySelectorAll('.perspective-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.perspective-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      applyPerspective(btn.dataset.perspective);
    });
  });

  /* ---------- Hero Telemetry Console ---------- */
  const telemetryBody = document.getElementById('telemetryBody');
  function renderTelemetry(pillarKey) {
    const item = data.telemetry[pillarKey];
    if (!item || !telemetryBody) return;
    telemetryBody.innerHTML = `
      <h3 class="tel-headline">${item.headline}</h3>
      <p class="tel-desc">${item.desc}</p>
      <div class="tel-bars">
        ${item.bars.map(b => `
          <div class="tel-bar-row">
            <div class="tel-bar-label">
              <span>${b.label}</span>
              <strong>${b.val}</strong>
            </div>
            <div class="tel-bar-track">
              <div class="tel-bar-fill" style="width:${b.pct}%"></div>
            </div>
          </div>
        `).join('')}
      </div>
      <div class="tel-chips">
        ${item.chips.map(c => `<span>${c}</span>`).join('')}
      </div>
    `;
  }

  document.querySelectorAll('.telemetry-tab').forEach(tab => {
    tab.addEventListener('click', () => activateTelemetryTab(tab.dataset.pillar));
  });
  applyPerspective('recruiter');

  /* ---------- Case Studies Grid & Deep-Dive Modal ---------- */
  const caseGrid = document.getElementById('caseGrid');
  const modal = document.getElementById('caseModal');
  const modalContent = document.getElementById('modalContent');
  const modalClose = document.getElementById('modalClose');

  function renderCases(filter = 'all') {
    if (!caseGrid) return;
    const filtered = filter === 'all'
      ? data.caseStudies
      : data.caseStudies.filter(c => c.categories.includes(filter));

    caseGrid.innerHTML = filtered.map((c, idx) => `
      <article class="case-card">
        <div class="case-top">
          <div class="case-org-group">
            <span class="case-num">0${idx + 1}</span>
            <span class="case-org">${c.org}</span>
          </div>
          <span class="case-date">${c.date}</span>
        </div>
        <h3 class="case-title">${c.title}</h3>
        <p class="case-summary">${c.summary}</p>
        <div class="case-kpis">
          ${c.kpis.map((k, kIdx) => `
            <div class="case-kpi ${kIdx === 0 ? 'kpi-primary' : ''}">
              <strong>${k.value}</strong>
              <span>${k.label}</span>
            </div>
          `).join('')}
        </div>
        <div class="case-tags">
          ${c.tags.map(t => `<span>${t}</span>`).join('')}
        </div>
        <div class="case-footer">
          <button type="button" class="btn btn-outline btn-sm open-case-btn" data-case-id="${c.id}">
            <span>Open Full Case Study</span>
            <span class="btn-arrow" aria-hidden="true">&rarr;</span>
          </button>
        </div>
      </article>
    `).join('');

    caseGrid.querySelectorAll('.open-case-btn').forEach(btn => {
      btn.addEventListener('click', () => openCaseModal(btn.dataset.caseId));
    });
  }

  function openCaseModal(id) {
    const c = data.caseStudies.find(item => item.id === id);
    if (!c || !modal || !modalContent) return;
    const d = c.deepDive;
    modalContent.innerHTML = `
      <span class="section-eyebrow">${c.org} • ${c.role} • ${c.date}</span>
      <h2 id="modalTitle" style="font-family:var(--font-display); margin:4px 0 12px; font-size:1.6rem; line-height:1.28; letter-spacing:-0.01em;">${c.title}</h2>
      <p style="color:var(--text-muted); margin:0 0 16px; font-size:0.98rem; line-height:1.68;"><strong>Context &amp; Challenge:</strong> ${d.situation}</p>
      <div class="modal-grid">
        <div class="modal-box">
          <h4>Strategy &amp; Architecture</h4>
          <ul>${d.strategy.map(s => `<li>${s}</li>`).join('')}</ul>
        </div>
        <div class="modal-box">
          <h4>Execution &amp; Analytics</h4>
          <ul>${d.execution.map(e => `<li>${e}</li>`).join('')}</ul>
        </div>
      </div>
      <div class="modal-box" style="margin-top:14px;">
        <h4>Verified Outcomes</h4>
        <ul>${d.outcomes.map(o => `<li>${o}</li>`).join('')}</ul>
      </div>
      <div class="case-tags" style="margin-top:16px;">
        ${d.stack.map(s => `<span>${s}</span>`).join('')}
      </div>
    `;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeCaseModal() {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  if (modalClose) modalClose.addEventListener('click', closeCaseModal);
  if (modal) {
    modal.addEventListener('click', e => {
      if (e.target === modal) closeCaseModal();
    });
  }
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modal && !modal.hidden) closeCaseModal();
  });

  document.querySelectorAll('.filter-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      renderCases(pill.dataset.filter);
    });
  });
  renderCases('all');

  /* ---------- Advanced Playbooks Stage ---------- */
  const playbookStage = document.getElementById('playbookStage');
  function renderPlaybook(key) {
    const pb = data.playbooks[key];
    if (!pb || !playbookStage) return;
    playbookStage.innerHTML = `
      <div class="pb-header">
        <div>
          <h3>${pb.title}</h3>
          <p>${pb.desc}</p>
        </div>
        <div class="pb-northstar">
          <span>North Star Target</span>
          <strong>${pb.northStar}</strong>
        </div>
      </div>
      <div class="pb-columns">
        ${pb.columns.map(col => `
          <div class="pb-card">
            <span class="pb-card-num">${col.num}</span>
            <h4>${col.title}</h4>
            <ul>${col.items.map(i => `<li>${i}</li>`).join('')}</ul>
          </div>
        `).join('')}
      </div>
    `;
  }

  document.querySelectorAll('.playbook-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.playbook-tab').forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      renderPlaybook(tab.dataset.playbook);
    });
  });
  renderPlaybook('aarrr');

  /* ---------- MarTech Stack Grid ---------- */
  const stackGrid = document.getElementById('stackGrid');
  function renderStack(filter = 'all') {
    if (!stackGrid) return;
    const list = filter === 'all'
      ? data.martechStack
      : data.martechStack.filter(s => s.category === filter);

    stackGrid.innerHTML = list.map(s => `
      <article class="stack-card stack-cat-${s.category}">
        <div class="stack-top">
          <span class="stack-badge">${s.status}</span>
          <span class="stack-cat-dot" aria-hidden="true"></span>
        </div>
        <h3>${s.title}</h3>
        <p>${s.desc}</p>
        <div class="stack-tags">
          ${s.tags.map(t => `<span>${t}</span>`).join('')}
        </div>
      </article>
    `).join('');
  }

  document.querySelectorAll('.stack-filter').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.stack-filter').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderStack(btn.dataset.stack);
    });
  });
  renderStack('all');

  /* ---------- Copy Chips & Contact Brief Generator ---------- */
  document.querySelectorAll('.copy-chip').forEach(btn => {
    btn.addEventListener('click', async () => {
      const val = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(val);
        const old = btn.textContent;
        btn.textContent = 'Copied!';
        setTimeout(() => { btn.textContent = old; }, 1800);
      } catch {
        btn.textContent = val;
      }
    });
  });

  const contactForm = document.getElementById('contactForm');
  const copyBriefBtn = document.getElementById('copyBriefBtn');
  const contactFeedback = document.getElementById('contactFeedback');

  function buildBriefText() {
    const name = document.getElementById('cName').value.trim() || 'Hiring Partner';
    const org = document.getElementById('cOrg').value.trim() || 'Not specified';
    const topic = document.getElementById('cTopic').value;
    const msg = document.getElementById('cMsg').value.trim();
    return `Hi Vasundhara,\n\nName: ${name}\nOrganization: ${org}\nFocus: ${topic}\n\nDetails:\n${msg}\n`;
  }

  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      const topic = document.getElementById('cTopic').value;
      const body = encodeURIComponent(buildBriefText());
      const subject = encodeURIComponent(`[Portfolio Inquiry] ${topic}`);
      window.location.href = `mailto:gorevasundhara17@gmail.com?subject=${subject}&body=${body}`;
      if (contactFeedback) {
        contactFeedback.textContent = 'Opening your email client with the formatted brief...';
      }
    });
  }

  if (copyBriefBtn) {
    copyBriefBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(buildBriefText());
        contactFeedback.textContent = 'Formatted brief copied! You can paste it into email or LinkedIn.';
      } catch {
        contactFeedback.textContent = 'Please email gorevasundhara17@gmail.com directly.';
      }
      setTimeout(() => { contactFeedback.textContent = ''; }, 3000);
    });
  }

  /* ---------- Subtle Scroll Reveal Animation ---------- */
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const revealTargets = document.querySelectorAll('.section-head, .case-card, .lab-shell, .playbook-stage, .stack-card, .timeline-item, .cred-card, .cert-card');
    revealTargets.forEach(el => el.classList.add('reveal-item'));
    const io = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -32px 0px' });
    revealTargets.forEach(el => io.observe(el));
  }
})();
