/* ==========================================================================
   JSU — Gallery data. Edit this file to add or replace media; nothing else
   needs to change. See docs/gallery-howto.md.

   Each item:
     category      'projects' | 'plant' | 'corporate' | 'videos' | 'social'
     type          'image' | 'video'
     src           image or MP4 path, e.g. 'assets/gallery/projects/pipeline-01.jpg' ('' for a placeholder)
     poster        video poster image (MP4 videos)
     youtube       a YouTube video ID instead of src (loaded on click, youtube-nocookie.com)
     caption       what the picture shows. Placeholders say "Placeholder — …"
     credit        photographer / source / licence
     isPlaceholder true until a real JSU photo replaces it (shows a "Representative" tag)
     verified      true once the client confirms the caption
     texture       placeholders only: a Services material ('water', 'roads', 'bridges',
                   'building', 'integrated', 'rmc', 'asphalt', 'aggregates', 'sand',
                   'machinery') or 'contour'
     tone          placeholders only: 'navy' or 'stone' duotone
   ========================================================================== */
(function (w) {
  'use strict';

  /* Category names and descriptions (approved copy) */
  w.JSU_GALLERY_CATEGORIES = [
    { id: 'projects', label: 'Projects', intro: 'Water supply infrastructure, road construction, national highway, bridge, and civil engineering assignments.' },
    { id: 'plant', label: 'Plant & machinery', intro: 'Construction equipment, RMC operations, hot mix facilities, aggregates production, and associated infrastructure capabilities.' },
    { id: 'corporate', label: 'Corporate', intro: 'Corporate leadership, head office, project teams, and organisational activities.' },
    { id: 'videos', label: 'Project videos', intro: 'Drone footage, construction progress updates, project execution videos, and operational highlights.' },
    { id: 'social', label: 'Social initiatives', intro: 'Humanitarian activities, community support, and social welfare initiatives.' },
  ];

  function ph(category, caption, texture, tone, type) {
    return { category: category, type: type || 'image', src: '', poster: '', youtube: '', caption: 'Placeholder — ' + caption, credit: '', isPlaceholder: true, verified: false, texture: texture, tone: tone || 'navy' };
  }

  w.JSU_GALLERY = [
    ph('projects', 'water supply works', 'water', 'navy'),
    ph('projects', 'road construction', 'roads', 'stone'),
    ph('projects', 'national highway works', 'asphalt', 'navy'),
    ph('projects', 'bridge and VUP works', 'bridges', 'stone'),
    ph('projects', 'civil engineering works', 'building', 'navy'),
    ph('projects', 'pipeline laying', 'contour', 'navy'),

    ph('plant', 'construction equipment', 'machinery', 'stone'),
    ph('plant', 'RMC operations', 'rmc', 'navy'),
    ph('plant', 'hot mix facility', 'asphalt', 'stone'),
    ph('plant', 'aggregates production', 'aggregates', 'navy'),
    ph('plant', 'washed sand plant', 'sand', 'stone'),
    ph('plant', 'machinery on site', 'machinery', 'navy'),

    ph('corporate', 'head office building', 'integrated', 'navy'),
    ph('corporate', 'fort-sign cabins at the head office', 'contour', 'stone'),
    ph('corporate', 'reception wall', 'building', 'navy'),
    ph('corporate', 'corporate leadership', 'integrated', 'stone'),
    ph('corporate', 'project teams', 'contour', 'navy'),
    ph('corporate', 'organisational activities', 'rmc', 'stone'),

    ph('videos', 'drone footage', 'contour', 'navy', 'video'),
    ph('videos', 'construction progress update', 'roads', 'navy', 'video'),
    ph('videos', 'project execution', 'water', 'stone', 'video'),
    ph('videos', 'operational highlights', 'aggregates', 'navy', 'video'),
    ph('videos', 'pipeline works timelapse', 'water', 'navy', 'video'),
    ph('videos', 'plant operations', 'rmc', 'stone', 'video'),

    ph('social', 'humanitarian activities', 'sand', 'stone'),
    ph('social', 'community support', 'contour', 'navy'),
    ph('social', 'social welfare initiatives', 'building', 'stone'),
    ph('social', 'relief work', 'sand', 'navy'),
    ph('social', 'community programmes', 'contour', 'stone'),
    ph('social', 'support during COVID-19', 'building', 'navy'),
  ];
})(window);
