/**
 * The one place to change on launch day. While both are empty the site says
 * "coming soon"; fill one in and its button appears everywhere.
 */
export const launch = {
  /** Only the number from the App Store link, like "1234567890". */
  appStoreId: "",
  /** The whole Google Play link. */
  playStoreUrl: "",
};

export const appStoreUrl =
  launch.appStoreId && `https://apps.apple.com/app/id${launch.appStoreId}`;
