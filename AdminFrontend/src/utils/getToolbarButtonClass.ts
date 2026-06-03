const BUTTON_BASE =
  'w-8 h-8 flex items-center justify-center rounded transition-all';

export function getToolbarButtonClass(active: boolean, disabled: boolean) {
  if (disabled) {
    return `${BUTTON_BASE} text-muted-foreground/30 cursor-not-allowed`;
  }

  if (active) {
    return `${BUTTON_BASE} bg-accent/15 text-accent ring-1 ring-accent/30 hover:bg-accent/20`;
  }

  return `${BUTTON_BASE} text-muted-foreground hover:text-foreground hover:bg-secondary cursor-pointer`;
}

export function getHeadingButtonClass(active: boolean) {
  const base =
    'px-2 h-8 flex items-center justify-center rounded text-xs font-bold transition-all';

  return active
    ? `${base} bg-accent/15 text-accent ring-1 ring-accent/30 hover:bg-accent/20`
    : `${base} text-muted-foreground hover:text-foreground hover:bg-secondary`;
}
