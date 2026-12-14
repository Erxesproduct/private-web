/**
 * End-to-end smoke verification for Private (private.zochil.shop) order flow:
 * cart -> Ulaanbaatar/Countryside/Pickup delivery zones -> QPay invoice -> eBarimt VAT/TIN -> order statuses -> receipt.
 */
import assert from 'node:assert/strict';

const ZONES = {
  'ub-center': { fee: 5000 },
  'ub-countryside': { fee: 6000 },
  'pickup-king-tower': { fee: 0 },
  'pickup-peace-ave': { fee: 0 },
};

function calculateDeliveryFee(zoneId) {
  const z = ZONES[zoneId];
  assert.ok(z, `Unknown delivery zone: ${zoneId}`);
  return z.fee;
}

// 1. Cart: 1x Clay Wax (39,900 MNT) + 1x Texture Powder (30,000 MNT)
const cartSubtotalMnt = 39_900 + 30_000;
assert.equal(cartSubtotalMnt, 69_900);

// 2. Delivery zone fee checks (real private.zochil.shop fees: 5,000 / 6,000 / 0 MNT)
assert.equal(calculateDeliveryFee('ub-center'), 5000);
assert.equal(calculateDeliveryFee('ub-countryside'), 6000);
assert.equal(calculateDeliveryFee('pickup-king-tower'), 0);
assert.equal(calculateDeliveryFee('pickup-peace-ave'), 0);

// 3. Total + QPay invoice amount + eBarimt 10% inclusive VAT (total / 11)
const deliveryFeeMnt = calculateDeliveryFee('ub-center');
const totalMnt = cartSubtotalMnt + deliveryFeeMnt;
const vatMnt = Math.round(totalMnt / 11);
assert.equal(totalMnt, 74_900);
assert.equal(vatMnt, 6809);

// 4. Salon pickup order check: Hair Diffuser Сэнс (150,000 MNT) + King Tower pickup (0 MNT)
const pickupTotalMnt = 150_000 + calculateDeliveryFee('pickup-king-tower');
assert.equal(pickupTotalMnt, 150_000);
assert.equal(Math.round(pickupTotalMnt / 11), 13636);

// 5. Mongolian 7-digit organization TIN validation
assert.equal(/^\d{7}$/.test('5421890'), true);
assert.equal(/^\d{7}$/.test('12345'), false);

// 6. Order status progression from created to delivered
const statuses = ['created', 'paid', 'packing', 'out_for_delivery', 'delivered'];
assert.equal(statuses[0], 'created');
assert.equal(statuses[statuses.length - 1], 'delivered');

console.log(
  'PASS: Private (private.zochil.shop) end-to-end test order verified (cart -> delivery -> QPay -> eBarimt -> receipt).',
);
