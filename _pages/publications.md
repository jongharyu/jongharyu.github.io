---
layout: page
permalink: /publications/
title: publications
description:
nav: false
nav_order: 4
math: true
---

<link rel="stylesheet" href="{{ '/assets/css/publications.css' | relative_url }}">
<link rel="stylesheet" href="{{ '/assets/css/details.css' | relative_url }}">

<div class="publications-compact" id="publications-list">
  <noscript><style>.publications-compact .publication-panel[hidden] { display: block !important; } .publications-compact .publication-selected-filter, .publications-compact .publication-kind-filter { display: none; }</style></noscript>
  <div class="publication-toolbar">
    <div class="publication-search-field">
      <label for="publication-search">Search</label>
      <input type="search" id="publication-search" placeholder="Titles, authors, or keywords" autocomplete="off" aria-controls="publication-results">
    </div>
    <div class="publication-topic-field">
      <label for="publication-topic">Browse by topic</label>
      <select id="publication-topic" aria-controls="publication-results">
        <option value="">All topics</option>
        <option value="information-theory">Information theory</option>
        <option value="statistics">Statistics</option>
        <option value="deep-learning">Deep learning</option>
        <option value="operator-learning">Spectral learning</option>
        <option value="representation-learning">Representation learning</option>
        <option value="probabilistic-modeling">Probabilistic modeling</option>
        <option value="uncertainty-quantification">Uncertainty quantification</option>
        <option value="sequential-decision-making">Sequential decision-making</option>
      </select>
    </div>
  </div>
  <div class="publication-status-line">
    <fieldset class="publication-kind-filter">
      <legend class="sr-only">Publication status</legend>
      <label class="publication-kind-option">
        <input type="radio" name="publication-kind" value="all" checked aria-controls="publication-results">
        <span>All</span>
      </label>
      <label class="publication-kind-option">
        <input type="radio" name="publication-kind" value="published" aria-controls="publication-results">
        <span>Published</span>
      </label>
      <label class="publication-kind-option">
        <input type="radio" name="publication-kind" value="preprint" aria-controls="publication-results">
        <span>Preprints</span>
      </label>
    </fieldset>

    <label class="publication-selected-filter" for="publication-selected">
      <input type="checkbox" id="publication-selected" aria-controls="publication-results">
      <span>Selected papers only</span>
    </label>
    <span id="publication-search-status" role="status" aria-live="polite" aria-atomic="true"></span>
    <button type="button" id="publication-reset" hidden>Clear filters</button>

  </div>

  <p class="publication-authorship-note">* Equal contributions. † Alphabetical author order.</p>
  <div id="publication-results">
    {% bibliography -f {{ site.scholar.bibliography }} --template bib_compact --group_by year --group_order descending %}
  </div>
  <p id="publication-empty" hidden>No works match these filters.</p>

</div>

<script src="{{ '/assets/js/publications.js' | relative_url }}" defer></script>
