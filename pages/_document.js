import { Html, Head, Main, NextScript } from 'next/document';
import { APPLY_SETTINGS_SCRIPT } from '../lib/settings';

// Ustawia zapamiętane ustawienia (motyw, kontrast, rozmiary) zanim strona się wyrysuje, bez migotania.
// Bez wyboru działa motyw systemowy.
const THEME_SCRIPT = APPLY_SETTINGS_SCRIPT;

// Cloudflare Web Analytics: statystyki odwiedzin bez ciasteczek (nie wymaga banera zgód).
// Token jest publiczny z założenia — trafia do kodu strony.
const CF_BEACON = JSON.stringify({ token: 'fd048e82013d435986c9f08a4fc3e77b' });

export default function Document() {
  return (
    <Html>
      <Head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </Head>
      <body>
        <Main />
        <NextScript />
        <script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon={CF_BEACON} />
      </body>
    </Html>
  );
}
