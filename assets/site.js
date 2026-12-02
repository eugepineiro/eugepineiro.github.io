function splitConferenceCards() {
  var papersPane = document.getElementById('papers');
  var conferencesList = document.getElementById('conferences-list');

  if (!papersPane || !conferencesList) {
    return;
  }

  var cards = Array.from(papersPane.querySelectorAll(':scope > .col'));
  var conferenceCards = [];

  cards.forEach(function (cardCol) {
    var subtitle = cardCol.querySelector('.card-subtitle');
    var kind = subtitle ? subtitle.textContent.trim().toLowerCase() : '';

    if (kind === 'conference') {
      conferenceCards.push(cardCol);
    }
  });

  function extractYear(cardCol) {
    var title = ((cardCol.querySelector('.card-title') || {}).textContent || '');
    var date = ((cardCol.querySelector('.row.mt-2 .text-secondary') || {}).textContent || '');
    var content = title + ' ' + date;
    var yearMatches = content.match(/\b(19|20)\d{2}\b/g);
    if (!yearMatches || !yearMatches.length) {
      return 0;
    }
    return Number(yearMatches[yearMatches.length - 1]);
  }

  conferenceCards
    .sort(function (a, b) {
      return extractYear(b) - extractYear(a);
    })
    .forEach(function (cardCol) {
      conferencesList.appendChild(cardCol);
    });
}

function curateHighlights() {
  var highlightsRow = document.querySelector('#highlights > .row.mt-2');
  var projectsRow = document.querySelector('#projects > .row.mt-2');
  if (!highlightsRow) {
    return;
  }

  var titleOf = function (col) {
    var node = col.querySelector('.card-title');
    return node ? node.textContent.trim() : '';
  };

  var hasTitle = function (list, title) {
    return list.some(function (col) {
      return titleOf(col) === title;
    });
  };

  var highlights = Array.from(highlightsRow.querySelectorAll(':scope > .col'));
  var speechTitle = 'Speech to Text';
  var octTitle = 'A Transformer-Based Anomaly Detection System for OCT Image Embeddings';
  var vaeTitle = 'Variational Autoencoder as a Data Augmentation tool for Confocal Microscopy Images';
  var bookTitle = 'Artificializando la Inteligencia: La búsqueda por sintetizar la inteligencia';

  if (!hasTitle(highlights, speechTitle) && projectsRow) {
    var speechFromProjects = Array.from(projectsRow.querySelectorAll(':scope > .col')).find(function (col) {
      return titleOf(col) === speechTitle;
    });
    if (speechFromProjects) {
      highlights.push(speechFromProjects.cloneNode(true));
    }
  }

  var findByTitle = function (title) {
    return highlights.find(function (col) { return titleOf(col) === title; }) || null;
  };

  var oct = findByTitle(octTitle);
  var vae = findByTitle(vaeTitle);
  var book = findByTitle(bookTitle);
  var speech = findByTitle(speechTitle);

  var remaining = highlights.filter(function (col) {
    var t = titleOf(col);
    return t !== octTitle && t !== vaeTitle && t !== bookTitle && t !== speechTitle;
  });

  var ordered = [];
  if (oct) {
    ordered.push(oct);
  }
  if (vae) {
    ordered.push(vae);
  }
  if (book) {
    ordered.push(book);
  }
  if (speech) {
    ordered.push(speech);
  }
  ordered = ordered.concat(remaining);
  ordered = ordered.slice(0, 6);

  highlightsRow.innerHTML = '';
  ordered.forEach(function (col) {
    highlightsRow.appendChild(col);
  });

  var speechCard = Array.from(highlightsRow.querySelectorAll(':scope > .col')).find(function (col) {
    var titleNode = col.querySelector('.card-title');
    return titleNode && titleNode.textContent.trim() === speechTitle;
  });
  if (speechCard) {
    ensureHighlightStar(speechCard);
  }
}

