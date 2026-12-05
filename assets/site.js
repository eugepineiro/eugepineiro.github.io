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
  var userPaused = true;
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

function renderUpdatesFromEntries() {
  var track = document.querySelector('[data-updates-carousel] .updates-track');
  if (!track) {
    return;
  }

  var updates = portfolioEntries
    .filter(function (entry) { return typeof entry.newsOrder === 'number'; })
    .sort(function (a, b) { return a.newsOrder - b.newsOrder; });

  track.innerHTML = updates.map(function (entry, index) {
    var image = entry.newsImage || entry.image;
    var imageAlt = entry.newsImageAlt || entry.imageAlt;
    var resource = entry.resources && entry.resources.length ? entry.resources[0] : null;
    var href = entry.type === 'conference' ? entryUrl(entry) : (resource ? resource.url : '#highlights');
    return [
      '<article class="update-card">',
      '<a class="update-card-link" href="' + escapeHtml(href) + '"' + (entry.type === 'conference' ? ' data-entry-id="' + escapeHtml(entry.id) + '"' : '') + '>',
      '<div class="update-media">',
      '<img src="' + escapeHtml(image) + '" alt="' + escapeHtml(imageAlt) + '" loading="' + (index === 0 ? 'eager' : 'lazy') + '" decoding="async">',
      entry.newsLabel ? '<span class="update-media-label">' + escapeHtml(entry.newsLabel) + '</span>' : '',
      '</div>',
      '<div class="update-card-copy">',
      '<p class="update-meta"><time datetime="' + escapeHtml(entry.dateTime) + '">' + escapeHtml(entry.date) + '</time><span aria-hidden="true">·</span>' + escapeHtml(entry.category) + '</p>',
      '<h3>' + escapeHtml(entry.newsTitle || entry.title) + '</h3>',
      '<p>' + escapeHtml(entry.summary) + '</p>',
      '<span class="update-card-cta">' + (entry.type === 'book' ? 'Obtain book' : 'Read article') + '</span>',
      '</div>',
      '</a>',
      '</article>'
    ].join('');
  }).join('');
}

function setupSectionDirectory() {
  Array.from(document.querySelectorAll('[data-section-link]')).forEach(function (link) {
    link.addEventListener('click', function (event) {
      var sectionId = link.dataset.sectionLink;
      var tabButton = document.getElementById(sectionId + '-tab');
      if (!tabButton || typeof bootstrap === 'undefined') {
        return;
      }
      event.preventDefault();
      if (document.body.classList.contains('is-detail-view')) {
        history.replaceState({ view: 'overview' }, '', '/');
        displayOverview({ skipTransition: true, scrollY: window.scrollY });
      }
      bootstrap.Tab.getOrCreateInstance(tabButton).show();
      window.requestAnimationFrame(function () {
        document.getElementById('nav-tab').scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
        tabButton.focus({ preventScroll: true });
      });
    });
  });
}

function renderFeaturedEntries() {
  var row = document.querySelector('#highlights > .row.mt-2');
  var title = document.querySelector('#highlights > .featured-work-title');
  if (title) {
    title.remove();
  }
  if (row) {
    row.remove();
  }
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

var portfolioEntries = Array.isArray(window.PORTFOLIO_ENTRIES) ? window.PORTFOLIO_ENTRIES : [];
var overviewTitle = document.title;
var overviewDescription = '';
var overviewScrollPosition = 0;

function escapeHtml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function normalizeEntryTitle(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/tool/g, 'tool')
    .replace(/[^a-z0-9áéíóúñ]+/g, ' ')
    .trim();
}

function entryByPath(pathname) {
  var cleanPath = String(pathname || '')
    .replace(/^\/+|\/+$/g, '')
    .toLowerCase();
  return portfolioEntries.find(function (entry) {
    return entry.type === 'conference' && entry.slug.toLowerCase() === cleanPath;
  }) || null;
}

