import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import type { AstroCookies } from 'astro';
import { getSecret } from 'astro:env/server';

const COOKIE = 'case_study_access';
const MAX_AGE = 60 * 60 * 24 * 14;

const password = () => getSecret('CASE_STUDY_PASSWORD') || '';
const token = () => getSecret('SANITY_READ_TOKEN') || '';

// Signing with both secrets means a cookie can't be used to guess the password
// offline, and changing the password signs everyone out.
const sign = (expires: string) =>
  createHmac('sha256', `${token()}\n${password()}`).update(`case-study:${expires}`).digest('hex');

const digest = (value: string) => createHash('sha256').update(value).digest();
const matches = (a: string, b: string) => timingSafeEqual(digest(a), digest(b));

/** Without both secrets nothing can be unlocked. */
export const isAccessConfigured = () => Boolean(password() && token());

export const isCorrectPassword = (value: unknown) =>
  isAccessConfigured() && typeof value === 'string' && matches(value.trim(), password().trim());

export const grantAccess = (cookies: AstroCookies) => {
  const expires = String(Date.now() + MAX_AGE * 1000);
  cookies.set(COOKIE, `${expires}.${sign(expires)}`, {
    path: '/works',
    httpOnly: true,
    secure: import.meta.env.PROD,
    sameSite: 'lax',
    maxAge: MAX_AGE,
  });
};

export const hasAccess = (cookies: AstroCookies) => {
  if (!isAccessConfigured()) return false;
  const [expires, signature] = (cookies.get(COOKIE)?.value || '').split('.');
  if (!expires || !signature || !(Number(expires) > Date.now())) return false;
  return matches(signature, sign(expires));
};
