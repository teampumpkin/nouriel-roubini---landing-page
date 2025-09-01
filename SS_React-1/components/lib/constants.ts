// Application constants
export const ANIMATION_DELAYS = {
  IMMEDIATE: '0ms',
  SHORT: '200ms',
  MEDIUM: '400ms',
  LONG: '600ms',
  EXTRA_LONG: '800ms',
  MAXIMUM: '1000ms',
} as const;

export const BREAKPOINTS = {
  SM: '640px',
  MD: '768px',
  LG: '1024px',
  XL: '1280px',
  '2XL': '1536px',
} as const;

export const Z_INDEX = {
  HEADER: 50,
  MODAL: 100,
  TOOLTIP: 200,
} as const;

export const CONTAINER_SIZES = {
  FULL: '100%',
  CONTENT: '1248px',
  CONTAINER: '1280px',
} as const;