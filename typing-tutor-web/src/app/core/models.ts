// Mirrors the desktop app's data model (see BussinessLayer/*.cs and Database/schema.sql).

export interface User {
  username: string;
  passwordHash: string;
}

export interface Skill {
  skillId: string;
  skillName: string;
}

export interface UserSkill {
  username: string;
  skillId: string;
  speed: number;
  accuracy: number;
}

export interface TestResult {
  testId: number;
  totalKeyStrokes: number;
  incorrectKeyStrokes: number;
  durationSeconds: number;
  skillId: string;
  date: string;
  time: string;
  username: string;
}

export interface PracticeFile {
  fileId: number;
  fileName: string;
  location: string;
  skillId: string;
}

export interface AppSettings {
  speedUnit: 'wpm' | 'cpm';
  testDurationMinutes: number;
  testTime: 'Count down' | 'Count up';
  showKeyboardOnPractice: boolean;
  soundEnabled: boolean;
  vocalInstructions: boolean;
  backgroundImage: string;
  textColor: string;
}

export interface UserSettings extends AppSettings {
  username: string;
}

export interface TestDifficultKey {
  testId: number;
  keyName: string;
}

export interface PracticeDifficultKey {
  username: string;
  skillId: string;
  keyName: string;
}

export const DEFAULT_SETTINGS: AppSettings = {
  speedUnit: 'cpm',
  testDurationMinutes: 1,
  testTime: 'Count down',
  showKeyboardOnPractice: true,
  soundEnabled: false,
  vocalInstructions: false,
  backgroundImage: 'background46',
  textColor: 'Yellow',
};

export const SKILLS: Skill[] = [
  { skillId: 'HR', skillName: 'Home Row' },
  { skillId: 'HRAFR', skillName: 'Home Row And First Row' },
  { skillId: 'HRATR', skillName: 'Home Row And Third Row' },
  { skillId: 'AROL', skillName: 'All Rows Of Letters' },
  { skillId: 'AROLS', skillName: 'Shifting' },
  { skillId: 'AROLP', skillName: 'Punctuation' },
  { skillId: 'PH', skillName: 'Phrases' },
  { skillId: 'NUM', skillName: 'Num Pad' },
  { skillId: 'SYM', skillName: 'Symbols' },
];

export const SKILL_FILES: PracticeFile[] = [
  { fileId: 1, fileName: 'firstPhrase', location: 'Phrases.txt', skillId: 'PH' },
  { fileId: 2, fileName: 'firstArol', location: 'AllRowsOfLetters.txt', skillId: 'AROL' },
  { fileId: 3, fileName: 'firstHomeRowExercise', location: 'HomeRow.txt', skillId: 'HR' },
  { fileId: 4, fileName: 'firstHomeAndFirstRowExercise', location: 'HomeRowAndFirstRow.txt', skillId: 'HRAFR' },
  { fileId: 5, fileName: 'firstHomeAndThirdRowExercise', location: 'HomeRowAndThirdRow.txt', skillId: 'HRATR' },
  { fileId: 6, fileName: 'firstPunctuationExercise', location: 'Punctuation.txt', skillId: 'AROLP' },
  { fileId: 7, fileName: 'firstShiftingExercise', location: 'Shifting.txt', skillId: 'AROLS' },
  { fileId: 8, fileName: 'secondPhrases', location: 'Phrases2.txt', skillId: 'PH' },
  { fileId: 9, fileName: 'thirdPhrases', location: 'Phrases3.txt', skillId: 'PH' },
  { fileId: 10, fileName: 'first num key exercise', location: 'Num1.txt', skillId: 'NUM' },
  { fileId: 11, fileName: 'second num key exercise', location: 'Num2.txt', skillId: 'NUM' },
  { fileId: 12, fileName: 'third num key exercise', location: 'Num3.txt', skillId: 'NUM' },
  { fileId: 13, fileName: 'First Symbol exercise', location: 'Sym.txt', skillId: 'SYM' },
  { fileId: 14, fileName: 'Second symbol exercise', location: 'Sym2.txt', skillId: 'SYM' },
  { fileId: 15, fileName: 'third symbol exercise', location: 'Sym3.txt', skillId: 'SYM' },
  { fileId: 16, fileName: 'fourth symbol exercise', location: 'Sym4.txt', skillId: 'SYM' },
];