function entryByTitle(title) {
  var normalizedTitle = normalizeEntryTitle(title);
  return portfolioEntries.find(function (entry) {
    var entryTitle = normalizeEntryTitle(entry.title);
    return normalizedTitle === entryTitle ||
      normalizedTitle.indexOf(entryTitle) !== -1 ||
      entryTitle.indexOf(normalizedTitle) !== -1;
  }) || null;
}

function entryUrl(entry) {
  return '/' + entry.slug + '/';
}

function renderEntryList(activeEntry, className) {
  return '<ol class="' + className + '">' + navigationEntriesFor(activeEntry).map(function (entry) {
    var selected = entry.id === activeEntry.id;
    return [
      '<li>',
      '<a class="detail-nav-item' + (selected ? ' is-current' : '') + '" href="' + entryUrl(entry) + '" data-entry-id="' + escapeHtml(entry.id) + '"' + (selected ? ' aria-current="page"' : '') + '>',
      entry.image ? '<img src="' + escapeHtml(entry.image) + '" alt="" width="64" height="48" decoding="async">' : '',
      '<span><span class="detail-nav-meta">' + escapeHtml(entry.category) + ' · ' + escapeHtml(entry.date) + '</span>',
      '<strong>' + escapeHtml(entry.title) + '</strong></span>',
      '</a>',
      '</li>'
    ].join('');
  }).join('') + '</ol>';
}

function navigationEntriesFor(activeEntry) {
  var groups = {
    publication: ['publication', 'research'],
    research: ['publication', 'research'],
    conference: ['conference'],
    book: ['book'],
    engineering: ['engineering']
  };
  var types = groups[activeEntry.type] || [activeEntry.type];
  return portfolioEntries.filter(function (entry) {
    return types.indexOf(entry.type) !== -1;
  });
}

function renderMetadata(entry) {
  var rows = [];
  if (entry.authors && entry.authors.length) {
    rows.push('<div><dt>Authors</dt><dd>' + entry.authors.map(escapeHtml).join(', ') + '</dd></div>');
  }
  if (entry.venue) {
    rows.push('<div><dt>' + (entry.type === 'conference' ? 'Location' : 'Venue') + '</dt><dd>' + escapeHtml(entry.venue) + '</dd></div>');
  }
  if (entry.status) {
    rows.push('<div><dt>Status</dt><dd>' + escapeHtml(entry.status) + '</dd></div>');
  }
  if (entry.tags && entry.tags.length) {
    rows.push('<div><dt>Topics</dt><dd>' + entry.tags.map(function (tag) {
      return '<span class="detail-tag">' + escapeHtml(tag) + '</span>';
    }).join(' ') + '</dd></div>');
  }
  return rows.length ? '<dl class="detail-metadata">' + rows.join('') + '</dl>' : '';
}

