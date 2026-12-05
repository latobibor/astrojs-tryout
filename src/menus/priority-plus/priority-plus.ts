type Parts = {
  list: HTMLElement;
  items: HTMLElement[];
  overflow: HTMLElement[];
  more: HTMLElement;
  label: HTMLElement;
};

const queryParts = (nav: HTMLElement): Parts | undefined => {
  const list = nav.querySelector<HTMLElement>('.pp-nav__list');
  const more = nav.querySelector<HTMLElement>('[data-pp-more]');
  const label = nav.querySelector<HTMLElement>('[data-pp-label]');
  if (!list || !more || !label) return undefined;
  return {
    list,
    more,
    label,
    items: [...nav.querySelectorAll<HTMLElement>('[data-pp-item]:not([data-pp-more])')],
    overflow: [...nav.querySelectorAll<HTMLElement>('[data-pp-overflow]')],
  };
};

const widthOf = (el: HTMLElement): number => el.getBoundingClientRect().width;

const contentWidth = (el: HTMLElement): number => {
  const style = getComputedStyle(el);
  return el.clientWidth - parseFloat(style.paddingInlineStart) - parseFloat(style.paddingInlineEnd);
};

const countFitting = (widths: number[], gap: number, budget: number): number => {
  let used = -gap;
  const index = widths.findIndex((width) => {
    used += gap + width;
    return used > budget;
  });
  return index === -1 ? widths.length : index;
};

// Fluid type scales with the viewport, so item widths are re-measured on every resize rather than cached.
const fit = ({ list, items, overflow, more, label }: Parts): void => {
  items.forEach((item) => (item.hidden = false));
  more.hidden = false;

  const gap = parseFloat(getComputedStyle(list).columnGap) || 0;
  const available = contentWidth(list);
  const widths = items.map(widthOf);
  const fitsAll = countFitting(widths, gap, available) === items.length;
  const visible = fitsAll ? items.length : countFitting(widths, gap, available - widthOf(more) - gap);

  items.forEach((item, i) => (item.hidden = i >= visible));
  overflow.forEach((item, i) => (item.hidden = i < visible));
  more.hidden = fitsAll;
  label.textContent = visible === 0 ? 'Menu' : 'More';
};

const init = (nav: HTMLElement): void => {
  const parts = queryParts(nav);
  if (!parts) return;
  new ResizeObserver(() => fit(parts)).observe(parts.list);
};

document.querySelectorAll<HTMLElement>('[data-pp]').forEach(init);
