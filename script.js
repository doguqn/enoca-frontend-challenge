document.addEventListener('DOMContentLoaded', () => {
    //  Tema Toggle Mantığı
    const themeBtn = document.querySelector('#theme-toggle');
    themeBtn.addEventListener('click', () => {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        const nextTheme = isDark ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', nextTheme);
        themeBtn.textContent = nextTheme === 'dark' ? '☀️' : '🌙';
    });

    //  Accordion Etkileşimi
    document.querySelectorAll('.accordion__header').forEach(header => {
        header.addEventListener('click', () => {
            const isExpanded = header.getAttribute('aria-expanded') === 'true';
            header.setAttribute('aria-expanded', !isExpanded);
            const content = header.nextElementSibling;
            content.hidden = isExpanded;
            header.querySelector('span').textContent = isExpanded ? '+' : '-';
        });
    });

    //  Form Validasyonu (Yalancı Submit)
    const form = document.querySelector('#contact-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.querySelector('#name').value.trim();
        const email = document.querySelector('#email').value.trim();
        const status = document.querySelector('#form-status');

        if (name.length < 3 || !email.includes('@')) {
            status.textContent = "❌ Hatalı giriş! Lütfen bilgilerinizi kontrol edin.";
            status.style.color = "red";
            status.hidden = false;
        } else {
            status.textContent = `✅ Başarılı! Teşekkürler ${name}.`;
            status.style.color = "#10b981";
            status.hidden = false;
            form.reset();
        }
    });
});