function renderResources(entry) {
  if (!entry.resources || !entry.resources.length) {
    return '';
  }
  return [
    '<section class="detail-section detail-resources" aria-labelledby="detail-resources-title">',
    '<h2 id="detail-resources-title">Resources</h2>',
    '<ul>',
    entry.resources.map(function (resource) {
      var external = /^https?:\/\//.test(resource.url);
      return '<li><a href="' + escapeHtml(resource.url) + '"' + (external ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' + escapeHtml(resource.label) + (external ? '<span class="visually-hidden"> (opens in a new tab)</span>' : '') + '</a></li>';
    }).join(''),
    '</ul>',
    '</section>'
  ].join('');
}

function renderGallery(entry) {
  if (!entry.gallery || !entry.gallery.length) {
    return '';
  }
  return [
    '<section class="detail-gallery" aria-labelledby="detail-gallery-title">',
    '<h2 id="detail-gallery-title">Conference moments</h2>',
    '<div class="detail-gallery-grid">',
    entry.gallery.map(function (item) {
      return '<figure><img src="' + escapeHtml(item.src) + '" alt="' + escapeHtml(item.alt) + '" loading="lazy" decoding="async"></figure>';
    }).join(''),
    '</div>',
    '</section>'
  ].join('');
}

function renderAdjacentNavigation(entry) {
  var sameType = navigationEntriesFor(entry);
  var index = sameType.findIndex(function (candidate) { return candidate.id === entry.id; });
  var previous = index > 0 ? sameType[index - 1] : null;
  var next = index < sameType.length - 1 ? sameType[index + 1] : null;
  if (!previous && !next) {
    return '';
  }
  return [
    '<nav class="detail-adjacent" aria-label="Previous and next ' + escapeHtml(entry.type) + '">',
    previous ? '<a href="' + entryUrl(previous) + '" data-entry-id="' + escapeHtml(previous.id) + '"><span>Previous</span><strong>' + escapeHtml(previous.title) + '</strong></a>' : '<span></span>',
    next ? '<a class="detail-next" href="' + entryUrl(next) + '" data-entry-id="' + escapeHtml(next.id) + '"><span>Next</span><strong>' + escapeHtml(next.title) + '</strong></a>' : '<span></span>',
    '</nav>'
  ].join('');
}

function ensureDetailShell() {
  var shell = document.getElementById('portfolio-detail');
  if (shell) {
    return shell;
  }
  shell = document.createElement('section');
  shell.id = 'portfolio-detail';
  shell.className = 'detail-view';
  shell.setAttribute('aria-label', 'Conference detail');
  shell.hidden = true;
  var conferencesPane = document.getElementById('conferences');
  if (conferencesPane) {
    conferencesPane.appendChild(shell);
  }
  return shell;
}

function activateConferencesTab() {
  Array.from(document.querySelectorAll('#nav-tab .nav-link')).forEach(function (button) {
    var active = button.id === 'conferences-tab';
    button.classList.toggle('active', active);
    button.setAttribute('aria-selected', String(active));
  });
  Array.from(document.querySelectorAll('#nav-tabContent > .tab-pane')).forEach(function (pane) {
    var active = pane.id === 'conferences';
    pane.classList.toggle('active', active);
    pane.classList.toggle('show', active);
  });
  document.documentElement.setAttribute('data-section', 'conferences');
}

function updateDocumentMetadata(entry) {
  var description = document.querySelector('meta[name="description"]');
  var canonical = document.getElementById('canonical-url');
  var openGraphTitle = document.querySelector('meta[property="og:title"]');
  var openGraphDescription = document.querySelector('meta[property="og:description"]');
  var openGraphUrl = document.querySelector('meta[property="og:url"]');
  var openGraphType = document.querySelector('meta[property="og:type"]');
  var pageTitle = entry ? entry.title + ' — Eugenia Piñeiro' : overviewTitle;
  var pageDescription = entry ? entry.summary : overviewDescription;
  var pageUrl = entry ? 'https://eugepineiro.github.io' + entryUrl(entry) : 'https://eugepineiro.github.io/';
  if (!overviewDescription && description) {
    overviewDescription = description.getAttribute('content') || '';
    pageDescription = entry ? entry.summary : overviewDescription;
  }
  document.title = pageTitle;
  if (description) {
    description.setAttribute('content', pageDescription);
  }
  if (canonical) {
    canonical.href = pageUrl;
  }
  if (openGraphTitle) {
    openGraphTitle.setAttribute('content', pageTitle);
  }
  if (openGraphDescription) {
    openGraphDescription.setAttribute('content', pageDescription);
  }
  if (openGraphUrl) {
    openGraphUrl.setAttribute('content', pageUrl);
  }
  if (openGraphType) {
    openGraphType.setAttribute('content', entry ? 'article' : 'website');
  }
}

function displayEntry(entry, options) {
  if (!entry) {
    return;
  }
  var settings = options || {};
  var preservedWindowScroll = typeof settings.windowScrollY === 'number' ? settings.windowScrollY : window.scrollY;
  var shell = ensureDetailShell();
  shell.classList.add('is-entering');
  var typeLabel = entry.type === 'publication' ? 'Publication' : entry.category;
  var sections = (entry.sections || []).map(function (section) {
    return '<section class="detail-section"><h2>' + escapeHtml(section.title) + '</h2>' +
      (section.paragraphs || []).map(function (paragraph) {
        return '<p>' + escapeHtml(paragraph) + '</p>';
      }).join('') + '</section>';
  }).join('');

  var render = function () {
    activateConferencesTab();
    shell.innerHTML = [
      '<div class="detail-layout">',
      '<aside class="detail-sidebar" aria-label="Portfolio article navigation">',
      '<button class="detail-back" type="button" data-back-overview>Back to overview</button>',
      '<p class="detail-sidebar-label">Portfolio library</p>',
      renderEntryList(entry, 'detail-nav-list'),
      '</aside>',
      '<article class="detail-article" tabindex="-1">',
      '<button class="detail-back detail-back-mobile" type="button" data-back-overview>Back to overview</button>',
      '<details class="detail-mobile-navigator"><summary>Browse related work</summary>' + renderEntryList(entry, 'detail-nav-list') + '</details>',
      '<header class="detail-header">',
      '<p class="detail-kicker">' + escapeHtml(typeLabel) + ' <span aria-hidden="true">·</span> <time datetime="' + escapeHtml(entry.dateTime) + '">' + escapeHtml(entry.date) + '</time></p>',
      '<h1>' + escapeHtml(entry.title) + '</h1>',
      entry.subtitle ? '<p class="detail-subtitle">' + escapeHtml(entry.subtitle) + '</p>' : '',
      '<p class="detail-dek">' + escapeHtml(entry.summary) + '</p>',
      renderMetadata(entry),
      '</header>',
      entry.image ? '<figure class="detail-figure"><img src="' + escapeHtml(entry.image) + '" alt="' + escapeHtml(entry.imageAlt) + '" width="1200" height="675" decoding="async"><figcaption>' + escapeHtml(entry.imageCaption) + '</figcaption></figure>' : '',
      '<div class="detail-prose">' + sections + renderResources(entry) + '</div>',
      renderGallery(entry),
      renderAdjacentNavigation(entry),
      '</article>',
      '</div>'
    ].join('');

    var conferencesPane = document.getElementById('conferences');
    var conferencesList = document.getElementById('conferences-list');
    var filterBar = document.querySelector('.tag-filter-bar');
    if (conferencesPane) {
      conferencesPane.classList.add('detail-active');
    }
    if (conferencesList) {
      conferencesList.hidden = true;
    }
    if (filterBar) {
      filterBar.style.display = 'none';
    }
    shell.hidden = false;
    document.body.classList.add('is-detail-view');
    var sectionByType = { publication: 'papers', research: 'papers', conference: 'conferences', book: 'book', engineering: 'projects' };
    document.documentElement.setAttribute('data-section', sectionByType[entry.type] || 'highlights');
    updateDocumentMetadata(entry);
    bindDetailNavigation(shell, entry);
    var sidebar = shell.querySelector('.detail-sidebar');
    if (sidebar && typeof settings.sidebarScrollTop === 'number') {
      sidebar.scrollTop = settings.sidebarScrollTop;
    }
    window.scrollTo(0, settings.preserveScroll ? preservedWindowScroll : 0);
    var article = shell.querySelector('.detail-article');
    if (article && !settings.skipFocus) {
      article.focus({ preventScroll: true });
    }
    announceViewChange(entry.title + ' article opened');
  };

  render();
  if (!settings.skipTransition) {
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () { shell.classList.remove('is-entering'); });
    });
  } else {
    shell.classList.remove('is-entering');
  }
}

