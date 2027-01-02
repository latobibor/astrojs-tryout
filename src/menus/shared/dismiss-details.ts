// <details> lacks the light dismiss that popovers get for free; mimic it for dropdown-style disclosures.
const SELECTOR = 'details[data-dismiss][open]';

const openDetails = (): HTMLDetailsElement[] => [...document.querySelectorAll<HTMLDetailsElement>(SELECTOR)];

const onClick = (event: MouseEvent): void => {
  const target = event.target;
  if (!(target instanceof Node)) return;
  openDetails()
    .filter((details) => !details.contains(target))
    .forEach((details) => {
      details.open = false;
    });
};

const onKeydown = (event: KeyboardEvent): void => {
  if (event.key !== 'Escape') return;
  const open = openDetails();
  const focused = open.find((details) => details.contains(document.activeElement));
  open.forEach((details) => {
    details.open = false;
  });
  focused?.querySelector('summary')?.focus();
};

document.addEventListener('click', onClick);
document.addEventListener('keydown', onKeydown);
