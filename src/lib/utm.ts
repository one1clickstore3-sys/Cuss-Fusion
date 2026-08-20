export interface UTMData {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_content: string;
  utm_term: string;
  referrer: string;
  landingPage: string;
  firstVisit: string;
  lastVisit: string;
  referralCode?: string;
}

const STORAGE_KEY = 'cuss_fusion_utm_data';

export function initializeUTMTracking(): UTMData {
  const now = new Date().toISOString();
  const urlParams = new URLSearchParams(window.location.search);
  const currentReferrer = document.referrer || 'direct';
  const currentPath = window.location.pathname + window.location.search;

  // Retrieve existing session UTM if stored
  let existingData: Partial<UTMData> = {};
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY) || localStorage.getItem(STORAGE_KEY);
    if (raw) {
      existingData = JSON.parse(raw);
    }
  } catch (e) {
    console.error('Error reading UTM storage', e);
  }

  const utm_source = urlParams.get('utm_source') || urlParams.get('source') || existingData.utm_source || (currentReferrer.includes('tiktok.com') ? 'TikTok' : currentReferrer.includes('facebook.com') ? 'Facebook' : currentReferrer.includes('instagram.com') ? 'Instagram' : currentReferrer.includes('google.com') ? 'Google' : 'Direct');
  const utm_medium = urlParams.get('utm_medium') || existingData.utm_medium || (urlParams.get('utm_source') ? 'cpc' : 'organic');
  const utm_campaign = urlParams.get('utm_campaign') || urlParams.get('campaign') || existingData.utm_campaign || 'Default';
  const utm_content = urlParams.get('utm_content') || existingData.utm_content || '';
  const utm_term = urlParams.get('utm_term') || existingData.utm_term || '';
  const referralCode = urlParams.get('ref') || urlParams.get('marketer') || existingData.referralCode || '';

  const utmData: UTMData = {
    utm_source,
    utm_medium,
    utm_campaign,
    utm_content,
    utm_term,
    referrer: existingData.referrer || currentReferrer,
    landingPage: existingData.landingPage || currentPath,
    firstVisit: existingData.firstVisit || now,
    lastVisit: now,
    referralCode,
  };

  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(utmData));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(utmData));
  } catch (e) {
    console.error('Error saving UTM storage', e);
  }

  return utmData;
}

export function getStoredUTM(): UTMData {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY) || localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (e) {}
  return initializeUTMTracking();
}

export const initUTMTracking = initializeUTMTracking;
