<script>
  import { base } from '$app/paths';
  import { goto } from '$app/navigation';
  import { fade, fly, slide } from 'svelte/transition';

  let hardwareCost = '';
  let hashRate = '';
  let powerConsumption = '';
  let electricityCost = '';
  let dailyReward = '';
  let numGpus = '1';
  let poolFee = '';
  let monthlyMaintenance = '';
  let networkHashRate = '';
  let blockTime = '';
  let blockReward = '';
  let coinPrice = '';
  let showAdvanced = false;

  function submit() {
    const params = new URLSearchParams({
      hardwareCost, hashRate, powerConsumption, electricityCost, dailyReward,
      numGpus, poolFee, monthlyMaintenance, networkHashRate, blockTime, blockReward, coinPrice
    });
    goto(`${base}/results?${params.toString()}`);
  }
</script>

<div class="container py-5" in:fade={{ duration: 600 }}>
  <div class="text-center mb-5" in:fly={{ y: -20, duration: 800 }}>
    <h1 class="display-4 fw-bold text-gradient mb-2">GPU Mining ROI</h1>
    <p class="text-muted-custom lead">Professional profitability analysis with Pearl Precision.</p>
  </div>

  <div class="row justify-content-center">
    <div class="col-xl-10">
      <div class="glass-card main-form-card p-4 p-md-5 mb-5 shadow-lg">
        <form on:submit|preventDefault={submit} class="row g-4">
          <div class="col-md-6">
            <label for="hardwareCost" class="form-label fw-bold small text-uppercase">Hardware Cost / GPU ($)</label>
            <input type="number" id="hardwareCost" bind:value={hardwareCost} class="form-control form-control-lg" placeholder="1200" step="0.01" required>
          </div>
          <div class="col-md-6">
            <label for="hashRate" class="form-label fw-bold small text-uppercase">Hash Rate / GPU (MH/s)</label>
            <input type="number" id="hashRate" bind:value={hashRate} class="form-control form-control-lg" placeholder="60" step="0.01" required>
          </div>
          <div class="col-md-4">
            <label for="powerConsumption" class="form-label fw-bold small text-uppercase">Power (Watts)</label>
            <input type="number" id="powerConsumption" bind:value={powerConsumption} class="form-control form-control-lg" placeholder="250" step="1" required>
          </div>
          <div class="col-md-4">
            <label for="electricityCost" class="form-label fw-bold small text-uppercase">Elec. Cost ($/kWh)</label>
            <input type="number" id="electricityCost" bind:value={electricityCost} class="form-control form-control-lg" placeholder="0.10" step="0.001" required>
          </div>
          <div class="col-md-4">
            <label for="dailyReward" class="form-label fw-bold small text-uppercase">Daily Reward ($)</label>
            <input type="number" id="dailyReward" bind:value={dailyReward} class="form-control form-control-lg" placeholder="2.50" step="0.01" required>
          </div>
          
          <div class="col-12 mt-4">
            <div class="d-flex flex-column flex-md-row gap-3">
              <button type="submit" class="btn btn-primary btn-lg flex-grow-1 py-3 shadow-hover">
                <i class="bi bi-calculator me-2"></i>Calculate ROI
              </button>
              <button type="button" on:click={() => showAdvanced = !showAdvanced} class="btn btn-outline-secondary btn-lg py-3 rounded-pill text-custom">
                <i class="bi {showAdvanced ? 'bi-chevron-up' : 'bi-sliders'} me-2"></i>
                {showAdvanced ? 'Hide Options' : 'Advanced Options'}
              </button>
            </div>
          </div>

          {#if showAdvanced}
            <div class="col-12 mt-4" transition:slide>
              <div class="p-4 rounded-4 advanced-section">
                <h5 class="fw-bold mb-4 text-gradient">Rig & Pool Configuration</h5>
                <div class="row g-4">
                  <div class="col-md-4">
                    <label for="numGpus" class="form-label small fw-bold">Number of GPUs</label>
                    <input type="number" id="numGpus" bind:value={numGpus} class="form-control" placeholder="1">
                  </div>
                  <div class="col-md-4">
                    <label for="poolFee" class="form-label small fw-bold">Pool Fee (%)</label>
                    <input type="number" id="poolFee" bind:value={poolFee} class="form-control" placeholder="1">
                  </div>
                  <div class="col-md-4">
                    <label for="monthlyMaintenance" class="form-label small fw-bold">Monthly Maintenance ($)</label>
                    <input type="number" id="monthlyMaintenance" bind:value={monthlyMaintenance} class="form-control" placeholder="0">
                  </div>
                </div>

                <h5 class="mt-5 mb-3 fw-bold text-gradient">Network Overrides</h5>
                <div class="row g-4">
                  <div class="col-md-6">
                    <label for="networkHashRate" class="form-label small fw-bold">Network Hash Rate (MH/s)</label>
                    <input type="number" id="networkHashRate" bind:value={networkHashRate} class="form-control">
                  </div>
                  <div class="col-md-6">
                    <label for="blockTime" class="form-label small fw-bold">Block Time (s)</label>
                    <input type="number" id="blockTime" bind:value={blockTime} class="form-control">
                  </div>
                  <div class="col-md-6">
                    <label for="blockReward" class="form-label small fw-bold">Block Reward (coins)</label>
                    <input type="number" id="blockReward" bind:value={blockReward} class="form-control">
                  </div>
                  <div class="col-md-6">
                    <label for="coinPrice" class="form-label small fw-bold">Coin Price ($)</label>
                    <input type="number" id="coinPrice" bind:value={coinPrice} class="form-control">
                  </div>
                </div>
              </div>
            </div>
          {/if}
        </form>
      </div>
    </div>
  </div>

  <div class="row g-4 mt-4">
    <div class="col-md-4" in:fly={{ y: 30, delay: 200, duration: 800 }}>
      <section id="about" class="info-card glass-card p-4 h-100 border-0 shadow-hover">
        <div class="icon-circle mb-3"><i class="bi bi-info-circle"></i></div>
        <h4 class="fw-bold mb-3 text-gradient">About</h4>
        <div class="scroll-area">
          <p>The GPU Mining ROI Tool is a sophisticated, privacy-focused web application dedicated to providing cryptocurrency miners with accurate and transparent profitability analysis. All computations happen directly in your browser.</p>
          <p>The primary objective is to calculate the payback period—the time required to recover hardware investment costs after deducting operational expenses like electricity and fees.</p>
          <p>Electricity cost modeling converts power in watts to kilowatt-hours, accurately reflecting typical 24/7 mining behavior.</p>
        </div>
      </section>
    </div>

    <div class="col-md-4" in:fly={{ y: 30, delay: 400, duration: 800 }}>
      <section id="how-to-use" class="info-card glass-card p-4 h-100 border-0 shadow-hover">
        <div class="icon-circle mb-3"><i class="bi bi-lightning-charge"></i></div>
        <h4 class="fw-bold mb-3 text-gradient">How to Use</h4>
        <div class="scroll-area">
          <p>Enter the five core parameters: Hardware Cost, Hash Rate, Power Consumption, Electricity Rate, and Estimated Daily Reward.</p>
          <p>Click <strong>Calculate ROI</strong> to see results instantly. Use <strong>Advanced Options</strong> for multi-GPU setups and pool fee adjustments.</p>
          <p>Network statistics (block time, block reward, etc.) can be used to override manual reward inputs for a more objective projection.</p>
        </div>
      </section>
    </div>

    <div class="col-md-4" in:fly={{ y: 30, delay: 600, duration: 800 }}>
      <section id="faq" class="info-card glass-card p-4 h-100 border-0 shadow-hover">
        <div class="icon-circle mb-3"><i class="bi bi-patch-question"></i></div>
        <h4 class="fw-bold mb-3 text-gradient">FAQ</h4>
        <div class="scroll-area">
          <p><strong>How accurate are the results?</strong> Projections are as accurate as your inputs. Always verify current network difficulty and coin prices.</p>
          <p><strong>Why show no payback possible?</strong> If daily electricity costs exceed rewards, the operation is fundamentally unprofitable.</p>
          <p><strong>Is my data private?</strong> Yes. Inputs never leave your device. The tool is algorithm-agnostic and supports any proof-of-work coin.</p>
        </div>
      </section>
    </div>
  </div>
</div>

<style>
  :root {
    --primary-accent: #2A6478;
    --primary-accent-hover: #1e4a59;
    --primary-accent-rgb: 42, 100, 120;
    --glass-bg: rgba(255, 255, 255, 0.75);
    --glass-border: rgba(255, 255, 255, 0.4);
    --text-main: #2c3e50;
    --text-muted: #546e7a;
    --input-bg: rgba(255, 255, 255, 0.9);
  }

  :global([data-bs-theme="dark"]) {
    --glass-bg: rgba(30, 41, 59, 0.7);
    --glass-border: rgba(255, 255, 255, 0.1);
    --text-main: #f1f5f9;
    --text-muted: #94a3b8;
    --input-bg: rgba(15, 23, 42, 0.6);
  }

  .text-gradient {
    background: linear-gradient(135deg, var(--primary-accent), #4a90a4);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  .text-muted-custom { color: var(--text-muted); }
  .text-custom { color: var(--text-main); }

  .glass-card {
    background: var(--glass-bg);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border: 1px solid var(--glass-border);
    border-radius: 30px;
    box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.1);
    transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s ease;
  }

  .shadow-hover:hover {
    transform: translateY(-8px);
    box-shadow: 0 15px 45px rgba(var(--primary-accent-rgb), 0.2);
    border-color: var(--primary-accent);
  }

  .info-card { display: flex; flex-direction: column; max-height: 480px; }

  .scroll-area {
    overflow-y: auto;
    padding-right: 12px;
    font-size: 0.95rem;
    color: var(--text-main);
    scrollbar-width: thin;
    scrollbar-color: var(--primary-accent) transparent;
  }

  .scroll-area::-webkit-scrollbar { width: 4px; }
  .scroll-area::-webkit-scrollbar-thumb { background: var(--primary-accent); border-radius: 10px; }

  .icon-circle {
    width: 50px; height: 50px;
    background: rgba(var(--primary-accent-rgb), 0.1);
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    color: var(--primary-accent); font-size: 1.5rem;
    transition: transform 0.6s ease, background 0.3s ease;
  }

  .info-card:hover .icon-circle {
    transform: rotateY(360deg);
    background: var(--primary-accent);
    color: white;
  }

  .btn-primary {
    background-color: var(--primary-accent) !important;
    border: none !important;
    border-radius: 50px !important;
    padding: 12px 28px !important;
    font-weight: 600;
  }

  .advanced-section {
    background: rgba(var(--primary-accent-rgb), 0.05);
    border: 1px dashed var(--glass-border);
    border-radius: 20px;
  }

  :global(.form-control) {
    background-color: var(--input-bg) !important;
    color: var(--text-main) !important;
    border: 1px solid var(--glass-border) !important;
    border-radius: 18px !important;
  }

  :global(.form-control::placeholder) {
    color: var(--text-muted) !important;
    opacity: 0.6;
  }
</style>