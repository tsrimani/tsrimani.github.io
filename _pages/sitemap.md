---
layout: profile
title: Sitemap
permalink: /sitemap/
---
<div class="page-title"><h1>Sitemap</h1></div>
<ul class="plain">
  <li><a href="/">Home</a></li>
  {% for item in site.data.navigation.main %}
  <li><a href="{{ item.url }}">{{ item.title }}</a></li>
  {% endfor %}
  <li><a href="https://www.cmu.edu/ece/nexus/">NEXUS Research Group</a></li>
</ul>