function ensureHighlightStar(cardCol) {
  var cardBody = cardCol.querySelector('.card .card-body');
  if (!cardBody) {
    return;
  }

  var firstRow = cardBody.querySelector(':scope > .row');
  var titleNode = cardBody.querySelector(':scope > .card-title');

  if (!firstRow && titleNode) {
    firstRow = document.createElement('div');
    firstRow.className = 'row';

    var titleCol = document.createElement('div');
    titleCol.className = 'col';
    titleCol.appendChild(titleNode);
    firstRow.appendChild(titleCol);

    cardBody.insertBefore(firstRow, cardBody.firstChild);
  }

  if (!firstRow) {
    return;
  }

  var existingStars = Array.from(cardBody.querySelectorAll('.bi-star-fill'));
  existingStars.forEach(function (star) {
    var holder = star.closest('.col');
    if (holder && holder.parentElement !== firstRow) {
      holder.remove();
    }
  });

  var starCol = firstRow.querySelector(':scope > .col:nth-child(2)');
  if (starCol && !starCol.querySelector('.bi-star-fill')) {
    starCol.remove();
    starCol = null;
  }

  if (!starCol) {
    starCol = document.createElement('div');
    starCol.className = 'col d-flex flex-row-reverse';
    starCol.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="#FFCE33" class="bi bi-star-fill" viewBox="0 0 16 16"><path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z"/></svg>';
    firstRow.appendChild(starCol);
  }
}

function parseColorToRgb(color) {
  var sample = document.createElement('span');
  sample.style.color = color;
  sample.style.display = 'none';
  document.body.appendChild(sample);
  var computed = window.getComputedStyle(sample).color;
  document.body.removeChild(sample);

  var match = computed.match(/\d+/g);
  if (!match || match.length < 3) {
    return null;
  }

  return {
    r: Number(match[0]),
    g: Number(match[1]),
    b: Number(match[2])
  };
}

function getContrastTextColor(color) {
  var rgb = parseColorToRgb(color);
  if (!rgb) {
    return '#111111';
  }

  var luminance = (0.299 * rgb.r + 0.587 * rgb.g + 0.114 * rgb.b) / 255;
  return luminance > 0.62 ? '#111111' : '#ffffff';
}

function transformLanguageTags() {
  var cards = Array.from(document.querySelectorAll('.card'));

  cards.forEach(function (card) {
    var cardBody = card.querySelector('.card-body');
    if (!cardBody) {
      return;
    }

    var languageContainer = null;
    var directDivs = Array.from(cardBody.querySelectorAll(':scope > div'));
    directDivs.forEach(function (div) {
      if (div.classList.contains('row')) {
        return;
      }
      if (div.querySelector('svg.bi-circle-fill') && div.querySelector('.text-secondary')) {
        languageContainer = div;
      }
    });

    if (languageContainer) {
      var dots = Array.from(languageContainer.querySelectorAll('svg.bi-circle-fill'));
      var labels = Array.from(languageContainer.querySelectorAll('.text-secondary'));
      var tags = [];

      for (var i = 0; i < labels.length; i += 1) {
        if (!dots[i]) {
          continue;
        }
        var name = labels[i].textContent.trim();
        if (!name) {
          continue;
        }
        tags.push({ name: name, color: dots[i].getAttribute('fill') || '#666666' });
      }

      if (tags.length) {
        languageContainer.classList.add('lang-tags');
        languageContainer.innerHTML = '';

        tags.forEach(function (tagData) {
          var tag = document.createElement('span');
          tag.className = 'lang-tag';
          tag.textContent = tagData.name;
          tag.style.backgroundColor = tagData.color;
          tag.style.color = getContrastTextColor(tagData.color);
          languageContainer.appendChild(tag);
        });
      }
    }

    var sharedContainer = addKeywordTags(card, languageContainer);
    sharedContainer = addSubtitleTag(card, sharedContainer || languageContainer);
    addTopicTags(card, sharedContainer || languageContainer);
  });
}

