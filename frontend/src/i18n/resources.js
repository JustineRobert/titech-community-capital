import enCommon from './locales/en/common.json';
import enAuth from './locales/en/auth.json';
import enFinancial from './locales/en/financial.json';
import enInclusive from './locales/en/inclusive.json';
import enMeetings from './locales/en/meetings.json';
import enEducation from './locales/en/education.json';
import enPayroll from './locales/en/payroll.json';
import enJourney from './locales/en/journey.json';
import swCommon from './locales/sw/common.json';
import swAuth from './locales/sw/auth.json';
import swFinancial from './locales/sw/financial.json';
import swInclusive from './locales/sw/inclusive.json';
import swMeetings from './locales/sw/meetings.json';
import swEducation from './locales/sw/education.json';
import swPayroll from './locales/sw/payroll.json';
import swJourney from './locales/sw/journey.json';
import frCommon from './locales/fr/common.json';
import frAuth from './locales/fr/auth.json';
import frFinancial from './locales/fr/financial.json';
import frInclusive from './locales/fr/inclusive.json';
import frMeetings from './locales/fr/meetings.json';
import frEducation from './locales/fr/education.json';
import frPayroll from './locales/fr/payroll.json';
import frJourney from './locales/fr/journey.json';
import arCommon from './locales/ar/common.json';
import arAuth from './locales/ar/auth.json';
import arFinancial from './locales/ar/financial.json';
import arInclusive from './locales/ar/inclusive.json';
import arMeetings from './locales/ar/meetings.json';
import arEducation from './locales/ar/education.json';
import arPayroll from './locales/ar/payroll.json';
import arJourney from './locales/ar/journey.json';

export const RESOURCES = Object.freeze({
  en: Object.freeze({ common: enCommon, auth: enAuth, financial: enFinancial, inclusive: enInclusive, meetings: enMeetings, education: enEducation, payroll: enPayroll, journey: enJourney }),
  sw: Object.freeze({ common: swCommon, auth: swAuth, financial: swFinancial, inclusive: swInclusive, meetings: swMeetings, education: swEducation, payroll: swPayroll, journey: swJourney }),
  fr: Object.freeze({ common: frCommon, auth: frAuth, financial: frFinancial, inclusive: frInclusive, meetings: frMeetings, education: frEducation, payroll: frPayroll, journey: frJourney }),
  ar: Object.freeze({ common: arCommon, auth: arAuth, financial: arFinancial, inclusive: arInclusive, meetings: arMeetings, education: arEducation, payroll: arPayroll, journey: arJourney }),
});

export const LANGUAGE_OPTIONS = Object.freeze([
  Object.freeze({ code: 'en', nativeName: 'English', direction: 'ltr' }),
  Object.freeze({ code: 'sw', nativeName: 'Kiswahili', direction: 'ltr' }),
  Object.freeze({ code: 'fr', nativeName: 'Français', direction: 'ltr' }),
  Object.freeze({ code: 'ar', nativeName: 'العربية', direction: 'rtl' }),
]);
