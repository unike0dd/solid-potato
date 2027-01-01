// Let the existing page width limit take over on larger monitors.
export default {
  name: 'laptop',
  maxWidth: Infinity,
  gutter: 'clamp(32px, 3.5vw, 56px)',
  gap: 'clamp(18px, 1.8vw, 26px)'
};
