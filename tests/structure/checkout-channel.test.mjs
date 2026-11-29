import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

// checkoutChannel() decides which utm_source values reach checkout and the desktop handoff.
// The desktop app and the billing API accept only the labels in @dictivo/shared ACQUISITION_CHANNELS.
const site = fs.readFileSync(new URL('../../assets/site.js', import.meta.url), 'utf8');
const body = site.match(/function checkoutChannel\(source\) \{[\s\S]*?\n\}\n/)[0];
const checkoutChannel = vm.runInNewContext(`(${body})`);

test('DeepViews cross-promotion visits keep their channel', () => {
  assert.equal(checkoutChannel('deepviews'), 'deepviews');
  assert.equal(checkoutChannel('DeepViews'), 'deepviews');
});

test('unknown labels and visitor data never become a channel', () => {
  for (const value of ['deepviews.dev', 'person@example.com', 'cross_promo', '', null]) assert.equal(checkoutChannel(value), null);
});
