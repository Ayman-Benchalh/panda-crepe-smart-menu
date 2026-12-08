export function enableTilt(panel: HTMLElement) {
  const preference = matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
  panel.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || !preference.matches) return;
    const bounds = panel.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    panel.style.setProperty('--yaw', `${x * 8}deg`);
    panel.style.setProperty('--pitch', `${y * -8}deg`);
  });
  panel.addEventListener('pointerleave', () => {
    panel.style.removeProperty('--yaw');
    panel.style.removeProperty('--pitch');
  });
}
