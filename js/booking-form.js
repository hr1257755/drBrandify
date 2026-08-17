/**
 * Dr Brandify - Multi-Step Strategy Call Qualifier & Booking Wizard
 * Authority + Systems + Execution
 */

document.addEventListener('DOMContentLoaded', () => {
  initBookingWizard();
  initWhatsAppDirect();
});

function initBookingWizard() {
  const wizard = document.getElementById('bookingWizard');
  if (!wizard) return;

  let currentStep = 1;
  const totalSteps = 4;

  const steps = wizard.querySelectorAll('.wizard-step-content');
  const nodes = wizard.querySelectorAll('.wizard-step-node');
  const progressFill = wizard.querySelector('.wizard-progress-fill');

  const btnPrev = wizard.querySelector('#wizardBtnPrev');
  const btnNext = wizard.querySelector('#wizardBtnNext');
  const btnSubmit = wizard.querySelector('#wizardBtnSubmit');

  // Option select cards
  const optionBoxes = wizard.querySelectorAll('.select-option-box');
  optionBoxes.forEach(box => {
    box.addEventListener('click', () => {
      const group = box.getAttribute('data-group');
      // If single select in group, unselect siblings
      if (group) {
        wizard.querySelectorAll(`.select-option-box[data-group="${group}"]`).forEach(sibling => {
          sibling.classList.remove('selected');
        });
      }
      box.classList.toggle('selected');
    });
  });

  function updateStepUI() {
    // Update step visibility
    steps.forEach((stepEl, idx) => {
      if (idx + 1 === currentStep) {
        stepEl.classList.add('active');
      } else {
        stepEl.classList.remove('active');
      }
    });

    // Update node states
    nodes.forEach((node, idx) => {
      const stepNum = idx + 1;
      node.classList.remove('active', 'completed');
      if (stepNum === currentStep) {
        node.classList.add('active');
      } else if (stepNum < currentStep) {
        node.classList.add('completed');
      }
    });

    // Update progress line
    if (progressFill) {
      const percent = ((currentStep - 1) / (totalSteps - 1)) * 100;
      progressFill.style.width = `${percent}%`;
    }

    // Toggle button states
    if (btnPrev) {
      btnPrev.style.visibility = currentStep === 1 ? 'hidden' : 'visible';
    }

    if (currentStep === totalSteps) {
      if (btnNext) btnNext.style.display = 'none';
      if (btnSubmit) btnSubmit.style.display = 'inline-flex';
    } else {
      if (btnNext) btnNext.style.display = 'inline-flex';
      if (btnSubmit) btnSubmit.style.display = 'none';
    }
  }

  function validateStep(step) {
    if (step === 1) {
      const selected = wizard.querySelectorAll('.select-option-box[data-group="service"].selected');
      if (selected.length === 0) {
        if (window.showToast) window.showToast("Please select at least one primary growth objective.");
        return false;
      }
      return true;
    }
    if (step === 2) {
      const selected = wizard.querySelectorAll('.select-option-box[data-group="revenue"].selected');
      if (selected.length === 0) {
        if (window.showToast) window.showToast("Please select your current monthly revenue range.");
        return false;
      }
      return true;
    }
    if (step === 3) {
      const timeline = wizard.querySelector('#wizardTimeline');
      if (timeline && !timeline.value) {
        if (window.showToast) window.showToast("Please specify your desired implementation timeline.");
        return false;
      }
      return true;
    }
    if (step === 4) {
      const name = wizard.querySelector('#leadName');
      const email = wizard.querySelector('#leadEmail');
      const phone = wizard.querySelector('#leadPhone');

      if (!name || !name.value.trim()) {
        if (window.showToast) window.showToast("Please enter your full name.");
        return false;
      }
      if (!email || !email.value.trim() || !email.value.includes('@')) {
        if (window.showToast) window.showToast("Please enter a valid work email.");
        return false;
      }
      if (!phone || !phone.value.trim()) {
        if (window.showToast) window.showToast("Please enter your phone or WhatsApp number.");
        return false;
      }
      return true;
    }
    return true;
  }

  if (btnNext) {
    btnNext.addEventListener('click', (e) => {
      e.preventDefault();
      if (validateStep(currentStep)) {
        if (currentStep < totalSteps) {
          currentStep++;
          updateStepUI();
        }
      }
    });
  }

  if (btnPrev) {
    btnPrev.addEventListener('click', (e) => {
      e.preventDefault();
      if (currentStep > 1) {
        currentStep--;
        updateStepUI();
      }
    });
  }

  if (btnSubmit) {
    btnSubmit.addEventListener('click', (e) => {
      e.preventDefault();
      if (!validateStep(currentStep)) return;

      const name = wizard.querySelector('#leadName').value;
      const email = wizard.querySelector('#leadEmail').value;
      const company = wizard.querySelector('#leadCompany') ? wizard.querySelector('#leadCompany').value : 'N/A';
      const phone = wizard.querySelector('#leadPhone').value;

      // Extract selected services & revenue
      const selectedServices = Array.from(wizard.querySelectorAll('.select-option-box[data-group="service"].selected'))
        .map(el => el.querySelector('strong') ? el.querySelector('strong').textContent : el.textContent.trim())
        .join(', ');

      const selectedRevenue = wizard.querySelector('.select-option-box[data-group="revenue"].selected');
      const revText = selectedRevenue ? selectedRevenue.querySelector('strong').textContent : 'Undisclosed';

      // Simulate payload dispatch
      console.log('Lead Qualification Submitted:', { name, email, company, phone, selectedServices, revText });

      // Show Success State inside card
      wizard.innerHTML = `
        <div style="text-align: center; padding: 3rem 1.5rem;">
          <div style="width: 72px; height: 72px; border-radius: 50%; background: rgba(16, 185, 129, 0.15); border: 2px solid #10B981; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem; color: #10B981; font-size: 2rem;">
            ✓
          </div>
          <h3 style="margin-bottom: 0.75rem;">Strategy Session Confirmed</h3>
          <p style="color: var(--text-secondary); max-width: 520px; margin: 0 auto 1.5rem;">
            Thank you, <strong>${name}</strong>. Our AI Growth Architect is analyzing your diagnostic profile for <strong>${company}</strong>. We have sent a calendar invite to <strong>${email}</strong>.
          </p>
          <div style="display: flex; justify-content: center; gap: 1rem; flex-wrap: wrap;">
            <a href="https://wa.me/923221017735?text=Hi%20Dr%20Brandify,%20I%20just%20booked%20a%20Strategy%20Call%20for%20${encodeURIComponent(company)}" target="_blank" rel="noopener noreferrer" class="btn btn-cyan">
              Fast-Track via WhatsApp (+92 322 1017735)
            </a>
            <a href="index.html" class="btn btn-secondary">
              Back to Home
            </a>
          </div>
        </div>
      `;

      if (window.showToast) {
        window.showToast("Strategy session booked successfully!");
      }
    });
  }

  updateStepUI();
}

function initWhatsAppDirect() {
  const waButtons = document.querySelectorAll('[data-whatsapp-btn]');
  waButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const phone = "923221017735";
      const message = encodeURIComponent("Hi Dr Brandify, I'm interested in engineering an integrated AI Growth System for my business. I'd like to discuss a strategy session.");
      window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
    });
  });
}
