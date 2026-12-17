---
layout: profile
title: Publications
permalink: /publications/
description: Journal articles, conference papers, preprints, workshop papers, patents and theses by Tathagata Srimani and collaborators.
---
<div class="page-title">
  <h1>Publications</h1>
  <a class="out" href="{{ site.author.googlescholar | escape }}">Google Scholar</a>
</div>
<div class="filters" id="filters" hidden>
  <label class="search"><svg aria-hidden="true" width="19" height="19" viewBox="0 0 22 22" stroke="currentColor" stroke-width="2" fill="none"><circle cx="9" cy="9" r="7"/><path d="m14 14 7 7"/></svg><input type="search" id="query" aria-label="Search publications" placeholder="Search title, author, venue or year"></label>
  <select id="type" aria-label="Filter by publication type">
    <option value="">All types</option>
    <option value="Journal">Journals</option>
    <option value="Conference">Conferences</option>
    <option value="Preprint">Preprints</option>
    <option value="Workshop">Workshops</option>
    <option value="Patent">Patents</option>
    <option value="Thesis">Theses</option>
  </select>
  <select id="period" aria-label="Filter by publication year or status">
    <option value="">All years</option>
    <option value="Forthcoming">Forthcoming</option>
    {% assign years = site.data.papers | map: 'year' | compact | uniq | sort | reverse %}
    {% for year in years %}<option value="{{ year }}">{{ year }}</option>{% endfor %}
  </select>
  <button type="button" id="reset">Reset</button>
</div>
<div class="legend"><span>* Corresponding author &nbsp; † Equal contribution</span><span id="matches" role="status"></span></div>
<div id="papers">
  {% assign groups = site.data.papers | group_by: 'group' %}
  {% for group in groups %}
  <section class="listing" id="{{ group.name | slugify }}">
    <h2>{{ group.name }}</h2>
    <ol>
      {% for item in group.items %}
      <li data-type="{{ item.kind }}" data-year="{{ item.year }}" data-group="{{ item.group }}">
        <h3><a href="{{ item.url | escape }}">{{ item.title | escape }}</a></h3>
        <p class="authors">{{ item.authors | escape | replace: 'T. Srimani', '<strong>T. Srimani</strong>' | replace: '†', '<sup>†</sup>' | replace: '*', '<sup>*</sup>' }}</p>
        <p class="meta">{{ item.venue | escape }}{% if item.year and item.group != 'Forthcoming' %} ({{ item.year }}){% endif %}{% if item.note %} <span class="note">{{ item.note | escape }}</span>{% endif %}</p>
        <div class="sources"><a class="out" href="{{ item.url | escape }}">{{ item.source | default: 'DOI' }}</a>{% if item.extra %}<a class="out" href="{{ item.extra | escape }}">{{ item.label }}</a>{% endif %}</div>
      </li>
      {% endfor %}
    </ol>
  </section>
  {% endfor %}
</div>
<p id="empty" hidden>No matching publications. Try another keyword or reset the filters.</p>
<p class="tail">For invited articles and presentations, see <a href="/talks/">Talks →</a></p>
