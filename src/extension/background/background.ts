// Chrome Extension Background Service Worker
chrome.sidePanel
  ?.setPanelBehavior({ openPanelOnActionClick: true })
  ?.catch((error: unknown) => console.error('SidePanel configuration error:', error));

console.log('Gecko background service worker initialized.');
