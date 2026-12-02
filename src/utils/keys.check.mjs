import assert from 'node:assert/strict';

// keys.js reads the platform when it loads, so it's loaded as Tizen with a stand-in tvinputdevice.
process.env.REACT_APP_PLATFORM = 'tizen';
const registered = [];
let supported = [];
globalThis.tizen = {
	tvinputdevice: {
		getSupportedKeys: () => supported.map((name) => ({name})),
		registerKey: (name) => registered.push(name)
	}
};
const {digitOf, registerKeys} = await import('./keys.js');

const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

// registerKeys registers the remote's number keys, so Tizen hands them to the app.
supported = ['MediaPlay', 'ColorF0Red', ...DIGITS, 'ColorF1Green'];
registerKeys();
assert.deepEqual(registered.filter((k) => DIGITS.includes(k)), DIGITS);
assert.ok(registered.includes('MediaPlay'));
// Only keys the TV reports are registered, and the color keys it doesn't need stay with the TV.
assert.ok(!registered.includes('ColorF1Green'));

// A TV whose remote has no number keys registers none.
registered.length = 0;
supported = ['MediaPlay'];
registerKeys();
assert.deepEqual(registered, ['MediaPlay']);

// digitOf reads a named number key.
for (const d of DIGITS) assert.equal(digitOf({key: d, keyCode: 48 + Number(d)}), d);
// Older Tizen engines send no key name, or Unidentified, so the key code stands in.
assert.equal(digitOf({keyCode: 48}), '0');
assert.equal(digitOf({key: 'Unidentified', keyCode: 56}), '8');
assert.equal(digitOf({which: 57}), '9');
// A key name that is there wins: Shift+1 on a keyboard carries 1's key code and types !.
assert.equal(digitOf({key: '!', keyCode: 49}), null);
assert.equal(digitOf({key: 'a', keyCode: 65}), null);
// Other keys aren't digits, Backspace's code 8 included.
assert.equal(digitOf({key: 'Backspace', keyCode: 8}), null);
assert.equal(digitOf({keyCode: 8}), null);
assert.equal(digitOf({key: 'XF86Back', keyCode: 10009}), null);
assert.equal(digitOf({keyCode: 47}), null);
assert.equal(digitOf({keyCode: 58}), null);
assert.equal(digitOf(null), null);
