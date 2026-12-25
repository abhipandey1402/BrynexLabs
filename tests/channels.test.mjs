import test from 'node:test';
import assert from 'node:assert/strict';
import channels from '../.test-build/lib/leads/channels.js';

const { classify, isOwnHost } = channels;
const is = (input, channel, source) => assert.deepEqual(classify(input), { channel, source }, JSON.stringify(input));

test('search, AI and mail hosts that share google.com stay apart', () => {
    is({ referrer: 'https://www.google.com/' }, 'organic-search', 'Google');
    is({ referrer: 'https://www.google.co.in/' }, 'organic-search', 'Google');
    is({ referrer: 'https://gemini.google.com/app' }, 'ai-search', 'Gemini');
    is({ referrer: 'https://mail.google.com/mail/u/0' }, 'email', 'Gmail');
    is({ referrer: 'android-app://com.google.android.gm/' }, 'email', 'Gmail');
    is({ referrer: 'android-app://com.google.android.googlequicksearchbox/' }, 'organic-search', 'Google');
});

test('AI assistants count as AI search, tagged or not', () => {
    is({ utmSource: 'chatgpt.com' }, 'ai-search', 'ChatGPT');
    is({ referrer: 'https://chatgpt.com/' }, 'ai-search', 'ChatGPT');
    is({ referrer: 'https://www.perplexity.ai/search/x' }, 'ai-search', 'Perplexity');
    is({ referrer: 'https://copilot.microsoft.com/' }, 'ai-search', 'Copilot');
});

test('hosts are matched whole, never as part of another name', () => {
    is({ referrer: 'https://microsoft.com/' }, 'referral', 'microsoft.com');
    is({ referrer: 'https://notgoogle.com/' }, 'referral', 'notgoogle.com');
    is({ referrer: 'https://t.co/abc' }, 'social', 'X');
    is({ referrer: 'https://box.com/' }, 'referral', 'box.com');
});

test('ad clicks win over everything else', () => {
    is({ gclid: 'abc', referrer: 'https://www.google.com/' }, 'paid-search', 'Google Ads');
    is({ msclkid: 'abc' }, 'paid-search', 'Microsoft Ads');
    is({ utmSource: 'google', utmMedium: 'cpc' }, 'paid-search', 'Google Ads');
    is({ utmSource: 'linkedin', utmMedium: 'paid_social' }, 'paid-social', 'LinkedIn');
    is({ utmSource: 'facebook', utmMedium: 'cpc' }, 'paid-social', 'Facebook');
});

test('a tagged link beats the referrer', () => {
    is({ utmSource: 'google', referrer: '' }, 'organic-search', 'Google');
    is({ utmSource: 'linkedin', utmMedium: 'social', referrer: 'https://www.google.com' }, 'social', 'LinkedIn');
    is({ utmSource: 'december-letter', utmMedium: 'newsletter' }, 'email', 'december-letter');
    is({ utmSource: 'Deck' }, 'campaign', 'Deck');
    is({ utmSource: 'partner.com' }, 'referral', 'partner.com');
});

test('our own hosts are never a source', () => {
    is({ referrer: 'https://brynex.in/pricing' }, 'direct', 'Direct or unknown');
    is({ referrer: 'https://admin.brynex.in/' }, 'direct', 'Direct or unknown');
    assert.equal(isOwnHost('brynex.in.evil.com'), false);
    is({ referrer: 'https://clinizy.in/' }, 'own-product', 'Clinizy Care');
});

test('in-app browsers only fill in for a missing referrer', () => {
    const userAgent = 'Mozilla/5.0 (iPhone) LinkedInApp/9.1';
    is({ userAgent }, 'social', 'LinkedIn');
    is({ userAgent, referrer: 'https://clutch.co/x' }, 'directory', 'Clutch');
});

test('bad input is treated as unknown, not an error', () => {
    is({}, 'direct', 'Direct or unknown');
    is({ referrer: 'not a url at all' }, 'direct', 'Direct or unknown');
});
