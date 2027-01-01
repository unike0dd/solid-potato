import mobile from './mobile.js';
import tablet from './tablet.js';
import laptop from './laptop.js';

const root = document.documentElement;
const profiles = [mobile, tablet, laptop];

// Use CSS pixels so zoom, split windows and rotation follow the same rules.
function updateLayout() {
  const width = window.innerWidth;
  const profile = profiles.find(item => width <= item.maxWidth);
  if (root.dataset.screen !== profile.name) {
    root.dataset.screen = profile.name;
    root.style.setProperty('--screen-gutter', profile.gutter);
    root.style.setProperty('--screen-gap', profile.gap);
  }
  updateNavigation();
}

let frame;
function scheduleLayout() {
  if (!frame) {
    frame = requestAnimationFrame(() => {
      frame = null;
      updateLayout();
    });
  }
}

window.addEventListener('resize', scheduleLayout);
window.addEventListener('pageshow', scheduleLayout);

const toolbar = document.querySelector('#dashboard .toolbar');
const shortcuts = document.getElementById('quick');

// Include wrapped labels, but only count bars that actually stick.
function stickyHeight(element) {
  return getComputedStyle(element).position === 'sticky' ? element.offsetHeight : 0;
}

function updateNavigation() {
  root.style.setProperty('--toolbar-height', stickyHeight(toolbar) + 'px');
  root.style.setProperty('--shortcuts-height', stickyHeight(shortcuts) + 'px');
}

if ('ResizeObserver' in window) {
  const observer = new ResizeObserver(scheduleLayout);
  observer.observe(toolbar);
  observer.observe(shortcuts);
}
updateLayout();
