<!-- src/routes/blog/+page.svelte -->
<script lang="ts">
  import { base } from '$app/paths';

  const posts = [
    {
      href: '/blog/posts/post1',
      title: 'Introduction to the GPU Mining ROI Tool',
      description: 'A comprehensive overview of the tool and how it helps miners evaluate hardware profitability in real time.'
    },
    {
      href: '/blog/posts/post2',
      title: 'Understanding Payback Period Calculations',
      description: 'Deep dive into the core formula: how daily profit, electricity costs, and hardware investment combine to determine break-even time.'
    },
    {
      href: '/blog/posts/post3',
      title: 'Accurate Daily Electricity Cost Modeling',
      description: 'Explains the precise conversion from Watts to kWh per day and why the 24-hour multiplier is essential for realistic results.'
    },
    {
      href: '/blog/posts/post4',
      title: 'Multi-GPU Rig Scaling Explained',
      description: 'How the tool automatically scales hash rate, power consumption, and costs when calculating for multiple GPUs.'
    },
    {
      href: '/blog/posts/post5',
      title: 'Pool Fees and Maintenance Costs',
      description: 'Learn how pool percentage deductions and recurring operational expenses impact net daily profit and payback timelines.'
    },
    {
      href: '/blog/posts/post6',
      title: 'Auto-Calculating Rewards from Network Stats',
      description: 'A technical breakdown of using network hash rate, block time, block reward, and coin price to derive realistic daily earnings.'
    },
    {
      href: '/blog/posts/post7',
      title: 'Interpreting Unprofitable Scenarios',
      description: 'What the "no payback possible" warning means, why it appears, and how to adjust inputs to find viable mining configurations.'
    }
  ];
</script>

<svelte:head>
  <title>Blog | AxelBase GPU Mining Insights</title>
  <meta name="description" content="In-depth articles, technical explanations, and best practices for using the GPU Mining ROI Calculator effectively." />
</svelte:head>

<div class="container fade-in blog-index">
  <header class="blog-header">
    <h1><i class="bi bi-journal-richtext"></i> Blog: AxelBase GPU Mining Insights</h1>
    <p class="subtitle">
      Technical deep dives, calculation explanations, and practical guidance for getting the most accurate profitability estimates from the GPU Mining ROI Tool.
    </p>
  </header>

  <div class="posts-grid">
    {#each posts as post}
      <a href="{base}{post.href}" class="card post-card">
        <div class="card-body">
          <h2 class="post-title">{post.title}</h2>
          <p class="post-description">{post.description}</p>
          <span class="read-more">Read Article &rarr;</span>
        </div>
      </a>
    {/each}
  </div>
</div>

<style>
  .blog-index {
    padding-top: 2rem;
    padding-bottom: 4rem;
  }

  .blog-header {
    text-align: center;
    margin-bottom: 3rem;
    border-bottom: 1px solid var(--glass-border);
    padding-bottom: 2rem;
  }

  .blog-header h1 {
    font-size: 2.8rem;
    margin-bottom: 1rem;
    color: var(--color-text-main);
  }

  .subtitle {
    font-size: 1.1rem;
    color: var(--color-text-muted);
    max-width: 700px;
    margin: 0 auto;
    line-height: 1.7;
  }

  .posts-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 1.5rem;
  }

  .post-card {
    text-decoration: none;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    height: 100%;
    background: var(--glass-bg);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid var(--glass-border);
    border-radius: var(--radius-bubbly);
    box-shadow: var(--glass-shadow);
    transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s ease;
    overflow: hidden;
  }

  .post-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 15px 45px rgba(0,0,0,0.15);
  }

  .post-card .card-body {
    padding: 1.5rem;
    display: flex;
    flex-direction: column;
    height: 100%;
  }

  .post-title {
    font-size: 1.25rem;
    color: var(--primary-accent);
    margin-bottom: 0.75rem;
    font-weight: 600;
  }

  .post-description {
    color: var(--color-text-muted);
    flex-grow: 1;
    margin-bottom: 1rem;
    font-size: 0.95rem;
  }

  .read-more {
    color: var(--primary-accent);
    font-weight: 600;
    align-self: flex-start;
    transition: transform 0.3s ease;
  }

  .post-card:hover .read-more {
    transform: translateX(8px);
  }

  /* Smooth transitions for dark mode */
  .blog-header,
  .post-title,
  .post-description,
  .read-more,
  .subtitle {
    transition: color 0.4s ease, border-color 0.4s ease;
  }

  .post-card {
    transition: background 0.4s ease, border-color 0.4s ease, transform 0.3s ease, box-shadow 0.3s ease;
  }
</style>