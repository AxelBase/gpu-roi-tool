<!-- src/routes/terms/+page.svelte -->
<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Terms and Conditions | GPU Mining ROI Tool</title>
  <meta name="description" content="Terms of use for the GPU Mining ROI Tool, a free client-side profitability calculator." />
  <meta property="og:title" content="Terms and Conditions | GPU Mining ROI Tool" />
  <meta property="og:description" content="Terms of use for the GPU Mining ROI Tool, a free client-side profitability calculator." />
  <meta property="og:url" content="{base}/terms" />
  <meta property="og:type" content="article" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/">Home</a>
    <span>/</span>
    <p>Terms and Conditions</p>
  </div>

  <article class="prose">
    <h1>Terms and Conditions</h1>

    <p class="post-meta">Effective Date: December 26, 2025</p>

    <h2>1. Acceptance of Terms</h2>
    <p>By accessing or using the <strong>GPU Mining ROI Tool</strong> (the "Tool"), you agree to be bound by these Terms and Conditions. This Tool is provided free of charge as a static web application for calculating cryptocurrency mining profitability. If you do not agree with any part of these terms, please refrain from using the Tool.</p>

    <h2>2. Nature of the Tool</h2>
    <p>The GPU Mining ROI Tool is a <strong>client-side calculator</strong> that performs all computations in your browser. It provides estimates of payback periods, daily profits, and operational costs based on user-provided inputs. Results are <em>mathematical projections only</em> and should not be considered financial advice.</p>

    <h2>3. No Warranties</h2>
    <p>The Tool is provided "as is" without warranties of any kind, express or implied. We do not guarantee:</p>
    <ul>
      <li>Accuracy or completeness of calculations under all conditions</li>
      <li>Suitability for any specific mining operation or investment decision</li>
      <li>Continuous availability or error-free operation</li>
      <li>Compatibility with all browsers or devices</li>
    </ul>
    <p>Cryptocurrency mining involves significant financial risk. Users are solely responsible for verifying inputs and interpreting results.</p>

    <h2>4. User Responsibilities</h2>
    <p>You agree to:</p>
    <ul>
      <li>Provide accurate inputs for meaningful results</li>
      <li>Use the Tool only for lawful purposes</li>
      <li>Not attempt to reverse-engineer, modify, or distribute the Tool without permission</li>
      <li>Accept that shared URLs may expose your calculation parameters to others</li>
    </ul>

    <h2>5. Limitation of Liability</h2>
    <p>In no event shall the developers or providers of the Tool be liable for any direct, indirect, incidental, or consequential damages arising from use of the Tool, including but not limited to financial losses from mining decisions based on its outputs.</p>

    <h2>6. Intellectual Property</h2>
    <p>The Tool's source code and design are open-source where applicable. Commercial redistribution or creation of derivative works requires appropriate attribution and compliance with applicable licenses.</p>

    <h2>7. Changes to Terms</h2>
    <p>We reserve the right to modify these Terms and Conditions at any time. Updates will be posted on this page with a new effective date.</p>

    <h2>8. Governing Law</h2>
    <p>These terms shall be governed by general principles of fair use and open web standards.</p>

    <p class="italic-note">Use the GPU Mining ROI Tool responsibly and always conduct independent research before making investment decisions.</p>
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