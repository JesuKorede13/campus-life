// Weekly situations: [situation, [[choice, what happened, money, grades, energy, social, tag]]]

const EVENTS = [
  [
    "The lecture hall holds 200. About 500 of you have arrived.",
    [
      [
        "Come early next time and secure a seat",
        "You got a seat and guarded it with your life.",
        0,
        6,
        -12,
        0,
      ],
      ["Follow from the window", "You caught every third word.", 0, -3, -8, 2],
      ["Get notes from a coursemate later", "The handwriting is a course on its own.", 0, -1, 4, 4],
      [
        "Don't bother. Go and chill",
        "You had a lovely time. The attendance sheet did not have your name.",
        0,
        -7,
        10,
        6,
      ],
    ],
  ],
  [
    "The course registration portal keeps crashing and the deadline is near.",
    [
      ["Try again at 2am", "Submitted! You've never loved a green tick so much.", -500, 4, -14, 0],
      ["Pay someone at a cyber café", "Done while you watched.", -1500, 3, 0, 0],
      ["Try again tomorrow", "Tomorrow the queue was longer and so was your stress.", 0, -5, -8, 0],
      [
        "Whatever, leave it",
        "Peace of mind today. A late registration queue is waiting for you.",
        0,
        -8,
        8,
        0,
      ],
    ],
  ],
  [
    "Your accommodation is far and the daily trip is draining you.",
    [
      [
        "Squat with a friend near campus",
        "Shorter trips. Longer gists. One thin mattress.",
        -2000,
        4,
        -4,
        8,
      ],
      ["Keep commuting", "You now sleep standing in the bus.", -800, 0, -14, 0],
      [
        "Attend only the important days",
        "You guessed wrong about which days were important.",
        0,
        -7,
        6,
        -3,
      ],
    ],
  ],
  [
    "Three continuous assessments land in the same week.",
    [
      [
        "Make a timetable and follow it",
        "You followed most of it. That's a record.",
        0,
        9,
        -12,
        -3,
      ],
      ["Cram each one the night before", "Three nights, no sleep, mixed results.", 0, 3, -22, 0],
      ["Focus on the one you understand", "One excellent score. Two mysteries.", 0, -5, -4, 0],
      ["Who cares? Enjoy your week", "Very relaxing week. Very interesting scores.", 0, -10, 12, 6],
    ],
  ],
  [
    "You're badly pressed on a weekend and the nearest toilet is locked.",
    [
      [
        "Hold it and search for another",
        "A long walk and a longer prayer. You made it.",
        0,
        -2,
        -12,
        0,
      ],
      [
        "Buy something at an eatery and use theirs",
        "The most important purchase of your week.",
        -700,
        0,
        3,
        0,
      ],
      ["Give up and go home", "Relief at last. The class went on without you.", -500, -7, 4, 0],
    ],
  ],
  [
    "It's 1am. The sports centre lights are on and your guys want to play ball.",
    [
      [
        "Sneak in",
        "Great game, until a marshal appeared. Nothing bonds friends like running.",
        0,
        -3,
        -14,
        15,
      ],
      [
        "Stay back and sleep",
        "You woke up fresh to a group chat full of videos without you.",
        0,
        2,
        10,
        -5,
      ],
    ],
  ],
  [
    "Your parents have travelled. There's a party tonight and you have a 7am class.",
    [
      [
        "Sneak out till 3am",
        "They got home before you. You knelt till 6, then slept through the lecture.",
        -1000,
        -8,
        -25,
        10,
      ],
      ["Go, but leave by 11", "You left just as it got sweet. Nobody ever knew.", -1000, -1, -8, 8],
      ["Stay home", "Boring night. Sharp morning.", 0, 5, 8, -4],
    ],
  ],
  [
    "You arrive for your 8am lecture and the room is empty.",
    [
      [
        "Check the group chat",
        "New venue, posted 20 minutes ago. You ran and made it.",
        0,
        4,
        -6,
        0,
      ],
      ["Wait in the room", "Nobody came. Nobody was coming.", 0, -6, -3, 0],
      ["Go back home", "The class held somewhere else. Attendance was taken.", -500, -8, 4, 0],
    ],
  ],
  [
    "The lecturer says the handout is ₦2,000. He also says he has a list of buyers.",
    [
      ["Buy it", "Your name is on the list.", -2000, 8, 0, 0],
      ["Photocopy a friend's own", "Faded, but readable. Mostly.", -500, 4, -3, 3],
      ["Skip it", "You saved your money. Page 14 came out in the test.", 0, -6, 10, 0],
    ],
  ],
  [
    "7am lecture across town. There is already traffic.",
    [
      ["Wake at 4:30 and go", "You sat in front. You also slept in front.", -700, 7, -18, 0],
      [
        "Ask a coursemate to brief you",
        "“He didn't teach anything much.” He taught a lot.",
        0,
        -4,
        8,
        4,
      ],
      [
        "Switch off the alarm",
        "Best sleep in weeks. You don't even know what was taught.",
        0,
        -7,
        14,
        0,
      ],
    ],
  ],
  [
    "Group project. Your members have vanished.",
    [
      ["Do it alone", "Excellent work. Five names on it.", 0, 10, -20, 2],
      ["Threaten to remove names", "Three people suddenly have ideas.", 0, 6, -6, -6],
      ["Disappear too", "The group scored what you all deserved.", 0, -9, 8, 0],
    ],
  ],
  [
    "A coursemate invites you to a hangout the night before a test.",
    [
      ["Go", "Great night. The test was a rumour until 8am.", -1500, -9, -8, 16],
      ["Stay and read", "You read. The group chat was lit without you.", 0, 8, -6, -6],
    ],
  ],
  [
    "NEPA takes light. Your phone is at 6% and your notes are on it.",
    [
      ["Pay to charge at the shop", "Full battery, lighter pocket.", -300, 5, -3, 0],
      ["Read with a friend's lamp", "You both read. You mostly gisted.", 0, 2, -6, 8],
      ["Sleep", "Best sleep of the semester.", 0, -4, 18, 0],
    ],
  ],
  [
    "Someone offers you work typing assignments for ₦500 a page.",
    [
      ["Take it", "Money entered. Your own assignment did not.", 5000, -5, -16, 0, "hustle"],
      ["Face your books", "Poverty, but with understanding.", 0, 6, 0, 0],
    ],
  ],
  [
    "Home sends ₦10,000 with a voice note about reading your books.",
    [
      ["Save most of it", "Future you is grateful.", 10000, 0, 3, 0],
      ["Celebrate with the guys", "You are loved. You are also ₦6,000 lighter.", 4000, -3, 0, 14],
    ],
  ],
  [
    "Surprise test. The lecturer is smiling.",
    [
      ["Answer what you know", "Some of it was right.", 0, 3, -6, 0],
      ["Look at your neighbour's paper", "He was writing a different set.", 0, -10, -5, -3],
      ["Write your name and submit", "First to finish. The lecturer stopped smiling.", 0, -9, 6, 3],
    ],
  ],
  [
    "Your departmental dues are due. Receipts will be checked before exams.",
    [
      ["Pay now", "Peace of mind.", -3000, 3, 0, 3],
      ["Pay later", "Later found you at the exam hall door.", 0, -6, -6, 0],
    ],
  ],
  [
    "The class rep needs someone to share handouts.",
    [
      ["Volunteer", "Now everybody knows your name. Everybody calls you.", 0, 2, -12, 14],
      ["Look at your phone", "Very interesting wallpaper.", 0, 0, 0, -3],
    ],
  ],
  [
    "You like someone in your tutorial group.",
    [
      [
        "Shoot your shot",
        "It's a yes. Your calls now last three hours.",
        -2000,
        -5,
        -5,
        16,
        "love",
      ],
      ["Stay focused", "You will think about this in 400 level.", 0, 4, 0, -3],
    ],
  ],
  [
    "The person you've been talking to says, “We need to talk.”",
    [
      ["Talk", "It was not good talk.", 0, -5, -15, -5, "heartbreak"],
      ["Say your network is bad", "You bought one week of peace.", 0, 0, -4, -6],
    ],
  ],
  [
    "Lecture cancelled after you have already arrived.",
    [
      ["Go to the library", "A rare and powerful move.", 0, 8, -6, 0],
      ["Sit and gist under the tree", "You learned everyone's business.", -500, -2, 4, 12],
    ],
  ],
  [
    "Malaria. Or stress. Your body is not saying which.",
    [
      ["Go to a clinic and rest", "Treated properly. You bounced back.", -3500, -2, 22, 0],
      ["Manage it", "You managed. Barely.", 0, -6, -22, 0],
    ],
  ],
  [
    "Fuel price goes up and transport fare follows it.",
    [
      ["Pay the new fare", "Your wallet noticed.", -2000, 2, 0, 0],
      ["Trek it", "Cardio was not on your timetable.", 0, 0, -16, 0],
    ],
  ],
  [
    "Night class in your coursemate's area. Tough course.",
    [
      ["Attend", "Someone finally explained it properly.", -600, 11, -15, 5],
      ["Watch videos at home", "One video became eleven. Two were on the course.", 0, 2, -6, 0],
      ["Night class for what? Press phone", "Your thumb got a full workout.", 0, -5, 7, 2],
    ],
  ],
  [
    "A senior offers you “expo” for the exam, for ₦5,000.",
    [
      ["Refuse", "You kept your money and your name.", 0, 3, 3, 0],
      [
        "Report to your course adviser",
        "Handled quietly. The adviser remembers you well.",
        0,
        5,
        0,
        -4,
      ],
    ],
  ],
  [
    "Your best friend wants to borrow ₦3,000 till Friday.",
    [
      ["Lend it", "Which Friday? Still unclear.", -3000, 0, 0, 10],
      ["Say you're broke too", "You said it with a straight face.", 0, 0, 0, -8],
    ],
  ],
  [
    "Freshers' week party. Everyone is posting.",
    [
      ["Attend", "Your status had its best day ever.", -2500, -3, -10, 18],
      ["Rest at home", "You woke up fresh and slightly forgotten.", 0, 0, 15, -8],
    ],
  ],
  [
    "An assignment is due at midnight. It is 9pm.",
    [
      ["Grind it out", "Submitted 11:58. Your heart is still racing.", 0, 8, -14, 0],
      ["Copy a friend and change words", "The lecturer noticed the twins.", 0, -8, 0, -4],
      ["Sleep", "Zero is also a score.", 0, -10, 12, 0],
    ],
  ],
  [
    "Your phone screen cracks.",
    [
      ["Fix it", "Working again, wallet grieving.", -6000, 0, 0, 2],
      ["Use it like that", "Every PDF is now a puzzle.", 0, -4, -4, 0],
    ],
  ],
  [
    "A tech skills club meets on Saturdays.",
    [
      ["Join", "You built something small and it worked.", -500, 3, -10, 10, "skill"],
      ["Saturday is for washing", "Clean clothes, quiet life.", 0, 0, 6, -2],
    ],
  ],
  [
    "You're offered weekend work at a shop.",
    [
      ["Accept", "Alert entered. Your legs filed a complaint.", 7000, -4, -20, -4, "hustle"],
      ["Decline", "Your weekend stays yours.", 0, 3, 8, 0],
    ],
  ],
  [
    "The venue changed. Only the group chat knew. You muted it.",
    [
      ["Unmute and run", "You arrived sweating, but you arrived.", 0, 0, -10, 3],
      ["Go home", "Attendance was taken. Of course.", 0, -8, 6, 0],
    ],
  ],
  [
    "Lecturer asks a question and looks straight at you.",
    [
      ["Attempt it", "Half correct. He liked the confidence.", 0, 6, -4, 5],
      ["Study your shoes", "The shoes are fine. He moved on.", 0, -2, 0, -2],
      [
        "Say “I don't know” with full chest",
        "The class cheered. The lecturer wrote something down.",
        0,
        -6,
        0,
        8,
      ],
    ],
  ],
  [
    "Your course mates start a WhatsApp argument at 1am.",
    [
      ["Jump in", "You won. Nobody remembers what.", 0, -3, -10, 8],
      [
        "Read silently and type nothing",
        "You know all the gist. Nobody knows you were there. It is now 2:30am.",
        0,
        -1,
        -8,
        2,
      ],
      ["Go to sleep", "Elite decision.", 0, 2, 10, -2],
    ],
  ],
  [
    "Past questions are circulating for ₦1,000.",
    [
      ["Buy and practise", "Patterns. You see patterns now.", -1000, 10, -6, 0],
      ["Read the whole note instead", "Noble. Long. Very long.", 0, 5, -13, 0],
      ["Exam is far, abeg", "It was not as far as you thought.", 0, -5, 6, 0],
    ],
  ],
  [
    "It rains heavily on your way to class.",
    [
      ["Go anyway", "Wet shoes, marked attendance.", -800, 6, -12, 0],
      ["Turn back", "The bed received you warmly.", 0, -5, 12, 0],
    ],
  ],
  [
    "A friend says there's an investment that doubles money in 3 days.",
    [
      ["Put in ₦5,000", "The admin has left the group.", -5000, -2, -10, -4],
      ["Ignore it", "By Friday, your friend needed comforting.", 0, 0, 0, 2],
    ],
  ],
  [
    "Semester break talk already. Your crew wants matching shirts.",
    [
      ["Pay up", "The pictures are legendary.", -3500, 0, 0, 15],
      ["Wear your own", "You're in the picture. Slightly off theme.", 0, 0, 0, -6],
    ],
  ],
  [
    "You are pressed and the exam has just started. The toilet is far.",
    [
      ["Hold it and write fast", "You wrote like your life depended on it. It did.", 0, 3, -10, 0],
      [
        "Ask to be excused",
        "The invigilator watched you like a hawk. Relief, but lost time.",
        0,
        -2,
        2,
        0,
      ],
      ["Leave and come back", "Time is time. You finished half the paper.", 0, -6, 4, 0],
      ["Skip the exam and go home", "Your stomach is calm. Your result is not.", 0, -12, 6, 0],
    ],
  ],
  [
    "It is the weekend. The only open toilet is locked and the guard has the key.",
    [
      [
        "Find the guard",
        "You found him eating. He was not happy, but the door opened.",
        -200,
        0,
        -6,
        0,
      ],
      ["Walk to the hostel", "A long walk. You arrived a changed person.", 0, 0, -10, 2],
      ["Beg a stranger's hostel", "A kind soul let you in. You owe them a drink.", -300, 0, -3, 4],
      ["Hold it in", "Your whole afternoon was ruined.", 0, -3, -14, 0],
    ],
  ],
  [
    "You trekked to school in rain. The lecture was cancelled when you arrived.",
    [
      [
        "Wait for the next class",
        "You sat in wet clothes. You learned something from the next class.",
        0,
        3,
        -8,
        0,
      ],
      ["Go back home", "You wasted fare and gained a cold.", -800, 0, -10, 0],
      [
        "Gist with coursemates",
        "Best conversation of the week, and now you're wet and warm.",
        -300,
        0,
        -3,
        6,
      ],
      ["Read in the library", "Dry, quiet and surprisingly productive.", 0, 5, -6, -1],
    ],
  ],
  [
    "A vendor sells you meat pie. The bottle water looks half full but sealed.",
    [
      ["Eat it anyway", "Your stomach filed a complaint.", -300, -1, -14, 0],
      ["Ask for a refund", "He swore on his mother. No refund.", 0, 0, -4, -1],
      ["Buy from another vendor", "Costly but safe. Lesson learned.", -600, 0, 2, 0],
      ["Skip lunch", "You studied hungry. Focus was low.", 0, 1, -10, 0],
    ],
  ],
  [
    "You helped a friend sign the attendance sheet. At the end, they tore it.",
    [
      ["Laugh and re-sign", "The friendship survived. Barely.", 0, 0, -3, 3],
      [
        "Report to the course rep",
        "Fair is fair. Your friend is no longer speaking to you.",
        0,
        1,
        -4,
        -6,
      ],
      ["Demand an apology", "They bought you suya. Peace restored.", -100, 0, 2, 5],
      ["Let it slide", "You wrote it off in your head.", 0, 0, 0, -2],
    ],
  ],
  [
    "Lecturers say exam results will be out this week. They are not.",
    [
      ["Check the portal hourly", "Nothing. Your eyes hurt.", 0, -2, -8, 0],
      ["Ask the course rep", 'He said "Wait". You waited.', 0, 0, -2, 1],
      ["Study for the next course", "You used the anxiety productively.", 0, 5, -8, 0],
      ["Go and see the lecturer", "He is in a meeting. Forever.", -500, 0, -10, 0],
    ],
  ],
  [
    "The lecturer announces an online class. Your data is almost finished.",
    [
      ["Buy data", "You attended. The network dropped twice.", -1000, 4, -4, 0],
      ["Use a friend's hotspot", "Free class and a friend slightly annoyed.", 0, 3, -3, -1],
      ["Watch the recording later", "You never watched it.", 0, -5, 6, 0],
      ["Skip it", "Your phone did not move. Neither did your grades.", 0, -6, 8, 0],
    ],
  ],
  [
    "It is voltage day. The lecturer asks a question about Ohm's law.",
    [
      ["Answer confidently", "Right! The hall applauded softly.", 0, 7, -3, 4],
      ["Guess and pray", "Wrong, but the lecturer smiled.", 0, -1, -3, 2],
      ["Whisper to your neighbour", "You both got caught.", 0, -3, -3, -2],
      ["Pretend to write", "He called another name.", 0, 0, 0, 0],
    ],
  ],
];
