# PokeVault Markets

Live site: https://brandonegan7.github.io/

## Stripe $10 lifetime access
Product: PokeVault Lifetime Access (`prod_V9d7CqoTsNOctQ`)
Price: $10 one-time (`price_1U9Jr0I0ULSMczIqkMkHabCx`)

1. Open https://dashboard.stripe.com/payment-links and click New.
2. Select product **PokeVault Lifetime Access**.
3. After payment: Don't show confirmation page. Redirect to:
   `https://brandonegan7.github.io/app.html?unlocked=1`
4. Copy the `buy.stripe.com` URL into `config.js` as `POKEVAULT_STRIPE_LINK`.

Owner preview (no payment): https://brandonegan7.github.io/app.html?owner=1
