// Login Logic

document.addEventListener('DOMContentLoaded', () => {
    // Clear session on login load to ensure fresh start
    sessionStorage.clear();

    // Theme Init
    const savedTheme = localStorage.getItem('theme') || 'light';
    if (savedTheme === 'dark') {
        document.body.classList.add('theme-dark');
    }

    const form = document.getElementById('loginForm');
    const idInput = document.getElementById('dispatcher-id');
    const passInput = document.getElementById('password');
    const toggleBtn = document.getElementById('togglePassword');

    // Auto focus
    idInput.focus();

    // Toggle Password
    toggleBtn.addEventListener('click', () => {
        const type = passInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passInput.setAttribute('type', type);
        toggleBtn.querySelector('i').classList.toggle('fa-eye');
        toggleBtn.querySelector('i').classList.toggle('fa-eye-slash');
    });

    // Validations
    idInput.addEventListener('input', (e) => {
        e.target.value = e.target.value.replace(/\D/g, ''); // Digits only
        document.getElementById('id-error').style.display = 'none';
    });

    passInput.addEventListener('input', () => {
        document.getElementById('pass-error').style.display = 'none';
    });

    // Submission
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const id = idInput.value;
        const pass = passInput.value;
        let isValid = true;

        // ID Regex: Exactly 3 or 4 digits allowed
        if (!/^(\d{3,4})$/.test(id)) {
            document.getElementById('id-error').style.display = 'block';
            isValid = false;
        }

        if (pass.length < 8) {
            document.getElementById('pass-error').style.display = 'block';
            isValid = false;
        }

        if (isValid) {
            // UI Loading state
            document.getElementById('btnSignIn').style.display = 'none';
            document.getElementById('loading-text').style.display = 'block';

            // Store Auth
            const fullId = `D-${id}`;
            sessionStorage.setItem('isLoggedIn', 'true');
            sessionStorage.setItem('dispatcherId', fullId);

            // Remember Me (Mock)
            if (document.getElementById('remember').checked) {
                localStorage.setItem('rememberedId', fullId);
            }

            // Redirect
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 800);
        }
    });
});
