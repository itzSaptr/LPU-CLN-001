/* ============================================================
   theme.js — Visual Theme Controller with Circular Expansion
   LPU EcoClean  |  CSE326  |  G12-EcoClean
   ============================================================ */

(function () {
    var THEME_KEY = 'ecoclean_theme';

    // Apply saved theme immediately to prevent any flash of unstyled theme
    var savedTheme = localStorage.getItem(THEME_KEY);
    if (!savedTheme) {
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            savedTheme = 'dark';
        } else {
            savedTheme = 'light';
        }
    }
    document.documentElement.setAttribute('data-theme', savedTheme);

    // Initialize toggle bindings on DOM ready
    document.addEventListener('DOMContentLoaded', function () {
        initThemeToggle();
    });

    function initThemeToggle() {
        var toggleBtns = document.querySelectorAll('.theme-toggle-btn');
        if (!toggleBtns.length) return;

        updateButtonIcons(document.documentElement.getAttribute('data-theme') || 'light');

        toggleBtns.forEach(function (btn) {
            btn.addEventListener('click', function (e) {
                var currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
                var targetTheme = currentTheme === 'dark' ? 'light' : 'dark';

                // Get click center coordinates for the circle expansion
                var rect = btn.getBoundingClientRect();
                var originX = e.clientX || (rect.left + rect.width / 2);
                var originY = e.clientY || (rect.top + rect.height / 2);

                playCircleRipple(originX, originY, targetTheme, function () {
                    document.documentElement.setAttribute('data-theme', targetTheme);
                    localStorage.setItem(THEME_KEY, targetTheme);
                    updateButtonIcons(targetTheme);

                    // If admin charts exist on page, refresh their palette
                    if (typeof renderCharts === 'function') {
                        renderCharts();
                    }
                });
            });
        });
    }

    function updateButtonIcons(theme) {
        document.querySelectorAll('.theme-toggle-btn').forEach(function (btn) {
            var sunIcon  = btn.querySelector('.theme-icon-sun');
            var moonIcon = btn.querySelector('.theme-icon-moon');
            var label    = btn.querySelector('.theme-label');

            if (theme === 'dark') {
                if (sunIcon)  sunIcon.style.display  = 'block';
                if (moonIcon) moonIcon.style.display = 'none';
                if (label)    label.textContent      = 'Light';
                btn.setAttribute('aria-label', 'Switch to Light Mode');
            } else {
                if (sunIcon)  sunIcon.style.display  = 'none';
                if (moonIcon) moonIcon.style.display = 'block';
                if (label)    label.textContent      = 'Dark';
                btn.setAttribute('aria-label', 'Switch to Dark Mode');
            }
        });
    }

    function playCircleRipple(x, y, targetTheme, onThemeSwap) {
        // Compute maximum distance to farthest corner to ensure complete circle coverage
        var maxDistance = Math.hypot(
            Math.max(x, window.innerWidth - x),
            Math.max(y, window.innerHeight - y)
        );

        var ripple = document.createElement('div');
        ripple.className = 'theme-circle-ripple';
        ripple.style.setProperty('--origin-x', x + 'px');
        ripple.style.setProperty('--origin-y', y + 'px');
        ripple.style.setProperty('--target-radius', (maxDistance * 1.08) + 'px');
        ripple.style.backgroundColor = targetTheme === 'dark' ? '#161412' : '#F4F1EA';

        document.body.appendChild(ripple);

        // Force browser layout reflow
        void ripple.offsetWidth;

        // Trigger circular clip-path expansion
        ripple.classList.add('active');

        // Swap actual theme midway through expansion for seamless continuity
        setTimeout(function () {
            if (typeof onThemeSwap === 'function') {
                onThemeSwap();
            }
        }, 220);

        // Remove ripple element after transition completes
        setTimeout(function () {
            if (ripple && ripple.parentNode) {
                ripple.parentNode.removeChild(ripple);
            }
        }, 550);
    }

    // Expose utility globally if needed
    window.ecoCleanTheme = {
        getTheme: function () {
            return document.documentElement.getAttribute('data-theme') || 'light';
        },
        setTheme: function (theme) {
            document.documentElement.setAttribute('data-theme', theme);
            localStorage.setItem(THEME_KEY, theme);
            updateButtonIcons(theme);
        }
    };
})();
