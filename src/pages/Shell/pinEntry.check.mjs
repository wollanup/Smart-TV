import assert from 'node:assert/strict'
import { PIN_LENGTH, enterAction, eraseDigit, typeDigit } from './pinEntry.js'

assert.equal(PIN_LENGTH, 4)

// Digits add up to four and no further.
let pin = ''
for (const d of ['1', '2', '3', '4']) pin = typeDigit(pin, d)
assert.equal(pin, '1234')
assert.equal(typeDigit(pin, '5'), '1234')

// Back takes the last digit away, and nothing from an empty field.
assert.equal(eraseDigit('1234'), '123')
assert.equal(eraseDigit('1'), '')
assert.equal(eraseDigit(''), '')

// OK unlocks a whole PIN and opens the number pad for anything shorter.
assert.equal(enterAction('1234'), 'unlock')
assert.equal(enterAction('123'), 'pad')
assert.equal(enterAction(''), 'pad')
