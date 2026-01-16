<script lang="ts">
  import { base } from '$app/paths';
  import { slide, fade } from 'svelte/transition';
  import '../app.css';

  let isDarkMode = false;
  let isDropdownOpen = false;

  const paypalUsername = 'AxelLab427';           // kept from file 2 (though not used anymore)
  const bmacUsername = 'axelbase';               // from file 1
  const btcAddress = 'bc1q3p0e6vt492m4w4fpz5m2cl4zcfuqqkgaj6myc9';

  function toggleTheme() {
    isDarkMode = !isDarkMode;
    document.body.dataset.bsTheme = isDarkMode ? 'dark' : 'light';
  }

  function toggleDropdown() { isDropdownOpen = !isDropdownOpen; }
  function closeDropdown() { isDropdownOpen = false; }

  function clickOutside(node: HTMLElement) {
    const handleClick = (event: MouseEvent) => {
      if (node && !node.contains(event.target as Node)) {
        node.dispatchEvent(new CustomEvent('click_outside'));
      }
    };
    document.addEventListener('click', handleClick, true);
    return { destroy() { document.removeEventListener('click', handleClick, true); } };
  }
</script>

<header class="fixed-top p-3 w-100" style="z-index: 1050;">
  <nav class="container glass rounded-pill px-4 py-2 d-flex justify-content-between align-items-center shadow-sm" style="max-width: 1100px;">
    
    <div class="d-flex align-items-center gap-3">
      <a href="{base}/" class="d-flex align-items-center text-decoration-none logo-group">
        <img src="{base}/AxelLab-Logo.ico" alt="Logo" class="navbar-logo" />
        <span class="ms-2 fw-bold fs-5 brand-text">AxelBase</span>
      </a>

      <div class="position-relative" use:clickOutside on:click_outside={closeDropdown}>
        <button 
          class="btn btn-coffee rounded-pill d-flex align-items-center gap-2 shadow-sm" 
          on:click={toggleDropdown}
        >
          <i class="bi bi-cup-hot-fill steam-icon"></i>
          <span class="d-none d-md-inline fw-semibold">Coffee</span>
        </button>

        {#if isDropdownOpen}
          <div 
            class="dropdown-menu-custom glass mt-2" 
            transition:slide={{ duration: 220 }}
          >
            <a 
              href="https://buymeacoffee.com/{bmacUsername}" 
              target="_blank" 
              rel="noopener" 
              on:click={closeDropdown}
              class="support-item"
            >
              <span class="amount">$3</span> Coffee
            </a>
            
            <a 
              href="https://buymeacoffee.com/{bmacUsername}" 
              target="_blank" 
              rel="noopener" 
              on:click={closeDropdown}
              class="support-item"
            >
              <span class="amount">$5</span> Two Coffees
            </a>

            <a 
              href="https://buymeacoffee.com/{bmacUsername}" 
              target="_blank" 
              rel="noopener" 
              on:click={closeDropdown}
              class="support-item"
            >
              <span class="amount">$10</span> Big Thanks
            </a>

            <a 
              href="https://buymeacoffee.com/{bmacUsername}" 
              target="_blank" 
              rel="noopener" 
              on:click={closeDropdown}
              class="support-item custom-amount"
            >
              Custom Amount
            </a>

            <a 
              href="bitcoin:{btcAddress}?label=AxelBase&message=Thanks%20for%20the%20support%21"
              target="_blank"
              on:click={closeDropdown}
              class="support-item custom-amount crypto-item"
            >
              Donate BTC
            </a>
          </div>
        {/if}
      </div>
    </div>

    <div class="d-flex align-items-center gap-3">
      <ul class="nav d-none d-lg-flex align-items-center gap-2">
        <li><a class="nav-link-custom" href="{base}/">Home</a></li>
        <li><a class="nav-link-custom" href="{base}/#about">About</a></li>
        <li><a class="nav-link-custom" href="{base}/#faq">FAQ</a></li>
        <li><a class="btn btn-primary btn-sm ms-2" href="{base}/blog">Blog</a></li>
      </ul>

      <button class="btn-theme-toggle" on:click={toggleTheme} aria-label="Toggle Theme">
        <i class="bi {isDarkMode ? 'bi-sun-fill' : 'bi-moon-stars-fill'}"></i>
      </button>
    </div>
  </nav>
</header>

<main style="padding-top: 100px;">
  <slot />
</main>

<footer class="glass border-top py-3 mt-5">
  <div class="container d-flex flex-column flex-sm-row justify-content-between align-items-center small text-muted">
    <span>© {new Date().getFullYear()} AxelBase GPU Mining ROI Tool</span>
    <div class="d-flex gap-4">
      <a href="{base}/privacy" class="text-decoration-none text-muted">Privacy</a>
      <a href="{base}/terms" class="text-decoration-none text-muted">Terms</a>
    </div>
  </div>
</footer>

<style>
  .navbar-logo { height: 35px; transition: transform 0.3s ease; }
  .logo-group:hover .navbar-logo { transform: rotate(15deg) scale(1.1); }
  .brand-text { color: var(--primary-accent); }

  /* Support button – trying to blend both styles */
  .btn-coffee {
    background: linear-gradient(135deg, #2A6478 0%, #1e4a59 100%);
    color: white;
    font-weight: 600;
    border: none;
    font-size: 0.9rem;
    padding: 0.55rem 1.1rem;
    transition: all 0.3s ease;
  }

  .btn-coffee:hover {
    background: linear-gradient(135deg, #3a7a92 0%, #2a5c70 100%);
    transform: translateY(-2px);
    box-shadow: 0 6px 18px rgba(42, 100, 120, 0.35);
  }

  .btn-theme-toggle {
    width: 40px; height: 40px; border-radius: 50%;
    border: 1px solid var(--glass-border);
    background: var(--glass-bg);
    color: var(--primary-accent);
    display: flex; align-items: center; justify-content: center;
    transition: all 0.3s ease;
  }

  .btn-theme-toggle:hover {
    transform: scale(1.1) rotate(15deg);
    background: var(--primary-accent);
    color: white;
  }

  .nav-link-custom {
    text-decoration: none;
    color: var(--color-text-muted);
    font-weight: 600;
    padding: 5px 12px;
    transition: color 0.3s;
  }

  .nav-link-custom:hover { color: var(--primary-accent); }

  .dropdown-menu-custom {
    position: absolute;
    top: 120%;
    left: 0;
    min-width: 220px;
    padding: 8px 0;
    border-radius: 16px;
    display: flex;
    flex-direction: column;
    gap: 3px;
    z-index: 1000;
  }

  .support-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px 18px;
    color: var(--color-text-main);
    text-decoration: none;
    font-size: 0.95rem;
    transition: all 0.2s ease;
    border-radius: 10px;
    margin: 0 6px;
  }

  .support-item:hover {
    background: var(--primary-accent);
    color: white;
    transform: translateX(4px);
  }

  .amount {
    font-weight: 700;
    font-size: 1.1rem;
    min-width: 36px;
  }

  .custom-amount {
    font-weight: 600;
    color: var(--primary-accent);
    justify-content: center !important;
    border-top: 1px solid rgba(128,128,128,0.15);
    margin-top: 6px;
    padding-top: 12px;
  }

  .crypto-item {
    color: #f59e0b;
    font-weight: 600;
  }

  .crypto-item:hover {
    background: #d97706;
    color: white;
  }

  @keyframes steam {
    0% { transform: translateY(0); opacity: 1; }
    100% { transform: translateY(-3px); opacity: 0.5; }
  }

  .steam-icon {
    animation: steam 2s infinite alternate;
    font-size: 1.2rem;
  }
</style>