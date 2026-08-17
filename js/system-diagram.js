/**
 * Dr Brandify - Interactive System Architecture Visualizer & Particle Canvas
 * Authority + Systems + Execution
 */

document.addEventListener('DOMContentLoaded', () => {
  initHeroParticleCanvas();
  initSystemVisualizer();
});

/* ==========================================================================
   1. Hero Lightweight Particle Network
   ========================================================================== */
function initHeroParticleCanvas() {
  const canvas = document.getElementById('heroParticleCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width = canvas.width = canvas.parentElement.offsetWidth;
  let height = canvas.height = canvas.parentElement.offsetHeight;

  const particles = [];
  const particleCount = Math.min(Math.floor(width * 0.04), 55);

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.6;
      this.vy = (Math.random() - 0.5) * 0.6;
      this.radius = Math.random() * 2 + 1;
      this.alpha = Math.random() * 0.5 + 0.2;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0, 229, 255, ${this.alpha})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function render() {
    ctx.clearRect(0, 0, width, height);

    // Draw connection lines
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          const lineAlpha = (1 - dist / 130) * 0.22;
          ctx.strokeStyle = `rgba(30, 120, 255, ${lineAlpha})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    // Update and draw particles
    particles.forEach(p => {
      p.update();
      p.draw();
    });

    requestAnimationFrame(render);
  }

  render();

  window.addEventListener('resize', () => {
    width = canvas.width = canvas.parentElement.offsetWidth;
    height = canvas.height = canvas.parentElement.offsetHeight;
  }, { passive: true });
}

/* ==========================================================================
   2. Interactive System Architecture Node Visualizer
   ========================================================================== */
const systemData = {
  automation: {
    title: "AI Automation & Workflows",
    badge: "Operational Velocity",
    metrics: "70% Manual Time Eliminated",
    desc: "Autonomous trigger-action systems that bridge CRM, sales pipelines, messaging channels, and client fulfillment without human latency.",
    deliverable: "Autonomous multi-app triggers, webhook engines, real-time pipeline auto-progression."
  },
  agents: {
    title: "AI Agents & Business Intelligence",
    badge: "24/7 Cognitive Execution",
    metrics: "Instant 0s Response Latency",
    desc: "Context-aware AI agents trained on company data that qualify inbound leads, schedule consultations, and deliver executive BI dashboards in real-time.",
    deliverable: "Custom fine-tuned RAG agents, live CRM sync, predictive revenue modeling."
  },
  web: {
    title: "High-Performance Custom Web Development",
    badge: "Core Web Vitals < 1.2s LCP",
    metrics: "99.9% Perceived Speed & Uptime",
    desc: "Clean, ultra-fast, cinematic digital hubs built for high conversion. Zero template bloat, Edge-delivered, WCAG 2.1 AA accessible.",
    deliverable: "Framer/Next.js architectures, modern headless CMS, frictionless UX architecture."
  },
  marketing: {
    title: "Predictive Performance Marketing",
    badge: "Algorithmic Ad Scaling",
    metrics: "3.2x Average ROAS Uplift",
    desc: "Multi-channel paid media (Meta, Google, LinkedIn) synchronized with automated retargeting funnels and algorithmic budget optimization.",
    deliverable: "High-intent creative matrix, CAPI server-side tracking, ROAS scaling blueprints."
  },
  seo: {
    title: "Next-Gen SEO, AEO & GEO Engine",
    badge: "AI Search Dominance",
    metrics: "Search Overviews & Perplexity Citations",
    desc: "Optimized for Google Organic, ChatGPT, Perplexity, Claude and AI Answer Engines through structured schema, llms.txt, and entity authority.",
    deliverable: "Semantic Entity graphs, FAQ Schema, AEO generative knowledge indexing."
  },
  cro: {
    title: "Sales Funnels & Conversion Rate Optimization",
    badge: "Frictionless Conversion",
    metrics: "+48% Lead Capture Efficiency",
    desc: "Data-driven behavioral tracking, heatmaps, interactive decision trees, and multi-step qualification engines that convert high-ticket traffic.",
    deliverable: "Interactive quiz funnels, micro-copy testing, multi-step booking architecture."
  },
  retention: {
    title: "Email & Retention Marketing",
    badge: "LTV Expansion",
    metrics: "+38% Client Lifetime Value",
    desc: "Dynamic behavioral email workflows, re-engagement automations, and post-purchase sequences that turn single transactions into loyal client relationships.",
    deliverable: "Segmented nurture flows, AI dynamic copy personalization, churn mitigation triggers."
  },
  crm: {
    title: "Centralized Intelligence & CRM Data Lake",
    badge: "Single Source of Truth",
    metrics: "100% Attribution Transparency",
    desc: "Unified data layer connecting all 7 pillars into a cohesive feedback loop, ensuring marketing, sales, and operations share real-time intelligence.",
    deliverable: "Multi-touch attribution, real-time executive dashboard, webhook synchronization."
  }
};

function initSystemVisualizer() {
  const nodeButtons = document.querySelectorAll('.system-tab-btn');
  const svgNodes = document.querySelectorAll('.node-group');
  const titleEl = document.getElementById('activeSystemTitle');
  const badgeEl = document.getElementById('activeSystemBadge');
  const metricEl = document.getElementById('activeSystemMetric');
  const descEl = document.getElementById('activeSystemDesc');
  const deliverableEl = document.getElementById('activeSystemDeliverable');

  if (!titleEl) return;

  function setActiveSystem(systemKey) {
    const data = systemData[systemKey];
    if (!data) return;

    // Update text and info
    titleEl.textContent = data.title;
    badgeEl.textContent = data.badge;
    metricEl.textContent = data.metrics;
    descEl.textContent = data.desc;
    if (deliverableEl) deliverableEl.textContent = data.deliverable;

    // Update Tab buttons
    nodeButtons.forEach(btn => {
      if (btn.getAttribute('data-node') === systemKey) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    // Update SVG Nodes
    svgNodes.forEach(node => {
      if (node.getAttribute('data-node') === systemKey) {
        node.classList.add('active');
      } else {
        node.classList.remove('active');
      }
    });
  }

  // Click on Tab buttons
  nodeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const nodeKey = btn.getAttribute('data-node');
      setActiveSystem(nodeKey);
    });
  });

  // Click on SVG visualizer nodes
  svgNodes.forEach(node => {
    node.addEventListener('click', () => {
      const nodeKey = node.getAttribute('data-node');
      setActiveSystem(nodeKey);
    });
  });

  // Auto-cycle through nodes every 6s if not interacted
  let cycleIndex = 0;
  const keys = Object.keys(systemData);
  let autoCycle = setInterval(() => {
    cycleIndex = (cycleIndex + 1) % keys.length;
    setActiveSystem(keys[cycleIndex]);
  }, 6000);

  const container = document.querySelector('.system-visualizer-container');
  if (container) {
    container.addEventListener('mouseenter', () => clearInterval(autoCycle));
  }
}
