(function () {
  // ── Sidebar collapse ──
  var sidebar = document.querySelector('.sidebar');
  var toggle = document.querySelector('.sidebar-toggle');
  if (sidebar && toggle) {
    var collapsed = localStorage.getItem('miaosuan-sidebar-collapsed') === '1';
    if (collapsed) sidebar.classList.add('collapsed');

    toggle.addEventListener('click', function () {
      sidebar.classList.toggle('collapsed');
      var isNowCollapsed = sidebar.classList.contains('collapsed');
      localStorage.setItem('miaosuan-sidebar-collapsed', isNowCollapsed ? '1' : '0');
      // close any open sub-navs when collapsing
      if (isNowCollapsed) {
        document.querySelectorAll('.nav-sub.open').forEach(function(el){ el.classList.remove('open'); });
        document.querySelectorAll('.nav-chevron.open').forEach(function(el){ el.classList.remove('open'); });
      }
    });
  }

  // ── Sub-nav toggles ──
  document.querySelectorAll('.nav-item[data-parent]').forEach(function(item) {
    item.addEventListener('click', function(e) {
      // If sidebar is collapsed, don't open sub-nav — navigate directly
      if (sidebar && sidebar.classList.contains('collapsed')) return;
      var targetId = this.getAttribute('data-parent');
      var sub = document.getElementById(targetId);
      if (!sub) return;
      e.preventDefault();
      var chevron = this.querySelector('.nav-chevron');
      var isOpen = sub.classList.contains('open');
      // close all
      document.querySelectorAll('.nav-sub.open').forEach(function(el){ el.classList.remove('open'); });
      document.querySelectorAll('.nav-chevron.open').forEach(function(el){ el.classList.remove('open'); });
      if (!isOpen) {
        sub.classList.add('open');
        if (chevron) chevron.classList.add('open');
      }
    });
  });

  // ── Zone filter buttons (surveillance) ──
  document.querySelectorAll('.zone-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.zone-btn').forEach(function(b){ b.classList.remove('active'); });
      this.classList.add('active');
    });
  });
})();
