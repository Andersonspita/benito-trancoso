/* ==========================================================================
   BENiTO Café & Restaurante — Trancoso, BA
   Bilíngue PT | EN + Cardápio em Abas Enxutas + Bottom Sheet de Reserva
   ========================================================================== */

(() => {
  const WHATSAPP_NUMBER = '5573999003012';
  let currentLang = 'pt';
  let currentTab = 'mains';
  let selectedShift = 'Jantar · 20h00';
  let selectedGuests = '2 Pessoas';

  const MENU = {
    mains: [
      {
        ptName: 'Tagliatelle com Ragu de Ossobuco',
        enName: 'Ossobuco Ragu Tagliatelle',
        price: 'R$ 87',
        ptDesc: 'Massa fresca artesanal envolta em ragu cozido lentamente, lascas de parmesão e tomilho.',
        enDesc: 'Fresh handmade tagliatelle tossed in slow-braised ossobuco ragu, shaved parmesan, and thyme.',
      },
      {
        ptName: 'Risoto de Camarão da Costa',
        enName: 'Coastal Shrimp Risotto',
        price: 'R$ 165',
        ptDesc: 'Arroz arbóreo cremoso no bisque artesanal, camarões grelhados e raspas de limão-siciliano.',
        enDesc: 'Creamy arborio rice in house bisque with seared coastal prawns and Sicilian lemon zest.',
      },
      {
        ptName: 'Peixe do Dia na Chapa & Purê Rústico',
        enName: 'Catch of the Day & Rustic Purée',
        price: 'R$ 118',
        ptDesc: 'Pescado fresco do litoral sul baiano, manteiga cítrica e legumes tostados da estação.',
        enDesc: 'Fresh local Bahian fish seared with citrus herb butter and roasted seasonal vegetables.',
      },
      {
        ptName: 'Sanduíche na Focaccia da Casa',
        enName: 'House Focaccia Sandwich',
        price: 'R$ 54',
        ptDesc: 'Focaccia artesanal de alecrim, presunto curado, queijo cremoso, rúcula e tomate fresco.',
        enDesc: 'Warm rosemary focaccia baked in-house with cured ham, creamy cheese, arugula, and tomato.',
      },
    ],
    starters: [
      {
        ptName: 'Burrata Assada com Tomate Confit & Pesto',
        enName: 'Roasted Burrata with Confit Tomatoes & Pesto',
        price: 'R$ 89',
        ptDesc: 'Burrata cremosa assada no ponto, tomates-cereja confitados, pesto fresco e pão da casa.',
        enDesc: 'Warm roasted creamy burrata, blistered confit cherry tomatoes, basil pesto, and artisan bread.',
      },
      {
        ptName: 'Croquetes Artesanais da Casa (4 un.)',
        enName: 'House Artisan Croquettes (4 pcs)',
        price: 'R$ 48',
        ptDesc: 'Crocantes por fora e cremosos por dentro, servidos com aioli temperado de ervas.',
        enDesc: 'Crisp outside and creamy inside, finished with seasoned herb aioli.',
      },
      {
        ptName: 'Cesta de Baguetes & Focaccia Quente',
        enName: 'Warm House Baguettes & Focaccia',
        price: 'R$ 32',
        ptDesc: 'Pães de fermentação natural assados diariamente no BENiTO com azeite e manteiga.',
        enDesc: 'Naturally leavened breads baked daily at BENiTO with extra-virgin olive oil and butter.',
      },
    ],
    cafe: [
      {
        ptName: 'Choux Cream Artesanal',
        enName: 'Artisan Choux Cream',
        price: 'R$ 25',
        ptDesc: 'Massa craquelin crocante recheada na hora com creme de baunilha natural e flor comestível.',
        enDesc: 'Crisp choux craquelin filled to order with vanilla-bean cream and an edible blossom.',
      },
      {
        ptName: 'Espresso Especial da Bahia',
        enName: 'Bahian Specialty Espresso',
        price: 'R$ 14',
        ptDesc: 'Grãos selecionados de torra fresca, disponível quente ou iced coffee para a tarde.',
        enDesc: 'Freshly roasted Brazilian specialty beans, served hot or over ice.',
      },
      {
        ptName: 'Cappuccino Cremoso / Coado V60',
        enName: 'Velvet Cappuccino / V60 Pour-Over',
        price: 'R$ 19',
        ptDesc: 'Extração limpa para acompanhar o pão quente da casa entre a praia e o jantar.',
        enDesc: 'Clean, aromatic brew paired with our afternoon house bakery.',
      },
    ],
    drinks: [
      {
        ptName: 'Vinho Branco ou Rosé em Taça',
        enName: 'Chilled White or Rosé by the Glass',
        price: 'R$ 44',
        ptDesc: 'Rótulos frescos escolhidos para o clima de Trancoso (também disponível em garrafa).',
        enDesc: 'Crisp pours curated for Trancoso evenings (also available by the bottle).',
      },
      {
        ptName: 'Spritz de Tangerina & Alecrim',
        enName: 'Tangerine & Rosemary Spritz',
        price: 'R$ 42',
        ptDesc: 'Refrescante para o fim de tarde, com espumante brut e toque cítrico.',
        enDesc: 'Sunlit sunset spritz with brut sparkling wine, fresh tangerine, and garden rosemary.',
      },
      {
        ptName: 'Gin Tônica Botânico da Costa',
        enName: 'Coastal Botanical Gin & Tonic',
        price: 'R$ 46',
        ptDesc: 'Gin seco, tônica artesanal, limão-siciliano e ervas frescas.',
        enDesc: 'Dry gin, craft tonic, Sicilian lemon, and fresh herbs.',
      },
    ],
  };

  const I18N = {
    pt: {
      nav_stories: 'O Dia',
      nav_menu: 'Cardápio',
      nav_duo: 'Duo Gourmet',
      nav_visit: 'Visite',
      cta_book: 'Reservar Mesa',
      cover_badge: '4,8 ★ · Duo Gourmet',
      cover_title: 'Da praia ao jantar, <em>sem pausa</em> em Trancoso.',
      cover_sub: 'Rua Carlos Alberto Parracho, 468 — cozinha aberta das 12h às 23h30, a passos do Quadrado.',
      cover_btn_menu: 'Ver Cardápio',
      stories_eyebrow: 'TRÊS RITMOS DO DIA',
      stories_title: 'Cozinha contínua no <em>tempo da vila</em>.',
      swipe_hint: 'Deslize →',
      s1_time: '12h – 16h',
      s1_title: 'Almoço Pós-Praia',
      s1_desc: 'Risoto de camarão, burrata assada e taças geladas sem horário rígido.',
      s1_chip: 'Risoto de Camarão · R$ 165',
      s2_time: '16h – 18h30',
      s2_title: 'Café & Pães da Casa',
      s2_desc: 'Choux cream fresquinho, café especial e focaccia saída do forno.',
      s2_chip: 'Choux Cream · R$ 25',
      s3_time: '18h30 – 23h30',
      s3_title: 'Jantar na Vila',
      s3_desc: 'Massas artesanais, vinhos selecionados e clima acolhedor perto do Quadrado.',
      s3_chip: 'Tagliatelle Ossobuco · R$ 87',
      menu_eyebrow: 'A CARTA DO BENITO',
      menu_title: 'Escolha o momento e <em>explore os pratos</em>.',
      tab_mains: 'Principais & Mar',
      tab_starters: 'Entradas',
      tab_cafe: 'Café & Doces',
      tab_drinks: 'Vinhos & Drinks',
      menu_foot: 'Atendimento no salão, para viagem e entrega local · Parceiro Duo Gourmet.',
      duo_eyebrow: 'DUO GOURMET & AVALIAÇÕES',
      duo_title: 'Alta gastronomia com <em>2 por 1</em> em Trancoso.',
      score_sub: '403 avaliações no Google<br />Parceiro Duo Gourmet',
      q1: '“Burrata assada impecável, tagliatelle com ragu de ossobuco macio e o choux cream de fechar a noite.”',
      q1_meta: 'Guia Onde Comer no Rio · Trancoso',
      q2: '“Funciona sem pausa do almoço ao jantar — perfeito para quem volta da praia às 15h buscando comida de verdade.”',
      q2_meta: 'Portal PortoSeguroBA · Destaque',
      q3: '“A passos do Quadrado, atendimento super gentil e pratos muito bem servidos. Usamos o Duo Gourmet e valeu muito.”',
      q3_meta: 'Viajante · Google (5/5)',
      visit_eyebrow: 'VISITE EM TRANCOSO',
      visit_title: 'Rua Carlos Alberto Parracho, 468.',
      visit_hours: 'Todos os dias, das 12h00 às 23h30 (sem pausa)',
      visit_phones: 'WhatsApp <span class="nowrap">(73) 99900-3012</span> · Tel. <span class="nowrap">(73) 2014-0098</span>',
      visit_btn_book: 'Reservar pelo WhatsApp',
      visit_btn_maps: 'Como Chegar (Maps) ↗',
      dock_stories: 'O Dia',
      dock_menu: 'Carta',
      dock_book: 'Reservar',
      sheet_title: 'Reservar no BENiTO',
      sheet_shift: 'Turno',
      sheet_guests: 'Pessoas',
      sheet_name: 'Seu nome',
      sheet_placeholder: 'Ex.: Camila Duarte',
      sheet_duo: 'Vou usar o benefício Duo Gourmet',
      sheet_submit: 'Preparar Mensagem no WhatsApp',
      sheet_done: '✓ Mensagem Pronta',
    },
    en: {
      nav_stories: 'Day to Night',
      nav_menu: 'Menu',
      nav_duo: 'Duo Gourmet',
      nav_visit: 'Visit',
      cta_book: 'Book a Table',
      cover_badge: '4.8 ★ · Duo Gourmet',
      cover_title: 'From beach to dinner, <em>all day</em> in Trancoso.',
      cover_sub: 'Rua Carlos Alberto Parracho, 468 — non-stop kitchen 12:00 PM to 11:30 PM, steps from the Quadrado.',
      cover_btn_menu: 'View Menu',
      stories_eyebrow: 'THREE RHYTHMS OF TRANCOSO',
      stories_title: 'Non-stop kitchen built for <em>island time</em>.',
      swipe_hint: 'Swipe →',
      s1_time: '12 PM – 4 PM',
      s1_title: 'Post-Beach Lunch',
      s1_desc: 'Coastal shrimp risotto, roasted burrata, and chilled white wines after the beach.',
      s1_chip: 'Shrimp Risotto · R$ 165',
      s2_time: '4 PM – 6:30 PM',
      s2_title: 'Coffee & House Bakery',
      s2_desc: 'Warm choux cream, Brazilian specialty espresso, and freshly baked focaccia.',
      s2_chip: 'Choux Cream · R$ 25',
      s3_time: '6:30 PM – 11:30 PM',
      s3_title: 'Village Dinner',
      s3_desc: 'Handmade pasta, curated wines, and warm hospitality steps from the Quadrado.',
      s3_chip: 'Ossobuco Tagliatelle · R$ 87',
      menu_eyebrow: 'THE BENiTO MENU',
      menu_title: 'Pick a course and <em>explore the kitchen</em>.',
      tab_mains: 'Mains & Sea',
      tab_starters: 'Starters',
      tab_cafe: 'Coffee & Pastry',
      tab_drinks: 'Wine & Drinks',
      menu_foot: 'Dine-in, takeaway, and local Trancoso delivery · Official Duo Gourmet partner.',
      duo_eyebrow: 'DUO GOURMET & REVIEWS',
      duo_title: 'Refined coastal dining with <em>2-for-1</em> perks.',
      score_sub: '403 Google reviews<br />Duo Gourmet Partner',
      q1: '“Flawless roasted burrata, tender ossobuco ragu tagliatelle, and choux cream to finish the night.”',
      q1_meta: 'Onde Comer no Rio · Trancoso Review',
      q2: '“Open non-stop from lunch through dinner — ideal when returning from the beach at 3 PM craving real food.”',
      q2_meta: 'PortoSeguroBA Guide · Featured',
      q3: '“Steps from the Quadrado, warm service, and generous plates. Using Duo Gourmet at dinner was fantastic.”',
      q3_meta: 'Traveler · Google (5/5)',
      visit_eyebrow: 'VISIT IN TRANCOSO',
      visit_title: 'Rua Carlos Alberto Parracho, 468.',
      visit_hours: 'Open daily, 12:00 PM to 11:30 PM (non-stop)',
      visit_phones: 'WhatsApp <span class="nowrap">+55 (73) 99900-3012</span> · Tel. <span class="nowrap">(73) 2014-0098</span>',
      visit_btn_book: 'Book via WhatsApp',
      visit_btn_maps: 'Open in Maps ↗',
      dock_stories: 'Moments',
      dock_menu: 'Menu',
      dock_book: 'Book',
      sheet_title: 'Book a Table at BENiTO',
      sheet_shift: 'Seating',
      sheet_guests: 'Guests',
      sheet_name: 'Your name',
      sheet_placeholder: 'e.g. Sophia Miller',
      sheet_duo: 'I will use the Duo Gourmet benefit',
      sheet_submit: 'Prepare WhatsApp Message',
      sheet_done: '✓ Message Ready',
    },
  };

  function updateStatus() {
    const dot = document.getElementById('status-dot');
    const txt = document.getElementById('status-text');
    if (!dot || !txt) return;
    const now = new Date();
    const mins = now.getHours() * 60 + now.getMinutes();
    const open = mins >= 12 * 60 && mins <= 23 * 60 + 30;
    dot.classList.toggle('is-open', open);
    if (open) {
      txt.textContent = currentLang === 'en' ? 'Open now · Until 11:30 PM' : 'Aberto agora · Até 23h30';
    } else {
      txt.textContent = currentLang === 'en' ? 'Daily · 12 PM to 11:30 PM' : 'Todos os dias · 12h às 23h30';
    }
  }

  function renderMenu(tabKey) {
    currentTab = tabKey;
    document.querySelectorAll('[data-menu-tab]').forEach((btn) => {
      const active = btn.dataset.menuTab === tabKey;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    const panel = document.getElementById('menu-panel');
    if (!panel) return;
    const items = MENU[tabKey] || [];
    panel.innerHTML = items
      .map((item) => {
        const name = currentLang === 'en' ? item.enName : item.ptName;
        const desc = currentLang === 'en' ? item.enDesc : item.ptDesc;
        return `
          <div class="menu-dish">
            <div class="menu-dish-head">
              <span class="menu-dish-name">${name}</span>
              <span class="menu-dish-price tabular">${item.price}</span>
            </div>
            <p class="menu-dish-desc">${desc}</p>
          </div>`;
      })
      .join('');
  }

  function applyLang(lang) {
    currentLang = lang;
    document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR';

    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      const active = btn.dataset.langBtn === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key]) el.innerHTML = dict[key];
    });

    const nameInput = document.getElementById('sheet-name');
    if (nameInput) nameInput.placeholder = dict.sheet_placeholder;

    updateStatus();
    renderMenu(currentTab);
  }

  document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
    btn.addEventListener('click', () => applyLang(btn.dataset.langBtn));
  });

  document.querySelectorAll('[data-menu-tab]').forEach((btn) => {
    btn.addEventListener('click', () => renderMenu(btn.dataset.menuTab));
  });

  // Bottom Sheet Open / Close
  const backdrop = document.getElementById('sheet-backdrop');
  const closeBtn = document.getElementById('sheet-close');

  function openSheet() {
    backdrop?.classList.add('is-open');
    backdrop?.setAttribute('aria-hidden', 'false');
    setTimeout(() => document.getElementById('sheet-name')?.focus(), 220);
  }

  function closeSheet() {
    backdrop?.classList.remove('is-open');
    backdrop?.setAttribute('aria-hidden', 'true');
  }

  document.querySelectorAll('[data-open-sheet]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      openSheet();
    });
  });

  closeBtn?.addEventListener('click', closeSheet);
  backdrop?.addEventListener('click', (e) => {
    if (e.target === backdrop) closeSheet();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeSheet();
  });

  // Sheet Pills
  document.querySelectorAll('[data-shift-pill]').forEach((pill) => {
    pill.addEventListener('click', () => {
      selectedShift = pill.dataset.shiftPill;
      document.querySelectorAll('[data-shift-pill]').forEach((p) => {
        const active = p === pill;
        p.classList.toggle('is-active', active);
        p.setAttribute('aria-pressed', String(active));
      });
    });
  });

  document.querySelectorAll('[data-guests-pill]').forEach((pill) => {
    pill.addEventListener('click', () => {
      selectedGuests = pill.dataset.guestsPill;
      document.querySelectorAll('[data-guests-pill]').forEach((p) => {
        const active = p === pill;
        p.classList.toggle('is-active', active);
        p.setAttribute('aria-pressed', String(active));
      });
    });
  });

  // Sheet Form Submit -> WhatsApp
  const form = document.getElementById('sheet-form');
  const submitBtn = document.getElementById('sheet-submit');
  const resultBox = document.getElementById('sheet-result');

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('sheet-name')?.value.trim() || (currentLang === 'en' ? 'Guest' : 'Convidado');
    const useDuo = document.getElementById('sheet-duo')?.checked;

    const lines =
      currentLang === 'en'
        ? [
            `Hello BENiTO Trancoso! I'd like to book a table:`,
            `• Name: ${name}`,
            `• Seating: ${selectedShift}`,
            `• Guests: ${selectedGuests}`,
            useDuo ? `• Duo Gourmet benefit: Yes` : null,
          ].filter(Boolean)
        : [
            `Olá, equipe do BENiTO Trancoso! Gostaria de reservar uma mesa:`,
            `• Nome: ${name}`,
            `• Turno: ${selectedShift}`,
            `• Pessoas: ${selectedGuests}`,
            useDuo ? `• Benefício Duo Gourmet: Sim` : null,
          ].filter(Boolean);

    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;

    if (submitBtn) {
      submitBtn.textContent = I18N[currentLang].sheet_done;
      submitBtn.classList.remove('btn-terracotta');
      submitBtn.classList.add('btn-confirmed');
      setTimeout(() => {
        submitBtn.textContent = I18N[currentLang].sheet_submit;
        submitBtn.classList.remove('btn-confirmed');
        submitBtn.classList.add('btn-terracotta');
      }, 3000);
    }

    if (resultBox) {
      const summary =
        currentLang === 'en'
          ? `<strong>Ready for ${name}</strong> (${selectedGuests} · ${selectedShift}${useDuo ? ' · Duo Gourmet' : ''}).`
          : `<strong>Pronto para ${name}</strong> (${selectedGuests} · ${selectedShift}${useDuo ? ' · Duo Gourmet' : ''}).`;
      const btnText = currentLang === 'en' ? 'Send on WhatsApp ↗' : 'Enviar no WhatsApp ↗';
      resultBox.innerHTML = `
        <span>${summary}</span>
        <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-ink" style="width:100%;">${btnText}</a>`;
      resultBox.hidden = false;
    }
  });

  applyLang('pt');
})();
