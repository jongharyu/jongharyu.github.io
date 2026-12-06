---
layout: page
title: research
permalink: /research/
nav: true
nav_order: 3
dropdown: true
children:
  - title: overview
    permalink: /research/
  - title: group
    permalink: /group/
  - title: publications
    permalink: /publications/
  - title: talks
    permalink: /talks/
topics:
  - label: Spectral learning
    url: /research/spectral-learning/
    color: operators
    question: Which features of a trajectory capture the slow motions of a molecule?
  - label: Modeling and sampling
    url: /research/probabilistic-modeling/
    color: modeling
    question: Can we generate molecular shapes in the proportions we would see at equilibrium?
  - label: Uncertainty quantification
    url: /research/uncertainty-quantification/
    color: uncertainty
    question: How precisely can we estimate the folded fraction? What if our samples come from a learned model?
---

I develop and analyze algorithms for high-dimensional systems. I often start with a scientific question and ask what I need to learn from data to answer it. Take protein folding. A simulation follows every atom in a protein, but can a few coordinates capture how it folds?
{: .research-approach }

<figure class="folding-figure">
  <picture>
    <source media="(max-width: 575px)" srcset="{{ '/assets/img/research/chignolin-compactness-mobile.svg' | relative_url }}">
    <img src="{{ '/assets/img/research/chignolin-compactness.svg' | relative_url }}" width="800" height="245" alt="Chignolin backbone structures above the corresponding times on a trace of backbone size. A more extended chain has a larger radius.">
  </picture>
  <figcaption class="research-caption">
    <strong>Chignolin over 100 nanoseconds.</strong> The curve measures how spread out its backbone is. In our <a href="{{ '/assets/pdf/papers/neurips2025a.pdf' | relative_url }}#page=30">Koopman study</a>, we found that a single coordinate learned from molecular trajectories tracked this change in compactness.
    <span class="caption-source"><a href="https://doi.org/10.5281/zenodo.10681926">Data from Marshall, Raddi &amp; Voelz</a></span>
  </figcaption>
</figure>

I approach problems like this by developing foundational methods in three areas.
{: .research-methods-intro }

<div class="research-methods">
{% for topic in page.topics %}
  <section class="research-method research-method--{{ topic.color }}">
    <h2><a href="{{ topic.url | relative_url }}">{{ topic.label }}</a></h2>
    <p>{{ topic.question }}</p>
  </section>
{% endfor %}
</div>
