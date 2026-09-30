/* QL City LAN Series - shared navigation behaviour.
   Loaded by every page that has a nav. Each block is guarded, so pages
   without the relevant elements simply skip it. */
(function () {
    'use strict';

    // Mobile menu toggle
    var toggle = document.getElementById('mobileMenu');
    var links = document.getElementById('navLinks');

    if (toggle && links) {
        toggle.addEventListener('click', function () {
            links.classList.toggle('active');
        });

        // Close the panel after tapping any link inside it
        links.addEventListener('click', function (e) {
            if (e.target.closest('a')) {
                links.classList.remove('active');
            }
        });
    }

    // Shrink the fixed navbar once the page is scrolled (homepage only)
    var navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', function () {
            navbar.classList.toggle('scrolled', window.scrollY > 50);
        });
    }

    // Registration form (homepage only). Submitted with fetch so the
    // Formspree endpoint never appears as a literal in the HTML: bots that
    // scrape form actions cannot pick it up. The form is hidden in the
    // markup and only shown here, so without JavaScript the <noscript>
    // note sends players to Discord instead.
    var form = document.getElementById('registration-form');
    if (form && window.fetch && window.FormData) {
        var FORM_ID = ['mrpb', 'daow'].join('');
        var MIN_FILL_MS = 4000;
        var THANK_YOU = 'thank-you.html';
        var DISCORD = 'https://discord.gg/u8Ttp8frqU';
        var renderedAt = Date.now();
        var errorBox = document.getElementById('registration-error');
        var button = form.querySelector('button[type="submit"]');
        var buttonLabel = button.textContent;
        var sending = false;

        var endpoint = function () {
            return 'https://' + 'formspree' + '.io/f/' + FORM_ID;
        };

        var showError = function (message) {
            errorBox.textContent = message + ' If it keeps failing, ';
            var a = document.createElement('a');
            a.href = DISCORD;
            a.target = '_blank';
            a.rel = 'noopener';
            a.textContent = 'register via our Discord';
            errorBox.appendChild(a);
            errorBox.appendChild(document.createTextNode(' instead.'));
            errorBox.hidden = false;
        };

        var setSending = function (on) {
            sending = on;
            button.disabled = on;
            button.textContent = on ? 'Sending...' : buttonLabel;
        };

        form.hidden = false;

        form.addEventListener('submit', function (e) {
            e.preventDefault();
            if (sending) return;
            errorBox.hidden = true;

            if (!form.checkValidity()) {
                form.classList.add('was-validated');
                form.reportValidity();
                return;
            }

            // Bots: honeypot filled, or submitted faster than a person can
            // fill the form. Act as if it worked and post nothing.
            var gotcha = form.querySelector('[name="_gotcha"]');
            if ((gotcha && gotcha.value) || Date.now() - renderedAt < MIN_FILL_MS) {
                window.location.href = THANK_YOU;
                return;
            }

            setSending(true);
            fetch(endpoint(), {
                method: 'POST',
                body: new FormData(form),
                headers: { 'Accept': 'application/json' }
            }).then(function (res) {
                return res.json().catch(function () { return {}; }).then(function (data) {
                    if (res.ok && data.ok !== false) {
                        window.location.href = THANK_YOU;
                        return;
                    }
                    var detail = (data.errors || []).map(function (err) {
                        return err.message;
                    }).join(' ');
                    setSending(false);
                    showError('Sorry, your registration could not be sent.' + (detail ? ' ' + detail : ''));
                });
            }).catch(function () {
                setSending(false);
                showError('Sorry, your registration could not be sent. Please check your connection and try again.');
            });
        });
    }
})();
