// Typing on the PIN gate without the number pad: the remote's number keys type straight into the
// field, Back takes the last digit away, and OK on the field unlocks a whole PIN. OK on a shorter
// one opens the pad, so a remote without number keys can still type it.
export const PIN_LENGTH = 4

export const typeDigit = (pin, digit) => (pin.length < PIN_LENGTH ? pin + digit : pin)

export const eraseDigit = (pin) => pin.slice(0, -1)

export const enterAction = (pin) => (pin.length === PIN_LENGTH ? 'unlock' : 'pad')
