// Small behavior: enable horizontal scroll by dragging on screenshots on desktop
const snap = document.getElementById('screenshots');
let isDown = false, startX, scrollLeft;
if (snap) {
  snap.addEventListener('mousedown', (e) => {
    isDown = true;
    snap.classList.add('active');
    startX = e.pageX - snap.offsetLeft;
    scrollLeft = snap.scrollLeft;
  });
  window.addEventListener('mouseup', () => {
    isDown = false;
    snap.classList.remove('active');
  });
  snap.addEventListener('mousemove', (e) => {
    if(!isDown) return;
    e.preventDefault();
    const x = e.pageX - snap.offsetLeft;
    const walk = (x - startX) * 1.5;
    snap.scrollLeft = scrollLeft - walk;
  });
}