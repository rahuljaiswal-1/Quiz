// QuestionBank.js - Comprehensive Question Bank

const qBank = [
    // ENGLISH QUESTIONS (1-20)
    {
        id: 1,
        category: "English",
        question: "Choose the correct synonym for 'Abundant':",
        options: ["Scarce", "Plentiful", "Limited", "Rare"],
        answer: "Plentiful"
    },
    {
        id: 2,
        category: "English",
        question: "What is the antonym of 'Optimistic'?",
        options: ["Hopeful", "Positive", "Pessimistic", "Confident"],
        answer: "Pessimistic"
    },
    {
        id: 3,
        category: "English",
        question: "Choose the correctly spelled word:",
        options: ["Recieve", "Receive", "Receve", "Receiv"],
        answer: "Receive"
    },
    {
        id: 4,
        category: "English",
        question: "What is the plural of 'Child'?",
        options: ["Childs", "Children", "Childes", "Childrens"],
        answer: "Children"
    },
    {
        id: 5,
        category: "English",
        question: "Choose the correct form: 'She ___ to school every day.'",
        options: ["go", "goes", "going", "gone"],
        answer: "goes"
    },
    {
        id: 6,
        category: "English",
        question: "What type of word is 'quickly'?",
        options: ["Noun", "Verb", "Adjective", "Adverb"],
        answer: "Adverb"
    },
    {
        id: 7,
        category: "English",
        question: "Choose the correct preposition: 'The book is ___ the table.'",
        options: ["in", "on", "at", "by"],
        answer: "on"
    },
    {
        id: 8,
        category: "English",
        question: "What is the past tense of 'run'?",
        options: ["runned", "ran", "running", "runs"],
        answer: "ran"
    },
    {
        id: 9,
        category: "English",
        question: "Choose the correct article: '___ honest man'",
        options: ["A", "An", "The", "No article"],
        answer: "An"
    },
    {
        id: 10,
        category: "English",
        question: "What does 'procrastinate' mean?",
        options: ["To hurry", "To delay", "To complete", "To organize"],
        answer: "To delay"
    },
    {
        id: 11,
        category: "English",
        question: "Choose the correct sentence:",
        options: ["I have went there", "I have gone there", "I has gone there", "I had went there"],
        answer: "I have gone there"
    },
    {
        id: 12,
        category: "English",
        question: "What is a group of lions called?",
        options: ["Pack", "Herd", "Pride", "Flock"],
        answer: "Pride"
    },
    {
        id: 13,
        category: "English",
        question: "Choose the correct passive voice: 'She writes a letter.'",
        options: ["A letter is written by her", "A letter was written by her", "A letter is being written by her", "A letter has been written by her"],
        answer: "A letter is written by her"
    },
    {
        id: 14,
        category: "English",
        question: "What is the comparative form of 'good'?",
        options: ["gooder", "more good", "better", "best"],
        answer: "better"
    },
    {
        id: 15,
        category: "English",
        question: "Choose the correct conjunction: 'I was tired ___ I went to bed early.'",
        options: ["but", "so", "or", "and"],
        answer: "so"
    },
    {
        id: 16,
        category: "English",
        question: "What is the meaning of 'ubiquitous'?",
        options: ["Rare", "Present everywhere", "Ancient", "Modern"],
        answer: "Present everywhere"
    },
    {
        id: 17,
        category: "English",
        question: "Choose the correct form: 'If I ___ rich, I would travel the world.'",
        options: ["am", "was", "were", "will be"],
        answer: "were"
    },
    {
        id: 18,
        category: "English",
        question: "What is the superlative form of 'far'?",
        options: ["farer", "farther", "farthest", "most far"],
        answer: "farthest"
    },
    {
        id: 19,
        category: "English",
        question: "Choose the correct idiom meaning 'very expensive':",
        options: ["Cost an arm and a leg", "Break a leg", "Piece of cake", "Hit the nail on the head"],
        answer: "Cost an arm and a leg"
    },
    {
        id: 20,
        category: "English",
        question: "What is the correct punctuation: 'What time is it'",
        options: ["What time is it.", "What time is it!", "What time is it?", "What time is it;"],
        answer: "What time is it?"
    },

    // REASONING QUESTIONS (21-40)
    {
        id: 21,
        category: "Reasoning",
        question: "If A = 1, B = 2, C = 3, then CAB = ?",
        options: ["312", "321", "123", "132"],
        answer: "312"
    },
    {
        id: 22,
        category: "Reasoning",
        question: "Complete the series: 2, 6, 12, 20, ?",
        options: ["28", "30", "32", "24"],
        answer: "30"
    },
    {
        id: 23,
        category: "Reasoning",
        question: "If BOOK is coded as CPPL, then WORD is coded as:",
        options: ["XPSE", "WOSE", "XOSE", "WPSE"],
        answer: "XPSE"
    },
    {
        id: 24,
        category: "Reasoning",
        question: "Find the odd one out:",
        options: ["Apple", "Mango", "Carrot", "Orange"],
        answer: "Carrot"
    },
    {
        id: 25,
        category: "Reasoning",
        question: "If Monday is the 1st day, what day is the 15th?",
        options: ["Monday", "Tuesday", "Wednesday", "Sunday"],
        answer: "Monday"
    },
    {
        id: 26,
        category: "Reasoning",
        question: "Complete: ACE, BDF, CEG, ?",
        options: ["DFH", "EGI", "DGH", "CFI"],
        answer: "DFH"
    },
    {
        id: 27,
        category: "Reasoning",
        question: "If all roses are flowers and some flowers are red, then:",
        options: ["All roses are red", "Some roses are red", "No roses are red", "Cannot be determined"],
        answer: "Cannot be determined"
    },
    {
        id: 28,
        category: "Reasoning",
        question: "Mirror image of AMBULANCE:",
        options: ["ECNALUBMA", "AMBULANCE", "ƎƆИA⅃UBMA", "AMBULACNE"],
        answer: "ƎƆИA⅃UBMA"
    },
    {
        id: 29,
        category: "Reasoning",
        question: "If South-East becomes North, then North-West becomes:",
        options: ["South", "East", "West", "South-West"],
        answer: "West"
    },
    {
        id: 30,
        category: "Reasoning",
        question: "Complete the analogy: Hand : Glove :: Foot : ?",
        options: ["Sock", "Shoe", "Boot", "Sandal"],
        answer: "Shoe"
    },
    {
        id: 31,
        category: "Reasoning",
        question: "Find the missing number: 3, 7, 15, 31, ?",
        options: ["63", "62", "61", "64"],
        answer: "63"
    },
    {
        id: 32,
        category: "Reasoning",
        question: "If FRIEND is coded as GSJFOE, then MOTHER is:",
        options: ["NPUIFS", "NPUIFS", "NPUTFS", "NPTHFS"],
        answer: "NPUIFS"
    },
    {
        id: 33,
        category: "Reasoning",
        question: "Water : Thirst :: Food : ?",
        options: ["Hunger", "Eat", "Taste", "Cook"],
        answer: "Hunger"
    },
    {
        id: 34,
        category: "Reasoning",
        question: "Complete: 1, 4, 9, 16, ?",
        options: ["20", "25", "24", "23"],
        answer: "25"
    },
    {
        id: 35,
        category: "Reasoning",
        question: "If BAT = 23120, then CAT = ?",
        options: ["31120", "32120", "31220", "32020"],
        answer: "31120"
    },
    {
        id: 36,
        category: "Reasoning",
        question: "Find the odd one: 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 51",
        options: ["51", "37", "23", "13"],
        answer: "51"
    },
    {
        id: 37,
        category: "Reasoning",
        question: "If you rearrange LISTEN, you get:",
        options: ["SILENT", "ENLIST", "TINSEL", "All of these"],
        answer: "All of these"
    },
    {
        id: 38,
        category: "Reasoning",
        question: "Complete: AZ, BY, CX, ?",
        options: ["DW", "EV", "FU", "DV"],
        answer: "DW"
    },
    {
        id: 39,
        category: "Reasoning",
        question: "If 2 + 3 = 10, 6 + 5 = 66, then 4 + 7 = ?",
        options: ["28", "44", "77", "11"],
        answer: "44"
    },
    {
        id: 40,
        category: "Reasoning",
        question: "Clock shows 3:15. What is the angle between hour and minute hands?",
        options: ["0°", "7.5°", "15°", "22.5°"],
        answer: "7.5°"
    },

    // MATHEMATICS QUESTIONS (41-60)
    {
        id: 41,
        category: "Mathematics",
        question: "What is 15% of 200?",
        options: ["25", "30", "35", "40"],
        answer: "30"
    },
    {
        id: 42,
        category: "Mathematics",
        question: "Solve: 2x + 5 = 15",
        options: ["5", "10", "7", "8"],
        answer: "5"
    },
    {
        id: 43,
        category: "Mathematics",
        question: "What is the area of a circle with radius 7 cm? (π = 22/7)",
        options: ["154 cm²", "144 cm²", "164 cm²", "174 cm²"],
        answer: "154 cm²"
    },
    {
        id: 44,
        category: "Mathematics",
        question: "If a = 3 and b = 4, what is a² + b²?",
        options: ["25", "24", "26", "23"],
        answer: "25"
    },
    {
        id: 45,
        category: "Mathematics",
        question: "What is the LCM of 12 and 18?",
        options: ["36", "54", "72", "108"],
        answer: "36"
    },
    {
        id: 46,
        category: "Mathematics",
        question: "Simplify: (2³)²",
        options: ["32", "64", "16", "8"],
        answer: "64"
    },
    {
        id: 47,
        category: "Mathematics",
        question: "What is 0.75 as a fraction?",
        options: ["3/4", "2/3", "4/5", "5/6"],
        answer: "3/4"
    },
    {
        id: 48,
        category: "Mathematics",
        question: "If the perimeter of a square is 20 cm, what is its area?",
        options: ["25 cm²", "20 cm²", "16 cm²", "100 cm²"],
        answer: "25 cm²"
    },
    {
        id: 49,
        category: "Mathematics",
        question: "What is the value of √144?",
        options: ["12", "14", "16", "10"],
        answer: "12"
    },
    {
        id: 50,
        category: "Mathematics",
        question: "Solve: 3x - 7 = 2x + 5",
        options: ["12", "10", "8", "6"],
        answer: "12"
    },
    {
        id: 51,
        category: "Mathematics",
        question: "What is 2/5 + 1/3?",
        options: ["11/15", "3/8", "7/15", "1/2"],
        answer: "11/15"
    },
    {
        id: 52,
        category: "Mathematics",
        question: "If sin 30° = 1/2, what is cos 60°?",
        options: ["1/2", "√3/2", "1", "0"],
        answer: "1/2"
    },
    {
        id: 53,
        category: "Mathematics",
        question: "What is the compound interest on ₹1000 for 2 years at 10% per annum?",
        options: ["₹200", "₹210", "₹220", "₹230"],
        answer: "₹210"
    },
    {
        id: 54,
        category: "Mathematics",
        question: "If log₁₀ 100 = 2, what is log₁₀ 1000?",
        options: ["3", "4", "5", "6"],
        answer: "3"
    },
    {
        id: 55,
        category: "Mathematics",
        question: "What is the median of: 3, 7, 2, 9, 5?",
        options: ["5", "6", "7", "4"],
        answer: "5"
    },
    {
        id: 56,
        category: "Mathematics",
        question: "Solve: |x - 3| = 5",
        options: ["x = 8 or x = -2", "x = 8 or x = 2", "x = -8 or x = 2", "x = -8 or x = -2"],
        answer: "x = 8 or x = -2"
    },
    {
        id: 57,
        category: "Mathematics",
        question: "What is the slope of line passing through (2,3) and (4,7)?",
        options: ["2", "3", "4", "1"],
        answer: "2"
    },
    {
        id: 58,
        category: "Mathematics",
        question: "If f(x) = 2x + 1, what is f(3)?",
        options: ["6", "7", "8", "9"],
        answer: "7"
    },
    {
        id: 59,
        category: "Mathematics",
        question: "What is the volume of a cube with side 3 cm?",
        options: ["9 cm³", "18 cm³", "27 cm³", "36 cm³"],
        answer: "27 cm³"
    },
    {
        id: 60,
        category: "Mathematics",
        question: "Simplify: (x + 2)(x - 2)",
        options: ["x² - 4", "x² + 4", "x² - 2", "x² + 2"],
        answer: "x² - 4"
    },

    // QUANTITATIVE APTITUDE QUESTIONS (61-80)
    {
        id: 61,
        category: "Quantitative",
        question: "A train travels 60 km in 45 minutes. What is its speed in km/hr?",
        options: ["80", "75", "85", "90"],
        answer: "80"
    },
    {
        id: 62,
        category: "Quantitative",
        question: "If 20 men can complete a work in 15 days, how many days will 25 men take?",
        options: ["12", "10", "18", "15"],
        answer: "12"
    },
    {
        id: 63,
        category: "Quantitative",
        question: "The ratio of ages of A and B is 3:4. If A is 15 years old, how old is B?",
        options: ["20", "18", "16", "22"],
        answer: "20"
    },
    {
        id: 64,
        category: "Quantitative",
        question: "A shopkeeper sells an item for ₹120 at 20% profit. What was the cost price?",
        options: ["₹100", "₹96", "₹110", "₹90"],
        answer: "₹100"
    },
    {
        id: 65,
        category: "Quantitative",
        question: "What is the average of first 10 natural numbers?",
        options: ["5", "5.5", "6", "10"],
        answer: "5.5"
    },
    {
        id: 66,
        category: "Quantitative",
        question: "If 3 apples cost ₹15, what is the cost of 7 apples?",
        options: ["₹35", "₹30", "₹40", "₹25"],
        answer: "₹35"
    },
    {
        id: 67,
        category: "Quantitative",
        question: "A pipe can fill a tank in 6 hours. What part of tank is filled in 2 hours?",
        options: ["1/3", "1/2", "2/3", "1/4"],
        answer: "1/3"
    },
    {
        id: 68,
        category: "Quantitative",
        question: "If 40% of a number is 80, what is the number?",
        options: ["200", "180", "220", "160"],
        answer: "200"
    },
    {
        id: 69,
        category: "Quantitative",
        question: "The simple interest on ₹500 for 3 years at 8% per annum is:",
        options: ["₹120", "₹100", "₹140", "₹160"],
        answer: "₹120"
    },
    {
        id: 70,
        category: "Quantitative",
        question: "If x:y = 2:3 and y:z = 4:5, then x:z = ?",
        options: ["8:15", "6:10", "2:5", "4:15"],
        answer: "8:15"
    },
    {
        id: 71,
        category: "Quantitative",
        question: "A car covers 300 km in 5 hours. At the same speed, how far will it go in 8 hours?",
        options: ["480 km", "450 km", "500 km", "520 km"],
        answer: "480 km"
    },
    {
        id: 72,
        category: "Quantitative",
        question: "If the cost price is ₹80 and selling price is ₹100, what is the profit percentage?",
        options: ["20%", "25%", "30%", "15%"],
        answer: "25%"
    },
    {
        id: 73,
        category: "Quantitative",
        question: "What is 25% of 25% of 400?",
        options: ["25", "50", "75", "100"],
        answer: "25"
    },
    {
        id: 74,
        category: "Quantitative",
        question: "If a number is increased by 20% and then decreased by 20%, the net change is:",
        options: ["0%", "4% decrease", "4% increase", "2% decrease"],
        answer: "4% decrease"
    },
    {
        id: 75,
        category: "Quantitative",
        question: "The HCF of 24 and 36 is:",
        options: ["6", "8", "12", "18"],
        answer: "12"
    },
    {
        id: 76,
        category: "Quantitative",
        question: "If 5 books cost ₹125, what is the cost of 8 books?",
        options: ["₹200", "₹180", "₹220", "₹240"],
        answer: "₹200"
    },
    {
        id: 77,
        category: "Quantitative",
        question: "A rectangle has length 12 cm and breadth 8 cm. What is its perimeter?",
        options: ["40 cm", "20 cm", "96 cm", "48 cm"],
        answer: "40 cm"
    },
    {
        id: 78,
        category: "Quantitative",
        question: "If 2ˣ = 32, what is the value of x?",
        options: ["4", "5", "6", "3"],
        answer: "5"
    },
    {
        id: 79,
        category: "Quantitative",
        question: "The sum of interior angles of a triangle is:",
        options: ["90°", "180°", "270°", "360°"],
        answer: "180°"
    },
    {
        id: 80,
        category: "Quantitative",
        question: "If a dozen eggs cost ₹60, what is the cost of 8 eggs?",
        options: ["₹40", "₹35", "₹45", "₹50"],
        answer: "₹40"
    },

    // GENERAL AWARENESS QUESTIONS (81-100)
    {
        id: 81,
        category: "General Awareness",
        question: "Who is the current President of India (2024)?",
        options: ["Ram Nath Kovind", "Droupadi Murmu", "Pranab Mukherjee", "A.P.J. Abdul Kalam"],
        answer: "Droupadi Murmu"
    },
    {
        id: 82,
        category: "General Awareness",
        question: "What is the capital of Australia?",
        options: ["Sydney", "Melbourne", "Canberra", "Perth"],
        answer: "Canberra"
    },
    {
        id: 83,
        category: "General Awareness",
        question: "Which planet is known as the Red Planet?",
        options: ["Venus", "Mars", "Jupiter", "Saturn"],
        answer: "Mars"
    },
    {
        id: 84,
        category: "General Awareness",
        question: "Who wrote the Indian National Anthem?",
        options: ["Rabindranath Tagore", "Bankim Chandra Chatterjee", "Sarojini Naidu", "Mahatma Gandhi"],
        answer: "Rabindranath Tagore"
    },
    {
        id: 85,
        category: "General Awareness",
        question: "Which is the longest river in the world?",
        options: ["Amazon", "Nile", "Ganges", "Mississippi"],
        answer: "Nile"
    },
    {
        id: 86,
        category: "General Awareness",
        question: "What is the currency of Japan?",
        options: ["Yuan", "Won", "Yen", "Ringgit"],
        answer: "Yen"
    },
    {
        id: 87,
        category: "General Awareness",
        question: "Which gas is most abundant in Earth's atmosphere?",
        options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"],
        answer: "Nitrogen"
    },
    {
        id: 88,
        category: "General Awareness",
        question: "Who invented the telephone?",
        options: ["Thomas Edison", "Alexander Graham Bell", "Nikola Tesla", "Benjamin Franklin"],
        answer: "Alexander Graham Bell"
    },
    {
        id: 89,
        category: "General Awareness",
        question: "Which is the smallest country in the world?",
        options: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"],
        answer: "Vatican City"
    },
    {
        id: 90,
        category: "General Awareness",
        question: "In which year did India gain independence?",
        options: ["1945", "1946", "1947", "1948"],
        answer: "1947"
    },
    {
        id: 91,
        category: "General Awareness",
        question: "What is the chemical symbol for Gold?",
        options: ["Go", "Gd", "Au", "Ag"],
        answer: "Au"
    },
    {
        id: 92,
        category: "General Awareness",
        question: "Which organ in the human body produces insulin?",
        options: ["Liver", "Kidney", "Pancreas", "Heart"],
        answer: "Pancreas"
    },
    {
        id: 93,
        category: "General Awareness",
        question: "Who is known as the Father of Computers?",
        options: ["Charles Darwin", "Charles Babbage", "Isaac Newton", "Albert Einstein"],
        answer: "Charles Babbage"
    },
    {
        id: 94,
        category: "General Awareness",
        question: "Which is the largest ocean on Earth?",
        options: ["Atlantic", "Indian", "Arctic", "Pacific"],
        answer: "Pacific"
    },
    {
        id: 95,
        category: "General Awareness",
        question: "What is the speed of light?",
        options: ["3 × 10⁸ m/s", "3 × 10⁶ m/s", "3 × 10⁷ m/s", "3 × 10⁹ m/s"],
        answer: "3 × 10⁸ m/s"
    },
    {
        id: 96,
        category: "General Awareness",
        question: "Which vitamin is produced when skin is exposed to sunlight?",
        options: ["Vitamin A", "Vitamin B", "Vitamin C", "Vitamin D"],
        answer: "Vitamin D"
    },
    {
        id: 97,
        category: "General Awareness",
        question: "What is the hardest natural substance on Earth?",
        options: ["Gold", "Iron", "Diamond", "Platinum"],
        answer: "Diamond"
    },
    {
        id: 98,
        category: "General Awareness",
        question: "Which country hosted the 2024 Olympics?",
        options: ["Japan", "France", "USA", "Australia"],
        answer: "France"
    },
    {
        id: 99,
        category: "General Awareness",
        question: "What does 'WWW' stand for?",
        options: ["World Wide Web", "World Wide Wire", "World Web Wide", "Wide World Web"],
        answer: "World Wide Web"
    },
    {
        id: 100,
        category: "General Awareness",
        question: "Which is the national bird of India?",
        options: ["Eagle", "Peacock", "Parrot", "Sparrow"],
        answer: "Peacock"
    }
];

export default qBank;