function displayOverview(options) {
  var settings = options || {};
  var render = function () {
    var shell = ensureDetailShell();
    var conferencesPane = document.getElementById('conferences');
    var conferencesList = document.getElementById('conferences-list');
    var filterBar = document.querySelector('.tag-filter-bar');
    if (conferencesPane) {
      conferencesPane.classList.remove('detail-active');
    }
    if (conferencesList) {
      conferencesList.hidden = false;
      conferencesList.classList.add('is-entering');
    }
    if (filterBar) {
      filterBar.style.display = '';
    }
    shell.hidden = true;
    document.body.classList.remove('is-detail-view');
    var activePane = getActivePane();
    applySectionAccent(activePane);
    updateDocumentMetadata(null);
    announceViewChange('Portfolio overview opened');
    window.requestAnimationFrame(function () {
      window.scrollTo(0, typeof settings.scrollY === 'number' ? settings.scrollY : overviewScrollPosition);
      window.requestAnimationFrame(function () {
        if (conferencesList) {
          conferencesList.classList.remove('is-entering');
        }
      });
    });
  };

  render();
}

function announceViewChange(message) {
  var region = document.getElementById('portfolio-route-status');
  if (!region) {
    region = document.createElement('p');
    region.id = 'portfolio-route-status';
    region.className = 'visually-hidden';
    region.setAttribute('aria-live', 'polite');
    region.setAttribute('aria-atomic', 'true');
    document.body.appendChild(region);
  }
  region.textContent = '';
  window.setTimeout(function () { region.textContent = message; }, 20);
}

