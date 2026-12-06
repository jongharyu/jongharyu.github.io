---
layout: page
title: probabilistic modeling and sampling
importance: 2
category: research
_styles: |
  .probability-topic { max-width: 52rem; }
  .probability-topic .opening { max-width: 43rem; font-size: 1.125rem; line-height: 1.55; }
  .probability-topic h2 { margin: 1.8rem 0 .9rem; font-size: 1.35rem; }
  .probability-topic a { text-decoration: underline; text-underline-offset: .15em; }
  .probability-section { display: grid; grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr); gap: 2rem; align-items: start; }
  .probability-section p { margin: 0 0 .9rem; }
  .probability-section figure { margin: 0; }
  .probability-section img { display: block; width: 100%; height: auto; }
  .probability-topic .mi-plots { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: .5rem; background: white; color: #242b32; padding: .45rem; }
  .probability-topic .plot-label { grid-column: 1 / -1; color: #242b32; font-size: .875rem; line-height: 1.3; text-align: center; }
  .probability-topic .generation-figure { max-width: 21rem; }
  .probability-topic .posterior { max-width: 43rem; }
  @media (max-width: 720px) {
    .probability-section { grid-template-columns: minmax(0, 1fr); gap: .5rem; }
    .probability-section figure { width: 100%; max-width: 26rem; }
    .probability-section .generation-figure { max-width: 21rem; }
  }
---

<div class="probability-topic">
  <p class="opening">Given samples from a distribution, what should we estimate for the task we want to solve? I study learning principles for density ratios and scores, and how to use these quantities for estimation, representation learning, and generation.</p>

  <h2>Density ratios</h2>
  <div class="probability-section">
    <div>
      <p>Density ratios let us compare distributions and quantify statistical dependence. We study how to learn them through contrastive objectives. Our work on noise-contrastive estimation connects methods for learning unnormalized models and establishes finite-sample guarantees for exponential families. <a href="https://arxiv.org/abs/2409.18209">NCE</a></p>
      <p>In related work, we ask what contrastive learning actually estimates. Adding an anchor class to InfoNCE makes density-ratio estimation consistent and gives us a way to estimate mutual information accurately. <a href="https://arxiv.org/abs/2510.25983">InfoNCE-anchor</a></p>
    </div>
    <figure>
      <div class="mi-plots">
        <div class="plot-label">Mutual information (bits)</div>
        <img width="304" height="356" src="{{ '/assets/img/research/infonce-gaussian.png' | relative_url }}" alt="InfoNCE estimates level off near six bits as the true mutual information rises from two to ten bits.">
        <img width="304" height="356" src="{{ '/assets/img/research/infonce-anchor-gaussian.png' | relative_url }}" alt="InfoNCE-anchor estimates track the increasing true mutual information from two to ten bits.">
        <div class="plot-label">Training iterations</div>
      </div>
      <figcaption class="research-caption">On transformed Gaussian data, InfoNCE-anchor tracks the true mutual information (black) beyond InfoNCE's bound. Green and orange use joint and separable critics. <span class="caption-source"><a href="https://arxiv.org/pdf/2510.25983#page=8">Figure 1(a)</a></span></figcaption>
    </figure>
  </div>

  <h2>Scores and generation</h2>
  <div class="probability-section">
    <div>
      <p>A score describes how log density changes locally. We use score estimation to obtain gradients for matching a model distribution to data.</p>
      <p>Score-of-Mixture Training estimates scores of mixtures of real and generated samples, and uses them to update a generator. This lets us train a model that generates a sample in one step, either from scratch or by distilling a pretrained diffusion model. <a href="https://arxiv.org/abs/2502.09609">SMT and SMD</a></p>
    </div>
    <figure class="generation-figure">
      <img width="576" height="576" src="{{ '/assets/img/research/smt-interpolation.png' | relative_url }}" alt="Nine rows of generated ImageNet images. Each row varies smoothly between two noise inputs while keeping the image class fixed.">
      <figcaption class="research-caption"><strong>One-step ImageNet generation.</strong> Each row interpolates between two noise inputs within one class. <span class="caption-source"><a href="{{ '/assets/pdf/papers/icml2025a.pdf' | relative_url }}#page=24">Figure 6</a></span></figcaption>
    </figure>
  </div>

  <div class="posterior">
    <h2>Posterior sampling</h2>
    <p>Sampling can also be a way to make a decision. In early work on communication, we studied randomized decoding by sampling a message from its posterior. We analyzed how rejection sampling and Markov chain Monte Carlo trade computational cost for decoding accuracy. <a href="{{ '/assets/pdf/papers/allerton2018.pdf' | relative_url }}">Monte Carlo decoding</a></p>
  </div>
</div>