function addKeywordTags(card, container) {
  var cardBody = card.querySelector('.card-body');
  if (!cardBody) {
    return container;
  }
  var isConferenceCard = Boolean(card.closest('#conferences')) || /conference/i.test(((card.querySelector('.card-subtitle') || {}).textContent || ''));
  var isHighlightCard = Boolean(card.closest('#highlights'));

  var keywordParagraph = Array.from(cardBody.querySelectorAll(':scope > p:not(.card-text)')).find(function (node) {
    return /^\s*keywords\s*:/i.test(node.textContent || '');
  });

  if (!keywordParagraph) {
    return container;
  }

  if (isConferenceCard || isHighlightCard) {
    keywordParagraph.remove();
    return container;
  }

  var raw = keywordParagraph.textContent || '';
  var match = raw.match(/\{([^}]*)\}/);
  var keywordText = match ? match[1] : raw.replace(/^\s*keywords\s*:/i, '');
  var keywords = keywordText
    .split(/[;,]/)
    .map(function (term) { return term.trim(); })
    .filter(Boolean);

  keywordParagraph.remove();

  if (!keywords.length) {
    return container;
  }

  var tagContainer = container;
  if (!tagContainer) {
    tagContainer = document.createElement('div');
    tagContainer.className = 'lang-tags';
    var footerRow = cardBody.querySelector(':scope > .row.mt-2');
    if (footerRow) {
      cardBody.insertBefore(tagContainer, footerRow);
    } else {
      cardBody.appendChild(tagContainer);
    }
  } else if (!tagContainer.classList.contains('lang-tags')) {
    tagContainer.classList.add('lang-tags');
  }

  keywords.forEach(function (keyword) {
    var tag = document.createElement('span');
    tag.className = 'lang-tag keyword-tag';
    tag.textContent = keyword;
    tagContainer.appendChild(tag);
  });

  return tagContainer;
}

function addSubtitleTag(card, container) {
  var subtitleNode = card.querySelector('.card-subtitle');
  if (!subtitleNode) {
    return container;
  }

  var subtitleText = subtitleNode.textContent.trim();
  if (!subtitleText) {
    return container;
  }

  subtitleNode.classList.add('subtitle-hidden');

  var subtitleKey = subtitleText.toLowerCase();

  if (
    subtitleKey === 'image processing and analysis' ||
    subtitleKey === 'artificial intelligence' ||
    subtitleKey === 'publication ieee'
  ) {
    return container;
  }

  var tagContainer = container;
  var cardBody = card.querySelector('.card-body');
  if (!tagContainer && cardBody) {
    tagContainer = document.createElement('div');
    tagContainer.className = 'lang-tags';
    var footerRow = cardBody.querySelector(':scope > .row.mt-2');
    if (footerRow) {
      cardBody.insertBefore(tagContainer, footerRow);
    } else {
      cardBody.appendChild(tagContainer);
    }
  }

  if (!tagContainer) {
    return container;
  }

  var exists = Array.from(tagContainer.querySelectorAll('.subtitle-tag')).some(function (node) {
    return node.textContent.trim().toLowerCase() === subtitleText.toLowerCase();
  });
  if (exists) {
    return tagContainer;
  }

  var subtitleColors = {
    'natural language processing': '#8f256d',
    'videogame': '#eb8913',
    'virtual reality': '#e6c54c',
    'bioinformatics': '#2eab31',
    'cloud computing': '#941217',
    'machine learning': '#e35fc9'
  };

  var tag = document.createElement('span');
  tag.className = 'lang-tag subtitle-tag';
  tag.textContent = subtitleText;
  if (subtitleColors[subtitleKey]) {
    tag.style.backgroundColor = subtitleColors[subtitleKey];
    tag.style.color = getContrastTextColor(subtitleColors[subtitleKey]);
    tag.style.borderColor = 'transparent';
  }
  tagContainer.appendChild(tag);

  return tagContainer;
}

