(function () {
    const THEME_STORAGE_KEY = 'cs2_lineups_theme';

    function getCurrentTheme() {
        return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    }

    function applyTheme(theme) {
        const normalized = theme === 'light' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', normalized);
        try {
            localStorage.setItem(THEME_STORAGE_KEY, normalized);
        } catch (e) {
            // localStorage unavailable
        }
        updateThemeButton(normalized);
    }

    function updateThemeButton(theme) {
        const btn = document.getElementById('theme-toggle');
        if (!btn) return;

        const isLight = theme === 'light';
        btn.setAttribute('aria-pressed', String(isLight));
        btn.setAttribute('title', isLight ? 'Przełącz na tryb ciemny' : 'Przełącz na tryb jasny');

        const label = btn.querySelector('.theme-toggle-text');
        if (label) {
            label.textContent = isLight ? 'Ciemny' : 'Jasny';
        }

        const sunIcon = btn.querySelector('.icon-sun');
        const moonIcon = btn.querySelector('.icon-moon');
        if (sunIcon) sunIcon.style.display = isLight ? 'none' : 'block';
        if (moonIcon) moonIcon.style.display = isLight ? 'block' : 'none';
    }

    document.addEventListener('DOMContentLoaded', () => {
        const current = getCurrentTheme();
        updateThemeButton(current);

        const btn = document.getElementById('theme-toggle');
        if (btn) {
            btn.addEventListener('click', () => {
                const next = getCurrentTheme() === 'light' ? 'dark' : 'light';
                applyTheme(next);
            });
        }
    });
})();
