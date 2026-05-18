document.addEventListener('DOMContentLoaded', () => {
    const selector = document.getElementById('langSelect');

    // Función para cambiar el idioma de la página
    function canviarIdioma(idioma) {
        // Cambia el atributo 'lang' del HTML (bueno para el SEO y accesibilidad)
        document.documentElement.lang = idioma;

        // Buscar todos los elementos que tengan el atributo 'i18n'
        const elements = document.querySelectorAll('[i18n]');
        elements.forEach(element => {
            const text = element.dataset[idioma];
            if (text !== undefined) {
                // Usamos innerHTML por si las traducciones contienen etiquetas como <br>
                element.innerHTML = text;
            }
        });

        // Guardar la preferencia del usuario en el navegador
        localStorage.setItem('idiomaPreferido', idioma);

        // Asegurar que el selector muestre el idioma correcto visualmente
        if (selector) {
            selector.value = idioma;
        }
    }

    // Si el selector existe en la página actual
    if (selector) {
        selector.addEventListener('change', function () {
            canviarIdioma(this.value);
        });

        // 1. Leer si ya hay un idioma guardado en el navegador.
        // 2. Si no lo hay, usar el valor por defecto del selector (en tu caso 'es').
        const idiomaGuardado = localStorage.getItem('idiomaPreferido');
        const idiomaInicial = idiomaGuardado || selector.value;

        canviarIdioma(idiomaInicial);
    } else {
        // Si estás en una página que NO tiene el selector de idioma (p. ej. un formulario),
        // pero queremos que aun así se traduzca con el idioma que el usuario eligió antes:
        const idiomaGuardado = localStorage.getItem('idiomaPreferido');
        if (idiomaGuardado) {
            canviarIdioma(idiomaGuardado);
        }
    }
});