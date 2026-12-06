---
layout: page
title: uncertainty quantification
importance: 3
category: research
_styles: |
  .uncertainty-topic { max-width: 52rem; }
  .uncertainty-topic .opening { max-width: 43rem; font-size: 1.125rem; line-height: 1.55; }
  .uncertainty-topic h2 { margin: 1.8rem 0 .9rem; font-size: 1.35rem; }
  .uncertainty-topic a { text-decoration: underline; text-underline-offset: .15em; }
  .uncertainty-section { display: grid; grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr); gap: 2rem; align-items: start; }
  .uncertainty-section p { margin: 0 0 .9rem; }
  .uncertainty-section figure { margin: 0; }
  .uncertainty-section img { display: block; width: 100%; height: auto; }
  .uncertainty-topic .figure-key { margin-top: .6rem; font-size: .875rem; line-height: 1.4; }
  .uncertainty-topic .figure-key summary { cursor: pointer; }
  .uncertainty-topic .figure-key img { width: 14rem; max-width: 100%; margin: .5rem 0; }
  .uncertainty-topic .figure-key p { margin: .5rem 0 0; }
  .uncertainty-topic .decisions { max-width: 43rem; }
  @media (max-width: 720px) {
    .uncertainty-section { grid-template-columns: minmax(0, 1fr); gap: .5rem; }
    .uncertainty-section figure { width: 100%; max-width: 26rem; }
  }
---

<div class="uncertainty-topic">
  <p class="opening">When can we trust an estimate or prediction? I study how uncertainty is represented in learned models and how to give statistical guarantees as we collect data and make decisions.</p>

  <h2>Uncertainty in neural networks</h2>
  <div class="uncertainty-section">
    <div>
      <p>A prediction can be uncertain because the outcome is noisy or because the model was learned from limited data. The latter is epistemic uncertainty, which should decrease as we learn from more data.</p>
      <p>We examine this distinction in evidential deep learning, where a network predicts a distribution over class probabilities. By analyzing common training objectives, we explain why the reported epistemic uncertainty can persist even with unlimited data. This also explains why the same measures can still help detect out-of-distribution inputs. <a href="https://arxiv.org/abs/2402.06160">EDL analysis</a></p>
    </div>
    <figure>
      <img width="425" height="294" src="{{ '/assets/img/research/edl-belief-matching.png' | relative_url }}" alt="Belief Matching on CIFAR10: test accuracy in blue rises with training sample size, while reported epistemic uncertainty in red stays nearly constant. The right uncertainty axis is logarithmic.">
      <figcaption class="research-caption">More training data improves accuracy (blue), but the reported epistemic uncertainty (red) remains nearly constant. Belief Matching on CIFAR10. <span class="caption-source"><a href="{{ '/assets/pdf/papers/neurips2024.pdf' | relative_url }}#page=6">Figure 1(a)</a></span></figcaption>
    </figure>
  </div>

  <h2>Anytime-valid inference</h2>
  <div class="uncertainty-section">
    <div>
      <p>In experiments and simulations, we often want to stop collecting data once an estimate is precise enough. Confidence sequences retain their coverage guarantee even when the stopping rule depends on the observations.</p>
      <p>Our approach uses universal gambling strategies to test candidate means. The means not rejected by these tests form a confidence sequence. We develop efficient constructions for <a href="https://arxiv.org/abs/2207.12382">bounded observations</a> and extend the framework to <a href="https://arxiv.org/abs/2402.03683">bounded random vectors</a>.</p>
    </div>
    <figure>
      <img width="606" height="429" src="{{ '/assets/img/research/gambling-confidence-sequences.png' | relative_url }}" alt="Several gambling-based confidence sequences tighten toward the true mean of 0.5 as the number of observations grows from one to ten thousand.">
      <figcaption class="research-caption">95% confidence sequences for a mean of 0.5 (black). Results for Beta(10,10) observations, averaged over five runs. <span class="caption-source"><a href="{{ '/assets/pdf/papers/tit2024.pdf' | relative_url }}#page=14">Figure 2(c)</a></span></figcaption>
      <details class="figure-key">
        <summary>Methods shown</summary>
        <img width="330" height="345" src="{{ '/assets/img/research/gambling-confidence-legend.png' | relative_url }}" alt="Legend for UP, PRECiSE-CO96, PRECiSE-A-CO96, LBUP with orders 1 to 3, and HybridUP with orders 1 to 3.">
        <p>The blue vertical line marks the switch from UP to LBUP at 50 observations in HybridUP.</p>
      </details>
    </figure>
  </div>

  <div class="decisions">
    <h2>Off-policy learning</h2>
    <p>The same betting perspective applies when evaluating a policy using data collected by another policy. When the new policy favors actions rarely taken in the data, large importance weights can make estimates unstable. We develop bounds for policy selection and training objectives that balance bias and variance in offline contextual bandits. <a href="https://arxiv.org/abs/2502.10826">Betting and freezing</a></p>
  </div>
</div>
