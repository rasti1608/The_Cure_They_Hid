// RTL utility functions for consistent styling

/**
 * Returns the appropriate margin/padding classes based on RTL mode
 */
export const getDirectionalClasses = (isRTL: boolean) => ({
  // Margin utilities
  ml: isRTL ? 'mr' : 'ml',
  mr: isRTL ? 'ml' : 'mr',
  ms: 'ms', // margin-start (auto-flips)
  me: 'me', // margin-end (auto-flips)

  // Padding utilities
  pl: isRTL ? 'pr' : 'pl',
  pr: isRTL ? 'pl' : 'pr',
  ps: 'ps', // padding-start (auto-flips)
  pe: 'pe', // padding-end (auto-flips)

  // Border utilities
  borderL: isRTL ? 'border-r' : 'border-l',
  borderR: isRTL ? 'border-l' : 'border-r',

  // Position utilities
  left: isRTL ? 'right' : 'left',
  right: isRTL ? 'left' : 'right',

  // Text alignment
  textStart: 'text-start',
  textEnd: 'text-end',

  // Flex utilities
  flexRow: isRTL ? 'flex-row-reverse' : 'flex-row',

  // Transform utilities for icons
  rotateIcon: isRTL ? 'rotate-180' : '',
});

/**
 * Helper to build RTL-aware className strings
 */
export const rtlClass = (
  isRTL: boolean,
  ltrClass: string,
  rtlClass: string
): string => {
  return isRTL ? rtlClass : ltrClass;
};

/**
 * Returns transform style for directional icons (arrows, chevrons)
 */
export const getIconTransform = (isRTL: boolean): React.CSSProperties => {
  return isRTL ? { transform: 'scaleX(-1)' } : {};
};

/**
 * Text direction value
 */
export const getTextDirection = (isRTL: boolean): 'rtl' | 'ltr' => {
  return isRTL ? 'rtl' : 'ltr';
};
