/* ==========================================================================
   Digital Marketing Command Lab — Interactive Engines
   1. ROAS, CAC & LTV Simulator
   2. Statistical A/B Test Significance Engine (Two-Tailed Z-Test)
   3. Multi-Touch Attribution Model Explorer
   4. Enterprise UTM Campaign Builder & Governance QA
   ========================================================================== */

(function () {
  let activeCurrency = 'INR';

  function formatMoney(amount) {
    if (!isFinite(amount)) return '—';
    if (activeCurrency === 'INR') {
      return '₹' + Math.round(amount).toLocaleString('en-IN');
    }
    return '$' + Math.round(amount).toLocaleString('en-US');
  }

  /* ---------- 1. ROAS & CAC:LTV Simulator ---------- */
  const roasSpend = document.getElementById('roasSpend');
  const roasCpc = document.getElementById('roasCpc');
  const roasLpvCvr = document.getElementById('roasLpvCvr');
  const roasCloseRate = document.getElementById('roasCloseRate');
  const roasAov = document.getElementById('roasAov');

  function updateRoas() {
    if (!roasSpend) return;
    const spend = Number(roasSpend.value);
    const cpc = Number(roasCpc.value);
    const lpvCvr = Number(roasLpvCvr.value);
    const closeRate = Number(roasCloseRate.value);
    const aov = Number(roasAov.value);

    document.getElementById('roasSpendVal').textContent = formatMoney(spend);
    document.getElementById('roasCpcVal').textContent = formatMoney(cpc);
    document.getElementById('roasLpvCvrVal').textContent = lpvCvr.toFixed(1) + '%';
    document.getElementById('roasCloseRateVal').textContent = closeRate + '%';
    document.getElementById('roasAovVal').textContent = formatMoney(aov);

    const clicks = spend / cpc;
    const leads = clicks * (lpvCvr / 100);
    const customers = leads * (closeRate / 100);
    const cpl = leads > 0 ? spend / leads : 0;
    const cac = customers > 0 ? spend / customers : Infinity;
    const revenue = customers * aov;
    const roas = spend > 0 ? revenue / spend : 0;
    const ltvCac = isFinite(cac) && cac > 0 ? aov / cac : 0;

    document.getElementById('outClicks').textContent = Math.round(clicks).toLocaleString();
    document.getElementById('outLeads').textContent = Math.round(leads).toLocaleString();
    document.getElementById('outCustomers').textContent = customers >= 10 ? Math.round(customers).toLocaleString() : customers.toFixed(1);
    document.getElementById('outCpl').textContent = formatMoney(cpl);
    document.getElementById('outCac').textContent = isFinite(cac) ? formatMoney(cac) : '—';
    document.getElementById('outRoas').textContent = roas.toFixed(2) + 'x';

    const badge = document.getElementById('ltvCacBadge');
    badge.className = 'health-badge';
    if (ltvCac >= 3) {
      badge.textContent = `LTV:CAC = ${ltvCac.toFixed(1)} : 1 (Scalable)`;
    } else if (ltvCac >= 1.5) {
      badge.classList.add('warn');
      badge.textContent = `LTV:CAC = ${ltvCac.toFixed(1)} : 1 (Optimize CRO)`;
    } else {
      badge.classList.add('risk');
      badge.textContent = `LTV:CAC = ${ltvCac.toFixed(1)} : 1 (Negative Margin Risk)`;
    }

    const barsContainer = document.getElementById('roasFunnelBars');
    const maxVal = Math.max(clicks, 1);
    const rows = [
      { label: 'Ad Clicks', value: Math.round(clicks).toLocaleString(), pct: 100 },
      { label: 'Leads (MQLs)', value: Math.round(leads).toLocaleString(), pct: Math.max(4, (leads / maxVal) * 100) },
      { label: 'Customers', value: Math.round(customers).toLocaleString(), pct: Math.max(2, (customers / maxVal) * 100) }
    ];
    barsContainer.innerHTML = rows.map(r => `
      <div class="f-bar-row">
        <span>${r.label}</span>
        <div class="f-bar-track"><div class="f-bar-fill" style="width:${Math.min(100, r.pct)}%"></div></div>
        <span class="f-bar-val">${r.value}</span>
      </div>
    `).join('');

    const net = revenue - spend;
    document.getElementById('roasSummaryLine').innerHTML =
      `Projected Gross Revenue: <strong>${formatMoney(revenue)}</strong> &nbsp;|&nbsp; Net Contribution (pre-COGS): <strong>${net >= 0 ? '+' : '-'}${formatMoney(Math.abs(net))}</strong>`;
  }

  [roasSpend, roasCpc, roasLpvCvr, roasCloseRate, roasAov].forEach(el => {
    if (el) el.addEventListener('input', updateRoas);
  });

  document.querySelectorAll('.curr-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.curr-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCurrency = btn.dataset.currency;
      if (activeCurrency === 'USD') {
        roasSpend.min = 500; roasSpend.max = 25000; roasSpend.step = 250; roasSpend.value = 3000;
        roasCpc.min = 1; roasCpc.max = 25; roasCpc.step = 0.5; roasCpc.value = 2;
        roasAov.min = 50; roasAov.max = 5000; roasAov.step = 50; roasAov.value = 450;
      } else {
        roasSpend.min = 10000; roasSpend.max = 1000000; roasSpend.step = 5000; roasSpend.value = 150000;
        roasCpc.min = 2; roasCpc.max = 250; roasCpc.step = 1; roasCpc.value = 25;
        roasAov.min = 500; roasAov.max = 150000; roasAov.step = 500; roasAov.value = 18000;
      }
      updateRoas();
    });
  });

  /* ---------- 2. Statistical A/B Test Significance Engine ---------- */
  function erf(x) {
    const sign = x >= 0 ? 1 : -1;
    x = Math.abs(x);
    const a1 = 0.254829592, a2 = -0.284496736, a3 = 1.421413741;
    const a4 = -1.453152027, a5 = 1.061405429, p = 0.3275911;
    const t = 1 / (1 + p * x);
    const y = 1 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-x * x);
    return sign * y;
  }

  function normalCdf(z) {
    return 0.5 * (1 + erf(z / Math.SQRT2));
  }

  const abVisA = document.getElementById('abVisA');
  const abConvA = document.getElementById('abConvA');
  const abVisB = document.getElementById('abVisB');
  const abConvB = document.getElementById('abConvB');

  function updateAbTest() {
    if (!abVisA) return;
    const nA = Math.max(1, Number(abVisA.value) || 1);
    const cA = Math.min(nA, Math.max(0, Number(abConvA.value) || 0));
    const nB = Math.max(1, Number(abVisB.value) || 1);
    const cB = Math.min(nB, Math.max(0, Number(abConvB.value) || 0));

    const pA = cA / nA;
    const pB = cB / nB;
    document.getElementById('abRateA').textContent = (pA * 100).toFixed(2) + '%';
    document.getElementById('abRateB').textContent = (pB * 100).toFixed(2) + '%';

    const uplift = pA > 0 ? ((pB - pA) / pA) * 100 : 0;
    const pPool = (cA + cB) / (nA + nB);
    const se = Math.sqrt(pPool * (1 - pPool) * (1 / nA + 1 / nB));
    const z = se > 0 ? (pB - pA) / se : 0;
    const pVal = se > 0 ? 2 * (1 - normalCdf(Math.abs(z))) : 1;
    const conf = (1 - pVal) * 100;

    document.getElementById('abUplift').textContent = (uplift >= 0 ? '+' : '') + uplift.toFixed(1) + '%';
    document.getElementById('abZscore').textContent = z.toFixed(2);
    document.getElementById('abPvalue').textContent = pVal < 0.0001 ? '< 0.0001' : pVal.toFixed(4);
    document.getElementById('abConfidence').textContent = conf.toFixed(2) + '%';
    document.getElementById('abConfidenceBar').style.width = Math.min(100, Math.max(2, conf)) + '%';

    const card = document.getElementById('abVerdictCard');
    const pill = document.getElementById('abVerdictPill');
    const title = document.getElementById('abVerdictTitle');
    const desc = document.getElementById('abVerdictDesc');

    card.classList.remove('pending');
    if (conf >= 95 && pB > pA) {
      pill.textContent = '95%+ Statistically Significant';
      title.textContent = `Ship Variant B (+${uplift.toFixed(1)}% Relative Uplift)`;
      desc.textContent = `With ${conf.toFixed(1)}% confidence (p = ${pVal.toFixed(4)}), Challenger B reliably outperforms Control A.`;
    } else if (conf >= 95 && pB < pA) {
      pill.textContent = '95%+ Significant Regression';
      title.textContent = `Keep Control A (Variant B dropped ${uplift.toFixed(1)}%)`;
      desc.textContent = `With ${conf.toFixed(1)}% confidence, Variant B underperforms Control. Do not roll out.`;
    } else {
      card.classList.add('pending');
      pill.textContent = 'Below 95% Threshold — Inconclusive';
      title.textContent = 'Continue Collecting Sample Size';
      desc.textContent = `Current confidence is ${conf.toFixed(1)}%. Stopping early risks a false positive; gather more visitors before deciding.`;
    }
  }

  [abVisA, abConvA, abVisB, abConvB].forEach(el => {
    if (el) el.addEventListener('input', updateAbTest);
  });

  document.querySelectorAll('[data-ab-preset]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.dataset.abPreset === 'winner') {
        abVisA.value = 4200; abConvA.value = 147;
        abVisB.value = 4250; abConvB.value = 196;
      } else {
        abVisA.value = 850; abConvA.value = 31;
        abVisB.value = 860; abConvB.value = 36;
      }
      updateAbTest();
    });
  });

  /* ---------- 3. Multi-Touch Attribution Explorer ---------- */
  const attrModels = {
    first: {
      name: 'First-Touch Attribution',
      summary: 'Assigns 100% of revenue credit to the discovery touchpoint. Ideal when measuring pure top-of-funnel demand generation and SEO/PR reach.',
      takeaway: 'Highlights Organic SEO as the #1 pipeline originator — prevents cutting awareness budgets.',
      shares: [52, 26, 10, 12]
    },
    last: {
      name: 'Last-Touch Attribution',
      summary: 'Gives 100% credit to the final click before conversion. Useful for direct-response capture, but blinds teams to early nurture.',
      takeaway: 'Over-credits Branded Search &amp; Retargeting while starving SEO and Email Nurture.',
      shares: [14, 12, 24, 50]
    },
    linear: {
      name: 'Linear (Equal) Attribution',
      summary: 'Splits credit evenly across every touchpoint in the buyer journey. Balances awareness, education, and conversion.',
      takeaway: 'Shows LinkedIn ABM and Email Nurture play indispensable mid-funnel assisting roles.',
      shares: [25, 25, 25, 25]
    },
    decay: {
      name: 'Time-Decay Attribution',
      summary: 'Weights touchpoints progressively higher as the buyer gets closer to conversion.',
      takeaway: 'Great for short sales cycles where Email Nurture &amp; Retargeting close undecided leads.',
      shares: [12, 18, 30, 40]
    },
    position: {
      name: 'Position-Based (40 / 20 / 40 U-Shaped)',
      summary: 'Credits 40% to First Touch, 40% to Conversion Touch, and splits 20% across middle nurturing steps.',
      takeaway: 'Best balanced executive model: rewards both discovery (SEO/LinkedIn) and closing (Email/Search).',
      shares: [40, 15, 15, 30]
    }
  };

  const attrChannels = [
    { name: '1. Organic Search &amp; SEO Content', color: '#10B981' },
    { name: '2. LinkedIn Thought Leadership / ABM', color: '#38BDF8' },
    { name: '3. SFMC Email Nurture Sequence', color: '#A78BFA' },
    { name: '4. Branded Search &amp; Retargeting', color: '#FB7185' }
  ];

  function renderAttribution(modelKey) {
    const m = attrModels[modelKey];
    const barsEl = document.getElementById('attrBarsContainer');
    const insightEl = document.getElementById('attrInsightCard');
    if (!barsEl || !insightEl || !m) return;

    const cohortRevenue = 1000000;
    barsEl.innerHTML = m.shares.map((pct, i) => {
      const ch = attrChannels[i];
      const rev = (cohortRevenue * pct) / 100;
      return `
        <div class="attr-channel-row">
          <div class="attr-ch-head">
            <span>${ch.name}</span>
            <strong>${pct}% &nbsp;(₹${rev.toLocaleString('en-IN')})</strong>
          </div>
          <div class="attr-ch-track">
            <div class="attr-ch-fill" style="width:${pct}%; background:${ch.color}"></div>
          </div>
        </div>
      `;
    }).join('');

    insightEl.innerHTML = `
      <span class="section-eyebrow eyebrow-accent">${m.name}</span>
      <h4 style="margin:4px 0 10px; font-size:1.14rem; line-height:1.3;">Cohort Revenue: ₹10,00,000</h4>
      <p style="margin:0 0 14px; font-size:0.95rem; line-height:1.65; color:var(--text-light-muted);">${m.summary}</p>
      <div style="background:#0B1120; border:1px solid var(--dark-border); border-radius:10px; padding:14px; font-size:0.92rem; line-height:1.6;">
        <strong style="color:#34D399; display:block; margin-bottom:4px;">Budget Allocation Takeaway</strong>
        ${m.takeaway}
      </div>
    `;
  }

  document.querySelectorAll('.attr-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.attr-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderAttribution(btn.dataset.model);
    });
  });

  /* ---------- 4. Enterprise UTM Builder & Governance ---------- */
  const utmUrl = document.getElementById('utmUrl');
  const utmSource = document.getElementById('utmSource');
  const utmMedium = document.getElementById('utmMedium');
  const utmCampaign = document.getElementById('utmCampaign');
  const utmContent = document.getElementById('utmContent');
  const utmTerm = document.getElementById('utmTerm');

  function sanitizeUtm(str) {
    return (str || '')
      .trim()
      .toLowerCase()
      .replace(/[\s_]+/g, '-')
      .replace(/[^a-z0-9-]/g, '')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '');
  }

  function updateUtm() {
    if (!utmUrl) return;
    const rawValues = [utmSource.value, utmMedium.value, utmCampaign.value, utmContent.value, utmTerm.value];
    const hadDirtyInput = rawValues.some(v => /[A-Z\s_]/.test(v));

    const src = sanitizeUtm(utmSource.value);
    const med = sanitizeUtm(utmMedium.value);
    const cmp = sanitizeUtm(utmCampaign.value);
    const cnt = sanitizeUtm(utmContent.value);
    const trm = sanitizeUtm(utmTerm.value);

    const qaBadge = document.getElementById('utmQaBadge');
    let base = (utmUrl.value || '').trim();
    if (!/^https?:\/\//i.test(base)) base = 'https://' + base;

    try {
      const parsed = new URL(base);
      if (src) parsed.searchParams.set('utm_source', src);
      if (med) parsed.searchParams.set('utm_medium', med);
      if (cmp) parsed.searchParams.set('utm_campaign', cmp);
      if (cnt) parsed.searchParams.set('utm_content', cnt);
      if (trm) parsed.searchParams.set('utm_term', trm);
      document.getElementById('utmResultCode').textContent = parsed.toString();

      if (!src || !med || !cmp) {
        qaBadge.className = 'qa-badge warn';
        qaBadge.textContent = 'Missing Required UTM Params';
      } else if (hadDirtyInput) {
        qaBadge.className = 'qa-badge ok';
        qaBadge.textContent = 'Auto-Normalized to Lowercase/Hyphens';
      } else {
        qaBadge.className = 'qa-badge ok';
        qaBadge.textContent = 'Clean Governance Passed';
      }
    } catch {
      qaBadge.className = 'qa-badge warn';
      qaBadge.textContent = 'Enter a Valid Destination URL';
      document.getElementById('utmResultCode').textContent = 'Invalid base URL';
    }
  }

  [utmUrl, utmSource, utmMedium, utmCampaign, utmContent, utmTerm].forEach(el => {
    if (el) el.addEventListener('input', updateUtm);
  });

  document.querySelectorAll('[data-utm-preset]').forEach(btn => {
    btn.addEventListener('click', () => {
      const p = btn.dataset.utmPreset;
      if (p === 'linkedin') {
        utmSource.value = 'linkedin'; utmMedium.value = 'paid-social';
        utmCampaign.value = 'q4-enterprise-pipeline-abm'; utmContent.value = 'carousel-roi-benchmark-v2'; utmTerm.value = 'vp-marketing-saas';
      } else if (p === 'email') {
        utmSource.value = 'sfmc-newsletter'; utmMedium.value = 'email';
        utmCampaign.value = 'lifecycle-onboarding-drip'; utmContent.value = 'cta-book-audit-button'; utmTerm.value = 'mql-segment-a';
      } else {
        utmSource.value = 'google'; utmMedium.value = 'cpc';
        utmCampaign.value = 'search-high-intent-crm'; utmContent.value = 'rsa-headline-b'; utmTerm.value = 'b2b-marketing-analytics';
      }
      updateUtm();
    });
  });

  const copyUtmBtn = document.getElementById('copyUtmBtn');
  if (copyUtmBtn) {
    copyUtmBtn.addEventListener('click', async () => {
      const text = document.getElementById('utmResultCode').textContent;
      const fb = document.getElementById('utmCopyFeedback');
      try {
        await navigator.clipboard.writeText(text);
        fb.textContent = 'Copied to clipboard!';
      } catch {
        fb.textContent = 'Select & copy URL above.';
      }
      setTimeout(() => { fb.textContent = ''; }, 2400);
    });
  }

  /* ---------- Lab Tab Switching ---------- */
  document.querySelectorAll('.lab-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.lab;
      document.querySelectorAll('.lab-tab').forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      document.querySelectorAll('.lab-panel').forEach(p => {
        const match = p.id === `lab-${target}`;
        p.hidden = !match;
        p.classList.toggle('active', match);
      });
    });
  });

  // Initial Renders
  updateRoas();
  updateAbTest();
  renderAttribution('first');
  updateUtm();
})();
