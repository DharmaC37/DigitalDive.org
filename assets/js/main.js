(function () {
  var html = document.documentElement;
  var themeBtn = document.getElementById('theme-toggle');
  var themeLabel = themeBtn ? themeBtn.querySelector('.theme-label') : null;

  function syncThemeUI() {
    var current = html.getAttribute('data-theme') || 'dark';
    if (themeLabel) {
      themeLabel.textContent = current === 'dark' ? 'Light' : 'Dark';
    }
    if (themeBtn) {
      themeBtn.setAttribute('aria-pressed', current === 'light' ? 'true' : 'false');
    }
  }

  syncThemeUI();

  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var current = html.getAttribute('data-theme') || 'dark';
      var next = current === 'dark' ? 'light' : 'dark';
      html.setAttribute('data-theme', next);
      try {
        localStorage.setItem('dd-theme', next);
      } catch (e) {}
      syncThemeUI();
    });
  }

  // Mobile Menu Toggle
  var menuBtn = document.getElementById('menu-toggle');
  var siteNav = document.getElementById('site-nav');
  if (menuBtn && siteNav) {
    menuBtn.addEventListener('click', function () {
      var isOpen = siteNav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }

  // Homepage Category Filter & Live Search
  var pills = document.querySelectorAll('.filter-pill');
  var gridCards = document.querySelectorAll('#article-grid .article-card');
  var featuredCard = document.querySelector('.featured-card');
  var searchInput = document.getElementById('article-search');
  var resultsCount = document.getElementById('results-count');
  var emptyState = document.getElementById('empty-state');
  var resetBtn = document.getElementById('reset-filters');
  var navLinks = document.querySelectorAll('.nav-link[data-nav-cat]');

  if (pills.length > 0) {
    var activeCat = 'all';
    var query = '';

    var params = new URLSearchParams(window.location.search);
    var urlCat = params.get('category');
    if (urlCat) {
      activeCat = urlCat;
    }

    function applyFilters() {
      var visibleCount = 0;

      pills.forEach(function (pill) {
        pill.classList.toggle('active', pill.getAttribute('data-filter') === activeCat);
      });

      navLinks.forEach(function (link) {
        link.classList.toggle('active', link.getAttribute('data-nav-cat') === activeCat);
      });

      gridCards.forEach(function (card) {
        var cat = card.getAttribute('data-category');
        var haystack = card.getAttribute('data-search') || '';
        var catMatch = activeCat === 'all' || cat === activeCat;
        var textMatch = !query || haystack.indexOf(query) !== -1;
        var show = catMatch && textMatch;
        card.hidden = !show;
        if (show) visibleCount++;
      });

      if (featuredCard) {
        var fCat = featuredCard.getAttribute('data-category');
        var fText = featuredCard.getAttribute('data-search') || '';
        var fShow = (activeCat === 'all' || fCat === activeCat) && (!query || fText.indexOf(query) !== -1);
        featuredCard.hidden = !fShow;
      }

      if (resultsCount) {
        resultsCount.textContent = visibleCount + (visibleCount === 1 ? ' article' : ' articles');
      }

      if (emptyState) {
        emptyState.hidden = visibleCount > 0;
      }
    }

    pills.forEach(function (pill) {
      pill.addEventListener('click', function () {
        activeCat = pill.getAttribute('data-filter');
        var newUrl = activeCat === 'all' ? window.location.pathname : window.location.pathname + '?category=' + encodeURIComponent(activeCat);
        window.history.replaceState({}, '', newUrl);
        applyFilters();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', function () {
        query = searchInput.value.trim().toLowerCase();
        applyFilters();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        activeCat = 'all';
        query = '';
        if (searchInput) searchInput.value = '';
        window.history.replaceState({}, '', window.location.pathname);
        applyFilters();
      });
    }

    applyFilters();
  }
})();
