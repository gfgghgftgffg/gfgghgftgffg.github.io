---
layout: archive
title: "Publications"
permalink: /publications/
author_profile: true
classes: "academic-wide academic-publications"
---

{% if author.googlescholar %}
  You can also find my articles on <u><a href="{{author.googlescholar}}">my Google Scholar profile</a>.</u>
{% endif %}

{% include base_path %}

<div class="publication-tools academic-panel" data-publication-tools hidden>
  <div>
    <label for="publication-search">Search by title, venue, or year</label>
    <input type="search" id="publication-search" placeholder="CCS, ASE, 2026…">
  </div>
  <div class="academic-choices" role="group" aria-label="Research area">
    <button type="button" data-publication-filter="all" aria-pressed="true">All ({{ site.publications.size }})</button>
    <button type="button" data-publication-filter="security-for-ai" aria-pressed="false">Security for AI</button>
    <button type="button" data-publication-filter="ai-for-security" aria-pressed="false">AI for Security</button>
  </div>
  <p class="sr-only" role="status" data-publication-status></p>
</div>

<div class="publication-list">
  {% assign security_for_ai = '/publication/2026-11-15-mind-the-gap|/publication/2026-08-27-when-context-gets-root|/publication/2025-09-26-PromptClone' | split: '|' %}
  {% for post in site.publications reversed %}
    {% assign research_area = 'ai-for-security' %}
    {% if security_for_ai contains post.url %}{% assign research_area = 'security-for-ai' %}{% endif %}
    <div class="academic-panel publication-card" data-publication="{{ research_area }}">
      <div class="publication-card__meta">
        <span>{{ post.venue | escape }}</span>
        <time datetime="{{ post.date | date: '%Y-%m-%d' }}">{{ post.date | date: '%Y' }}</time>
      </div>
      {% include archive-single.html %}
    </div>
  {% endfor %}
</div>

<p class="academic-panel" data-publication-empty hidden>No publications match these filters. <button type="button" data-publication-reset>Reset filters</button></p>

<script src="{{ '/assets/js/academic-components.js' | relative_url }}" defer></script>
