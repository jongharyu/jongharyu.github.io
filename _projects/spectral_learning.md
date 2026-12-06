---
layout: page
title: spectral learning
importance: 1
category: research
_styles: |
  .operator-topic { max-width: 52rem; }
  .operator-topic .opening { max-width: 43rem; font-size: 1.125rem; line-height: 1.55; }
  .operator-topic h2 { margin: 1.8rem 0 .9rem; font-size: 1.35rem; }
  .operator-topic h3 { margin: 0 0 .3rem; font-size: 1.05rem; font-weight: 500; line-height: 1.4; }
  .operator-topic a { text-decoration: underline; text-underline-offset: .15em; }
  .operator-section { display: grid; grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr); grid-template-rows: auto 1fr; grid-template-areas: "primary figure" "secondary figure"; gap: 1.1rem 2rem; align-items: start; }
  .operator-section .primary { grid-area: primary; }
  .operator-section .secondary { grid-area: secondary; }
  .operator-section p { margin: 0; }
  .operator-section figure { grid-area: figure; margin: 0; }
  .operator-section figure img { display: block; width: 100%; height: auto; }
  @media (max-width: 720px) {
    .operator-section { grid-template-columns: minmax(0, 1fr); grid-template-rows: auto; grid-template-areas: "primary" "figure" "secondary"; }
    .operator-section figure { width: 100%; max-width: 26rem; }
  }
---

<div class="operator-topic">
  <p class="opening">Many scientific and machine learning problems have an associated linear operator. I study how to learn the spectral modes of these operators directly from samples. These modes can describe quantum states, reveal slow dynamics, or serve as representations for learning.</p>

  <h2>Methods</h2>
  <div class="operator-section">
    <div class="primary">
      <h3><a href="https://proceedings.mlr.press/v235/ryu24b.html">NeuralSVD (NestedLoRA)</a></h3>
      <p>Our starting point is the connection between spectral decomposition and low-rank approximation. We develop a nested approximation objective whose solutions recover the singular functions in order. NeuralSVD uses neural networks to optimize this objective from samples, allowing us to work with operators on high-dimensional spaces.</p>
    </div>
    <figure>
      <img width="452" height="258" src="{{ '/assets/img/research/hydrogen-modes.svg' | relative_url }}" alt="Learned and analytical wavefunctions for two-dimensional hydrogen, showing a central peak, two lobes, and four lobes.">
      <figcaption class="research-caption"><strong>Two-dimensional hydrogen.</strong> Learned and analytical wavefunctions, aligned within each energy level. <span class="caption-source"><a href="{{ '/assets/pdf/papers/icml2024a.pdf' | relative_url }}#page=7">Full figure</a></span></figcaption>
    </figure>
    <div class="secondary">
      <h3><a href="https://arxiv.org/abs/2510.21952">NestedOMM</a></h3>
      <p>The same nesting idea extends to other variational principles. We revisit orbital minimization, a classical method from electronic structure theory, and derive an objective for the leading eigenspace of a positive semidefinite operator. With nesting and neural networks, this gives us ordered eigenfunctions without explicit orthogonalization during training.</p>
    </div>
  </div>

  <h2>Applications</h2>
  <div class="operator-section">
    <div class="primary">
      <h3><a href="https://arxiv.org/abs/2611.21434">Quantum chemistry</a></h3>
      <p>Electronic excited states are essential for understanding how atoms and molecules respond to light. Computing them requires solving an eigenvalue problem in the joint coordinates of all electrons. We bring the nesting principle into neural variational Monte Carlo to learn several states together. For atoms from lithium through neon, we computed ten low-energy states with excitation energies comparable in accuracy to leading methods.</p>
    </div>
    <figure>
      <img width="380" height="210" src="{{ '/assets/img/research/neon-energy-levels.svg' | relative_url }}" alt="Nine excitation energies of neon. Computed values and NIST reference levels form two groups, near 16.7 and 18.5 electron volts.">
      <figcaption class="research-caption"><strong>Neon, ten electrons.</strong> All nine excitation energies shown are within 0.05 eV of the NIST reference values in this run. <span class="caption-source"><a href="https://arxiv.org/pdf/2611.21434#page=41">Data in Table 9</a></span></figcaption>
    </figure>
    <div class="secondary">
      <h3><a href="https://arxiv.org/abs/2507.07222">Molecular dynamics</a></h3>
      <p>In molecular dynamics, we want to identify the slow processes that govern how a molecule changes shape. We learn singular functions of the Koopman operator from time-lagged observations and use them as coordinates for the dynamics. In <a href="{{ '/research/' | relative_url }}">chignolin</a>, a single learned coordinate tracked the change in compactness during folding.</p>
    </div>
  </div>
</div>
