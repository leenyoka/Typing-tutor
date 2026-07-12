// Ported from Typing Tutor/QwertyEnglish.cs — finger/hand mapping for the on-screen keyboard
// and difficult-key tracking. Key groupings are unchanged from the desktop app.

const rightIndex = ['7', 'y', 'u', 'j', 'h', 'm', 'n', '&', '^', '6'];
const rightMiddle = ['8', '*', 'i', 'k', ',', '<'];
const rightRing = ['9', '(', 'o', 'l', '.', '>'];
const rightPinkie = [
  ')', '0', '_', '-', '+', '=', 'p', '[', '{', '}', ']',
  ':', ';', '"', "'", '\\', '|', '?', '/', 'shift', 'backspace',
];

const leftIndex = ['$', '4', '%', '5', 't', 'r', 'g', 'f', 'v', 'b'];
const leftMiddle = ['3', '#', 'e', 'd', 'c'];
const leftRing = ['2', '@', 'w', 's', 'x'];
const leftPinkie = ['q', 'a', 'z', 'tab', 'capslock', 'shift', '1', '`', '~', '!'];

const numPinkie = ['-', '+'];
const numMiddle = ['2', '5', '8', '/'];
const numRing = ['3', '6', '9', '*', '.'];
const numIndex = ['1', '4', '7'];
const numThumb = ['0'];

const leftKeys = [
  'q', 'w', 'e', 'r', 't', 'a', 's', 'd', 'f', 'g', 'z', 'x', 'c', 'v', 'b',
  '1', '!', '2', '@', '#', '3', '4', '$', '%', '5', '^', '6',
];

export type Hand = 'left' | 'right';
export type Finger = 'index' | 'middle' | 'ring' | 'pinkie' | 'thumb';

function keyIsIn(key: string, arr: string[]): boolean {
  return arr.includes(key);
}

export function getFinger(key: string): Finger {
  const k = key.toLowerCase();
  if (keyIsIn(k, rightIndex) || keyIsIn(k, leftIndex)) return 'index';
  if (keyIsIn(k, rightMiddle) || keyIsIn(k, leftMiddle)) return 'middle';
  if (keyIsIn(k, rightRing) || keyIsIn(k, leftRing)) return 'ring';
  if (keyIsIn(k, rightPinkie) || keyIsIn(k, leftPinkie)) return 'pinkie';
  return 'thumb';
}

export function getHand(key: string, prevKey: string): Hand {
  const k = key.toLowerCase();
  if (keyIsIn(k, rightIndex) || keyIsIn(k, rightMiddle) || keyIsIn(k, rightRing) || keyIsIn(k, rightPinkie)) {
    return 'right';
  }
  if (keyIsIn(k, leftIndex) || keyIsIn(k, leftMiddle) || keyIsIn(k, leftRing) || keyIsIn(k, leftPinkie)) {
    return 'left';
  }
  if (k === ' ') {
    return keyIsIn(prevKey.toLowerCase(), leftKeys) ? 'right' : 'left';
  }
  return 'right';
}

const SHIFTED_SYMBOLS = new Set(['~', '!', '@', '#', '$', '%', '^', '&', '*', '(', ')', '_', '+', '{', '}', '|', ':', '"', '<', '>', '?']);

// A capital letter or shifted symbol requires holding Shift with the pinkie of the hand
// opposite the one pressing the letter (see shift.cs: Leftshift/Rightshift are keyed off the
// letter's own hand and always resolve to the other hand's pinkie).
export function needsShift(key: string): boolean {
  if (key.length !== 1) return false;
  if (key >= 'A' && key <= 'Z') return true;
  return SHIFTED_SYMBOLS.has(key);
}

export function shiftHand(key: string, prevKey: string): Hand {
  return getHand(key, prevKey) === 'left' ? 'right' : 'left';
}

const SHIFT_TO_BASE: Record<string, string> = {
  '!': '1', '@': '2', '#': '3', '$': '4', '%': '5', '^': '6', '&': '7', '*': '8', '(': '9', ')': '0',
  '_': '-', '+': '=', '{': '[', '}': ']', '|': '\\', ':': ';', '"': "'", '<': ',', '>': '.', '?': '/', '~': '`',
};

// Maps any typeable character to the physical key label it lives on (KEYBOARD_ROWS uses base,
// unshifted labels — e.g. both '1' and '!' are the same physical key).
export function basePhysicalKey(key: string): string {
  if (key === ' ') return 'space';
  if (key.length === 1 && key >= 'A' && key <= 'Z') return key.toLowerCase();
  return SHIFT_TO_BASE[key] ?? key.toLowerCase();
}

export type FingerId =
  | 'leftPinkie' | 'leftRing' | 'leftMiddle' | 'leftIndex' | 'leftThumb'
  | 'rightThumb' | 'rightIndex' | 'rightMiddle' | 'rightRing' | 'rightPinkie';

export function fingerId(hand: Hand, finger: Finger): FingerId {
  return (hand + finger[0].toUpperCase() + finger.slice(1)) as FingerId;
}

// Home-row resting key for each finger (both thumbs rest over the space bar, offset visually).
export const FINGER_HOME_KEY: Record<FingerId, string> = {
  leftPinkie: 'a',
  leftRing: 's',
  leftMiddle: 'd',
  leftIndex: 'f',
  leftThumb: 'space',
  rightThumb: 'space',
  rightIndex: 'j',
  rightMiddle: 'k',
  rightRing: 'l',
  rightPinkie: ';',
};

export const ALL_FINGER_IDS: FingerId[] = [
  'leftPinkie', 'leftRing', 'leftMiddle', 'leftIndex', 'leftThumb',
  'rightThumb', 'rightIndex', 'rightMiddle', 'rightRing', 'rightPinkie',
];

export function getNumFinger(key: string): Finger | '' {
  const k = key.toLowerCase();
  if (keyIsIn(k, numPinkie)) return 'pinkie';
  if (keyIsIn(k, numRing)) return 'ring';
  if (keyIsIn(k, numMiddle)) return 'middle';
  if (keyIsIn(k, numIndex)) return 'index';
  if (keyIsIn(k, numThumb)) return 'thumb';
  return '';
}

export function getInstructions(key: string): string {
  if (key === ' ') return 'thumb';
  const hand = getHand(key, '');
  const finger = getFinger(key);
  return `${hand[0].toUpperCase()}${hand.slice(1)} ${finger[0].toUpperCase()}${finger.slice(1)} Finger`;
}

// Physical keyboard rows, left-to-right, for rendering the on-screen QWERTY layout.
export const KEYBOARD_ROWS: string[][] = [
  ['`', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '=', 'backspace'],
  ['tab', 'q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p', '[', ']', '\\'],
  ['capslock', 'a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', ';', "'", 'enter'],
  ['shiftleft', 'z', 'x', 'c', 'v', 'b', 'n', 'm', ',', '.', '/', 'shiftright'],
  ['space'],
];
