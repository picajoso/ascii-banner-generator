window.addEventListener('DOMContentLoaded', () => {
    const textInput = document.getElementById('text-input');
    const fontSelect = document.getElementById('font-select');
    const asciiOutput = document.getElementById('ascii-output');
    const copyBtn = document.getElementById('copy-btn');

    // Default configuration
    let currentFont = 'ANSI Shadow';
    let fontsLoaded = false;

    // Initialize FIGlet font path using jsDelivr (NO trailing slash to avoid double-slash bug)
    figlet.defaults({ fontPath: 'https://cdn.jsdelivr.net/npm/figlet@1.7.0/fonts' });

    // Preload popular fonts for instant availability
    const fontsToPreload = [
        'ANSI Shadow', 'Standard', 'Slant', 'Big', 'Block', 'Shadow', 'Bubble', 'Bloody',
        'Banner', 'Graffiti', 'Star Wars', '3D-ASCII', 'Doom', 'Colossal', 'Larry 3D'
    ];
    let loadedFontsCount = 0;

    asciiOutput.textContent = 'LOADING_FONTS...';

    // Preload fonts
    fontsToPreload.forEach(font => {
        figlet.preloadFonts([font], () => {
            loadedFontsCount++;
            asciiOutput.textContent = `LOADING_FONTS... [${loadedFontsCount}/${fontsToPreload.length}]`;

            if (loadedFontsCount === fontsToPreload.length) {
                fontsLoaded = true;
                fontSelect.value = 'ANSI Shadow';
                generateASCII();
            }
        });
    });

    function generateASCII() {
        if (!fontsLoaded) {
            asciiOutput.textContent = 'FONTS_NOT_LOADED_YET...';
            return;
        }

        const text = textInput.value || 'DEXTER';
        const font = currentFont;

        // Visual feedback during generation
        asciiOutput.style.opacity = '0.5';

        figlet.text(text, {
            font: font,
            horizontalLayout: 'default',
            verticalLayout: 'default',
            width: 500,
            whitespaceBreak: false
        }, function (err, data) {
            asciiOutput.style.opacity = '1';
            if (err) {
                console.error('FIGlet Error:', err);
                asciiOutput.textContent = `[ERROR: FONT_${font.replace(/ /g, '_').toUpperCase()}_FAILED]\n${err.message}`;
                return;
            }
            asciiOutput.textContent = data;
        });
    }

    // Event Listeners
    textInput.addEventListener('input', () => {
        generateASCII();
    });

    fontSelect.addEventListener('change', (e) => {
        currentFont = e.target.value;
        generateASCII();
    });

    copyBtn.addEventListener('click', () => {
        const originalText = copyBtn.innerText;
        const textToCopy = asciiOutput.textContent;

        navigator.clipboard.writeText(textToCopy).then(() => {
            copyBtn.innerText = 'COPIED!';
            copyBtn.classList.add('success');
            setTimeout(() => {
                copyBtn.innerText = originalText;
                copyBtn.classList.remove('success');
            }, 2000);
        }).catch(err => {
            console.error('Failed to copy: ', err);
            copyBtn.innerText = 'ERROR!';
            setTimeout(() => {
                copyBtn.innerText = originalText;
            }, 2000);
        });
    });

    // Focus input on any keypress (terminal-like behavior)
    document.addEventListener('keydown', (e) => {
        if (document.activeElement !== textInput && !e.ctrlKey && !e.metaKey && e.key.length === 1) {
            textInput.focus();
        }
    });
});