function addTopicTags(card, container) {
  var cardBody = card.querySelector('.card-body');
  if (!cardBody) {
    return;
  }

  var title = (card.querySelector('.card-title') || {}).textContent || '';
  var subtitle = (card.querySelector('.card-subtitle') || {}).textContent || '';
  var description = (card.querySelector('.card-text') || {}).textContent || '';
  var summary = (title + ' ' + subtitle + ' ' + description).toLowerCase();
  var tags = [];
  var isPaperOrConference = Boolean(card.closest('#papers')) || Boolean(card.closest('#conferences'));
  var isPublicationIeee = subtitle.trim().toLowerCase() === 'publication ieee';

  if (isPaperOrConference || /\bartificial intelligence\b|\bai\b|\bdeep learning\b/.test(summary)) {
    tags.push({ label: 'Artificial Intelligence', className: 'topic-ai' });
  }

  if (isPublicationIeee) {
    tags.push({ label: 'Paper', className: 'topic-paper' });
  }

  if (/\bimage\b|\bimages\b|\bimaging\b|\bmicroscopy\b|\bretina\b|\bsegmentation\b|\bsift\b|\bcanny\b|\bharris\b|\bconfocal\b|\bcomputer vision\b|\bvisualization\b/.test(summary)) {
    tags.push({ label: 'Computer Vision', className: 'topic-cv' });
  }

  if (!tags.length) {
    return;
  }

  var tagContainer = container;
  if (!tagContainer) {
    tagContainer = document.createElement('div');
    tagContainer.className = 'lang-tags';
    var footerRow = cardBody.querySelector(':scope > .row.mt-2');
    if (footerRow) {
      cardBody.insertBefore(tagContainer, footerRow);
    } else {
      cardBody.appendChild(tagContainer);
    }
  }

  tags.forEach(function (topic) {
    var exists = Array.from(tagContainer.querySelectorAll('.topic-tag')).some(function (node) {
      return node.textContent.trim() === topic.label;
    });
    if (exists) {
      return;
    }

    var tag = document.createElement('span');
    tag.className = 'lang-tag topic-tag ' + topic.className;
    tag.textContent = topic.label;
    tagContainer.appendChild(tag);
  });
}

function enforceHighlightTags() {
  var highlightCards = Array.from(document.querySelectorAll('#highlights .card'));

  highlightCards.forEach(function (card) {
    var cardBody = card.querySelector('.card-body');
    if (!cardBody) {
      return;
    }

    var tagContainer = card.querySelector('.lang-tags');
    if (!tagContainer) {
      tagContainer = document.createElement('div');
      tagContainer.className = 'lang-tags';
      var footerRow = cardBody.querySelector(':scope > .row.mt-2');
      if (footerRow) {
        cardBody.insertBefore(tagContainer, footerRow);
      } else {
        cardBody.appendChild(tagContainer);
      }
    }

    Array.from(tagContainer.querySelectorAll('.lang-tag')).forEach(function (tag) {
      if (tag.textContent.trim().toLowerCase() === 'machine learning') {
        tag.remove();
      }
    });

    var hasAi = Array.from(tagContainer.querySelectorAll('.lang-tag')).some(function (tag) {
      return tag.textContent.trim().toLowerCase() === 'artificial intelligence';
    });

    if (!hasAi) {
      var aiTag = document.createElement('span');
      aiTag.className = 'lang-tag topic-tag topic-ai';
      aiTag.textContent = 'Artificial Intelligence';
      tagContainer.appendChild(aiTag);
    }

    var title = ((card.querySelector('.card-title') || {}).textContent || '').trim().toLowerCase();
    if (title === 'speech to text') {
      Array.from(tagContainer.querySelectorAll('.lang-tag')).forEach(function (tag) {
        if (tag.textContent.trim().toLowerCase() === 'paper') {
          tag.remove();
        }
      });

      var hasNlp = Array.from(tagContainer.querySelectorAll('.lang-tag')).some(function (tag) {
        return tag.textContent.trim().toLowerCase() === 'natural language processing';
      });
      if (!hasNlp) {
        var nlpTag = document.createElement('span');
        nlpTag.className = 'lang-tag subtitle-tag';
        nlpTag.textContent = 'NLP';
        nlpTag.style.backgroundColor = '#8f256d';
        nlpTag.style.color = getContrastTextColor('#8f256d');
        nlpTag.style.borderColor = 'transparent';
        tagContainer.appendChild(nlpTag);
      }
    }
  });
}

