// Los colores salen de variables CSS (ver css/styles.css) para que cambien
// automáticamente entre modo claro y oscuro. El formato "rgb(var(--x) / <alpha-value>)"
// permite seguir usando modificadores de opacidad como bg-cyber-cyan/20.
const themeColor = (name) => `rgb(var(--c-${name}) / <alpha-value>)`;

tailwind.config = {
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                cyber: {
                    bg: themeColor('bg'),
                    card: themeColor('card'),
                    border: themeColor('border'),
                    dim: themeColor('dim'),
                    fg: themeColor('fg'),          // texto principal
                    on: themeColor('on'),          // texto sobre fondos de acento
                    cyan: themeColor('cyan'),
                    emerald: themeColor('emerald'),
                    purple: themeColor('purple'),
                    pink: themeColor('pink'),
                    yellow: themeColor('yellow'),
                    violet: themeColor('violet'),
                    blue: themeColor('blue'),
                    green: themeColor('green'),
                    mint: themeColor('mint'),
                    red: themeColor('red')
                }
            },
            fontFamily: {
                mono: ['"JetBrains Mono"', 'monospace'],
                orbitron: ['"Orbitron"', 'sans-serif']
            },
            boxShadow: {
                'neon-cyan': '0 0 20px rgb(var(--c-cyan) / var(--glow))',
                'neon-emerald': '0 0 20px rgb(var(--c-emerald) / var(--glow))',
                'neon-purple': '0 0 20px rgb(var(--c-purple) / var(--glow))',
                'hud': 'inset 0 0 15px rgb(var(--c-cyan) / 0.15)'
            }
        }
    }
}
