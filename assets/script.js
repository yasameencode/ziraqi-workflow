// ===========================================
// ZAmerican Iraq Workflow - Interactive JS
// ===========================================

document.addEventListener('DOMContentLoaded', () => {

  // ===== Active link tracking on scroll =====
  const sections = document.querySelectorAll('.section, .hero');
  const navLinks = document.querySelectorAll('.nav-link');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === '#' + id);
        });
      }
    });
  }, { rootMargin: '-30% 0px -60% 0px' });

  sections.forEach(section => observer.observe(section));

  // ===== Mobile menu toggle =====
  const menuToggle = document.getElementById('menuToggle');
  const sidebar = document.getElementById('sidebar');
  if (menuToggle && sidebar) {
    menuToggle.addEventListener('click', () => {
      sidebar.classList.toggle('open');
    });
    document.addEventListener('click', (e) => {
      if (!sidebar.contains(e.target) && !menuToggle.contains(e.target)) {
        sidebar.classList.remove('open');
      }
    });
  }

  // ===== Close sidebar on link click (mobile) =====
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 1024) {
        sidebar.classList.remove('open');
      }
    });
  });

  // ===== Revenue Calculator =====
  const calcInputs = document.querySelectorAll('.calc-input');
  if (calcInputs.length) {
    calcInputs.forEach(input => input.addEventListener('input', updateCalculator));
    updateCalculator();
  }

  function updateCalculator() {
    const users = +document.getElementById('calcUsers').value;
    const conversionRate = +document.getElementById('calcConversion').value;
    const planValue = +document.getElementById('calcPlan').value;
    const paymentMix = document.getElementById('calcPayment').value;

    document.getElementById('usersDisplay').textContent = users.toLocaleString('ar-IQ');
    document.getElementById('conversionDisplay').textContent = conversionRate + '٪';
    document.getElementById('planDisplay').textContent = planValue.toLocaleString('ar-IQ') + ' د.ع';

    const subscribers = Math.floor(users * (conversionRate / 100));
    const grossRevenueIqd = subscribers * planValue;
    const grossRevenueUsd = grossRevenueIqd / 1310;

    // Commission rates
    let commission = 0;
    if (paymentMix === 'zaincash') commission = 0.025;
    else if (paymentMix === 'apple') commission = 0.15;
    else if (paymentMix === 'mixed') commission = 0.05;

    const commissionAmount = grossRevenueIqd * commission;
    const netRevenueIqd = grossRevenueIqd - commissionAmount;
    const netRevenueUsd = netRevenueIqd / 1310;

    // Monthly hosting costs
    const monthlyHosting = 30; // USD
    const yearlyHosting = monthlyHosting * 12 * 1310;
    const finalIqd = netRevenueIqd - yearlyHosting;

    document.getElementById('resultSubscribers').textContent = subscribers.toLocaleString('ar-IQ');
    document.getElementById('resultGross').textContent = Math.round(grossRevenueIqd).toLocaleString('ar-IQ') + ' د.ع';
    document.getElementById('resultGrossUsd').textContent = '$' + Math.round(grossRevenueUsd).toLocaleString('en-US');
    document.getElementById('resultCommission').textContent = '- ' + Math.round(commissionAmount).toLocaleString('ar-IQ') + ' د.ع';
    document.getElementById('resultHosting').textContent = '- ' + Math.round(yearlyHosting).toLocaleString('ar-IQ') + ' د.ع';
    document.getElementById('resultNet').textContent = Math.round(finalIqd).toLocaleString('ar-IQ') + ' د.ع';
    document.getElementById('resultNetUsd').textContent = '$' + Math.round(finalIqd / 1310).toLocaleString('en-US');
  }

  // ===== Cost Calculator =====
  const costInputs = document.querySelectorAll('.cost-input');
  if (costInputs.length) {
    costInputs.forEach(input => input.addEventListener('input', updateCostCalculator));
    updateCostCalculator();
  }

  function updateCostCalculator() {
    const elevenLabsTier = document.getElementById('costElevenLabs');
    const hetznerTier = document.getElementById('costHetzner');
    const bunnyTier = document.getElementById('costBunny');
    const aiTools = document.getElementById('costAI');

    if (!elevenLabsTier) return;

    const totals = {
      elevenLabs: +elevenLabsTier.value,
      hetzner: +hetznerTier.value,
      bunny: +bunnyTier.value,
      ai: +aiTools.value,
      cloudflare: 0,
      domain: 1
    };

    const monthly = Object.values(totals).reduce((a,b) => a+b, 0);
    const yearly = monthly * 12;
    const oneTime = 99 + 25 + 10; // Apple + Google + Domain

    document.getElementById('costMonthlyTotal').textContent = '$' + monthly.toFixed(2);
    document.getElementById('costYearlyTotal').textContent = '$' + yearly.toFixed(2);
    document.getElementById('costOneTime').textContent = '$' + oneTime.toFixed(2);
    document.getElementById('costYearlyIqd').textContent = Math.round(yearly * 1310).toLocaleString('ar-IQ') + ' د.ع';
  }

  // ===== Print button =====
  const printBtn = document.getElementById('printBtn');
  if (printBtn) printBtn.addEventListener('click', () => window.print());

});
