import assert from 'node:assert/strict';

// The focus manager keeps key names and key codes in one table and looks a key up by its name
// first, so a key code below 10 is also the name of a number key. This builds that table the way
// @solidtv/solid's focus manager does, its defaults included, and loads KEY_MAP fresh for each
// engine since KEY_MAP depends on whether KeyboardEvent.key exists.
const DEFAULTS = {ArrowLeft: 'Left', ArrowRight: 'Right', ArrowUp: 'Up', ArrowDown: 'Down', Enter: 'Enter', l: 'Last', ' ': 'Space', Backspace: 'Back', Escape: 'Escape'};
const tableFor = async (withKeyNames) => {
	globalThis.KeyboardEvent = withKeyNames ? class { get key() { return ''; } } : function KeyboardEvent() {};
	const {KEY_MAP} = await import(`./keys.js?keyNames=${withKeyNames}`);
	const table = {...DEFAULTS};
	for (const [name, keys] of Object.entries(KEY_MAP)) for (const k of [].concat(keys)) table[k] = name;
	return (e) => table[e.key] || table[e.keyCode];
};

const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

// An engine with key names: the remote's number keys aren't mapped, so they reach onKeyPress and
// type. 8 used to find Backspace's code under Back.
let mapped = await tableFor(true);
for (const d of DIGITS) assert.equal(mapped({key: d, keyCode: 48 + Number(d)}), undefined, `remote ${d}`);
assert.equal(mapped({key: 'Unidentified', keyCode: 56}), undefined);
// The back keys still go back.
assert.equal(mapped({key: 'Backspace', keyCode: 8}), 'Back');
assert.equal(mapped({key: 'XF86Back', keyCode: 10009}), 'Back');
assert.equal(mapped({key: 'GoBack', keyCode: 461}), 'Back');
assert.equal(mapped({key: 'Escape', keyCode: 27}), 'Back');

// An engine without key names (Chrome 38): number keys come by code alone, and Backspace by its
// code 8, which still goes back.
mapped = await tableFor(false);
for (const d of DIGITS) assert.equal(mapped({keyCode: 48 + Number(d)}), undefined, `remote ${d}`);
assert.equal(mapped({keyCode: 8}), 'Back');
assert.equal(mapped({keyCode: 10009}), 'Back');
assert.equal(mapped({keyCode: 461}), 'Back');