function enforceSpeechNlpTagInProjects() {
  var speechCards = Array.from(document.querySelectorAll('#projects .card')).filter(function (card) {
    var title = ((card.querySelector('.card-title') || {}).textContent || '').trim().toLowerCase();
    return title === 'speech to text';
  });

  speechCards.forEach(function (card) {
    var cardBody = card.querySelector('.card-body');
    if (!cardBody) {
      return;
    }

    var tagContainer = card.querySelector('.lang-tags');
    if (!tagContainer) {
      tagContainer = document.createElement('div');
      tagContainer.className = 'lang-tags';
      var footerRow = cardBody.querySelector(':scope > .row.mt-2');
      if (footerRow) {
        cardBody.insertBefore(tagContainer, footerRow);
      } else {
        cardBody.appendChild(tagContainer);
      }
    }

    var hasNlp = Array.from(tagContainer.querySelectorAll('.lang-tag')).some(function (tag) {
      return tag.textContent.trim().toLowerCase() === 'natural language processing';
    });
    if (!hasNlp) {
      var nlpTag = document.createElement('span');
      nlpTag.className = 'lang-tag subtitle-tag';
      nlpTag.textContent = 'NLP';
      nlpTag.style.backgroundColor = '#8f256d';
      nlpTag.style.color = getContrastTextColor('#8f256d');
      nlpTag.style.borderColor = 'transparent';
      tagContainer.appendChild(nlpTag);
    }
  });
}

function sortCardTagsAlphabetically() {
  var containers = Array.from(document.querySelectorAll('.card .lang-tags'));

  containers.forEach(function (container) {
    var tags = Array.from(container.querySelectorAll(':scope > .lang-tag'));
    tags.sort(function (a, b) {
      return a.textContent.trim().localeCompare(b.textContent.trim(), undefined, { sensitivity: 'base' });
    });
    tags.forEach(function (tag) {
      container.appendChild(tag);
    });
  });
}

