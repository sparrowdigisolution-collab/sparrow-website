/*
 * Web3Forms access key used by the contact form and the footer newsletter.
 * Get a free key at https://web3forms.com using the inbox that should receive
 * the leads (Web3Forms always delivers to the email the key was created with).
 *
 * The key can also be set per deployment with the VITE_WEB3FORMS_KEY
 * environment variable (e.g. in Vercel → Settings → Environment Variables).
 */
export const WEB3FORMS_KEY =
  (import.meta.env.VITE_WEB3FORMS_KEY || '425257f2-a275-4a4b-8b64-e4d4719575e3').trim();
