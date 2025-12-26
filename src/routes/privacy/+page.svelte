<!-- src/routes/privacy/+page.svelte -->
<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Privacy Policy | GPU Mining ROI Tool</title>
  <meta name="description" content="Learn how the GPU Mining ROI Tool protects your privacy with a fully client-side, no-data-collection approach." />
  <meta property="og:title" content="Privacy Policy | GPU Mining ROI Tool" />
  <meta property="og:description" content="Learn how the GPU Mining ROI Tool protects your privacy with a fully client-side, no-data-collection approach." />
  <meta property="og:url" content="{base}/privacy" />
  <meta property="og:type" content="article" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/">Home</a>
    <span>/</span>
    <p>Privacy Policy</p>
  </div>

  <article class="prose">
    <h1>Privacy Policy</h1>

    <p class="post-meta">Effective Date: December 26, 2025</p>

    <h2>1. Introduction</h2>
    <p>Welcome to the <strong>GPU Mining ROI Tool</strong>, a completely client-side web application designed to help cryptocurrency miners accurately calculate hardware profitability and payback periods. This Privacy Policy explains our approach to user privacy. We prioritize <em>complete data isolation</em> and operate under a strict <strong>no-collection principle</strong>. All calculations occur entirely within your browser, and <strong>no information is ever transmitted to us or any third party</strong>.</p>

    <h2>2. Information We Do Not Collect</h2>
    <p>The tool is built to function without gathering any data from users. Specifically, we do not collect:</p>
    <ul>
      <li><strong>Personal Information</strong>: Names, email addresses, IP addresses, or any identifiers.</li>
      <li><strong>Usage Data</strong>: Browser details, device information, location, or session analytics.</li>
      <li><strong>Input Data</strong>: Hardware costs, hash rates, power consumption, electricity rates, reward estimates, or any advanced parameters you enter remain exclusively on your device.</li>
      <li><strong>Tracking Data</strong>: No cookies, local storage persistence, analytics scripts, or tracking pixels are used.</li>
    </ul>
    <p>Since everything processes locally via JavaScript, your inputs never leave your browser.</p>

    <h2>3. How the Tool Operates</h2>
    <p>All functionality is <strong>client-side only</strong>:</p>
    <ul>
      <li>Inputs are processed in real time using pure JavaScript calculations.</li>
      <li>Results, breakdowns, and profitability projections are generated instantly in your browser.</li>
      <li>URL parameters are used solely for sharing calculation states and are not logged or stored.</li>
      <li>No server requests are made beyond loading the static application files.</li>
    </ul>
    <p>This architecture ensures <em>absolute privacy</em> even when handling sensitive financial planning data.</p>

    <h2>4. Third-Party Services</h2>
    <p>We do not integrate any external analytics, advertising, or tracking services. The application uses only static assets and Bootstrap via CDN for styling, which do not collect personal data. Any external libraries are loaded without tracking capabilities.</p>

    <h2>5. Data Security</h2>
    <p>Because no data is transmitted or stored by us, traditional server-side security concerns do not apply. Users are encouraged to maintain secure browsing habits, use updated browsers, and avoid sharing URLs containing sensitive calculation parameters if privacy is a concern.</p>

    <h2>6. Changes to This Policy</h2>
    <p>We may update this Privacy Policy periodically. Changes will be reflected on this page with an updated effective date. Continued use of the tool constitutes acceptance of the current policy.</p>

    <h2>7. Contact</h2>
    <p>Questions about this Privacy Policy can be directed through our public repository or community channels.</p>

    <p class="italic-note">Your mining calculations remain <strong>100% private</strong> — exactly as intended.</p>
  </article>
</div>

<style>
  .post-layout {
    max-width: 800px;
    padding-top: 2rem;
    padding-bottom: 4rem;
  }

  .breadcrumbs {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 1.5rem;
    font-size: 0.9rem;
    color: var(--color-text-muted);
  }

  .breadcrumbs a {
    color: var(--primary-accent);
    text-decoration: none;
  }

  .breadcrumbs a:hover {
    text-decoration: underline;
  }

  .breadcrumbs p {
    margin: 0;
  }

  .prose {
    line-height: 1.8;
    color: var(--color-text-main);
  }

  .prose .post-meta {
    color: var(--color-text-muted);
    font-size: 0.9rem;
    margin-bottom: 2rem;
    border-bottom: 1px solid var(--glass-border);
    padding-bottom: 1rem;
  }

  .prose h1,
  .prose h2 {
    color: var(--primary-accent);
    font-weight: 700;
  }

  .prose h1 {
    font-size: 2.5rem;
    margin-bottom: 0.5rem;
  }

  .prose h2 {
    font-size: 1.8rem;
    margin-top: 2.5rem;
    border-bottom: 1px solid var(--glass-border);
    padding-bottom: 0.5rem;
  }

  .prose p {
    margin-bottom: 1.2rem;
    font-size: 1.05rem;
  }

  .prose ul {
    list-style-type: none;
    padding-left: 0;
    margin: 1.5rem 0;
  }

  .prose ul li {
    position: relative;
    padding-left: 1.8rem;
    margin-bottom: 0.8rem;
    font-size: 1.05rem;
  }

  .prose ul li::before {
    content: '→';
    position: absolute;
    left: 0;
    color: var(--primary-accent);
    font-weight: bold;
    font-size: 1.2em;
  }

  .prose .italic-note {
    font-style: italic;
    color: var(--color-text-muted);
    text-align: center;
    margin-top: 3rem;
    font-size: 1.1rem;
    padding: 1.5rem;
    background: var(--glass-bg);
    border-radius: var(--radius-bubbly);
    border: 1px solid var(--glass-border);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
  }

  /* Smooth transitions for dark/light mode */
  .prose,
  .breadcrumbs,
  .post-meta,
  .italic-note {
    transition: color 0.4s ease, border-color 0.4s ease, background 0.4s ease;
  }
</style>