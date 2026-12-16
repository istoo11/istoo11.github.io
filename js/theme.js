// Gestión del tema claro/oscuro.
// - Sin preferencia guardada: se sigue el tema del sistema (y se actualiza en vivo si cambia).
// - Si el usuario pulsa el botón: se guarda su elección y manda sobre el sistema.
(function () {
    var STORAGE_KEY = 'theme';
    var root = document.documentElement;
    var media = window.matchMedia('(prefers-color-scheme: dark)');

    function getSavedTheme() {
        try {
            var saved = localStorage.getItem(STORAGE_KEY);
            return saved === 'light' || saved === 'dark' ? saved : null;
        } catch (e) {
            return null;
        }
    }

    function saveTheme(theme) {
        try {
            localStorage.setItem(STORAGE_KEY, theme);
        } catch (e) {
            // Almacenamiento no disponible: el cambio sigue valiendo para esta visita.
        }
    }

    function currentTheme() {
        return root.classList.contains('dark') ? 'dark' : 'light';
    }

    function updateButton(theme) {
        var button = document.getElementById('theme-toggle');
        if (!button) return;
        var goingTo = theme === 'dark' ? 'claro' : 'oscuro';
        button.setAttribute('aria-label', 'Cambiar a modo ' + goingTo);
        button.setAttribute('title', 'Cambiar a modo ' + goingTo);
        button.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
    }

    function applyTheme(theme) {
        root.classList.toggle('dark', theme === 'dark');
        root.style.colorScheme = theme;
        var meta = document.querySelector('meta[name="theme-color"]');
        if (meta) meta.setAttribute('content', theme === 'dark' ? '#030712' : '#f4f7fb');
        updateButton(theme);
    }

    // Aplicación inicial (este script va en <head>, así no hay parpadeo).
    applyTheme(getSavedTheme() || (media.matches ? 'dark' : 'light'));

    // Si el usuario no ha elegido nada, seguir los cambios del sistema.
    function onSystemChange(event) {
        if (getSavedTheme() === null) {
            applyTheme(event.matches ? 'dark' : 'light');
        }
    }
    if (media.addEventListener) {
        media.addEventListener('change', onSystemChange);
    } else if (media.addListener) {
        media.addListener(onSystemChange); // Safari antiguo
    }

    // Función global usada por el botón del header.
    window.toggleTheme = function () {
        var next = currentTheme() === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        saveTheme(next);
    };

    document.addEventListener('DOMContentLoaded', function () {
        updateButton(currentTheme());
    });
})();
