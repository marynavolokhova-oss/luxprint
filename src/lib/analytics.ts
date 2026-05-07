/**
 * ANALYTICS HELPERS
 * Усі події через dataLayer.push() → GTM → GA4 + Meta Pixel
 */

declare global {
  interface Window {
    dataLayer: Record<string, unknown>[];
  }
}

export type EventName =
  | 'form_submit_main'
  | 'form_submit_quick'
  | 'phone_click'
  | 'whatsapp_click'
  | 'telegram_click'
  | 'viber_click'
  | 'email_click'
  | 'scroll_75'
  | 'view_pricing'
  | 'b2b_brief_download';

export function pushEvent(name: EventName, params: Record<string, unknown> = {}) {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: name,
    ...params,
    timestamp: new Date().toISOString(),
  });
}
