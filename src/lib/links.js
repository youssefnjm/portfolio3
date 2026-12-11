/** Opens a link in a new tab without giving the new page access to this one. */
export const NEW_TAB = { target: '_blank', rel: 'noopener noreferrer' }

/** NEW_TAB for absolute http(s) links; nothing for in-page anchors and mailto:. */
export const linkTarget = (href) => (/^https?:\/\//.test(href) ? NEW_TAB : {})
