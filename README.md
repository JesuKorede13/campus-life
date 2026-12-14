# campus-life
Campus Life
A text life-sim about surviving a university semester. Plain HTML, CSS and JavaScript:
no build step, no install. Open index.html, or host the folder anywhere.

File	What it holds
index.html	The page; loads the scripts in order
style.css	Look and feel
config.js	Game link, weeks, weekly upkeep
events.js	Weekly campus situations
general-quiz.js	Questions for "General"
generators.js	Calculation questions
catalog.js	Faculties, departments, courses
data-*.js	Question banks, one file per department
loader.js	Downloads a bank only when needed
quiz.js	Chooses questions, avoids repeats
game.js	The weekly loop
results.js	GPA, titles, result slip
screens.js	Course picker and back button
storage.js	Saved progress on the phone
utils.js, main.js	Helpers and start-up
Add a course
1.
Add one line to COURSES in catalog.js.
2.
Add its bank (same bank id) to data-<file>.js.
Add a department
1.
Add it to FACULTIES in catalog.js with true once it has courses.
2.
Create data-<id>.js, and use that id as file in its course lines.
All files sit in one folder so they can be uploaded from a phone.