function navigateToEntry(entry) {
  overviewScrollPosition = window.scrollY;
  history.pushState({ view: 'detail', id: entry.id, fromOverview: !document.body.classList.contains('is-detail-view') }, '', entryUrl(entry));
  displayEntry(entry);
}

function navigateToOverview(currentEntry) {
  if (history.state && history.state.fromOverview) {
    history.back();
    return;
  }
  history.pushState({ view: 'overview', fromEntry: currentEntry ? currentEntry.id : null }, '', '/');
  displayOverview({ scrollY: 0 });
}

function bindDetailNavigation(shell, currentEntry) {
  Array.from(shell.querySelectorAll('[data-entry-id]')).forEach(function (link) {
    link.addEventListener('click', function (event) {
      var entry = portfolioEntries.find(function (candidate) { return candidate.id === link.dataset.entryId; });
      if (!entry || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }
      event.preventDefault();
      var sidebar = shell.querySelector('.detail-sidebar');
      var sidebarScrollTop = sidebar ? sidebar.scrollTop : 0;
      var windowScrollY = window.scrollY;
      history.pushState({ view: 'detail', id: entry.id, fromOverview: false }, '', entryUrl(entry));
      displayEntry(entry, {
        preserveScroll: true,
        sidebarScrollTop: sidebarScrollTop,
        windowScrollY: windowScrollY
      });
    });
  });
  Array.from(shell.querySelectorAll('[data-back-overview]')).forEach(function (button) {
    button.addEventListener('click', function () {
      navigateToOverview(currentEntry);
    });
  });
}

function wireContentEntries() {
  var cards = Array.from(document.querySelectorAll('#conferences .card'));
  cards.forEach(function (card) {
    var title = (card.querySelector('.card-title') || {}).textContent || '';
    var entry = entryByTitle(title);
    if (!entry || entry.type !== 'conference') {
      return;
    }
    var link = card.querySelector('a.card-link');
    if (!link) {
      link = document.createElement('a');
      link.className = 'card-link';
      var footer = card.querySelector('.row.mt-2 .col') || card.querySelector('.card-body');
      footer.appendChild(link);
    }
    link.href = entryUrl(entry);
    link.textContent = 'Read conference article';
    link.dataset.entryId = entry.id;
    card.classList.add('card-clickable');
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'link');
    card.setAttribute('aria-label', 'Read ' + entry.title);
    card.addEventListener('click', function (event) {
      if (event.target.closest('a, button')) {
        return;
      }
      navigateToEntry(entry);
    });
    card.addEventListener('keydown', function (event) {
      if (event.key !== 'Enter' && event.key !== ' ') {
        return;
      }
      event.preventDefault();
      navigateToEntry(entry);
    });
  });

  Array.from(document.querySelectorAll('[data-entry-id]')).forEach(function (link) {
    link.addEventListener('click', function (event) {
      var entry = portfolioEntries.find(function (candidate) { return candidate.id === link.dataset.entryId; });
      if (!entry || entry.type !== 'conference' || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }
      event.preventDefault();
      event.stopImmediatePropagation();
      navigateToEntry(entry);
    }, true);
  });
}

