/**
 * Dr Brandify - Interactive Growth Diagnostics & Revenue Leakage Calculator
 * Calculates estimated revenue lost to fragmentation and projected growth multiplier
 */

document.addEventListener('DOMContentLoaded', () => {
  initGrowthCalculator();
});

function initGrowthCalculator() {
  const revSlider = document.getElementById('calcRevenue');
  const adSpendSlider = document.getElementById('calcAdSpend');
  const speedSlider = document.getElementById('calcSpeed');

  const revDisplay = document.getElementById('calcRevDisplay');
  const adSpendDisplay = document.getElementById('calcAdSpendDisplay');
  const speedDisplay = document.getElementById('calcSpeedDisplay');

  const leakageVal = document.getElementById('calcLeakageVal');
  const upsideVal = document.getElementById('calcUpsideVal');
  const pipelineMultiplier = document.getElementById('calcMultiplier');

  if (!revSlider || !leakageVal) return;

  function formatCurrency(val) {
    return '$' + Number(val).toLocaleString('en-US');
  }

  function calculate() {
    const monthlyRev = parseFloat(revSlider.value);
    const monthlyAdSpend = parseFloat(adSpendSlider.value);
    const followUpHours = parseFloat(speedSlider.value);

    // Update Slider Value Displays
    if (revDisplay) revDisplay.textContent = formatCurrency(monthlyRev);
    if (adSpendDisplay) adSpendDisplay.textContent = formatCurrency(monthlyAdSpend);
    if (speedDisplay) speedDisplay.textContent = followUpHours === 0 ? '< 5 mins (AI Instant)' : `${followUpHours} hours`;

    // Mathematical Growth Leakage Model
    // 1. Follow-up latency decay: Leads lose 60% probability if not contacted within 1 hr.
    const latencyPenalty = followUpHours > 0 ? Math.min(0.35, 0.08 * Math.log2(followUpHours + 1)) : 0.02;
    
    // 2. Fragmented funnel leakage: ~15% - 25% of ad spend is wasted without unified attribution and retargeting
    const adWaste = monthlyAdSpend * 0.28;

    // 3. Uncaptured organic/AEO & churn: ~8% of gross revenue
    const organicLeakage = monthlyRev * 0.08;

    // Total monthly leakage
    const monthlyLeakageTotal = (monthlyRev * latencyPenalty) + adWaste + organicLeakage;

    // Projected Annual Growth Potential with Dr Brandify Integrated System:
    // +25% to +60% annual revenue increase depending on baseline
    const projectedAnnualUpside = (monthlyLeakageTotal * 12 * 1.35) + (monthlyRev * 0.32 * 12);
    
    // Projected Pipeline Velocity Multiplier
    const multiplier = followUpHours > 12 ? '3.8x' : followUpHours > 2 ? '2.9x' : '2.1x';

    // Animate numbers
    leakageVal.textContent = formatCurrency(Math.round(monthlyLeakageTotal)) + '/mo';
    upsideVal.textContent = '+' + formatCurrency(Math.round(projectedAnnualUpside)) + '/yr';
    if (pipelineMultiplier) pipelineMultiplier.textContent = multiplier;
  }

  revSlider.addEventListener('input', calculate);
  adSpendSlider.addEventListener('input', calculate);
  speedSlider.addEventListener('input', calculate);

  // Initial Calculation Run
  calculate();
}
