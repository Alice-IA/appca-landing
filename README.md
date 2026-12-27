# Appca Landing

Sitio público de marketing de **Appca Loyalty**, compilado como sitio estático para **Cloudflare Pages** (`https://appca.app`).

## Variables públicas permitidas

```env
NEXT_PUBLIC_APP_URL=https://appca.app
NEXT_PUBLIC_DEFAULT_TIMEZONE=America/Mexico_City
NEXT_PUBLIC_DEFAULT_CURRENCY=MXN
NEXT_PUBLIC_DASHBOARD_URL=https://dashboard.appca.app
```

No agregues variables privadas ni claves de InsForge, Stripe, Resend o Wallets a este repositorio.

## Build para Cloudflare Pages

```bash
npm ci
npm run build
```

Directorio de salida: `out/` (compilado con Webpack mediante `next build --webpack`).