function addCardPreviewImages() {
  var previews = {
    papers: {
      'A Transformer-Based Anomaly Detection System for OCT Image Embeddings': ['assets/images/a_transformer_based.png', 'First page of A Transformer-Based Anomaly Detection System for OCT Image Embeddings'],
      'Variational Autoencoder as a Data Augmentation tool for Confocal Microscopy Images': ['assets/images/vae.png', 'First page of Variational Autoencoder as a Data Augmentation Tool for Confocal Microscopy Images'],
      'Deep Learning Methods in Analysis and Interpretation of Microscopy Images': ['assets/images/paper3.png', 'First page of Deep Learning Methods in Analysis and Interpretation of Microscopy Images']
    },
    conferences: {
      '2026 Swiss AI Safety Days (SAISD)': ['assets/images/saisd/saisd.jpeg', 'Eugenia Piñeiro speaking with Yoshua Bengio at Swiss AI Safety Days'],
      '2025 IEEE 38th International Symposium on Computer-Based Medical Systems (CBMS)': ['assets/images/cbms2025.png', "Eugenia Piñeiro's attendee badge for IEEE CBMS 2025 in Madrid"],
      '2023 IEEE 36th International Symposium on Computer-Based Medical Systems (CBMS)': ['assets/images/2023.png', "Eugenia Piñeiro attending IEEE CBMS 2023 in L'Aquila"],
      '2022 Interdisciplinary Conference on Advanced Analysis of Images and Signals (JIAAIS)': ['assets/images/paper3.png', 'First page of the microscopy research presented at JIAAIS 2022']
    }
  };

  Object.keys(previews).forEach(function (paneId) {
    var pane = document.getElementById(paneId);
    if (!pane) {
      return;
    }
    Array.from(pane.querySelectorAll('.card')).forEach(function (card) {
      var title = ((card.querySelector('.card-title') || {}).textContent || '').trim();
      var preview = previews[paneId][title];
      if (!preview || card.querySelector('.card-preview')) {
        return;
      }
      var media = document.createElement('div');
      media.className = 'card-preview' + (/\.png$/i.test(preview[0]) && /paper|transformer|vae/i.test(preview[0]) ? ' card-preview-document' : '');
      media.innerHTML = '<img src="' + preview[0] + '" alt="' + preview[1] + '" loading="lazy" decoding="async">';
      card.insertBefore(media, card.firstChild);
    });
  });
}

function setupPortfolioRouting() {
  var directEntry = entryByPath(window.location.pathname);
  if (!history.state) {
    history.replaceState(directEntry ? { view: 'detail', id: directEntry.id, fromOverview: false } : { view: 'overview' }, '', window.location.href);
  }
  if (directEntry) {
    displayEntry(directEntry, { skipTransition: true, skipFocus: true });
  }
  window.addEventListener('popstate', function () {
    var entry = entryByPath(window.location.pathname);
    if (entry) {
      displayEntry(entry, { skipTransition: true });
    } else {
      displayOverview({ skipTransition: true, scrollY: overviewScrollPosition });
    }
  });
  Array.from(document.querySelectorAll('#nav-tab [data-bs-toggle="tab"]')).forEach(function (button) {
    button.addEventListener('click', function () {
      if (!document.body.classList.contains('is-detail-view') || button.id === 'conferences-tab') {
        return;
      }
      history.replaceState({ view: 'overview' }, '', '/');
      displayOverview({ skipTransition: true, scrollY: window.scrollY });
    });
  });
}

document.addEventListener('DOMContentLoaded', function () {
  splitConferenceCards();
  addCardPreviewImages();
  renderUpdatesFromEntries();
  renderFeaturedEntries();
  normalizePublicationAuthors();
  transformLanguageTags();
  enforceHighlightTags();
  enforceSpeechNlpTagInProjects();
  sortCardTagsAlphabetically();
  setupUpdatesCarousel();
  wireContentEntries();
  makeLinkedCardsClickable();
  setupTagFiltering();
  setupSectionDirectory();
  setupPortfolioRouting();
});
