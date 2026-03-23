// Fix number rotation — counter-rotate each number label so it reads upright
document.querySelectorAll('.numbers span').forEach(span => {
  const i = parseInt(getComputedStyle(span).getPropertyValue('--i'));
  span.style.transform = `rotate(${i * 30}deg)`;
  // Wrap text in an inner span that counter-rotates
  const text = span.textContent;
  span.innerHTML = `<span style="display:inline-block;transform:rotate(${-i * 30}deg)">${text}</span>`;
});

function updateClock() {
  const now = new Date();

  // ── Analog ──
  const seconds = now.getSeconds();
  const minutes = now.getMinutes();
  const hours   = now.getHours() % 12;

  const secondDeg = seconds * 6;                          // 360/60
  const minuteDeg = minutes * 6 + seconds * 0.1;         // smooth minute
  const hourDeg   = hours   * 30 + minutes * 0.5;        // smooth hour

  document.getElementById('secondHand').style.transform =
    `translateX(-50%) rotate(${secondDeg}deg)`;
  document.getElementById('minuteHand').style.transform =
    `translateX(-50%) rotate(${minuteDeg}deg)`;
  document.getElementById('hourHand').style.transform =
    `translateX(-50%) rotate(${hourDeg}deg)`;

  // ── Digital ──
  const h12  = now.getHours() % 12 || 12;
  const min  = String(now.getMinutes()).padStart(2, '0');
  const sec  = String(now.getSeconds()).padStart(2, '0');
  const ampm = now.getHours() < 12 ? 'AM' : 'PM';

  document.getElementById('digitalTime').textContent = `${String(h12).padStart(2,'0')}:${min}:${sec}`;
  document.getElementById('ampm').textContent = ampm;

  // ── Date ──
  const days   = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const months = ['January','February','March','April','May','June',
                  'July','August','September','October','November','December'];

  const dayName   = days[now.getDay()];
  const monthName = months[now.getMonth()];
  const date      = now.getDate();
  const year      = now.getFullYear();

  document.getElementById('dateDisplay').textContent =
    `${dayName}, ${monthName} ${date}, ${year}`;

  // ── Timezone ──
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const offset = -now.getTimezoneOffset();
  const sign   = offset >= 0 ? '+' : '-';
  const absOff = Math.abs(offset);
  const offHH  = String(Math.floor(absOff / 60)).padStart(2, '0');
  const offMM  = String(absOff % 60).padStart(2, '0');

  document.getElementById('timezone').textContent =
    `${tz}  ·  UTC${sign}${offHH}:${offMM}`;
}

// Initial call + tick every second
updateClock();
setInterval(updateClock, 1000);
