// Page 2 — guide price cards -> calendar section.
// The calendar section (#calendar) is ALWAYS visible. Card buttons only
// smooth-scroll to it (native anchor + CSS scroll-behavior); they never toggle it.

(function () {
  var label = document.getElementById('selected-tier');
  var cards = document.querySelectorAll('.tier');

  function selectTier(card) {
    var tier = card.getAttribute('data-tier');
    cards.forEach(function (c) { c.classList.toggle('is-selected', c === card); });

    if (label) {
      label.textContent = 'You selected: ' + tier;
      label.classList.add('is-visible');
    }

    try { sessionStorage.setItem('rcr_selected_tier', tier); } catch (e) { /* storage unavailable */ }

    // TODO: pass selected tier into the GHL calendar embed's hidden field
    // once the real calendar embed code is pasted in (e.g. via a URL
    // parameter on the calendar iframe src or a custom field in GHL).
  }

  document.querySelectorAll('[data-tier-btn]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var card = btn.closest('.tier');
      if (card) selectTier(card);
    });
  });

  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
