/* ==========================================================================
   ZAMBIAZZO BARBER CLUB - APP LOGIC
   ========================================================================== */


document.addEventListener('DOMContentLoaded', () => {

  // DATA DEFINITIONS
  const SERVICES = [
    {
      id: 'corte',
      name: 'Corte de Pelo',
      price: 9000,
      duration: '30 min',
      desc: 'Corte clásico o moderno con lavado opcional, perfilado de patillas y peinado con cera o pomada.',
      featured: false
    },
    {
      id: 'corte-barba',
      name: 'Corte + Barba',
      price: 13000,
      duration: '45 min',
      desc: 'El combo favorito de la casa. Corte completo de cabello + diseño, perfilado y ritual de toalla caliente en barba.',
      featured: true
    },
    {
      id: 'barba',
      name: 'Perfilado & Ritual de Barba',
      price: 6000,
      duration: '25 min',
      desc: 'Rebaje, delimitación con navaja a filo, toalla caliente con aceites esenciales e hidratación final.',
      featured: false
    },
    {
      id: 'color',
      name: 'Color & Claritos',
      price: 18000,
      duration: '90 min',
      desc: 'Claritos, platinado, mechas o colorimetría global. Incluye matizado y tratamiento nutricional.',
      featured: false
    },
    {
      id: 'vip',
      name: 'Experiencia VIP Zambiazzo',
      price: 20000,
      duration: '60 min',
      desc: 'Corte completo, servicio de barba premium, masaje capilar relajante y bebida a elección de cortesía.',
      featured: false
    }
  ];

  const BARBERS = [
    {
      id: 'any',
      name: 'Cualquier Barbero',
      role: 'Primero Disponible (Recepción General)',
      img: 'assets/hero_bg.jpg',
      whatsapp: '+5493364312691',
      email: 'turnos@zambiazzobarber.com',
      tags: ['Máxima Flexibilidad', 'Sin Esperas']
    },
    {
      id: 'mateo',
      name: 'Mateo',
      role: 'Especialista en Fades & Crop',
      img: 'assets/barber_mateo.jpg',
      whatsapp: '+5493364312691',
      email: 'mateo@zambiazzobarber.com',
      tags: ['Fades', 'Degradados', 'Corte Urbano']
    },
    {
      id: 'lucas',
      name: 'Lucas',
      role: 'Especialista en Barba & Clásicos',
      img: 'assets/barber_lucas.jpg',
      whatsapp: '+5493364312691',
      email: 'lucas@zambiazzobarber.com',
      tags: ['Corte Clásico', 'Toalla Caliente', 'Navaja']
    },
    {
      id: 'franco',
      name: 'Franco',
      role: 'Especialista en Color & Freestyle',
      img: 'assets/barber_franco.jpg',
      whatsapp: '+5493364312691',
      email: 'franco@zambiazzobarber.com',
      tags: ['Colorimetría', 'Diseños', 'Tendencias']
    }
  ];


  const TIME_SLOTS = [
    '09:00', '09:45', '10:30', '11:15', '12:00',
    '14:00', '14:45', '15:30', '16:15', '17:00', '17:45', '18:30', '19:15'
  ];

  // Margen de anticipación mínima requerido para reservar turnos en el día de hoy (en minutos)
  const BOOKING_BUFFER_MINUTES = 45;

  // WIZARD STATE
  let state = {
    currentStep: 1,
    selectedService: null,
    selectedBarber: BARBERS[0], // default any
    selectedDate: null,
    selectedSlot: null
  };

  // LOCAL STORAGE STORAGE KEY
  const STORAGE_KEY = 'zambiazzo_turnos_db';


  // ARGENTINE PHONE NORMALIZATION HELPER
  function formatArgentinePhone(phone) {
    if (!phone) return '';
    let digits = phone.replace(/[^0-9]/g, '');
    if (!digits) return '';

    // If starts with 0 (e.g. 0336...), remove leading 0
    if (digits.startsWith('0')) {
      digits = digits.slice(1);
    }
    // If it starts with 54
    if (digits.startsWith('54')) {
      // If it starts with 54 but not 549 (e.g. 543364000000 -> 12 digits, missing 9)
      if (!digits.startsWith('549') && digits.length >= 12) {
        digits = '549' + digits.slice(2);
      }
    } else {
      // Doesn't start with 54
      // Remove local 15 if present: e.g. 336 15 4000000
      if (digits.length === 12 && digits.includes('15')) {
        digits = digits.replace(/(\d{2,4})15(\d{6,8})/, '$1$2');
      }
      // Prepend Argentine mobile international code
      digits = '549' + digits;
    }
    return digits;
  }

  function getStoredAppointments() {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : getSeedAppointments();
    } catch (e) {
      return getSeedAppointments();
    }
  }

  function saveAppointments(appointments) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments));
  }

  function saveAppointmentToStorage(appointment) {
    const appointments = getStoredAppointments();
    appointments.push(appointment);
    saveAppointments(appointments);
  }

  function getSeedAppointments() {
    // Return sample initial bookings for realistic experience
    const today = new Date().toISOString().split('T')[0];
    return [
      {
        id: 'trn-101',
        clientName: 'Santiago Rossi',
        clientPhone: '+5491144332211',
        serviceId: 'corte-barba',
        serviceName: 'Corte + Barba',
        price: 13000,
        barberId: 'mateo',
        barberName: 'Mateo',
        date: today,
        slot: '11:15',
        notes: 'Degradado medio'
      }
    ];
  }

  // RENDER SERVICES SECTION CARDS
  const servicesCardsContainer = document.getElementById('services-cards-container');
  if (servicesCardsContainer) {
    servicesCardsContainer.innerHTML = SERVICES.map(srv => `
      <div class="service-card ${srv.featured ? 'featured' : ''}">
        <div>
          <div class="service-header">
            <h3 class="service-name">${srv.name}</h3>
            <span class="service-price">$${srv.price.toLocaleString('es-AR')}</span>
          </div>
          <div class="service-meta">
            <span><i data-lucide="clock" style="width: 16px; height: 16px; display: inline-block; vertical-align: middle;"></i> ${srv.duration}</span>
          </div>
          <p class="service-desc">${srv.desc}</p>
        </div>
        <button class="btn btn-outline btn-sm select-service-btn" data-id="${srv.id}" style="width: 100%; margin-top: 16px;">
          Reservar ${srv.name}
        </button>
      </div>
    `).join('');

    document.querySelectorAll('.select-service-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const srvId = e.currentTarget.getAttribute('data-id');
        const srv = SERVICES.find(s => s.id === srvId);
        if (srv) {
          selectService(srv);
          goToStep(2);
          document.getElementById('turnero').scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }

  // RENDER BARBERS CARDS SECTION
  const barbersCardsContainer = document.getElementById('barbers-cards-container');
  if (barbersCardsContainer) {
    // Exclude 'any' from regular barber showcase
    const displayBarbers = BARBERS.filter(b => b.id !== 'any');
    barbersCardsContainer.innerHTML = displayBarbers.map(b => `
      <div class="barber-card">
        <div class="barber-img-wrapper">
          <img src="${b.img}" alt="${b.name}" class="barber-img">
        </div>
        <div class="barber-info">
          <h3 class="barber-name">${b.name}</h3>
          <p class="barber-role">${b.role}</p>
          <div class="barber-tags">
            ${b.tags.map(t => `<span class="tag">${t}</span>`).join('')}
          </div>
          <button class="btn btn-outline btn-sm select-barber-btn" data-id="${b.id}" style="width: 100%;">
            Elegir a ${b.name}
          </button>
        </div>
      </div>
    `).join('');

    document.querySelectorAll('.select-barber-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const bId = e.currentTarget.getAttribute('data-id');
        const barber = BARBERS.find(b => b.id === bId);
        if (barber) {
          selectBarber(barber);
          if (!state.selectedService) {
            selectService(SERVICES[0]); // default haircut
          }
          goToStep(3);
          document.getElementById('turnero').scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }

  // WIZARD STEP 1: SERVICES OPTIONS
  const wizardServicesOptions = document.getElementById('wizard-services-options');
  if (wizardServicesOptions) {
    wizardServicesOptions.innerHTML = SERVICES.map(srv => `
      <div class="option-card" data-id="${srv.id}">
        <div class="option-info">
          <h4>${srv.name}</h4>
          <p><i data-lucide="clock" style="width: 14px; height: 14px;"></i> ${srv.duration} &bull; ${srv.desc.substring(0, 50)}...</p>
        </div>
        <div class="option-price">$${srv.price.toLocaleString('es-AR')}</div>
      </div>
    `).join('');

    wizardServicesOptions.querySelectorAll('.option-card').forEach(card => {
      card.addEventListener('click', () => {
        const srvId = card.getAttribute('data-id');
        const srv = SERVICES.find(s => s.id === srvId);
        selectService(srv);
      });
    });
  }

  // WIZARD STEP 2: BARBERS OPTIONS
  const wizardBarbersOptions = document.getElementById('wizard-barbers-options');
  if (wizardBarbersOptions) {
    wizardBarbersOptions.innerHTML = BARBERS.map(b => `
      <div class="barber-option ${b.id === 'any' ? 'selected' : ''}" data-id="${b.id}">
        <img src="${b.img}" alt="${b.name}">
        <h4>${b.name}</h4>
        <p style="font-size: 0.8rem; color: var(--text-muted);">${b.role}</p>
      </div>
    `).join('');

    wizardBarbersOptions.querySelectorAll('.barber-option').forEach(card => {
      card.addEventListener('click', () => {
        const bId = card.getAttribute('data-id');
        const barber = BARBERS.find(b => b.id === bId);
        selectBarber(barber);
      });
    });
  }

  const MORNING_SLOTS = ['09:00', '09:45', '10:30', '11:15', '12:00'];
  const AFTERNOON_SLOTS = ['14:00', '14:45', '15:30', '16:15', '17:00', '17:45', '18:30', '19:15'];

  // WIZARD STEP 3: DATE GENERATION & PICKER
  const dateNativePicker = document.getElementById('date-native-picker');
  const quickDateShortcuts = document.getElementById('quick-date-shortcuts');

  function getTodayString() {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  }

  function renderQuickDateShortcuts() {
    if (!quickDateShortcuts) return;
    const today = new Date();
    const shortcuts = [];
    const dayNamesShort = ['DOM', 'LUN', 'MAR', 'MIÉ', 'JUE', 'VIE', 'SÁB'];

    let curr = new Date(today);
    let labels = ['HOY', 'MAÑANA', 'PASADO'];

    let added = 0;
    while (shortcuts.length < 3) {
      const dayOfWeek = curr.getDay();
      if (dayOfWeek !== 0) { // Exclude Sunday
        const yyyy = curr.getFullYear();
        const mm = String(curr.getMonth() + 1).padStart(2, '0');
        const dd = String(curr.getDate()).padStart(2, '0');
        const dateStr = `${yyyy}-${mm}-${dd}`;

        const labelPrefix = added < 3 ? labels[added] : dayNamesShort[dayOfWeek];
        shortcuts.push({
          dateStr,
          label: `${labelPrefix} (${dayNamesShort[dayOfWeek]} ${curr.getDate()})`
        });
        added++;
      }
      curr.setDate(curr.getDate() + 1);
    }

    quickDateShortcuts.innerHTML = shortcuts.map(s => `
      <button type="button" class="quick-shortcut-chip ${state.selectedDate === s.dateStr ? 'active' : ''}" data-date="${s.dateStr}">
        ${s.label}
      </button>
    `).join('');

    quickDateShortcuts.querySelectorAll('.quick-shortcut-chip').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const dateStr = btn.getAttribute('data-date');
        selectDate(dateStr);
      });
    });
  }

  function renderDates() {
    const today = new Date();
    const todayStr = getTodayString();

    // Check if today still has available slots respecting the minimum buffer
    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();
    const allSlots = [...MORNING_SLOTS, ...AFTERNOON_SLOTS];
    const hasRemainingToday = allSlots.some(slot => {
      const [h, m] = slot.split(':').map(Number);
      return (h * 60 + m) > (currentMinutes + BOOKING_BUFFER_MINUTES);
    });

    let defaultDate = todayStr;
    if (!hasRemainingToday || today.getDay() === 0) {
      // If all slots for today have passed or are within the buffer, or it's Sunday, default to next business day
      const nextDay = new Date(today);
      nextDay.setDate(nextDay.getDate() + 1);
      if (nextDay.getDay() === 0) nextDay.setDate(nextDay.getDate() + 1);
      const yyyy = nextDay.getFullYear();
      const mm = String(nextDay.getMonth() + 1).padStart(2, '0');
      const dd = String(nextDay.getDate()).padStart(2, '0');
      defaultDate = `${yyyy}-${mm}-${dd}`;
    }

    if (dateNativePicker) {
      dateNativePicker.min = todayStr;
    }
    selectDate(defaultDate);
  }

  // Handle native calendar picker change
  dateNativePicker?.addEventListener('change', (e) => {
    if (e.target.value) {
      selectDate(e.target.value);
    }
  });

  function selectDate(dateStr) {
    const todayStr = getTodayString();
    if (!dateStr || dateStr < todayStr) {
      dateStr = todayStr;
    }

    state.selectedDate = dateStr;
    state.selectedSlot = null; // reset slot selection on date change
    document.getElementById('btn-to-step-4').disabled = true;

    if (dateNativePicker) {
      dateNativePicker.value = dateStr;
      dateNativePicker.min = todayStr;
    }

    renderQuickDateShortcuts();
    renderSlots();
    updateSummary();
  }

  function renderSlots() {
    const morningContainer = document.getElementById('slots-morning-container');
    const afternoonContainer = document.getElementById('slots-afternoon-container');
    if (!state.selectedDate) return;

    const storedAppointments = getStoredAppointments();
    const realBarbers = BARBERS.filter(b => b.id !== 'any');

    // Filter booked slots for selected date & barber
    let bookedSlots = [];
    if (state.selectedBarber && state.selectedBarber.id !== 'any') {
      bookedSlots = storedAppointments
        .filter(app => app.date === state.selectedDate && app.barberId === state.selectedBarber.id)
        .map(app => app.slot);
    } else {
      // For "Cualquier Barbero", a slot is only disabled if ALL barbers are booked at that time
      const dateApps = storedAppointments.filter(app => app.date === state.selectedDate);
      const allSlots = [...MORNING_SLOTS, ...AFTERNOON_SLOTS];
      bookedSlots = allSlots.filter(slot => {
        const bookedBarbers = dateApps.filter(app => app.slot === slot).map(app => app.barberId);
        return realBarbers.every(b => bookedBarbers.includes(b.id));
      });
    }

    // Check if slot has already passed or is within the minimum lead time buffer for today
    const now = new Date();
    const isToday = state.selectedDate === getTodayString();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();

    const getSlotAvailability = (slotStr) => {
      if (!isToday) return { isAvailable: true, reason: '' };
      const [h, m] = slotStr.split(':').map(Number);
      const slotMinutes = h * 60 + m;

      if (slotMinutes <= currentMinutes) {
        return { isAvailable: false, reason: 'Horario ya transcurrido hoy' };
      }
      if (slotMinutes <= currentMinutes + BOOKING_BUFFER_MINUTES) {
        return { isAvailable: false, reason: `Cerrado (requiere ${BOOKING_BUFFER_MINUTES} min de anticipación)` };
      }
      return { isAvailable: true, reason: '' };
    };

    const renderBtns = (list) => list.map(slot => {
      const isBooked = bookedSlots.includes(slot);
      const timeCheck = getSlotAvailability(slot);
      const isTimeRestricted = !timeCheck.isAvailable;
      const isDisabled = isBooked || isTimeRestricted;
      const isSelected = state.selectedSlot === slot;

      const titleText = isTimeRestricted
        ? timeCheck.reason
        : (isBooked ? 'Horario ya reservado por otro cliente' : 'Disponible para reservar');

      return `
        <button class="slot-btn ${isSelected ? 'selected' : ''}" 
                data-slot="${slot}" 
                ${isDisabled ? 'disabled' : ''}
                title="${titleText}">
          ${slot}
        </button>
      `;
    }).join('');

    if (morningContainer) morningContainer.innerHTML = renderBtns(MORNING_SLOTS);
    if (afternoonContainer) afternoonContainer.innerHTML = renderBtns(AFTERNOON_SLOTS);

    document.querySelectorAll('.slot-btn:not(:disabled)').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.slot-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        selectSlot(btn.getAttribute('data-slot'));
      });
    });
  }

  // SELECTION HELPERS
  function selectService(srv) {
    state.selectedService = srv;
    document.querySelectorAll('#wizard-services-options .option-card').forEach(card => {
      if (card.getAttribute('data-id') === srv.id) {
        card.classList.add('selected');
      } else {
        card.classList.remove('selected');
      }
    });
    document.getElementById('btn-to-step-2').disabled = false;
    updateSummary();
  }

  function selectBarber(barber) {
    state.selectedBarber = barber;
    document.querySelectorAll('#wizard-barbers-options .barber-option').forEach(card => {
      if (card.getAttribute('data-id') === barber.id) {
        card.classList.add('selected');
      } else {
        card.classList.remove('selected');
      }
    });
    document.getElementById('btn-to-step-3').disabled = false;
    renderSlots();
    updateSummary();
  }

  function selectSlot(slotStr) {
    state.selectedSlot = slotStr;
    document.getElementById('btn-to-step-4').disabled = false;
    updateSummary();
  }

  function updateSummary() {
    const sName = document.getElementById('summary-service-name');
    const bName = document.getElementById('summary-barber-name');
    const dt = document.getElementById('summary-datetime');
    const dur = document.getElementById('summary-duration');
    const price = document.getElementById('summary-total-price');

    if (sName && state.selectedService) sName.textContent = state.selectedService.name;
    if (bName && state.selectedBarber) bName.textContent = state.selectedBarber.name;
    if (dur && state.selectedService) dur.textContent = state.selectedService.duration;
    if (price && state.selectedService) price.textContent = `$${state.selectedService.price.toLocaleString('es-AR')}`;

    if (dt) {
      if (state.selectedDate && state.selectedSlot) {
        const parts = state.selectedDate.split('-');
        const formattedDate = `${parts[2]}/${parts[1]}/${parts[0]}`;
        dt.textContent = `${formattedDate} - ${state.selectedSlot} hs`;
      } else {
        dt.textContent = 'Pendiente de selección';
      }
    }
  }

  // STEP NAVIGATION
  function goToStep(stepNum) {
    state.currentStep = stepNum;

    // Update wizard steps indicators
    document.querySelectorAll('.wizard-step').forEach(step => {
      const s = parseInt(step.getAttribute('data-step'), 10);
      step.classList.remove('active', 'completed');
      if (s === stepNum) {
        step.classList.add('active');
      } else if (s < stepNum) {
        step.classList.add('completed');
      }
    });

    // Update wizard panes
    document.querySelectorAll('.wizard-pane').forEach((pane, idx) => {
      if (idx + 1 === stepNum) {
        pane.classList.add('active');
      } else {
        pane.classList.remove('active');
      }
    });

    // Re-render lucide icons inside visible pane
    if (window.lucide) {
      lucide.createIcons();
    }

    // Smooth auto scroll to Turnero section
    const turneroSection = document.getElementById('turnero');
    if (turneroSection) {
      turneroSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  // BUTTON EVENT LISTENERS FOR STEP NAVIGATION
  document.getElementById('btn-to-step-2')?.addEventListener('click', () => goToStep(2));
  document.getElementById('btn-back-to-1')?.addEventListener('click', () => goToStep(1));
  document.getElementById('btn-to-step-3')?.addEventListener('click', () => goToStep(3));
  document.getElementById('btn-back-to-2')?.addEventListener('click', () => goToStep(2));
  document.getElementById('btn-to-step-4')?.addEventListener('click', () => goToStep(4));
  document.getElementById('btn-back-to-3')?.addEventListener('click', () => goToStep(3));

  // CONFIRM BOOKING SUBMISSION
  let isSubmitting = false;
  function handleBookingSubmission(e) {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    if (isSubmitting) return;

    const nameInput = document.getElementById('client-name');
    const phoneInput = document.getElementById('client-phone');
    const notesInput = document.getElementById('client-notes');

    const name = nameInput ? nameInput.value.trim() : '';
    const phone = phoneInput ? phoneInput.value.trim() : '';
    const notes = notesInput ? notesInput.value.trim() : '';

    if (!name) {
      alert('Por favor decinos tu nombre y apellido para guardar la reserva.');
      nameInput?.focus();
      return;
    }
    if (!phone) {
      alert('Ingresá un teléfono de contacto o WhatsApp.');
      phoneInput?.focus();
      return;
    }

    isSubmitting = true;
    setTimeout(() => { isSubmitting = false; }, 1500);

    try {
      // Safeguard state selections with fallbacks
      const service = state.selectedService || SERVICES[0];
      const date = state.selectedDate || getTodayString();
      const slot = state.selectedSlot || '14:00';

      // Validar anticipación mínima para hoy
      if (date === getTodayString()) {
        const now = new Date();
        const currentMin = now.getHours() * 60 + now.getMinutes();
        const [h, m] = slot.split(':').map(Number);
        if ((h * 60 + m) <= currentMin + BOOKING_BUFFER_MINUTES) {
          alert(`El turno de las ${slot} hs ya no está disponible por la anticipación mínima de ${BOOKING_BUFFER_MINUTES} minutos. Por favor elegí otro horario.`);
          renderSlots();
          goToStep(3);
          isSubmitting = false;
          return;
        }
      }

      let barber = state.selectedBarber || BARBERS[0];
      if (barber.id === 'any') {
        const realBarbers = BARBERS.filter(b => b.id !== 'any');
        const allAppointments = getStoredAppointments();

        // Turnos agendados en esta fecha
        const dayAppointments = allAppointments.filter(app => app.date === date);

        // Barberos ocupados en este horario
        const bookedOnSlot = dayAppointments
          .filter(app => app.slot === slot)
          .map(app => app.barberId);

        // Barberos con disponibilidad libre en este horario
        const availableBarbers = realBarbers.filter(b => !bookedOnSlot.includes(b.id));

        if (availableBarbers.length > 0) {
          // Balanceo inteligente: asignar al que MENOS turnos tenga en el día (y desempate al azar)
          availableBarbers.sort((a, b) => {
            const countA = dayAppointments.filter(app => app.barberId === a.id).length;
            const countB = dayAppointments.filter(app => app.barberId === b.id).length;
            if (countA === countB) {
              return Math.random() - 0.5; // Desempate equitativo al azar
            }
            return countA - countB; // Menor cantidad de turnos acumulados primero
          });
          barber = availableBarbers[0];
        } else {
          barber = realBarbers[0];
        }
      }

      // Validar si el barbero ya tiene ocupado este turno
      const storedApps = getStoredAppointments();
      const isAlreadyOccupied = storedApps.some(app => app.date === date && app.slot === slot && app.barberId === barber.id);
      if (isAlreadyOccupied) {
        alert(`El turno de las ${slot} hs con ${barber.name} ya fue reservado. Por favor seleccioná otro horario.`);
        renderSlots();
        goToStep(3);
        isSubmitting = false;
        return;
      }

      // Save appointment
      const newAppointment = {
        id: 'trn-' + Date.now().toString().slice(-6),
        clientName: name,
        clientPhone: phone,
        serviceId: service.id,
        serviceName: service.name,
        price: service.price,
        barberId: barber.id,
        barberName: barber.name,
        date: date,
        slot: slot,
        notes: notes
      };

      // Store in localStorage
      saveAppointmentToStorage(newAppointment);

      // Show Success Modal
      showSuccessModal(newAppointment);
    } catch (err) {
      console.error('Error procesando reserva:', err);
      alert('Ocurrió un error al guardar la reserva. Por favor intentá nuevamente.');
      isSubmitting = false;
    }
  }

  const bookingForm = document.getElementById('booking-form');
  bookingForm?.addEventListener('submit', handleBookingSubmission);

  // SUCCESS MODAL & WHATSAPP GENERATION
  const successModal = document.getElementById('success-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalTopCloseBtn = document.getElementById('modal-top-close-btn');
  const modalWhatsappBtn = document.getElementById('modal-whatsapp-btn');

  function closeModal() {
    successModal?.classList.remove('active');
    isSubmitting = false;
    state.selectedSlot = null;
    document.getElementById('booking-form')?.reset();
    renderSlots();
    goToStep(1);
  }

  modalCloseBtn?.addEventListener('click', closeModal);
  modalTopCloseBtn?.addEventListener('click', closeModal);

  function showSuccessModal(app) {
    const clientNameEl = document.getElementById('modal-client-name');
    const serviceNameEl = document.getElementById('modal-service-name');
    const barberNameEl = document.getElementById('modal-barber-name');
    const datetimeEl = document.getElementById('modal-datetime');

    if (clientNameEl) clientNameEl.textContent = app.clientName;
    if (serviceNameEl) serviceNameEl.textContent = app.serviceName;
    if (barberNameEl) barberNameEl.textContent = app.barberName;

    const parts = app.date.split('-');
    const formattedDate = `${parts[2]}/${parts[1]}/${parts[0]}`;
    if (datetimeEl) datetimeEl.textContent = `${formattedDate} a las ${app.slot} hs`;

    // Determine Barber's WhatsApp number
    const targetBarber = BARBERS.find(b => b.id === app.barberId) || BARBERS[0];

    // Check if user entered custom test number in Admin Bar
    const overrideInput = document.getElementById('admin-whatsapp-override');
    const customPhone = overrideInput ? overrideInput.value.trim() : '';

    const targetPhone = customPhone || targetBarber.whatsapp;
    const cleanPhoneForUrl = formatArgentinePhone(targetPhone) || '5493364312691';

    const targetWaEl = document.getElementById('modal-target-whatsapp');
    if (targetWaEl) {
      targetWaEl.innerHTML = `Chat directo con <strong>${targetBarber.name}</strong> (+${cleanPhoneForUrl})`;
    }

    // WhatsApp Message from CLIENT to BARBER
    const waText = encodeURIComponent(
      `¡Hola ${targetBarber.name}! 👋 Quiero confirmar la reserva de mi turno en Zambiazzo Barber Club:\n\n` +
      `✂️ *Servicio:* ${app.serviceName}\n` +
      `👤 *Mi Nombre:* ${app.clientName}\n` +
      `📞 *Mi Teléfono:* ${app.clientPhone}\n` +
      `📅 *Fecha:* ${formattedDate}\n` +
      `⏰ *Hora:* ${app.slot} hs\n` +
      `💰 *Total a abonar:* $${app.price.toLocaleString('es-AR')}\n` +
      (app.notes ? `📝 *Nota / Preferencia:* ${app.notes}\n\n` : `\n`) +
      `¿Me confirmás que está todo ok? ¡Muchas gracias!`
    );

    const waUrl = `https://wa.me/${cleanPhoneForUrl}?text=${waText}`;

    if (modalWhatsappBtn) {
      modalWhatsappBtn.href = waUrl;
    }
    const btnBarberNameEl = document.getElementById('modal-btn-barber-name');
    if (btnBarberNameEl) {
      btnBarberNameEl.textContent = targetBarber.name;
    }

    successModal?.classList.add('active');

    // Automatically redirect client to Barber's WhatsApp chat
    try {
      const isMobile = /Android|iPhone|iPad|iPod|Opera Mini|IEMobile/i.test(navigator.userAgent);
      if (isMobile) {
        window.location.href = waUrl;
      } else {
        window.open(waUrl, '_blank');
      }
    } catch (err) {
      console.error('Error opening WhatsApp:', err);
    }

    // Trigger Notification Toast for Admin/Barber
    showNotificationToast(app, targetBarber, targetPhone);

    if (window.lucide) {
      lucide.createIcons();
    }
  }

  function showNotificationToast(app, barber, phone) {
    // Remove existing toast if any
    const existing = document.querySelector('.notification-toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'notification-toast';
    toast.innerHTML = `
      <div class="toast-icon">
        <i data-lucide="bell-ring"></i>
      </div>
      <div class="toast-content">
        <h4>Conectando con ${barber.name}</h4>
        <p><strong>Cita:</strong> ${app.serviceName} con ${app.clientName} (${app.slot} hs)</p>
        <p style="font-size: 0.75rem; color: #25d366; margin-top: 2px;">WhatsApp: ${phone}</p>
      </div>
    `;

    document.body.appendChild(toast);

    if (window.lucide) {
      lucide.createIcons();
    }

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.5s ease';
      setTimeout(() => toast.remove(), 500);
    }, 6000);
  }

  // DRAWER "MIS TURNOS"
  const openDrawerBtn = document.getElementById('open-my-turnos');
  const closeDrawerBtn = document.getElementById('close-drawer');
  const drawer = document.getElementById('my-turnos-drawer');
  const backdrop = document.getElementById('drawer-backdrop');
  const turnosList = document.getElementById('my-turnos-list');

  function openDrawer() {
    renderMyTurnos();
    drawer.classList.add('active');
    backdrop.classList.add('active');
  }

  function closeDrawer() {
    drawer.classList.remove('active');
    backdrop.classList.remove('active');
  }

  openDrawerBtn?.addEventListener('click', openDrawer);
  closeDrawerBtn?.addEventListener('click', closeDrawer);
  backdrop?.addEventListener('click', closeDrawer);

  function renderMyTurnos() {
    if (!turnosList) return;
    const appointments = getStoredAppointments();

    if (appointments.length === 0) {
      turnosList.innerHTML = `
        <div style="text-align: center; color: var(--text-muted); padding: 40px 0;">
          <i data-lucide="calendar-x" style="width: 48px; height: 48px; margin-bottom: 12px;"></i>
          <p>No tenés turnos agendados por el momento.</p>
        </div>
      `;
    } else {
      turnosList.innerHTML = appointments.map(app => {
        const parts = app.date.split('-');
        const formattedDate = `${parts[2]}/${parts[1]}/${parts[0]}`;
        return `
          <div class="appointment-item">
            <button class="cancel-btn" data-id="${app.id}">Cancelar Turno</button>
            <h4 style="font-size: 1.1rem; color: var(--accent-gold);">${app.serviceName}</h4>
            <p style="font-size: 0.9rem;"><strong>Barbero:</strong> ${app.barberName}</p>
            <p style="font-size: 0.9rem;"><strong>Fecha:</strong> ${formattedDate} - ${app.slot} hs</p>
            <p style="font-size: 0.85rem; color: var(--text-muted);"><strong>Cliente:</strong> ${app.clientName} (${app.clientPhone})</p>
          </div>
        `;
      }).join('');

      turnosList.querySelectorAll('.cancel-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const idToCancel = e.currentTarget.getAttribute('data-id');
          if (confirm('¿Seguro que querés cancelar este turno?')) {
            const updated = getStoredAppointments().filter(a => a.id !== idToCancel);
            saveAppointments(updated);
            renderMyTurnos();
            renderSlots();
          }
        });
      });
    }

    if (window.lucide) {
      lucide.createIcons();
    }
  }

  // Auto-refresh slots periodically (every 60s) to update availability as time advances
  setInterval(() => {
    if (state.selectedDate === getTodayString()) {
      renderSlots();
    }
  }, 60000);

  // INITIALIZE DATES
  renderDates();

});
