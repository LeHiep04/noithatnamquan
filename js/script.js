const countdownRoot = document.querySelector('[data-countdown="flash-sale"]');

if (countdownRoot) {
  const deadlineKey = 'nam-quan-flash-sale-deadline';
  const fallbackDuration = 1 * 60 * 60 * 1000 + 21 * 60 * 1000 + 56 * 1000;
  let deadline = Number(sessionStorage.getItem(deadlineKey));

  if (!deadline || deadline <= Date.now()) {
    deadline = Date.now() + fallbackDuration;
    sessionStorage.setItem(deadlineKey, String(deadline));
  }

  const daysEl = countdownRoot.querySelector('[data-countdown-days]');
  const hoursEl = countdownRoot.querySelector('[data-countdown-hours]');
  const minutesEl = countdownRoot.querySelector('[data-countdown-minutes]');
  const secondsEl = countdownRoot.querySelector('[data-countdown-seconds]');

  const pad = (value) => String(value).padStart(2, '0');

  const renderCountdown = () => {
    const distance = Math.max(0, deadline - Date.now());
    const days = Math.floor(distance / 86400000);
    const hours = Math.floor((distance % 86400000) / 3600000);
    const minutes = Math.floor((distance % 3600000) / 60000);
    const seconds = Math.floor((distance % 60000) / 1000);

    daysEl.textContent = pad(days);
    hoursEl.textContent = pad(hours);
    minutesEl.textContent = pad(minutes);
    secondsEl.textContent = pad(seconds);

    if (distance <= 0) {
      clearInterval(timer);
    }
  };

  const timer = setInterval(renderCountdown, 1000);
  renderCountdown();
}

document.querySelectorAll('.sale-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.sale-tab').forEach((item) => item.classList.remove('active'));
    tab.classList.add('active');
  });
});

function initFavorite() {

    document.querySelectorAll(".js-favorite").forEach(button => {

        button.onclick = () => {

            const active = button.classList.toggle("is-active");

            const icon = button.querySelector("i");

            icon.className = active
                ? "bi bi-heart-fill"
                : "bi bi-heart";

        };

    });

}


function initCart() {

    document.querySelectorAll(".js-add-cart").forEach(button => {

        button.onclick = () => {

            const active = button.classList.toggle("is-active");

            const icon = button.querySelector("i");

            icon.className = active
                ? "bi bi-cart-check-fill"
                : "bi bi-cart3";

        };

    });

}


function initColorPicker() {

    document.querySelectorAll(".color-options").forEach(group => {

        group.querySelectorAll(".color-dot").forEach(dot => {

            dot.onclick = () => {

                group.querySelectorAll(".color-dot")
                    .forEach(item => item.classList.remove("active"));

                dot.classList.add("active");

            };

        });

    });

}


function initEvents() {

    initFavorite();

    initCart();

    initColorPicker();

}


initEvents();

