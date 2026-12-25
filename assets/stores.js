/* Where the store buttons, the main button and /get lead. Change a url here and every one follows.
   iOS: the App Store link for ATLAS (Apple ID 6810396164). Android: the Google Play listing.
   pt: the App Store provider token (App Store Connect, Analytics, Acquisition, Campaigns, the +
   beside Campaigns makes a campaign link; pt= in it is the same for every campaign, not a secret). While it is empty
   iPhone links stay untagged. */
window.STORES = {
  ios: { url: 'https://apps.apple.com/app/id6810396164', id: '6810396164', pt: '' },
  android: { url: 'https://play.google.com/store/apps/details?id=com.hugosheehan.atlasapp' }
};

/* Tracked store links (AU1 item 13). src names where the visit came from: tiktok_bio, site_home,
   get, ... (lowercase letters, digits, - and _, up to 30). The App Store counts it as the campaign
   (ct) once pt is set; Google Play reads it from the referrer: utm_source is the part before the
   first _, utm_campaign the whole. Docs: docs/TRACKED_LINKS.md in the app repo. */
window.storeUrl = function (os, src) {
  var s = window.STORES[os];
  if (!s) return '/';
  src = String(src || '').toLowerCase();
  if (!/^[a-z0-9][a-z0-9_-]{0,29}$/.test(src)) return s.url;
  if (os === 'ios') {
    return s.pt ? 'https://apps.apple.com/app/apple-store/id' + s.id + '?pt=' + encodeURIComponent(s.pt) + '&ct=' + src + '&mt=8' : s.url;
  }
  var ref = 'utm_source=' + src.split('_')[0] + '&utm_medium=link&utm_campaign=' + src;
  return s.url + '&referrer=' + encodeURIComponent(ref);
};