function normalizePublicationAuthors() {
  var publicationCards = Array.from(document.querySelectorAll('.card')).filter(function (card) {
    var subtitle = (card.querySelector('.card-subtitle') || {}).textContent || '';
    return subtitle.trim() === 'Publication IEEE';
  });

  publicationCards.forEach(function (card) {
    var desc = card.querySelector('.card-text');
    if (!desc) {
      return;
    }

    var text = desc.textContent || '';
    if (/^E\.\s*S\.\s*Piñeiro et al\./.test(text)) {
      return;
    }

    desc.textContent = text.replace(/^E\.\s*S\.\s*Piñeiro[\s\S]*?,\s*"/, 'E. S. Piñeiro et al., "');
  });
}

function buildTagFilter() {
  var nav = document.querySelector('.nav');
  if (!nav) {
    return null;
  }

  var wrapper = document.createElement('div');
  wrapper.className = 'tag-filter-bar';
  wrapper.innerHTML = [
    '<p class="tag-filter-label">Filter by tag</p>',
    '<div id="tag-filter" class="tag-filter-options" role="list" aria-label="Filter cards by tag"></div>'
  ].join('');

  nav.parentNode.insertBefore(wrapper, nav.nextSibling);
  return wrapper.querySelector('#tag-filter');
}

function getActivePane() {
  var active = document.querySelector('.tab-content .tab-pane.active');
  if (active) {
    return active;
  }
  return document.querySelector('.tab-content .tab-pane');
}

function applySectionAccent(pane) {
  var section = pane && pane.id ? pane.id : 'highlights';
  document.documentElement.setAttribute('data-section', section);
}

function getPaneTags(pane) {
  if (!pane) {
    return [];
  }

  var tags = Array.from(pane.querySelectorAll('.card .lang-tag'))
    .map(function (node) { return node.textContent.trim(); })
    .filter(Boolean);

  return Array.from(new Set(tags)).sort(function (a, b) {
    return a.localeCompare(b);
  });
}

function populateTagFilter(filter, pane, selectedTags, showAllTags, onSelect, onToggleShowAll) {
  if (!filter || !pane) {
    return;
  }

  var maxVisibleTags = 8;
  var tags = getPaneTags(pane);
  var activeTags = selectedTags.filter(function (tag) {
    return tags.indexOf(tag) !== -1;
  });
  var visibleTags = showAllTags ? tags : tags.slice(0, maxVisibleTags);
  filter.innerHTML = '';

  function addChip(label, value) {
    var chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'tag-filter-chip';
    chip.textContent = label;
    chip.dataset.tag = value;

    var isActive = value ? activeTags.indexOf(value) !== -1 : activeTags.length === 0;
    if (isActive) {
      chip.classList.add('is-active');
      chip.setAttribute('aria-pressed', 'true');
    } else {
      chip.setAttribute('aria-pressed', 'false');
    }

    chip.addEventListener('click', function () {
      onSelect(value);
    });

    filter.appendChild(chip);
  }

  addChip('All tags', '');
  visibleTags.forEach(function (tag) {
    addChip(tag, tag);
  });

  if (tags.length > maxVisibleTags) {
    var toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'tag-filter-chip tag-filter-toggle';
    toggle.textContent = showAllTags ? 'Show fewer tags' : 'Show all tags';
    toggle.setAttribute('aria-expanded', String(showAllTags));
    toggle.addEventListener('click', function () {
      onToggleShowAll(!showAllTags);
    });
    filter.appendChild(toggle);
  }
}

function applyTagFilter(pane, selectedTags) {
  if (!pane) {
    return;
  }

  var normalizedTags = selectedTags.map(function (tag) {
    return tag.trim().toLowerCase();
  }).filter(Boolean);
  var cards = Array.from(pane.querySelectorAll('.card'));

  cards.forEach(function (card) {
    var col = card.closest('.col');
    if (!col) {
      return;
    }

    if (!normalizedTags.length) {
      col.style.display = '';
      return;
    }

    var cardTags = Array.from(card.querySelectorAll('.lang-tag')).map(function (tagNode) {
      return tagNode.textContent.trim().toLowerCase();
    });

    var hasAllTags = normalizedTags.every(function (tag) {
      return cardTags.indexOf(tag) !== -1;
    });

    col.style.display = hasAllTags ? '' : 'none';
  });
}

function setupTagFiltering() {
  var filter = buildTagFilter();
  if (!filter) {
    return;
  }

  var filterByPane = {};
  var showAllByPane = {};
  var filterBar = filter.closest('.tag-filter-bar');

  function renderFilter(pane, selectedTags) {
    populateTagFilter(filter, pane, selectedTags, Boolean(showAllByPane[pane.id]), function (value) {
      var current = filterByPane[pane.id] || [];
      var next;

      if (!value) {
        next = [];
      } else if (current.indexOf(value) !== -1) {
        next = current.filter(function (tag) {
          return tag !== value;
        });
      } else {
        next = current.concat(value);
      }

      filterByPane[pane.id] = next;
      renderFilter(pane, next);
      applyTagFilter(pane, next);
    }, function (showAll) {
      showAllByPane[pane.id] = showAll;
      renderFilter(pane, filterByPane[pane.id] || []);
    });
  }

  function syncActivePane() {
    var pane = getActivePane();
    if (!pane || !pane.id) {
      return;
    }

    applySectionAccent(pane);
    if (filterBar) {
      filterBar.style.display = pane.querySelector('.card') ? '' : 'none';
    }
    var selected = filterByPane[pane.id] || [];
    renderFilter(pane, selected);
    applyTagFilter(pane, selected);
  }

  syncActivePane();

  var tabButtons = Array.from(document.querySelectorAll('#nav-tab [data-bs-toggle="tab"]'));
  tabButtons.forEach(function (button) {
    button.addEventListener('shown.bs.tab', function () {
      syncActivePane();
    });
  });
}

function setupUpdatesCarousel() {
  var carousel = document.querySelector('[data-updates-carousel]');
  if (!carousel) {
    return;
  }

  var track = carousel.querySelector('.updates-track');
  var previousButton = carousel.querySelector('.updates-control-prev');
  var nextButton = carousel.querySelector('.updates-control-next');
  var toggleButton = carousel.querySelector('.updates-control-toggle');
  var status = carousel.querySelector('.updates-status');
  var cards = track ? Array.from(track.querySelectorAll('.update-card')) : [];

  if (!track || !previousButton || !nextButton || !toggleButton || !cards.length) {
    return;
  }

  var scrollFrame = null;
  var autoplayTimer = null;
  var autoplayDelay = 5000;
  var userPaused = false;
  var reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  var hoverQuery = window.matchMedia('(hover: hover)');

  function getStep() {
    if (cards.length > 1) {
      return cards[1].offsetLeft - cards[0].offsetLeft;
    }
    return cards[0].getBoundingClientRect().width;
  }

  function getCurrentIndex() {
    var position = track.scrollLeft;
    var trackRect = track.getBoundingClientRect();
    var closestIndex = 0;
    var closestDistance = Infinity;

    cards.forEach(function (card, index) {
      var cardPosition = card.getBoundingClientRect().left - trackRect.left + position;
      var distance = Math.abs(cardPosition - position);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    return closestIndex;
  }

  function updateControls(announce) {
    var maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    var currentIndex = getCurrentIndex();
    var isStatic = maxScroll <= 2;

    carousel.classList.toggle('is-static', isStatic);
    previousButton.disabled = isStatic || track.scrollLeft <= 2;
    nextButton.disabled = isStatic || track.scrollLeft >= maxScroll - 2;

    if (announce && status) {
      status.textContent = 'Update ' + (currentIndex + 1) + ' of ' + cards.length;
    }
  }

  function move(direction, announce) {
    var reduceMotion = reducedMotionQuery.matches;
    track.scrollBy({
      left: getStep() * direction,
      behavior: reduceMotion ? 'auto' : 'smooth'
    });
    window.setTimeout(function () {
      updateControls(Boolean(announce));
    }, reduceMotion ? 0 : 350);
  }

  function clearAutoplay() {
    if (autoplayTimer !== null) {
      window.clearTimeout(autoplayTimer);
      autoplayTimer = null;
    }
  }

  function updateAutoplayControl() {
    var unavailable = reducedMotionQuery.matches || cards.length < 2;
    carousel.classList.toggle('autoplay-unavailable', unavailable);
    carousel.classList.toggle('is-paused', userPaused);
    toggleButton.setAttribute('aria-label', userPaused ? 'Resume automatic carousel' : 'Pause automatic carousel');
  }

  function canAutoplay() {
    var hasOverflow = track.scrollWidth - track.clientWidth > 2;
    return hasOverflow &&
      !reducedMotionQuery.matches &&
      !userPaused &&
      !document.hidden &&
      !(hoverQuery.matches && carousel.matches(':hover')) &&
      !carousel.contains(document.activeElement);
  }

  function scheduleAutoplay() {
    clearAutoplay();
    updateAutoplayControl();
    if (!canAutoplay()) {
      return;
    }

    autoplayTimer = window.setTimeout(function () {
      var maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      if (track.scrollLeft >= maxScroll - 2) {
        track.scrollTo({
          left: 0,
          behavior: reducedMotionQuery.matches ? 'auto' : 'smooth'
        });
        window.setTimeout(function () {
          updateControls(false);
        }, reducedMotionQuery.matches ? 0 : 350);
      } else {
        move(1, false);
      }
      scheduleAutoplay();
    }, autoplayDelay);
  }

  previousButton.addEventListener('click', function () {
    move(-1, true);
    scheduleAutoplay();
  });

  nextButton.addEventListener('click', function () {
    move(1, true);
    scheduleAutoplay();
  });

  toggleButton.addEventListener('click', function () {
    userPaused = !userPaused;
    scheduleAutoplay();
  });

  track.addEventListener('scroll', function () {
    if (scrollFrame !== null) {
      return;
    }
    scrollFrame = window.requestAnimationFrame(function () {
      updateControls(false);
      scrollFrame = null;
    });
  }, { passive: true });

  track.addEventListener('keydown', function (event) {
    if (event.target !== track || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) {
      return;
    }
    event.preventDefault();
    move(event.key === 'ArrowLeft' ? -1 : 1, true);
    scheduleAutoplay();
  });

  carousel.addEventListener('mouseenter', clearAutoplay);
  carousel.addEventListener('mouseleave', scheduleAutoplay);
  carousel.addEventListener('focusin', clearAutoplay);
  carousel.addEventListener('focusout', function () {
    window.setTimeout(scheduleAutoplay, 0);
  });
  track.addEventListener('pointerdown', clearAutoplay);
  track.addEventListener('pointerup', scheduleAutoplay);
  track.addEventListener('wheel', scheduleAutoplay, { passive: true });

  document.addEventListener('visibilitychange', scheduleAutoplay);

  if (typeof reducedMotionQuery.addEventListener === 'function') {
    reducedMotionQuery.addEventListener('change', scheduleAutoplay);
  } else if (typeof reducedMotionQuery.addListener === 'function') {
    reducedMotionQuery.addListener(scheduleAutoplay);
  }

  window.addEventListener('resize', function () {
    updateControls(false);
    scheduleAutoplay();
  });

  updateControls(false);
  updateAutoplayControl();
  scheduleAutoplay();
}

function makeLinkedCardsClickable() {
  var cards = Array.from(document.querySelectorAll('.card'));

  cards.forEach(function (card) {
    var link = card.querySelector('a.card-link');
    if (!link) {
      return;
    }

    var linkText = (link.textContent || '').trim().toLowerCase();
    var isProject = /see project/.test(linkText);
    var isPublication = /see publication/.test(linkText);
    var isConference = /see conference/.test(linkText);

    if (!isProject && !isPublication && !isConference) {
      return;
    }

    var href = link.getAttribute('href');
    if (!href) {
      return;
    }

    card.classList.add('card-clickable');
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'link');

    card.addEventListener('click', function (event) {
      if (event.target.closest('a, button')) {
        return;
      }
      window.open(href, '_self');
    });

    card.addEventListener('keydown', function (event) {
      if (event.key !== 'Enter' && event.key !== ' ') {
        return;
      }
      event.preventDefault();
      window.open(href, '_self');
    });
  });
}

document.addEventListener('DOMContentLoaded', function () {
  splitConferenceCards();
  curateHighlights();
  normalizePublicationAuthors();
  transformLanguageTags();
  enforceHighlightTags();
  enforceSpeechNlpTagInProjects();
  sortCardTagsAlphabetically();
  setupUpdatesCarousel();
  makeLinkedCardsClickable();
  setupTagFiltering();
});
