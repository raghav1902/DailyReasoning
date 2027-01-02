/* Google Play as the app meets it, for tests. It follows the Android source of @capgo/native-purchases 9:
   one connection at a time (a second call closes the first one's, and that answer never comes), the same field names and
   the same error codes. `install` takes nothing from outside itself, so that it can also be sent to a browser as text. */
export function install(win, { country = 'IN' } = {}) {
  const PRICES = { IN: { currency: 'INR', monthly: [89, '₹89.00'], yearly: [499, '₹499.00'] }, US: { currency: 'USD', monthly: [1.99, '$1.99'], yearly: [11.99, '$11.99'] } }[country];
  const play = { owned: [], next: 'pay', down: false, silent: false, log: [], listeners: [], serial: 0, open: 0 };
  const fail = (code, message = code) => Object.assign(new Error(message), { code }), soon = ms => new Promise(r => setTimeout(r, ms));
  let connection = 0;
  const connected = async (name, args, work) => {
    play.log.push([name, args]);
    const mine = ++connection;
    play.open++;
    try {
      await soon(8);
      if (connection === mine && !play.silent) return await work();
    } finally { play.open--; }
    return new Promise(() => {});
  };
  const purchase = (productIdentifier, productType, more = {}) => ({ productIdentifier, productType, purchaseState: '1', isAcknowledged: false, purchaseToken: 'token-' + ++play.serial, transactionId: 'token-' + play.serial, purchaseDate: new Date().toISOString(), willCancel: null, renews: true, onHold: false, ...more });
  // What only AutoPayPlugin.java is told. The purchase plugin leaves it out.
  const seen = ({ renews, onHold, ...p }) => p;
  const own = (...args) => { const p = purchase(...args); play.owned = [...play.owned.filter(o => o.productIdentifier !== p.productIdentifier), p]; return p; };
  const offer = id => ({ planIdentifier: 'dailyreasoning_pro', identifier: id, offerToken: 'offer-' + id, price: PRICES[id][0], priceString: PRICES[id][1], currencyCode: PRICES.currency });
  Object.assign(play, {
    give: own,
    /* The bank has answered a payment that was waiting. */
    settle() { for (const p of play.owned) p.purchaseState = '1'; play.listeners.forEach(fn => fn(play.owned[0])); },
    plugin: {
      getProducts: args => connected('getProducts', args, () => ({ products: [offer('monthly'), offer('yearly')] })),
      getProduct: args => connected('getProduct', args, () => ({ product: { identifier: 'placement_pack_pro', priceString: '₹79.00' } })),
      getPurchases: args => connected('getPurchases', args, () => { if (play.down) throw fail('QUERY_PURCHASES_FAILED'); return { purchases: play.owned.filter(p => p.productType === args.productType && !p.onHold).map(seen) }; }),
      acknowledgePurchase: args => connected('acknowledgePurchase', args, () => { play.owned.find(p => p.purchaseToken === args.purchaseToken).isAcknowledged = true; }),
      manageSubscriptions: async () => { play.log.push(['manageSubscriptions']); },
      purchaseProduct: args => connected('purchaseProduct', args, async () => {
        await soon(20);
        if (play.next === 'cancel') throw fail('USER_CANCELED', 'Purchase is not purchased');
        if (play.next === 'unavailable') throw fail('BILLING_UNAVAILABLE', 'Purchase is not purchased');
        if (args.productType === 'subs' && !['monthly', 'yearly'].includes(args.planIdentifier)) throw fail('planIdentifier cannot be empty');
        const had = play.owned.find(p => p.productIdentifier === args.productIdentifier);
        if (had && args.oldPurchaseToken !== had.purchaseToken) throw fail('ITEM_ALREADY_OWNED', 'Purchase is not purchased');
        if (play.next === 'pending') { own(args.productIdentifier, args.productType, { purchaseState: '2' }); throw fail('PURCHASE_PENDING', 'Purchase is pending'); }
        const p = own(args.productIdentifier, args.productType, { isAcknowledged: play.next !== 'broken' });
        if (play.next === 'broken') throw fail('SERVICE_DISCONNECTED', 'Purchase is not purchased');
        return seen(p);
      }),
      addListener: async (name, fn) => { if (name === 'transactionUpdated') play.listeners.push(fn); return { remove() {} }; }
    }
  });
  /* The app's own plugin. It has a connection of its own, and it also sees a plan that waits for a payment. */
  play.autoPay = {
    status: async ({ productId }) => {
      play.log.push(['autoPay', { productId }]); play.open++;
      try {
        await soon(8);
        if (play.down) throw fail('QUERY_PURCHASES_FAILED');
        const mine = play.owned.filter(p => p.productIdentifier === productId && p.purchaseState === '1'), p = mine.find(x => !x.onHold) || mine[0];
        return p ? { found: true, renews: p.renews, onHold: p.onHold } : { found: false };
      } finally { play.open--; }
    },
    remind: async () => { play.log.push(['remind']); const fixed = play.fixes === true && play.owned.some(p => p.onHold); if (fixed) play.owned.forEach(p => { p.onHold = false; }); return { updated: fixed }; }
  };
  win.Capacitor = { ...win.Capacitor, Plugins: { ...win.Capacitor?.Plugins, NativePurchases: play.plugin, AutoPay: play.autoPay } };
  win.fakePlay = play;
  return play;
}
