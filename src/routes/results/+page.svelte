<script>
  import { base } from '$app/paths';
  import { page } from '$app/stores';
  import { onMount } from 'svelte';
  import { fade, fly, slide } from 'svelte/transition';
  import { calculateROI } from '$lib/miningLogic';

  let inputs = {};
  let results = {};

  onMount(() => {
    const params = $page.url.searchParams;
    inputs = {
      hardwareCost: params.get('hardwareCost') || '0',
      hashRate: params.get('hashRate') || '0',
      powerConsumption: params.get('powerConsumption') || '0',
      electricityCost: params.get('electricityCost') || '0',
      dailyReward: params.get('dailyReward') || '0',
      numGpus: params.get('numGpus') || '1',
      poolFee: params.get('poolFee') || '0',
      monthlyMaintenance: params.get('monthlyMaintenance') || '0',
      networkHashRate: params.get('networkHashRate') || '',
      blockTime: params.get('blockTime') || '',
      blockReward: params.get('blockReward') || '',
      coinPrice: params.get('coinPrice') || ''
    };
    results = calculateROI(inputs);
  });
</script>

<div class="container py-5" in:fade={{ duration: 400 }}>
  <div class="text-center mb-5">
    <h1 class="fw-bold display-5" style="color: var(--primary-accent);">ROI Analysis</h1>
    <p class="text-muted">Detailed breakdown of your mining investment</p>
  </div>

  <div class="row g-4">
    <div class="col-lg-4">
      <div class="glass-card h-100 p-4" in:fly={{ x: -20, delay: 100 }}>
        <h5 class="mb-4 fw-bold"><i class="bi bi-gear-fill me-2 text-primary"></i>Configuration</h5>
        <div class="d-flex flex-column gap-3 small">
          <div class="d-flex justify-content-between border-bottom pb-2">
            <span>Rig Size</span>
            <span class="fw-bold">{inputs.numGpus} GPU(s)</span>
          </div>
          <div class="d-flex justify-content-between border-bottom pb-2">
            <span>Total Hash</span>
            <span class="fw-bold">{inputs.hashRate * inputs.numGpus} MH/s</span>
          </div>
          <div class="d-flex justify-content-between border-bottom pb-2">
            <span>Rig Power</span>
            <span class="fw-bold">{inputs.powerConsumption * inputs.numGpus} W</span>
          </div>
          <div class="d-flex justify-content-between">
            <span>Electricity</span>
            <span class="fw-bold">${inputs.electricityCost}/kWh</span>
          </div>
          
          {#if results.isAutoReward}
            <div class="mt-2 p-2 rounded bg-primary bg-opacity-10 text-primary fw-bold text-center">
              Network Auto-Mode Active
            </div>
          {/if}
        </div>
      </div>
    </div>

    <div class="col-lg-8">
      <div class="glass-card h-100 p-4 p-md-5 border-0" style="background: linear-gradient(135deg, var(--glass-bg) 0%, rgba(var(--primary-accent-rgb), 0.05) 100%);" in:fly={{ x: 20, delay: 200 }}>
        <h4 class="mb-4 fw-bold"><i class="bi bi-calculator-fill me-2"></i>Profitability</h4>
        
        {#if results.error}
          <div class="alert alert-warning rounded-4 shadow-sm border-0 glass">
            <i class="bi bi-exclamation-triangle-fill me-2"></i> {results.error}
          </div>
        {:else}
          <div class="row g-4 mb-4">
            <div class="col-sm-6">
              <div class="p-3 glass rounded-4 text-center">
                <small class="text-muted d-block text-uppercase fw-bold">Daily Power Cost</small>
                <span class="fs-3 fw-bold text-danger">-${results.dailyElectricityCost}</span>
              </div>
            </div>
            <div class="col-sm-6">
              <div class="p-3 glass rounded-4 text-center">
                <small class="text-muted d-block text-uppercase fw-bold">Daily Net Profit</small>
                <span class="fs-3 fw-bold text-success">+${results.dailyProfit}</span>
              </div>
            </div>
            <div class="col-12">
              <div class="p-4 glass rounded-4 border-start border-4 shadow-sm" style="border-color: var(--primary-accent) !important;">
                <h5 class="fw-bold mb-1">Break-Even Point</h5>
                <p class="display-4 fw-bold mb-0" style="color: var(--primary-accent);">
                  {results.paybackDays} <span class="fs-4">Days</span>
                </p>
                <p class="text-muted mb-0 small">Roughly {results.paybackMonths} months based on current difficulty.</p>
              </div>
            </div>
          </div>
        {/if}

        <div class="mt-4">
          <button class="btn btn-outline-secondary w-100 rounded-pill mb-3" type="button" data-bs-toggle="collapse" data-bs-target="#breakdownCollapse">
            <i class="bi bi-list-stars me-2"></i>View Detailed Data
          </button>
          
          <div class="collapse" id="breakdownCollapse">
            <div class="p-3 glass rounded-4 small">
              <ul class="list-group list-group-flush bg-transparent">
                <li class="list-group-item bg-transparent d-flex justify-content-between"><span>Total Investment:</span> <strong>${results.totalHardwareCost}</strong></li>
                <li class="list-group-item bg-transparent d-flex justify-content-between"><span>Effective Hash:</span> <strong>{results.effectiveHashRate} MH/s</strong></li>
                <li class="list-group-item bg-transparent d-flex justify-content-between"><span>Pool Fee:</span> <strong>{results.poolFee}%</strong></li>
                {#if results.isAutoReward}
                  <li class="list-group-item bg-transparent d-flex justify-content-between text-primary"><span>Daily Coins:</span> <strong>{results.dailyCoins}</strong></li>
                {/if}
                <li class="list-group-item bg-transparent d-flex justify-content-between"><span>Net Daily Profit:</span> <strong class="text-success">${results.dailyProfit}</strong></li>
              </ul>
            </div>
          </div>
        </div>

        <div class="mt-5 d-flex gap-3">
          <a href="{base}/" class="btn btn-primary px-4 shadow-sm">
            <i class="bi bi-arrow-left me-2"></i>Recalculate
          </a>
        </div>
      </div>
    </div>
  </div>
</div>

<style>
  .list-group-item { border-color: var(--glass-border); color: var(--color-text-main); }
</style>