---
layout: page
permalink: /teaching/
title: teaching
description: Materials for courses.
nav: true
nav_order: 3
---

<!-- Course pages live in _projects/ and are sorted by their `importance` field. -->
<div class="projects">
  <div class="row row-cols-1 row-cols-md-3">
  {% assign sorted_projects = site.projects | sort: "importance" %}
  {% for project in sorted_projects %}
    {% include projects.liquid %}
  {% endfor %}
  </div>
</div>
