/**
 * The store links, and the only place to change them. "#" until the real ones
 * exist; leave one empty ("") to hide that store's button everywhere.
 */
export const launch = {
  appStore: "#",
  playStore: "#",
};

/** The number in the App Store link, for Safari's own "Open in App Store" bar. */
export const appStoreId = launch.appStore.match(/\/id(\d+)/)?.[1];
