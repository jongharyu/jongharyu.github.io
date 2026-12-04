---
layout: page
permalink: /repositories/
title: repositories
description: Code from selected research projects.
nav: false
nav_order: 7
---

<link rel="stylesheet" href="{{ '/assets/css/repositories.css' | relative_url }}">

{% if site.data.repositories.github_repos %}
<ul class="repository-list">
  {% for repo in site.data.repositories.github_repos %}
    {% assign description = site.data.repositories.repo_descriptions[repo] %}
    {% assign papers = site.data.repositories.repo_papers[repo] %}
    <li class="repository-entry">
      <h2 class="repository-name"><a href="https://github.com/{{ repo | escape }}">{{ repo | escape }}</a></h2>
      {% if description or papers %}
        <p class="repository-description">
          {{ description | escape }}
          {% for paper in papers %}
            <a class="repository-paper" href="{{ '/publications/' | relative_url }}#{{ paper.key | escape }}" title="{{ paper.title | escape }}" aria-label="{{ paper.title | escape }} ({{ paper.venue | escape }})">[{{ paper.venue | escape }}]</a>
          {% endfor %}
        </p>
      {% endif %}
    </li>
  {% endfor %}
</ul>
{% endif %}
