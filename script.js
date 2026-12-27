/* ==========================================================================
   BENiTO Café & Restaurante — Trancoso, Porto Seguro (BA)
   Seletor real Bilíngue PT | EN, Filtro da Carta Impressa,
   Status de Funcionamento Diário (12h–23h30) e Reserva Inline WhatsApp
   ========================================================================== */

(() => {
  const WHATSAPP_NUMBER = '5573999003012';
  let currentLang = 'pt';
  let selectedShift = 'Jantar · 20h00';
  let selectedGuests = '2 Pessoas';

  const I18N = {
    pt: {
      nav_rhythms: 'O Dia no Benito',
      nav_carta: 'A Carta',
      nav_duo: 'Duo Gourmet',
      nav_reserve: 'Reservar',
      cta_reserve: 'Reservar Mesa',
      hero_kicker: 'TRANCOSO · BAHIA · A PASSOS DO QUADRADO',
      hero_title: 'Da praia ao jantar, <em>sem pausa</em> no coração da vila.',
      hero_lead:
        'Cozinha brasileira contemporânea, massas frescas, frutos do mar e cafés especiais na Rua Carlos Alberto Parracho, 468 — aberto todos os dias, das 12h às 23h30.',
      hero_btn_carta: 'Ver a Carta',
      hero_btn_wa: 'WhatsApp Direto ↗',
      strip_hours_label: 'Funcionamento',
      strip_rating_label: 'Avaliação Google',
      strip_rating_val: '4,8 ★ · 403 avaliações',
      strip_duo_label: 'Benefício Oficial',
      strip_duo_val: 'Parceiro Duo Gourmet',
      strip_loc_label: 'Localização',
      strip_loc_val: 'R. Carlos Alberto Parracho, 468',
      rhythms_kicker: 'TRÊS RITMOS DO DIA',
      rhythms_title: 'Cozinha aberta das 12h às 23h30 para acompanhar o <em>tempo de Trancoso</em>.',
      rhythms_note:
        'Chegou da Praia dos Nativos ou dos Coqueiros fora do horário tradicional? Nossa cozinha não fecha entre o almoço e o jantar.',
      r1_tag: '01 · 12h às 16h',
      r1_title: 'Almoço Pós-Praia',
      r1_desc: 'Pratos frescos de mar, risotos cremosos e vinhos brancos gelados para prolongar o sol de Trancoso.',
      r1_hi: 'Destaque: Risoto de Camarão · R$ 165',
      r2_tag: '02 · 16h às 18h30',
      r2_title: 'Café & Pães da Casa',
      r2_desc: 'Cafés especiais, baguetes assadas na hora, focaccia artesanal e nossa confeitaria de balcão.',
      r2_hi: 'Destaque: Choux Cream · R$ 25',
      r3_tag: '03 · 18h30 às 23h30',
      r3_title: 'Jantar na Vila',
      r3_desc: 'Entradas para compartilhar, massas de cozimento lento, taças selecionadas e clima acolhedor perto do Quadrado.',
      r3_hi: 'Destaque: Tagliatelle com Ragu de Ossobuco · R$ 87',
      carta_kicker: 'A CARTA DO BENITO',
      carta_title: 'Ingredientes frescos, preparo artesanal e <em>custo-benefício raro</em> em Trancoso.',
      carta_note: 'Filtre por momento do dia ou percorra a carta completa abaixo.',
      f_all: 'Carta Completa',
      f_starters: 'Entradas & Mar',
      f_mains: 'Massas & Principais',
      f_cafe: 'Café & Confeitaria',
      f_drinks: 'Vinhos & Drinks',
      g_starters: 'Entradas & Compartilhar',
      g_starters_sub: '12h – 23h30',
      g_mains: 'Massas, Risotos & Mar',
      g_mains_sub: 'Elegíveis Duo Gourmet',
      g_cafe: 'Café Especial & Padaria',
      g_cafe_sub: 'Pães da Casa',
      g_drinks: 'Vinhos & Drinks da Vila',
      g_drinks_sub: 'Carta Selecionada',
      carta_foot_left: 'Atendimento no salão, retirada para viagem e entrega local em Trancoso.',
      carta_foot_right: 'Valores referenciais sujeitos à safra e menu do dia.',
      duo_kicker: 'DUO GOURMET & REPUTAÇÃO',
      duo_title: 'Alta gastronomia com benefício <em>2 por 1</em> em Trancoso.',
      duo_stat_sub: '403 avaliações verificadas no Google · Parceiro oficial Duo Gourmet',
      q1_text: '“Burrata assada impecável, tagliatelle com ragu de ossobuco macio e o choux cream de fechar a noite. Alta gastronomia com ótimo custo-benefício em Trancoso.”',
      q1_meta: 'Guia Onde Comer no Rio · Visita em Trancoso',
      q2_text: '“Funciona sem pausa do almoço ao jantar — perfeito para quem volta da praia às 15h buscando comida de verdade e café especial.”',
      q2_meta: 'Portal PortoSeguroBA · Destaque Gastronômico',
      q3_text: '“Ambiente acolhedor a passos do Quadrado, atendimento super gentil e pratos muito bem servidos. Usamos o Duo Gourmet no jantar e valeu muito.”',
      q3_meta: 'Avaliação de viajante · Google (5/5)',
      book_kicker: 'RESERVA EM 3 CLIQUES',
      book_title: 'Garanta sua mesa hoje no <em>BENiTO</em>.',
      book_sub: 'Envie sua solicitação direto para o WhatsApp oficial <span class="nowrap">(73) 99900-3012</span>.',
      step_shift: '1. Turno',
      step_guests: '2. Pessoas',
      step_name: '3. Seu nome',
      step_action: '4. Confirmar',
      name_placeholder: 'Ex.: Camila Duarte',
      duo_toggle: 'Pretendo utilizar o benefício Duo Gourmet nesta visita',
      book_btn: 'Preparar Reserva',
      book_btn_done: '✓ Mensagem Pronta',
      footer_addr_title: 'Endereço & Horário',
      footer_contact_title: 'Reservas & Redes',
      footer_note_left: 'BENiTO Café & Restaurante · Rua Carlos Alberto Parracho, 468 — Trancoso, Porto Seguro - BA.',
      footer_note_right: 'Demonstração digital bilíngue sob medida.',
    },
    en: {
      nav_rhythms: 'Day to Night',
      nav_carta: 'The Menu',
      nav_duo: 'Duo Gourmet',
      nav_reserve: 'Book a Table',
      cta_reserve: 'Book a Table',
      hero_kicker: 'TRANCOSO · BAHIA · STEPS FROM THE QUADRADO',
      hero_title: 'From beach to candlelit dinner, <em>all day long</em> in the village.',
      hero_lead:
        'Contemporary Brazilian & Italian-inspired kitchen, fresh coastal seafood, and specialty coffee at Rua Carlos Alberto Parracho, 468 — open daily, 12:00 PM to 11:30 PM.',
      hero_btn_carta: 'Explore the Menu',
      hero_btn_wa: 'Direct WhatsApp ↗',
      strip_hours_label: 'Opening Hours',
      strip_rating_label: 'Google Rating',
      strip_rating_val: '4.8 ★ · 403 reviews',
      strip_duo_label: 'Official Partner',
      strip_duo_val: 'Duo Gourmet 2-for-1',
      strip_loc_label: 'Location',
      strip_loc_val: 'R. Carlos Alberto Parracho, 468',
      rhythms_kicker: 'THREE RHYTHMS OF TRANCOSO',
      rhythms_title: 'Non-stop kitchen from noon to 11:30 PM, made for <em>island time</em>.',
      rhythms_note:
        'Returning late from Praia dos Nativos or Coqueiros? Our kitchen never closes between lunch and dinner.',
      r1_tag: '01 · 12:00 – 4:00 PM',
      r1_title: 'Post-Beach Lunch',
      r1_desc: 'Fresh coastal shrimp risotto, roasted burrata, and chilled white wines after the beach.',
      r1_hi: 'Signature: Shrimp Risotto · R$ 165',
      r2_tag: '02 · 4:00 – 6:30 PM',
      r2_title: 'Coffee & House Bakery',
      r2_desc: 'Brazilian specialty espresso, warm house baguettes, artisan focaccia sandwiches, and counter pastries.',
      r2_hi: 'Signature: Choux Cream · R$ 25',
      r3_tag: '03 · 6:30 – 11:30 PM',
      r3_title: 'Village Dinner',
      r3_desc: 'Small plates to share, slow-braised pasta, curated wines, and warm hospitality steps from the Quadrado.',
      r3_hi: 'Signature: Ossobuco Ragu Tagliatelle · R$ 87',
      carta_kicker: 'THE BENiTO MENU',
      carta_title: 'Seasonal coastal cooking with <em>honest Trancoso craft</em>.',
      carta_note: 'Filter by course or browse the full printed house menu below.',
      f_all: 'Full Menu',
      f_starters: 'Starters & Share',
      f_mains: 'Pasta & Seafood',
      f_cafe: 'Coffee & Bakery',
      f_drinks: 'Wine & Cocktails',
      g_starters: 'Starters & Small Plates',
      g_starters_sub: '12 PM – 11:30 PM',
      g_mains: 'Pasta, Risotto & Sea',
      g_mains_sub: 'Duo Gourmet Eligible',
      g_cafe: 'Specialty Coffee & Pastry',
      g_cafe_sub: 'Baked In-House',
      g_drinks: 'Wines & Village Drinks',
      g_drinks_sub: 'Curated List',
      carta_foot_left: 'Dine-in, takeaway, and local delivery available in Trancoso.',
      carta_foot_right: 'Sample prices in BRL, subject to seasonal catch and daily specials.',
      duo_kicker: 'DUO GOURMET & TRAVELER REVIEWS',
      duo_title: 'Contemporary dining with <em>2-for-1</em> main course perks.',
      duo_stat_sub: '403 verified Google reviews · Official Duo Gourmet partner',
      q1_text: '“Flawless roasted burrata, tender ossobuco ragu tagliatelle, and choux cream to finish. Refined gastronomy with standout value in Trancoso.”',
      q1_meta: 'Onde Comer no Rio · Trancoso Review',
      q2_text: '“Open non-stop from lunch through dinner — ideal when walking back from the beach at 3 PM craving real food and specialty coffee.”',
      q2_meta: 'PortoSeguroBA Guide · Culinary Pick',
      q3_text: '“Warm ambiance steps from the Quadrado, genuinely attentive service, and generous plates. Using Duo Gourmet at dinner made it even better.”',
      q3_meta: 'Traveler Review · Google (5/5)',
      book_kicker: '3-CLICK RESERVATION',
      book_title: 'Reserve your table at <em>BENiTO</em> today.',
      book_sub: 'Send your pre-filled table request straight to our official WhatsApp <span class="nowrap">+55 (73) 99900-3012</span>.',
      step_shift: '1. Seating',
      step_guests: '2. Guests',
      step_name: '3. Your name',
      step_action: '4. Confirm',
      name_placeholder: 'e.g. Sophia Miller',
      duo_toggle: 'I plan to use the Duo Gourmet benefit on this visit',
      book_btn: 'Prepare Reservation',
      book_btn_done: '✓ Message Ready',
      footer_addr_title: 'Address & Hours',
      footer_contact_title: 'Bookings & Social',
      footer_note_left: 'BENiTO Café & Restaurante · Rua Carlos Alberto Parracho, 468 — Trancoso, Porto Seguro - BA.',
      footer_note_right: 'Bespoke bilingual web showcase.',
    },
  };

  // 1. Live Open Status (Every day 12:00–23:30)
  function updateOpenStatus() {
    const dot = document.getElementById('open-dot');
    const el = document.getElementById('open-status-text');
    if (!dot || !el) return;

    const now = new Date();
    const mins = now.getHours() * 60 + now.getMinutes();
    const isOpen = mins >= 12 * 60 && mins <= 23 * 60 + 30;

    if (isOpen) {
      dot.classList.add('is-open');
      el.textContent = currentLang === 'en' ? 'Open now · Until 11:30 PM' : 'Aberto agora · Até 23h30';
    } else {
      dot.classList.remove('is-open');
      el.textContent = currentLang === 'en' ? 'Opens daily at 12:00 PM' : 'Abre todos os dias às 12h';
    }
  }

  // 2. Bilingual Switcher PT | EN
  function applyLanguage(lang) {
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

    const nameInput = document.getElementById('book-name');
    if (nameInput) nameInput.placeholder = dict.name_placeholder;

    updateOpenStatus();
  }

  document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.langBtn));
  });

  // 3. Mobile Drawer
  const menuToggle = document.getElementById('nav-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  menuToggle?.addEventListener('click', () => {
    const open = mobileDrawer.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(open));
  });
  mobileDrawer?.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      mobileDrawer.classList.remove('is-open');
      menuToggle?.setAttribute('aria-expanded', 'false');
    });
  });

  // 4. Printed Menu Sheet Category Filter
  const filterBtns = document.querySelectorAll('[data-carta-filter]');
  const cartaGroups = document.querySelectorAll('[data-carta-group]');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.cartaFilter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      cartaGroups.forEach((group) => {
        const show = target === 'all' || group.dataset.cartaGroup === target;
        group.classList.toggle('is-hidden', !show);
      });
    });
  });

  // 5. Inline 3-Step Booking Pills & WhatsApp Generator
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

  const bookingForm = document.getElementById('booking-form');
  const bookingBtn = document.getElementById('booking-submit-btn');
  const bookingResult = document.getElementById('booking-result');

  bookingForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('book-name')?.value.trim() || (currentLang === 'en' ? 'Guest' : 'Convidado');
    const useDuo = document.getElementById('book-duo')?.checked;

    const lines =
      currentLang === 'en'
        ? [
            `Hello BENiTO Trancoso team! I would like to book a table:`,
            `• Name: ${name}`,
            `• Seating: ${selectedShift}`,
            `• Party size: ${selectedGuests}`,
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

    if (bookingBtn) {
      bookingBtn.textContent = I18N[currentLang].book_btn_done;
      bookingBtn.classList.remove('btn-terracotta');
      bookingBtn.classList.add('btn-confirmed');
      setTimeout(() => {
        bookingBtn.textContent = I18N[currentLang].book_btn;
        bookingBtn.classList.remove('btn-confirmed');
        bookingBtn.classList.add('btn-terracotta');
      }, 3200);
    }

    if (bookingResult) {
      const summary =
        currentLang === 'en'
          ? `<strong>Table request ready for ${name}</strong> (${selectedGuests} · ${selectedShift}${useDuo ? ' · Duo Gourmet' : ''}).`
          : `<strong>Solicitação pronta para ${name}</strong> (${selectedGuests} · ${selectedShift}${useDuo ? ' · Duo Gourmet' : ''}).`;
      const actionLabel = currentLang === 'en' ? 'Send on WhatsApp ↗' : 'Enviar no WhatsApp ↗';

      bookingResult.innerHTML = `
        <span>${summary}</span>
        <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-palm">${actionLabel}</a>`;
      bookingResult.hidden = false;
    }
  });

  applyLanguage('pt');
})();
