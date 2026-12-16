import { downloadUrls } from '../data/site';

export interface DownloadDevice {
  userAgent: string;
  platform: string;
  maxTouchPoints: number;
  search: string;
}

export function resolveStore(device: DownloadDevice): 'ios' | 'android' | null {
  if (new URLSearchParams(device.search).get('stay') === '1') return null;
  const ios =
    /iPhone|iPad|iPod/i.test(device.userAgent) ||
    (device.platform === 'MacIntel' && device.maxTouchPoints > 1);
  if (ios) return 'ios';
  if (/Android/i.test(device.userAgent)) return 'android';
  return null;
}

export function initDownloadRouting(): void {
  if (!document.querySelector('[data-download-page]')) return;
  const store = resolveStore({
    userAgent: navigator.userAgent,
    platform: /Macintosh|MacIntel/.test(navigator.userAgent) ? 'MacIntel' : '',
    maxTouchPoints: navigator.maxTouchPoints,
    search: window.location.search,
  });
  if (store) window.location.replace(downloadUrls[store]);
}
