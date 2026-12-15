// Settings you may want to change.

const GAME_LINK = "https://jesukorede13.github.io/campus-life/";
const WEEKS = 13; // weeks in a semester
const UPKEEP = 1500; // weekly feeding and transport, in naira
const SICK_WEEK = 11; // collapse from this week and you still write the exams, but sick

// Extra starting money next semester, based on your last GPA: [lowest GPA, bonus]
const REWARDS = [
  [4.5, 8000],
  [3.5, 5000],
  [2.4, 3000],
];
const COMEBACK_RISE = 0.5; // GPA improvement that counts as a comeback
const COMEBACK_BONUS = 2000;
const START_MONEY = 20000;
const SQUAD_HIGH = 70; // social at or above this: your squad helps (energy, a little grade)
const SQUAD_LOW = 15; // social at or below this: loneliness drags you down
