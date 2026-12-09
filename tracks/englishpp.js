"use strict";
/* ================= ENGLISH++ — a Code Block track =================
   English++ that turns into real C++, written for Code Block from "The
   English++ Book" (for English++ Studio 3), in the book's main form:
   three words on every line — who · the root · what — with the lines
   that belong to a line moved in two spaces under it.
   Every drill, Library line and Vault line is in that form, and only
   that form. English++ Studio is a Windows program, so it can't run in
   the content checks: tests/content/englishpp3.js, a stand-in written
   from the book and pinned to its own examples, runs every PC project
   (its output must match the app) and every Library example, and reads
   every drill and Vault line. Examples marked studio (threads,
   pointers, libraries) are read and checked, not run. */
cbRegisterTrack("englishpp", function () {
  function src(lines) { return lines.join("\n"); }

      var blocks = [
{name:"Say Hello Block",short:"prn",chapter:"English++ Book Ch. 2 · Hello!",icon:"i-say",verb:"say",line: "out prn \"Hello!\"",explain:"Make the computer say Hello! on the screen. out prn shows something on the screen, then starts a new line. The C++ is std::cout << \"Hello!\" << std::endl; A common slip is out prn Hello!: Text needs quotes. Without them, the computer looks for a thing named Hello.",say:"",category:"first-steps",goal:"Make the computer say Hello! on the screen.",prog:"out prn \"Hello!\"",see:"Hello!",learned:"out prn shows something on the screen, then starts a new line.",inp:"",slip:{"bad": "out prn Hello!", "says": "Line 1: I don't know Hello yet. Make it first, like Hello is 0.", "why": "Text needs quotes. Without them, the computer looks for a thing named Hello."},ask:"Make it say Good morning!",answer:"out prn \"Good morning!\"",answerSee:"Good morning!",cpp:"std::cout << \"Hello!\" << std::endl;"},
{name:"Two Lines Block",short:"prn",chapter:"English++ Book Ch. 3 · Your First Program",icon:"i-say",verb:"say",line: "out prn \"Bye!\"",explain:"Print two lines, one under the other. Each out prn line prints on its own new line. Lines run from top to bottom. A common slip is out prn \"Bye!\" now: That is four words. Every line has exactly three: who, the root and what.",say:"",category:"first-steps",goal:"Print two lines, one under the other.",prog:"out prn \"Hi!\"\nout prn \"Bye!\"",see:"Hi!\nBye!",learned:"Each out prn line prints on its own new line. Lines run from top to bottom.",inp:"",slip:{"bad": "out prn \"Bye!\" now", "says": "Line 2: This line has 4 words. Every line has exactly 3: who, the root, and what. Text with spaces goes in quotes, and & joins values into one word: add&1&2.", "why": "That is four words. Every line has exactly three: who, the root and what."},ask:"Add a third line that says See you!",answer:"out prn \"Hi!\"\nout prn \"Bye!\"\nout prn \"See you!\"",answerSee:"Hi!\nBye!\nSee you!",cpp:""},
{name:"Keep a Number Block",short:"is",chapter:"English++ Book Ch. 6 · Names and Values",icon:"i-box",verb:"store",line: "score is 7",explain:"Make a box called score and put 7 in it. is makes a name and puts a value in it. Use it again to change the value. The C++ is int score = 7; A common slip is score = 7: = is not a root. The middle word must be a root, so use is.",say:"",category:"names-values",goal:"Make a box called score and put 7 in it.",prog:"score is 7\nout prn score",see:"7",learned:"is makes a name and puts a value in it. Use it again to change the value.",inp:"",slip:{"bad": "score = 7", "says": "Line 1: The middle word is what the line does, and = isn't a root or a function's name.", "why": "= is not a root. The middle word must be a root, so use is."},ask:"Make lives and put 3 in it, then print it.",answer:"lives is 3\nout prn lives",answerSee:"3",cpp:"int score = 7;"},
{name:"Change a Number Block",short:"is",chapter:"English++ Book Ch. 6 · Names and Values",icon:"i-box",verb:"store",line: "score is 10",explain:"Change what is in score from 7 to 10. The first is makes the box. The next is swaps what is inside. A common slip is score is ten: ten is a word, not a number. Write numbers with digits: 10.",say:"",category:"names-values",goal:"Change what is in score from 7 to 10.",prog:"score is 7\nscore is 10\nout prn score",see:"10",learned:"The first is makes the box. The next is swaps what is inside.",inp:"",slip:{"bad": "score is ten", "says": "Line 2: I don't know ten yet. Make it first, like ten is 0. Did you mean tln (lines) or ted (ends with)?", "why": "ten is a word, not a number. Write numbers with digits: 10."},ask:"Change score to 99.",answer:"score is 7\nscore is 99\nout prn score",answerSee:"99",cpp:""},
{name:"Keep Some Text Block",short:"is",chapter:"English++ Book Ch. 6 · Names and Values",icon:"i-box",verb:"store",line: "pet is \"cat\"",explain:"Keep the word cat in a box called pet. Text goes inside double quotes. The box then holds text. A common slip is pet is cat: No quotes, so the computer looks for a thing called cat and can't find it.",say:"",category:"names-values",goal:"Keep the word cat in a box called pet.",prog:"pet is \"cat\"\nout prn pet",see:"cat",learned:"Text goes inside double quotes. The box then holds text.",inp:"",slip:{"bad": "pet is cat", "says": "Line 1: I don't know cat yet. Make it first, like cat is 0. Did you mean cct (count) or cav (average)?", "why": "No quotes, so the computer looks for a thing called cat and can't find it."},ask:"Keep the word dog in pet.",answer:"pet is \"dog\"\nout prn pet",answerSee:"dog",cpp:""},
{name:"Keep a Decimal Block",short:"is",chapter:"English++ Book Ch. 6 · Names and Values",icon:"i-box",verb:"store",line: "price is 2.5",explain:"Keep a number with a dot in it. A number with a dot is a decimal. C++ calls it a double. A common slip is price is 2,5: Use a dot, not a comma. English++ has no commas.",say:"",category:"names-values",goal:"Keep a number with a dot in it.",prog:"price is 2.5\nout prn price",see:"2.5",learned:"A number with a dot is a decimal. C++ calls it a double.",inp:"",slip:{"bad": "price is 2,5", "says": "Line 1: English++ has no commas. Use & between values: add&1&2.", "why": "Use a dot, not a comma. English++ has no commas."},ask:"Make height hold 1.75.",answer:"height is 1.75\nout prn height",answerSee:"1.75",cpp:""},
{name:"Keep One Letter Block",short:"is",chapter:"English++ Book Ch. 6 · Names and Values",icon:"i-box",verb:"store",line: "grade is 'A'",explain:"Keep the single letter A. One letter goes in single quotes. C++ calls it a char. A common slip is grade is 'AB': Single quotes hold exactly one letter. Use double quotes for more.",say:"",category:"names-values",goal:"Keep the single letter A.",prog:"grade is 'A'\nout prn grade",see:"A",learned:"One letter goes in single quotes. C++ calls it a char.",inp:"",slip:{"bad": "grade is 'AB'", "says": "Line 1: A letter is one character in single quotes, like 'a'.", "why": "Single quotes hold exactly one letter. Use double quotes for more."},ask:"Keep the letter Z.",answer:"grade is 'Z'\nout prn grade",answerSee:"Z",cpp:""},
{name:"Keep Yes or No Block",short:"is",chapter:"English++ Book Ch. 6 · Names and Values",icon:"i-box",verb:"store",line: "ready is yes",explain:"Keep a yes-or-no answer. yes and nay are the two yes-or-no values. C++ calls them true and false. A common slip is ready is \"yes\": With quotes, \"yes\" is just text, not a real yes.",say:"",category:"names-values",goal:"Keep a yes-or-no answer.",prog:"ready is yes\nout prn ready",see:"yes",learned:"yes and nay are the two yes-or-no values. C++ calls them true and false.",inp:"",slip:{"bad": "ready is \"yes\"", "says": "", "why": "With quotes, \"yes\" is just text, not a real yes."},ask:"Make done hold nay.",answer:"done is nay\nout prn done",answerSee:"nay",cpp:""},
{name:"Make an Empty Number Block",short:"mak",chapter:"English++ Book Ch. 6 · Names and Values",icon:"i-box",verb:"store",line: "lives mak num",explain:"Make a number box that starts at 0. mak makes a name of a kind. num is a whole number, and it starts at 0. A common slip is lives mak 3: mak wants a kind like num, not a value. To start at 3, write lives is 3.",say:"",category:"names-values",goal:"Make a number box that starts at 0.",prog:"lives mak num\nout prn lives",see:"0",learned:"mak makes a name of a kind. num is a whole number, and it starts at 0.",inp:"",slip:{"bad": "lives mak 3", "says": "Line 1: I don't know the kind 3. Kinds look like num, dec, txt, ltr, yno, vec@num, map@txt@num, or a class's name.", "why": "mak wants a kind like num, not a value. To start at 3, write lives is 3."},ask:"Make an empty text called word.",answer:"word mak txt\nout prn \"[@word]\"",answerSee:"[]",cpp:""},
{name:"Make an Empty Text Block",short:"mak",chapter:"English++ Book Ch. 6 · Names and Values",icon:"i-box",verb:"store",line: "word mak txt",explain:"Make a text box that starts empty. txt is the kind for text. A new txt is empty. A common slip is word mak text: The kind is the 3-letter word txt.",say:"",category:"names-values",goal:"Make a text box that starts empty.",prog:"word mak txt\nout prn \"[@word]\"",see:"[]",learned:"txt is the kind for text. A new txt is empty.",inp:"",slip:{"bad": "word mak text", "says": "Line 1: I don't know the kind text. Did you mean txt? Kinds look like num, dec, txt, ltr, yno, vec@num, map@txt@num, or a class's name.", "why": "The kind is the 3-letter word txt."},ask:"Make an empty yes-no called done.",answer:"done mak yno\nout prn done",answerSee:"nay",cpp:""},
{name:"Make a Yes-No Block",short:"mak",chapter:"English++ Book Ch. 6 · Names and Values",icon:"i-box",verb:"store",line: "done mak yno",explain:"Make a yes-or-no box. It starts at nay. yno is the kind for yes or no. A new one starts as nay. A common slip is done mak bool: bool is the C++ word. In English++ the kind is yno.",say:"",category:"names-values",goal:"Make a yes-or-no box. It starts at nay.",prog:"done mak yno\nout prn done",see:"nay",learned:"yno is the kind for yes or no. A new one starts as nay.",inp:"",slip:{"bad": "done mak bool", "says": "Line 1: I don't know the kind bool. Kinds look like num, dec, txt, ltr, yno, vec@num, map@txt@num, or a class's name.", "why": "bool is the C++ word. In English++ the kind is yno."},ask:"Make done, then set it to yes.",answer:"done mak yno\ndone is yes\nout prn done",answerSee:"yes",cpp:""},
{name:"Make a Decimal Block",short:"mak",chapter:"English++ Book Ch. 6 · Names and Values",icon:"i-box",verb:"store",line: "speed mak dec",explain:"Make a decimal box that starts at 0. dec is the kind for numbers with a dot. A common slip is speed mak double: double is the C++ word. In English++ the kind is dec.",say:"",category:"names-values",goal:"Make a decimal box that starts at 0.",prog:"speed mak dec\nspeed is 1.5\nout prn speed",see:"1.5",learned:"dec is the kind for numbers with a dot.",inp:"",slip:{"bad": "speed mak double", "says": "Line 1: I don't know the kind double. Kinds look like num, dec, txt, ltr, yno, vec@num, map@txt@num, or a class's name.", "why": "double is the C++ word. In English++ the kind is dec."},ask:"Make a decimal called size and set it to 3.25.",answer:"size mak dec\nsize is 3.25\nout prn size",answerSee:"3.25",cpp:""},
{name:"Make a Letter Block",short:"mak",chapter:"English++ Book Ch. 6 · Names and Values",icon:"i-box",verb:"store",line: "key mak ltr",explain:"Make a box that holds one letter. ltr is the kind for one letter. A common slip is key mak char: char is the C++ word. In English++ the kind is ltr.",say:"",category:"names-values",goal:"Make a box that holds one letter.",prog:"key mak ltr\nkey is 'q'\nout prn key",see:"q",learned:"ltr is the kind for one letter.",inp:"",slip:{"bad": "key mak char", "says": "Line 1: I don't know the kind char. Did you mean par? Kinds look like num, dec, txt, ltr, yno, vec@num, map@txt@num, or a class's name.", "why": "char is the C++ word. In English++ the kind is ltr."},ask:"Make a letter called first and put B in it.",answer:"first mak ltr\nfirst is 'B'\nout prn first",answerSee:"B",cpp:""},
{name:"A Number That Never Changes Block",short:"mkn",chapter:"English++ Book Ch. 6 · Names and Values",icon:"i-box",verb:"store",line: "DAYS mkn 7",explain:"Make DAYS hold 7 for good. mkn makes a constant: a name whose value can never change. The C++ is const int DAYS = 7; A common slip is DAYS mak 7: mak wants a kind, not a value. Use mkn to keep a value for good.",say:"",category:"names-values",goal:"Make DAYS hold 7 for good.",prog:"DAYS mkn 7\nout prn DAYS",see:"7",learned:"mkn makes a constant: a name whose value can never change.",inp:"",slip:{"bad": "DAYS mak 7", "says": "Line 1: I don't know the kind 7. Kinds look like num, dec, txt, ltr, yno, vec@num, map@txt@num, or a class's name.", "why": "mak wants a kind, not a value. Use mkn to keep a value for good."},ask:"Make HOURS hold 24 for good.",answer:"HOURS mkn 24\nout prn HOURS",answerSee:"24",cpp:"const int DAYS = 7;"},
{name:"Copy a Name Block",short:"is",chapter:"English++ Book Ch. 6 · Names and Values",icon:"i-box",verb:"store",line: "copy is score",explain:"Make a new box that gets a copy of score. is can copy the value from one name into a new name. A common slip is copy is Score: Names care about big and small letters. Score is not score.",say:"",category:"names-values",goal:"Make a new box that gets a copy of score.",prog:"score is 5\ncopy is score\nout prn copy",see:"5",learned:"is can copy the value from one name into a new name.",inp:"",slip:{"bad": "copy is Score", "says": "Line 2: I don't know Score yet. Make it first, like Score is 0. Did you mean score?", "why": "Names care about big and small letters. Score is not score."},ask:"Make best get a copy of score.",answer:"score is 5\nbest is score\nout prn best",answerSee:"5",cpp:""},
{name:"Print a Name Block",short:"prn",chapter:"English++ Book Ch. 7 · Printing",icon:"i-say",verb:"write",line: "out prn age",explain:"Print what is inside age. Print a name with no quotes, and you see what is inside it. A common slip is out prn \"age\": With quotes you see the word age, not the 8 inside it.",say:"",category:"printing",goal:"Print what is inside age.",prog:"age is 8\nout prn age",see:"8",learned:"Print a name with no quotes, and you see what is inside it.",inp:"",slip:{"bad": "out prn \"age\"", "says": "", "why": "With quotes you see the word age, not the 8 inside it."},ask:"Make age 9, then print it.",answer:"age is 9\nout prn age",answerSee:"9",cpp:""},
{name:"Stay on the Line Block",short:"put",chapter:"English++ Book Ch. 7 · Printing",icon:"i-say",verb:"write",line: "out put \"Hi \"",explain:"Print two things on the same line. put prints and stays on the same line. prn starts a new line after. A common slip is out put \"Hi\": No space inside the quotes, so the words touch: Hithere.",say:"",category:"printing",goal:"Print two things on the same line.",prog:"out put \"Hi \"\nout prn \"there\"",see:"Hi there",learned:"put prints and stays on the same line. prn starts a new line after.",inp:"",slip:{"bad": "out put \"Hi\"", "says": "", "why": "No space inside the quotes, so the words touch: Hithere."},ask:"Print Good night on one line with put and prn.",answer:"out put \"Good \"\nout prn \"night\"",answerSee:"Good night",cpp:""},
{name:"A Name Inside Text Block",short:"prn",chapter:"English++ Book Ch. 7 · Printing",icon:"i-say",verb:"write",line: "out prn \"I am @age\"",explain:"Put a name's value right inside a sentence. @ and a name inside quotes is swapped for that name's value. A common slip is out prn \"I am age\": Without @, age is just the word age.",say:"",category:"printing",goal:"Put a name's value right inside a sentence.",prog:"age is 8\nout prn \"I am @age\"",see:"I am 8",learned:"@ and a name inside quotes is swapped for that name's value.",inp:"",slip:{"bad": "out prn \"I am age\"", "says": "", "why": "Without @, age is just the word age."},ask:"Print My cat is Tom, with Tom kept in pet.",answer:"pet is \"Tom\"\nout prn \"My cat is @pet\"",answerSee:"My cat is Tom",cpp:""},
{name:"Print Two Things Block",short:"prn",chapter:"English++ Book Ch. 7 · Printing",icon:"i-say",verb:"write",line: "out prn name&age",explain:"Print a name and a number on one line. & joins things. Here it prints both, side by side. The C++ is std::cout << name << \" \" << age << std::endl; A common slip is out prn name age: That is four words. Join them with &.",say:"",category:"printing",goal:"Print a name and a number on one line.",prog:"name is \"Ada\"\nage is 8\nout prn name&age",see:"Ada 8",learned:"& joins things. Here it prints both, side by side.",inp:"",slip:{"bad": "out prn name age", "says": "Line 3: This line has 4 words. Every line has exactly 3: who, the root, and what. Text with spaces goes in quotes, and & joins values into one word: add&1&2.", "why": "That is four words. Join them with &."},ask:"Print pet and legs together.",answer:"pet is \"cat\"\nlegs is 4\nout prn pet&legs",answerSee:"cat 4",cpp:"std::cout << name << \" \" << age << std::endl;"},
{name:"Print a Problem Block",short:"prn",chapter:"English++ Book Ch. 7 · Printing",icon:"i-say",verb:"write",line: "err prn \"Oops!\"",explain:"Print a message about a problem. err is the screen for problems. It shows on the screen like out does. A common slip is error prn \"Oops!\": The problem screen is the 3-letter word err.",say:"",category:"printing",goal:"Print a message about a problem.",prog:"err prn \"Oops!\"",see:"Oops!   (on the problem screen)",learned:"err is the screen for problems. It shows on the screen like out does.",inp:"",slip:{"bad": "error prn \"Oops!\"", "says": "Line 1: I don't know error yet. Make it first, like error is 0.", "why": "The problem screen is the 3-letter word err."},ask:"Print No file! as a problem.",answer:"err prn \"No file!\"",answerSee:"No file!   (on the problem screen)",cpp:""},
{name:"Quotes Inside Text Block",short:"prn",chapter:"English++ Book Ch. 7 · Printing",icon:"i-say",verb:"write",line: "out prn \"She said \\\"hi\\\"\"",explain:"Print text that has quote marks inside it. Put \\ before a quote mark that is inside the text. A common slip is out prn \"She said \"hi\"\": The second quote ends the text too early.",say:"",category:"printing",goal:"Print text that has quote marks inside it.",prog:"out prn \"She said \\\"hi\\\"\"",see:"She said \"hi\"",learned:"Put \\ before a quote mark that is inside the text.",inp:"",slip:{"bad": "out prn \"She said \"hi\"\"", "says": "Line 1: I don't know what h is doing in \"She said \"hi\"\".", "why": "The second quote ends the text too early."},ask:"Print He yelled \"go\".",answer:"out prn \"He yelled \\\"go\\\"\"",answerSee:"He yelled \"go\"",cpp:""},
{name:"Print a Sum Block",short:"prn",chapter:"English++ Book Ch. 7 · Printing",icon:"i-say",verb:"write",line: "out prn 2+3",explain:"Let the computer do the math and print the answer. Math with no quotes is worked out first, then printed. A common slip is out prn \"2+3\": With quotes, you see 2+3, not 5.",say:"",category:"printing",goal:"Let the computer do the math and print the answer.",prog:"out prn 2+3",see:"5",learned:"Math with no quotes is worked out first, then printed.",inp:"",slip:{"bad": "out prn \"2+3\"", "says": "", "why": "With quotes, you see 2+3, not 5."},ask:"Print 10 plus 20.",answer:"out prn 10+20",answerSee:"30",cpp:""},
{name:"Add Two Names Block",short:"is",chapter:"English++ Book Ch. 8 · Math",icon:"i-calc",verb:"add",line: "total is a+b",explain:"Add two names and keep the answer. + adds. Keep the math with no spaces so it stays one word. The C++ is int total = a + b; A common slip is total is a + b: With spaces the line has five words. Write a+b.",say:"",category:"math",goal:"Add two names and keep the answer.",prog:"a is 3\nb is 4\ntotal is a+b\nout prn total",see:"7",learned:"+ adds. Keep the math with no spaces so it stays one word.",inp:"",slip:{"bad": "total is a + b", "says": "Line 3: This line has 5 words. Every line has exactly 3: who, the root, and what. Write math with no spaces: x is a+b.", "why": "With spaces the line has five words. Write a+b."},ask:"Add 10 and 15 the same way.",answer:"a is 10\nb is 15\ntotal is a+b\nout prn total",answerSee:"25",cpp:"int total = a + b;"},
{name:"Take Away Block",short:"is",chapter:"English++ Book Ch. 8 · Math",icon:"i-calc",verb:"add",line: "left is 10-3",explain:"Take 3 away from 10. - takes away. A common slip is left is 10 - 3: Spaces make five words. Write 10-3.",say:"",category:"math",goal:"Take 3 away from 10.",prog:"left is 10-3\nout prn left",see:"7",learned:"- takes away.",inp:"",slip:{"bad": "left is 10 - 3", "says": "Line 1: This line has 5 words. Every line has exactly 3: who, the root, and what. Write math with no spaces: x is a+b.", "why": "Spaces make five words. Write 10-3."},ask:"Take 4 away from 9.",answer:"left is 9-4\nout prn left",answerSee:"5",cpp:""},
{name:"Times Block",short:"is",chapter:"English++ Book Ch. 8 · Math",icon:"i-calc",verb:"add",line: "area is 4*5",explain:"Multiply 4 by 5. * means times. A common slip is area is 4x5: x is a letter, not times. Use *.",say:"",category:"math",goal:"Multiply 4 by 5.",prog:"area is 4*5\nout prn area",see:"20",learned:"* means times.",inp:"",slip:{"bad": "area is 4x5", "says": "Line 1: I don't know what x is doing in 4x5.", "why": "x is a letter, not times. Use *."},ask:"Find 6 times 7.",answer:"area is 6*7\nout prn area",answerSee:"42",cpp:""},
{name:"Share Out Block",short:"is",chapter:"English++ Book Ch. 8 · Math",icon:"i-calc",verb:"add",line: "each is 12/4",explain:"Share 12 into 4 equal parts. / divides. A common slip is each is 12 / 4: Spaces make five words. Write 12/4.",say:"",category:"math",goal:"Share 12 into 4 equal parts.",prog:"each is 12/4\nout prn each",see:"3",learned:"/ divides.",inp:"",slip:{"bad": "each is 12 / 4", "says": "Line 1: This line has 5 words. Every line has exactly 3: who, the root, and what. Write math with no spaces: x is a+b.", "why": "Spaces make five words. Write 12/4."},ask:"Share 20 into 5 parts.",answer:"each is 20/5\nout prn each",answerSee:"4",cpp:""},
{name:"Whole Number Divide Block",short:"prn",chapter:"English++ Book Ch. 8 · Math",icon:"i-calc",verb:"add",line: "out prn 7/2",explain:"See what happens when whole numbers don't share evenly. Two whole numbers give a whole answer. The bit left over is dropped. A common slip is out prn 7 / 2: Spaces make five words. Write 7/2.",say:"",category:"math",goal:"See what happens when whole numbers don't share evenly.",prog:"out prn 7/2",see:"3",learned:"Two whole numbers give a whole answer. The bit left over is dropped.",inp:"",slip:{"bad": "out prn 7 / 2", "says": "Line 1: This line has 5 words. Every line has exactly 3: who, the root, and what. Write math with no spaces: x is a+b.", "why": "Spaces make five words. Write 7/2."},ask:"What does 9/2 print?",answer:"out prn 9/2",answerSee:"4",cpp:""},
{name:"Decimal Divide Block",short:"prn",chapter:"English++ Book Ch. 8 · Math",icon:"i-calc",verb:"add",line: "out prn 7.0/2",explain:"Get the exact answer with a dot. If one number has a dot, the answer keeps its dot part. The C++ is std::cout << 7.0 / 2 << std::endl; A common slip is out prn 7/2: Two whole numbers drop the .5. Write 7.0 to keep it.",say:"",category:"math",goal:"Get the exact answer with a dot.",prog:"out prn 7.0/2",see:"3.5",learned:"If one number has a dot, the answer keeps its dot part.",inp:"",slip:{"bad": "out prn 7/2", "says": "", "why": "Two whole numbers drop the .5. Write 7.0 to keep it."},ask:"Print 9.0/2.",answer:"out prn 9.0/2",answerSee:"4.5",cpp:"std::cout << 7.0 / 2 << std::endl;"},
{name:"Left Over Block",short:"prn",chapter:"English++ Book Ch. 8 · Math",icon:"i-calc",verb:"add",line: "out prn 7%2",explain:"Find what is left over after sharing 7 by 2. % gives the left over part after dividing. An even number leaves 0. The C++ is std::cout << 7 % 2 << std::endl; A common slip is out prn 7/2: / gives the shares. % gives what is left over.",say:"",category:"math",goal:"Find what is left over after sharing 7 by 2.",prog:"out prn 7%2",see:"1",learned:"% gives the left over part after dividing. An even number leaves 0.",inp:"",slip:{"bad": "out prn 7/2", "says": "", "why": "/ gives the shares. % gives what is left over."},ask:"What is left over from 10 shared by 3?",answer:"out prn 10%3",answerSee:"1",cpp:"std::cout << 7 % 2 << std::endl;"},
{name:"Times Goes First Block",short:"is",chapter:"English++ Book Ch. 8 · Math",icon:"i-calc",verb:"add",line: "y is 1+2*3",explain:"See which math runs first. * and / run before + and -, just like in school. The C++ is int y = 1 + 2 * 3; A common slip is y is (1+2)*3: Round brackets are not used in English++ lines. Make a name for the first part.",say:"",category:"math",goal:"See which math runs first.",prog:"y is 1+2*3\nout prn y",see:"7",learned:"* and / run before + and -, just like in school.",inp:"",slip:{"bad": "y is (1+2)*3", "says": "Line 1: English++ has no round brackets. Make a step for the part inside: t is a+b, then x is t*c. To call something, use &: add&1&2.", "why": "Round brackets are not used in English++ lines. Make a name for the first part."},ask:"Make it do 1+2 first.",answer:"s is 1+2\ny is s*3\nout prn y",answerSee:"9",cpp:"int y = 1 + 2 * 3;"},
{name:"Add To It Block",short:"add",chapter:"English++ Book Ch. 8 · Math",icon:"i-calc",verb:"add",line: "score add 5",explain:"Add 5 to what score already has. add puts more on top of what is there. A common slip is score is 5: is swaps the value for 5. add puts 5 more on top.",say:"",category:"math",goal:"Add 5 to what score already has.",prog:"score is 10\nscore add 5\nout prn score",see:"15",learned:"add puts more on top of what is there.",inp:"",slip:{"bad": "score is 5", "says": "", "why": "is swaps the value for 5. add puts 5 more on top."},ask:"Add 100 to score.",answer:"score is 10\nscore add 100\nout prn score",answerSee:"110",cpp:""},
{name:"Take From It Block",short:"asb",chapter:"English++ Book Ch. 8 · Math",icon:"i-calc",verb:"add",line: "lives asb 1",explain:"Take 1 life away. asb takes away from what is there. A common slip is lives add -1 now: That is four words. Use asb 1.",say:"",category:"math",goal:"Take 1 life away.",prog:"lives is 3\nlives asb 1\nout prn lives",see:"2",learned:"asb takes away from what is there.",inp:"",slip:{"bad": "lives add -1 now", "says": "Line 2: This line has 4 words. Every line has exactly 3: who, the root, and what. Text with spaces goes in quotes, and & joins values into one word: add&1&2.", "why": "That is four words. Use asb 1."},ask:"Take 2 lives away.",answer:"lives is 3\nlives asb 2\nout prn lives",answerSee:"1",cpp:""},
{name:"Times It Block",short:"aml",chapter:"English++ Book Ch. 8 · Math",icon:"i-calc",verb:"add",line: "coins aml 2",explain:"Double the coins. aml multiplies what is there. A common slip is coins add 2: add puts 2 more. aml makes it 2 times as big.",say:"",category:"math",goal:"Double the coins.",prog:"coins is 6\ncoins aml 2\nout prn coins",see:"12",learned:"aml multiplies what is there.",inp:"",slip:{"bad": "coins add 2", "says": "", "why": "add puts 2 more. aml makes it 2 times as big."},ask:"Make coins 3 times as big.",answer:"coins is 6\ncoins aml 3\nout prn coins",answerSee:"18",cpp:""},
{name:"Share It Block",short:"adv",chapter:"English++ Book Ch. 8 · Math",icon:"i-calc",verb:"add",line: "cake adv 4",explain:"Cut the cake into 4 equal parts. adv divides what is there. A common slip is cake adv 0: Never divide by 0. There is no answer.",say:"",category:"math",goal:"Cut the cake into 4 equal parts.",prog:"cake is 20\ncake adv 4\nout prn cake",see:"5",learned:"adv divides what is there.",inp:"",slip:{"bad": "cake adv 0", "says": "Line 2: I can't divide by zero. Use a number that isn't zero.", "why": "Never divide by 0. There is no answer."},ask:"Cut cake into 5 parts.",answer:"cake is 20\ncake adv 5\nout prn cake",answerSee:"4",cpp:""},
{name:"Keep the Left Over Block",short:"amd",chapter:"English++ Book Ch. 8 · Math",icon:"i-calc",verb:"add",line: "n amd 3",explain:"Keep only what is left over after sharing by 3. amd keeps the left over part. A common slip is n adv 3: adv keeps the shares. amd keeps what is left over.",say:"",category:"math",goal:"Keep only what is left over after sharing by 3.",prog:"n is 10\nn amd 3\nout prn n",see:"1",learned:"amd keeps the left over part.",inp:"",slip:{"bad": "n adv 3", "says": "", "why": "adv keeps the shares. amd keeps what is left over."},ask:"Keep what is left of 17 shared by 5.",answer:"n is 17\nn amd 5\nout prn n",answerSee:"2",cpp:""},
{name:"Power Up Block",short:"apw",chapter:"English++ Book Ch. 8 · Math",icon:"i-calc",verb:"add",line: "x apw 3",explain:"Make x times itself 3 times. apw raises to a power: 2 to the power 3 is 2*2*2. A common slip is x aml 3: aml is just times 3. apw is times itself.",say:"",category:"math",goal:"Make x times itself 3 times.",prog:"x is 2\nx apw 3\nout prn x",see:"8",learned:"apw raises to a power: 2 to the power 3 is 2*2*2.",inp:"",slip:{"bad": "x aml 3", "says": "", "why": "aml is just times 3. apw is times itself."},ask:"Find 5 to the power 2.",answer:"x is 5\nx apw 2\nout prn x",answerSee:"25",cpp:""},
{name:"Square Root Block",short:"prn",chapter:"English++ Book Ch. 8 · Math",icon:"i-calc",verb:"add",line: "out prn nsq&16",explain:"Find the number that times itself makes 16. nsq gives the square root. The C++ is std::cout << std::sqrt(16) << std::endl; A common slip is out prn nsq 16: Four words. Join nsq and its number with &.",say:"",category:"math",goal:"Find the number that times itself makes 16.",prog:"out prn nsq&16",see:"4",learned:"nsq gives the square root.",inp:"",slip:{"bad": "out prn nsq 16", "says": "Line 1: This line has 4 words. Every line has exactly 3: who, the root, and what. Text with spaces goes in quotes, and & joins values into one word: add&1&2.", "why": "Four words. Join nsq and its number with &."},ask:"Find the square root of 81.",answer:"out prn nsq&81",answerSee:"9",cpp:"std::cout << std::sqrt(16) << std::endl;"},
{name:"Power Of Block",short:"prn",chapter:"English++ Book Ch. 8 · Math",icon:"i-calc",verb:"add",line: "out prn npw&2&10",explain:"Find 2 to the power 10. npw gives the first number to the power of the second. The C++ is std::cout << std::pow(2, 10) << std::endl; A common slip is out prn npw&10&2: The order matters. This is 10 to the power 2.",say:"",category:"math",goal:"Find 2 to the power 10.",prog:"out prn npw&2&10",see:"1024",learned:"npw gives the first number to the power of the second.",inp:"",slip:{"bad": "out prn npw&10&2", "says": "", "why": "The order matters. This is 10 to the power 2."},ask:"Find 3 to the power 4.",answer:"out prn npw&3&4",answerSee:"81",cpp:"std::cout << std::pow(2, 10) << std::endl;"},
{name:"Bigger One Block",short:"prn",chapter:"English++ Book Ch. 8 · Math",icon:"i-calc",verb:"add",line: "out prn nmx&3&8",explain:"Pick the bigger of two numbers. nmx gives the bigger one. The C++ is std::cout << std::max<int>(3, 8) << std::endl; A common slip is out prn nmn&3&8: nmn gives the smaller one. nmx gives the bigger one.",say:"",category:"math",goal:"Pick the bigger of two numbers.",prog:"out prn nmx&3&8",see:"8",learned:"nmx gives the bigger one.",inp:"",slip:{"bad": "out prn nmn&3&8", "says": "", "why": "nmn gives the smaller one. nmx gives the bigger one."},ask:"Pick the bigger of 12 and 9.",answer:"out prn nmx&12&9",answerSee:"12",cpp:"std::cout << std::max<int>(3, 8) << std::endl;"},
{name:"Smaller One Block",short:"prn",chapter:"English++ Book Ch. 8 · Math",icon:"i-calc",verb:"add",line: "out prn nmn&3&8",explain:"Pick the smaller of two numbers. nmn gives the smaller one. The C++ is std::cout << std::min<int>(3, 8) << std::endl; A common slip is out prn nmn&3: nmn needs two numbers to compare.",say:"",category:"math",goal:"Pick the smaller of two numbers.",prog:"out prn nmn&3&8",see:"3",learned:"nmn gives the smaller one.",inp:"",slip:{"bad": "out prn nmn&3", "says": "Line 1: nmn (the smallest) takes 2 values: nmn&a&b.", "why": "nmn needs two numbers to compare."},ask:"Pick the smaller of 12 and 9.",answer:"out prn nmn&12&9",answerSee:"9",cpp:"std::cout << std::min<int>(3, 8) << std::endl;"},
{name:"No Minus Block",short:"prn",chapter:"English++ Book Ch. 8 · Math",icon:"i-calc",verb:"add",line: "out prn nab&-5",explain:"Turn -5 into 5. nab drops the minus sign. It is how far a number is from 0. The C++ is std::cout << std::abs(-5) << std::endl; A common slip is out prn -nab&5: That puts the minus on the answer. Put the number inside: nab&-5.",say:"",category:"math",goal:"Turn -5 into 5.",prog:"out prn nab&-5",see:"5",learned:"nab drops the minus sign. It is how far a number is from 0.",inp:"",slip:{"bad": "out prn -nab&5", "says": "", "why": "That puts the minus on the answer. Put the number inside: nab&-5."},ask:"What does nab&-12 print?",answer:"out prn nab&-12",answerSee:"12",cpp:"std::cout << std::abs(-5) << std::endl;"},
{name:"Round It Block",short:"prn",chapter:"English++ Book Ch. 8 · Math",icon:"i-calc",verb:"add",line: "out prn nro&2.6",explain:"Round 2.6 to the nearest whole number. nro rounds to the nearest whole number. A common slip is out prn ndn&2.6: ndn always rounds down. nro goes to the nearest.",say:"",category:"math",goal:"Round 2.6 to the nearest whole number.",prog:"out prn nro&2.6",see:"3",learned:"nro rounds to the nearest whole number.",inp:"",slip:{"bad": "out prn ndn&2.6", "says": "", "why": "ndn always rounds down. nro goes to the nearest."},ask:"Round 7.4.",answer:"out prn nro&7.4",answerSee:"7",cpp:""},
{name:"Round Down Block",short:"prn",chapter:"English++ Book Ch. 8 · Math",icon:"i-calc",verb:"add",line: "out prn ndn&2.9",explain:"Always round down. ndn rounds down, even from 2.9. The C++ is std::cout << std::floor(2.9) << std::endl; A common slip is out prn nup&2.9: nup rounds up. ndn rounds down.",say:"",category:"math",goal:"Always round down.",prog:"out prn ndn&2.9",see:"2",learned:"ndn rounds down, even from 2.9.",inp:"",slip:{"bad": "out prn nup&2.9", "says": "", "why": "nup rounds up. ndn rounds down."},ask:"Round 5.99 down.",answer:"out prn ndn&5.99",answerSee:"5",cpp:"std::cout << std::floor(2.9) << std::endl;"},
{name:"Round Up Block",short:"prn",chapter:"English++ Book Ch. 8 · Math",icon:"i-calc",verb:"add",line: "out prn nup&2.1",explain:"Always round up. nup rounds up, even from 2.1. The C++ is std::cout << std::ceil(2.1) << std::endl; A common slip is out prn nup 2.1: Four words. Join with &.",say:"",category:"math",goal:"Always round up.",prog:"out prn nup&2.1",see:"3",learned:"nup rounds up, even from 2.1.",inp:"",slip:{"bad": "out prn nup 2.1", "says": "Line 1: This line has 4 words. Every line has exactly 3: who, the root, and what. Text with spaces goes in quotes, and & joins values into one word: add&1&2.", "why": "Four words. Join with &."},ask:"Round 4.01 up.",answer:"out prn nup&4.01",answerSee:"5",cpp:"std::cout << std::ceil(2.1) << std::endl;"},
{name:"Roll a Dice Block",short:"is",chapter:"English++ Book Ch. 8 · Math",icon:"i-calc",verb:"add",line: "roll is nra&1&6",explain:"Pick a random number from 1 to 6. nra picks a random whole number between the two ends. A common slip is roll is nra&6: nra needs both ends: the lowest and the highest.",say:"",category:"math",goal:"Pick a random number from 1 to 6.",prog:"now rsd 7\nroll is nra&1&6\nroll ige 1\n  out prn \"a dice roll\"",see:"a dice roll",learned:"nra picks a random whole number between the two ends.",inp:"",slip:{"bad": "roll is nra&6", "says": "Line 2: nra (random) takes 2 values: nra&1&6.", "why": "nra needs both ends: the lowest and the highest."},ask:"Pick a random number from 1 to 100.",answer:"now rsd 7\nn is nra&1&100\nn ile 100\n  out prn \"1 to 100\"",answerSee:"1 to 100",cpp:""},
{name:"Same Random Each Time Block",short:"rsd",chapter:"English++ Book Ch. 8 · Math",icon:"i-calc",verb:"add",line: "now rsd 7",explain:"Make the random numbers come out the same every run. rsd seeds the random numbers. The same seed gives the same numbers. The C++ is epp::SeedRandom(7); A common slip is now rsd seven: The seed is a whole number written with digits.",say:"",category:"math",goal:"Make the random numbers come out the same every run.",prog:"now rsd 7\na is nra&1&1000\nnow rsd 7\nb is nra&1&1000\nout prn a==b",see:"yes",learned:"rsd seeds the random numbers. The same seed gives the same numbers.",inp:"",slip:{"bad": "now rsd seven", "says": "Line 1: I don't know seven yet. Make it first, like seven is 0.", "why": "The seed is a whole number written with digits."},ask:"Seed with 42 instead.",answer:"now rsd 42\na is nra&1&1000\nnow rsd 42\nb is nra&1&1000\nout prn a==b",answerSee:"yes",cpp:"epp::SeedRandom(7);"},
{name:"Bit And Change Block",short:"and 3",chapter:"English++ Book Ch. 8 · Math",icon:"i-box",verb:"use",line: "x and 3",explain:"Keeps in x only the bits that x and 3 share; x is 6 (110) and 3 is 011, so x becomes 2. The C++ is x &= 3; A common slip is using it for yes or nay: and works on number bits, and x and yes is refused.",say:"",category:"bits-big"},
{name:"Bit Flip Change Block",short:"ant 0",chapter:"English++ Book Ch. 8 · Math",icon:"i-box",verb:"use",line: "x ant 0",explain:"Sets x to 0 with every bit flipped, which is -1. The old value of x does not matter. The C++ is x = ~0; A common slip is expecting it to flip x itself: x is 6 then x ant 0 still prints -1.",say:"",category:"bits-big"},
{name:"Bit Or Change Block",short:"aor 3",chapter:"English++ Book Ch. 8 · Math",icon:"i-box",verb:"use",line: "x aor 3",explain:"Turns on in x every bit that is on in x or in 3; 6 (110) with 011 gives 7. The C++ is x |= 3; A common slip is writing or: x or 3 is refused, because or is not a root for numbers.",say:"",category:"bits-big"},
{name:"Shift Left Change Block",short:"asl 2",chapter:"English++ Book Ch. 8 · Math",icon:"i-box",verb:"use",line: "x asl 2",explain:"Moves every bit in x 2 places left, which multiplies x by 4; 6 becomes 24. The C++ is x <<= 2; A common slip is C++'s own shift, x << 2: the middle word must be a root, and << is refused.",say:"",category:"bits-big"},
{name:"Shift Right Change Block",short:"asr 1",chapter:"English++ Book Ch. 8 · Math",icon:"i-box",verb:"use",line: "x asr 1",explain:"Moves every bit in x 1 place right, which halves x and drops any remainder; 6 becomes 3. The C++ is x >>= 1; A common slip is expecting a decimal: 7 shifted right once is 3, not 3.5.",say:"",category:"bits-big"},
{name:"Bit Xor Change Block",short:"axr 3",chapter:"English++ Book Ch. 8 · Math",icon:"i-box",verb:"use",line: "x axr 3",explain:"Flips the bits of x where 3 has a 1; 6 (110) with 011 gives 5 (101). The C++ is x ^= 3; A common slip is writing xor: the compiler says it doesn't know xor and suggests axr.",say:"",category:"bits-big"},
{name:"Join Two Texts Block",short:"is",chapter:"English++ Book Ch. 9 · Text",icon:"i-link",verb:"join",line: "whole is first+\" \"+last",explain:"Join a first name and a last name with a space between. + joins texts end to end. Put a space in quotes to keep the words apart. The C++ is std::string whole = first + \" \" + last; A common slip is whole is first+last: Nothing goes between them, so you get AdaKing.",say:"",category:"text",goal:"Join a first name and a last name with a space between.",prog:"first is \"Ada\"\nlast is \"King\"\nwhole is first+\" \"+last\nout prn whole",see:"Ada King",learned:"+ joins texts end to end. Put a space in quotes to keep the words apart.",inp:"",slip:{"bad": "whole is first+last", "says": "", "why": "Nothing goes between them, so you get AdaKing."},ask:"Join Bo and Lee the same way.",answer:"first is \"Bo\"\nlast is \"Lee\"\nwhole is first+\" \"+last\nout prn whole",answerSee:"Bo Lee",cpp:"std::string whole = first + \" \" + last;"},
{name:"Text Size Block",short:"prn",chapter:"English++ Book Ch. 9 · Text",icon:"i-link",verb:"join",line: "out prn tsz&word",explain:"Count the letters in a word. tsz gives how many letters a text has. Spaces count too. The C++ is std::cout << static_cast<int>(word.size()) << std::endl; A common slip is out prn tsz word: Four words. Join tsz and the text with &.",say:"",category:"text",goal:"Count the letters in a word.",prog:"word is \"hello\"\nout prn tsz&word",see:"5",learned:"tsz gives how many letters a text has. Spaces count too.",inp:"",slip:{"bad": "out prn tsz word", "says": "Line 2: This line has 4 words. Every line has exactly 3: who, the root, and what. Text with spaces goes in quotes, and & joins values into one word: add&1&2.", "why": "Four words. Join tsz and the text with &."},ask:"Count the letters in banana.",answer:"word is \"banana\"\nout prn tsz&word",answerSee:"6",cpp:"std::cout << static_cast<int>(word.size()) << std::endl;"},
{name:"Shout It Block",short:"prn",chapter:"English++ Book Ch. 9 · Text",icon:"i-link",verb:"join",line: "out prn tuc&word",explain:"Turn a word into big letters. tuc gives the text in uppercase, big letters. A common slip is out prn tlc&word: tlc makes small letters. tuc makes big ones.",say:"",category:"text",goal:"Turn a word into big letters.",prog:"word is \"hello\"\nout prn tuc&word",see:"HELLO",learned:"tuc gives the text in uppercase, big letters.",inp:"",slip:{"bad": "out prn tlc&word", "says": "", "why": "tlc makes small letters. tuc makes big ones."},ask:"Shout the word yes.",answer:"word is \"yes\"\nout prn tuc&word",answerSee:"YES",cpp:""},
{name:"Whisper It Block",short:"prn",chapter:"English++ Book Ch. 9 · Text",icon:"i-link",verb:"join",line: "out prn tlc&word",explain:"Turn a word into small letters. tlc gives the text in lowercase, small letters. A common slip is out prn tlc&HELLO: No quotes, so it looks for a thing called HELLO.",say:"",category:"text",goal:"Turn a word into small letters.",prog:"word is \"HELLO\"\nout prn tlc&word",see:"hello",learned:"tlc gives the text in lowercase, small letters.",inp:"",slip:{"bad": "out prn tlc&HELLO", "says": "Line 2: I don't know HELLO yet. Make it first, like HELLO is 0.", "why": "No quotes, so it looks for a thing called HELLO."},ask:"Whisper the word STOP.",answer:"word is \"STOP\"\nout prn tlc&word",answerSee:"stop",cpp:""},
{name:"Has It Inside Block",short:"prn",chapter:"English++ Book Ch. 9 · Text",icon:"i-link",verb:"join",line: "out prn ths&t&\"lo\"",explain:"Ask if one text is inside another. ths answers yes when the second text is found inside the first. The C++ is std::cout << ((t.find(\"lo\") != std::string::npos) ? \"yes\" : \"nay\") << std::endl; A common slip is out prn ths&\"lo\"&t: The order is the big text first, then what to look for.",say:"",category:"text",goal:"Ask if one text is inside another.",prog:"t is \"hello\"\nout prn ths&t&\"lo\"",see:"yes",learned:"ths answers yes when the second text is found inside the first.",inp:"",slip:{"bad": "out prn ths&\"lo\"&t", "says": "", "why": "The order is the big text first, then what to look for."},ask:"Ask if hello has the letters he.",answer:"t is \"hello\"\nout prn ths&t&\"he\"",answerSee:"yes",cpp:"std::cout << ((t.find(\"lo\") != std::string::npos) ? \"yes\" : \"nay\") << std::endl;"},
{name:"Swap Words Block",short:"prn",chapter:"English++ Book Ch. 9 · Text",icon:"i-link",verb:"join",line: "out prn trp&t&\"cat\"&\"dog\"",explain:"Swap every cat for dog. trp gives a copy with every old part replaced by the new part. A common slip is out prn trp&t&\"cat\": trp needs three values: the text, the old part and the new part.",say:"",category:"text",goal:"Swap every cat for dog.",prog:"t is \"my cat\"\nout prn trp&t&\"cat\"&\"dog\"",see:"my dog",learned:"trp gives a copy with every old part replaced by the new part.",inp:"",slip:{"bad": "out prn trp&t&\"cat\"", "says": "Line 2: trp (replaced) takes 3 values: trp&s&\"a\"&\"b\".", "why": "trp needs three values: the text, the old part and the new part."},ask:"Swap my for your.",answer:"t is \"my cat\"\nout prn trp&t&\"my\"&\"your\"",answerSee:"your cat",cpp:""},
{name:"Cut a Part Block",short:"prn",chapter:"English++ Book Ch. 9 · Text",icon:"i-link",verb:"join",line: "out prn tcu&t&0&5",explain:"Cut the first 5 letters out of a text. tcu gives a part: where to start, then how many letters. The first letter is at 0. The C++ is std::cout << t.substr(0, 5) << std::endl; A common slip is out prn tcu&t&1&5: Counting starts at 0. Starting at 1 skips the H.",say:"",category:"text",goal:"Cut the first 5 letters out of a text.",prog:"t is \"Hello World\"\nout prn tcu&t&0&5",see:"Hello",learned:"tcu gives a part: where to start, then how many letters. The first letter is at 0.",inp:"",slip:{"bad": "out prn tcu&t&1&5", "says": "", "why": "Counting starts at 0. Starting at 1 skips the H."},ask:"Cut World out of it.",answer:"t is \"Hello World\"\nout prn tcu&t&6&5",answerSee:"World",cpp:"std::cout << t.substr(0, 5) << std::endl;"},
{name:"Number Into Text Block",short:"is",chapter:"English++ Book Ch. 9 · Text",icon:"i-link",verb:"join",line: "line is \"n is \"+txt&n",explain:"Put a number into a sentence with +. txt turns a number into text, so + can join it. The C++ is std::string line = std::string(\"n is \") + epp::ToText(n); A common slip is line is \"n is \"+n: A number can't be joined to text with +. Turn it into text first with txt.",say:"",category:"text",goal:"Put a number into a sentence with +.",prog:"n is 7\nline is \"n is \"+txt&n\nout prn line",see:"n is 7",learned:"txt turns a number into text, so + can join it.",inp:"",slip:{"bad": "line is \"n is \"+n", "says": "Line 2: I can't add text and a whole number. Turn the number into text first: \"a\"+txt&x.", "why": "A number can't be joined to text with +. Turn it into text first with txt."},ask:"Make the line say age is 9.",answer:"age is 9\nline is \"age is \"+txt&age\nout prn line",answerSee:"age is 9",cpp:"std::string line = std::string(\"n is \") + epp::ToText(n);"},
{name:"Text Into Number Block",short:"is",chapter:"English++ Book Ch. 9 · Text",icon:"i-link",verb:"join",line: "n is tnm&\"42\"",explain:"Turn the text 42 into a real number. tnm reads the number in a text, so you can do math with it. A common slip is n is \"42\": Then n is text, and n+1 is not math.",say:"",category:"text",goal:"Turn the text 42 into a real number.",prog:"n is tnm&\"42\"\nout prn n+1",see:"43",learned:"tnm reads the number in a text, so you can do math with it.",inp:"",slip:{"bad": "n is \"42\"", "says": "", "why": "Then n is text, and n+1 is not math."},ask:"Turn 99 into a number and add 1.",answer:"n is tnm&\"99\"\nout prn n+1",answerSee:"100",cpp:""},
{name:"One Letter Block",short:"prn",chapter:"English++ Book Ch. 9 · Text",icon:"i-link",verb:"join",line: "out prn word@0",explain:"Get the first letter of a word. @ and a position gets one letter. The first letter is at 0. The C++ is std::cout << word[0] << std::endl; A common slip is out prn word@1: Positions start at 0, so @1 is the second letter.",say:"",category:"text",goal:"Get the first letter of a word.",prog:"word is \"cat\"\nout prn word@0",see:"c",learned:"@ and a position gets one letter. The first letter is at 0.",inp:"",slip:{"bad": "out prn word@1", "says": "", "why": "Positions start at 0, so @1 is the second letter."},ask:"Get the last letter of cat.",answer:"word is \"cat\"\nout prn word@2",answerSee:"t",cpp:"std::cout << word[0] << std::endl;"},
{name:"Is It Bigger Block",short:"prn",chapter:"English++ Book Ch. 10 · Yes, No and Tests",icon:"i-toggle",verb:"test",line: "out prn 5>3",explain:"Ask if 5 is bigger than 3. > asks: is the left one bigger? The answer is yes or nay. A common slip is out prn 5 > 3: Spaces make five words. Write 5>3.",say:"",category:"tests-choices",goal:"Ask if 5 is bigger than 3.",prog:"out prn 5>3",see:"yes",learned:"> asks: is the left one bigger? The answer is yes or nay.",inp:"",slip:{"bad": "out prn 5 > 3", "says": "Line 1: This line has 5 words. Every line has exactly 3: who, the root, and what. Write math with no spaces: x is a+b.", "why": "Spaces make five words. Write 5>3."},ask:"Ask if 2 is bigger than 9.",answer:"out prn 2>9",answerSee:"nay",cpp:""},
{name:"Is It the Same Block",short:"prn",chapter:"English++ Book Ch. 10 · Yes, No and Tests",icon:"i-toggle",verb:"test",line: "out prn age==8",explain:"Ask if age is 8. == asks: are they the same? The C++ is std::cout << ((age == 8) ? \"yes\" : \"nay\") << std::endl; A common slip is out prn age == 8: Spaces make five words. Write age==8.",say:"",category:"tests-choices",goal:"Ask if age is 8.",prog:"age is 8\nout prn age==8",see:"yes",learned:"== asks: are they the same?",inp:"",slip:{"bad": "out prn age == 8", "says": "Line 2: This line has 5 words. Every line has exactly 3: who, the root, and what. Text with spaces goes in quotes, and & joins values into one word: add&1&2.", "why": "Spaces make five words. Write age==8."},ask:"Ask if age is 10.",answer:"age is 8\nout prn age==10",answerSee:"nay",cpp:"std::cout << ((age == 8) ? \"yes\" : \"nay\") << std::endl;"},
{name:"Not the Same Block",short:"prn",chapter:"English++ Book Ch. 10 · Yes, No and Tests",icon:"i-toggle",verb:"test",line: "out prn pet!=\"dog\"",explain:"Ask if pet is not dog. != asks: are they different? A common slip is out prn pet<>\"dog\": <> is not used. Write != for not the same.",say:"",category:"tests-choices",goal:"Ask if pet is not dog.",prog:"pet is \"cat\"\nout prn pet!=\"dog\"",see:"yes",learned:"!= asks: are they different?",inp:"",slip:{"bad": "out prn pet<>\"dog\"", "says": "Line 2: I don't know what > is doing in pet<>\"dog\".", "why": "<> is not used. Write != for not the same."},ask:"Ask if pet is not cat.",answer:"pet is \"cat\"\nout prn pet!=\"cat\"",answerSee:"nay",cpp:""},
{name:"Keep a Test Block",short:"is",chapter:"English++ Book Ch. 10 · Yes, No and Tests",icon:"i-toggle",verb:"test",line: "big is n>10",explain:"Keep the answer to a test in a name. A test gives yes or nay, so you can keep it like any value. A common slip is big is n > 10: Spaces make five words. Write n>10.",say:"",category:"tests-choices",goal:"Keep the answer to a test in a name.",prog:"n is 12\nbig is n>10\nout prn big",see:"yes",learned:"A test gives yes or nay, so you can keep it like any value.",inp:"",slip:{"bad": "big is n > 10", "says": "Line 2: This line has 5 words. Every line has exactly 3: who, the root, and what. Write math with no spaces: x is a+b.", "why": "Spaces make five words. Write n>10."},ask:"Keep whether n is less than 5.",answer:"n is 12\nsmall is n<5\nout prn small",answerSee:"nay",cpp:""},
{name:"Both True Block",short:"prn",chapter:"English++ Book Ch. 10 · Yes, No and Tests",icon:"i-toggle",verb:"test",line: "out prn a>1&&b>1",explain:"Ask if both a and b are more than 1. && means and: both sides must be yes. A common slip is out prn a>1 and b>1: That is six words. Write && with no spaces.",say:"",category:"tests-choices",goal:"Ask if both a and b are more than 1.",prog:"a is 5\nb is 0\nout prn a>1&&b>1",see:"nay",learned:"&& means and: both sides must be yes.",inp:"",slip:{"bad": "out prn a>1 and b>1", "says": "Line 3: This line has 5 words. Every line has exactly 3: who, the root, and what. Text with spaces goes in quotes, and & joins values into one word: add&1&2.", "why": "That is six words. Write && with no spaces."},ask:"Set b to 4. What prints now?",answer:"a is 5\nb is 4\nout prn a>1&&b>1",answerSee:"yes",cpp:""},
{name:"Either One Block",short:"prn",chapter:"English++ Book Ch. 10 · Yes, No and Tests",icon:"i-toggle",verb:"test",line: "out prn a>9||b>9",explain:"Ask if a or b is more than 9. || means or: one yes is enough. A common slip is out prn a>9|b>9: One | is a bit math mark. Write || for or.",say:"",category:"tests-choices",goal:"Ask if a or b is more than 9.",prog:"a is 5\nb is 12\nout prn a>9||b>9",see:"yes",learned:"|| means or: one yes is enough.",inp:"",slip:{"bad": "out prn a>9|b>9", "says": "Line 3: I don't know what | is doing in a>9|b>9. Or is ||, and for bits use aor.", "why": "One | is a bit math mark. Write || for or."},ask:"Set b to 3. What prints now?",answer:"a is 5\nb is 3\nout prn a>9||b>9",answerSee:"nay",cpp:""},
{name:"Flip It Block",short:"prn",chapter:"English++ Book Ch. 10 · Yes, No and Tests",icon:"i-toggle",verb:"test",line: "out prn !ready",explain:"Turn yes into nay. ! flips a yes-or-no: yes becomes nay, nay becomes yes. A common slip is out prn not ready: Four words. Put ! right before the name.",say:"",category:"tests-choices",goal:"Turn yes into nay.",prog:"ready is yes\nout prn !ready",see:"nay",learned:"! flips a yes-or-no: yes becomes nay, nay becomes yes.",inp:"",slip:{"bad": "out prn not ready", "says": "Line 2: This line has 4 words. Every line has exactly 3: who, the root, and what. Text with spaces goes in quotes, and & joins values into one word: add&1&2.", "why": "Four words. Put ! right before the name."},ask:"Flip nay.",answer:"ready is nay\nout prn !ready",answerSee:"yes",cpp:""},
{name:"If Bigger Block",short:"igt",chapter:"English++ Book Ch. 11 · If and Otherwise",icon:"i-toggle",verb:"test",line: "age igt 6",explain:"Do something only when age is more than 6. igt means if greater than. The lines under it move in two spaces. A common slip is age igt6: The value is its own word. Put a space: age igt 6.",say:"",category:"tests-choices",goal:"Do something only when age is more than 6.",prog:"age is 8\nage igt 6\n  out prn \"big kid\"",see:"big kid",learned:"igt means if greater than. The lines under it move in two spaces.",inp:"",slip:{"bad": "age igt6", "says": "Line 2: This line has 2 words. Every line has exactly 3: who, the root, and what. If there is nothing to say in a spot, fill it with now, like now ebk now.", "why": "The value is its own word. Put a space: age igt 6."},ask:"Print tall when height is more than 150.",answer:"height is 160\nheight igt 150\n  out prn \"tall\"",answerSee:"tall",cpp:""},
{name:"If Smaller Block",short:"ilt",chapter:"English++ Book Ch. 11 · If and Otherwise",icon:"i-toggle",verb:"test",line: "lives ilt 1",explain:"Say game over when there are no lives left. ilt means if less than. A common slip is lives ilt 1: The print is not moved in, so it is not part of the if.",say:"",category:"tests-choices",goal:"Say game over when there are no lives left.",prog:"lives is 0\nlives ilt 1\n  out prn \"game over\"",see:"game over",learned:"ilt means if less than.",inp:"",slip:{"bad": "lives ilt 1\nout prn \"game over\"", "says": "", "why": "The print is not moved in, so it is not part of the if."},ask:"Print cold when temp is less than 10.",answer:"temp is 4\ntemp ilt 10\n  out prn \"cold\"",answerSee:"cold",cpp:""},
{name:"If the Same Block",short:"ieq",chapter:"English++ Book Ch. 11 · If and Otherwise",icon:"i-toggle",verb:"test",line: "name ieq \"Ada\"",explain:"Say hi only to Ada. ieq means if equal. The C++ is if (name == \"Ada\") { A common slip is name ieq Ada: No quotes, so it looks for a thing called Ada.",say:"",category:"tests-choices",goal:"Say hi only to Ada.",prog:"name is \"Ada\"\nname ieq \"Ada\"\n  out prn \"Hi, Ada!\"",see:"Hi, Ada!",learned:"ieq means if equal.",inp:"",slip:{"bad": "name ieq Ada", "says": "Line 2: I don't know Ada yet. Make it first, like Ada is 0.", "why": "No quotes, so it looks for a thing called Ada."},ask:"Print winner when score is 100.",answer:"score is 100\nscore ieq 100\n  out prn \"winner\"",answerSee:"winner",cpp:"if (name == \"Ada\") {"},
{name:"If Not the Same Block",short:"ine",chapter:"English++ Book Ch. 11 · If and Otherwise",icon:"i-toggle",verb:"test",line: "guess ine 7",explain:"Say try again when the guess is wrong. ine means if not equal. A common slip is guess ieq 7: ieq runs when they are the same. ine runs when they are different.",say:"",category:"tests-choices",goal:"Say try again when the guess is wrong.",prog:"guess is 3\nguess ine 7\n  out prn \"try again\"",see:"try again",learned:"ine means if not equal.",inp:"",slip:{"bad": "guess ieq 7", "says": "", "why": "ieq runs when they are the same. ine runs when they are different."},ask:"Print wrong door when door is not 2.",answer:"door is 1\ndoor ine 2\n  out prn \"wrong door\"",answerSee:"wrong door",cpp:""},
{name:"If At Least Block",short:"ige",chapter:"English++ Book Ch. 11 · If and Otherwise",icon:"i-toggle",verb:"test",line: "age ige 13",explain:"Let in anyone 13 or older. ige means if greater or equal, so 13 counts. A common slip is age igt 13: igt skips 13 itself. ige lets 13 in.",say:"",category:"tests-choices",goal:"Let in anyone 13 or older.",prog:"age is 13\nage ige 13\n  out prn \"come in\"",see:"come in",learned:"ige means if greater or equal, so 13 counts.",inp:"",slip:{"bad": "age igt 13", "says": "", "why": "igt skips 13 itself. ige lets 13 in."},ask:"Print you can drive when age is 16 or more.",answer:"age is 16\nage ige 16\n  out prn \"you can drive\"",answerSee:"you can drive",cpp:""},
{name:"If At Most Block",short:"ile",chapter:"English++ Book Ch. 11 · If and Otherwise",icon:"i-toggle",verb:"test",line: "bag ile 5",explain:"Say ok when the bag holds 5 things or fewer. ile means if less or equal. A common slip is bag ilt 5: ilt skips 5 itself. ile lets 5 count.",say:"",category:"tests-choices",goal:"Say ok when the bag holds 5 things or fewer.",prog:"bag is 5\nbag ile 5\n  out prn \"ok\"",see:"ok",learned:"ile means if less or equal.",inp:"",slip:{"bad": "bag ilt 5", "says": "", "why": "ilt skips 5 itself. ile lets 5 count."},ask:"Print fits when size is 10 or less.",answer:"size is 9\nsize ile 10\n  out prn \"fits\"",answerSee:"fits",cpp:""},
{name:"Otherwise Block",short:"oth",chapter:"English++ Book Ch. 11 · If and Otherwise",icon:"i-toggle",verb:"test",line: "now oth now",explain:"Do one thing, or else do another. oth runs when the test above it said nay. The C++ is } else { A common slip is now oth: Two words. Fill the empty spot with now.",say:"",category:"tests-choices",goal:"Do one thing, or else do another.",prog:"age is 4\nage igt 6\n  out prn \"big kid\"\nnow oth now\n  out prn \"small kid\"",see:"small kid",learned:"oth runs when the test above it said nay.",inp:"",slip:{"bad": "now oth", "says": "Line 4: This line has 2 words. Every line has exactly 3: who, the root, and what. If there is nothing to say in a spot, fill it with now, like now ebk now.", "why": "Two words. Fill the empty spot with now."},ask:"Set age to 9. What prints?",answer:"age is 9\nage igt 6\n  out prn \"big kid\"\nnow oth now\n  out prn \"small kid\"",answerSee:"big kid",cpp:"} else {"},
{name:"Otherwise If Smaller Block",short:"olt",chapter:"English++ Book Ch. 11 · If and Otherwise",icon:"i-toggle",verb:"test",line: "score olt 50",explain:"Check a second test when the first one said nay. olt means otherwise, if less than. It only checks when the test above said nay. A common slip is score ilt 50: ilt starts a new if that always checks. olt joins the one above.",say:"",category:"tests-choices",goal:"Check a second test when the first one said nay.",prog:"score is 30\nscore igt 80\n  out prn \"great\"\nscore olt 50\n  out prn \"keep trying\"",see:"keep trying",learned:"olt means otherwise, if less than. It only checks when the test above said nay.",inp:"",slip:{"bad": "score ilt 50", "says": "", "why": "ilt starts a new if that always checks. olt joins the one above."},ask:"Set score to 90. What prints?",answer:"score is 90\nscore igt 80\n  out prn \"great\"\nscore olt 50\n  out prn \"keep trying\"",answerSee:"great",cpp:""},
{name:"Otherwise If Same Block",short:"oeq",chapter:"English++ Book Ch. 11 · If and Otherwise",icon:"i-toggle",verb:"test",line: "n oeq 2",explain:"Check for 1, otherwise for 2. oeq means otherwise, if equal. A common slip is n oeq 2: The print is not moved in, so it runs every time.",say:"",category:"tests-choices",goal:"Check for 1, otherwise for 2.",prog:"n is 2\nn ieq 1\n  out prn \"one\"\nn oeq 2\n  out prn \"two\"",see:"two",learned:"oeq means otherwise, if equal.",inp:"",slip:{"bad": "n oeq 2\nout prn \"two\"", "says": "", "why": "The print is not moved in, so it runs every time."},ask:"Add a check for 3 with oeq.",answer:"n is 3\nn ieq 1\n  out prn \"one\"\nn oeq 2\n  out prn \"two\"\nn oeq 3\n  out prn \"three\"",answerSee:"three",cpp:""},
{name:"Otherwise If Bigger Block",short:"ogt",chapter:"English++ Book Ch. 11 · If and Otherwise",icon:"i-toggle",verb:"test",line: "temp ogt 25",explain:"Say cold, hot, or nice. ogt means otherwise, if greater than. oth catches the rest. A common slip is temp ogt 25 30: Five words. Each line has exactly three.",say:"",category:"tests-choices",goal:"Say cold, hot, or nice.",prog:"temp is 30\ntemp ilt 10\n  out prn \"cold\"\ntemp ogt 25\n  out prn \"hot\"\nnow oth now\n  out prn \"nice\"",see:"hot",learned:"ogt means otherwise, if greater than. oth catches the rest.",inp:"",slip:{"bad": "temp ogt 25 30", "says": "Line 4: This line has 4 words. Every line has exactly 3: who, the root, and what. Text with spaces goes in quotes, and & joins values into one word: add&1&2.", "why": "Five words. Each line has exactly three."},ask:"Set temp to 18. What prints?",answer:"temp is 18\ntemp ilt 10\n  out prn \"cold\"\ntemp ogt 25\n  out prn \"hot\"\nnow oth now\n  out prn \"nice\"",answerSee:"nice",cpp:""},
{name:"Pick One of Two Block",short:"is",chapter:"English++ Book Ch. 11 · If and Otherwise",icon:"i-toggle",verb:"test",line: "size is iff&n>3&\"big\"&\"small\"",explain:"Pick one of two values with a test, on one line. iff gives the first value when the test is yes, and the second when it is nay. A common slip is size is iff&n>3&\"big\": iff needs a test and two values.",say:"",category:"tests-choices",goal:"Pick one of two values with a test, on one line.",prog:"n is 5\nsize is iff&n>3&\"big\"&\"small\"\nout prn size",see:"big",learned:"iff gives the first value when the test is yes, and the second when it is nay.",inp:"",slip:{"bad": "size is iff&n>3&\"big\"", "says": "Line 2: iff (if, as a value) takes 3 values: iff&a>b&a&b.", "why": "iff needs a test and two values."},ask:"Set n to 1. What prints?",answer:"n is 1\nsize is iff&n>3&\"big\"&\"small\"\nout prn size",answerSee:"small",cpp:""},
{name:"Switch on a Number Block",short:"bsw",chapter:"English++ Book Ch. 11 · If and Otherwise",icon:"i-toggle",verb:"test",line: "day bsw now",explain:"Pick what to do from a number, with cases. bsw looks at day and jumps to the case that matches. The C++ is switch (day) { A common slip is day bsw: Two words. Fill the last spot with now.",say:"",category:"tests-choices",goal:"Pick what to do from a number, with cases.",prog:"day is 6\nday bsw now\n  now bcs 6&7\n    out prn \"weekend\"\n  now bdf now\n    out prn \"school day\"",see:"weekend",learned:"bsw looks at day and jumps to the case that matches.",inp:"",slip:{"bad": "day bsw", "says": "Line 2: This line has 2 words. Every line has exactly 3: who, the root, and what. If there is nothing to say in a spot, fill it with now, like now ebk now.", "why": "Two words. Fill the last spot with now."},ask:"Set day to 2. What prints?",answer:"day is 2\nday bsw now\n  now bcs 6&7\n    out prn \"weekend\"\n  now bdf now\n    out prn \"school day\"",answerSee:"school day",cpp:"switch (day) {"},
{name:"One Case Block",short:"bcs",chapter:"English++ Book Ch. 11 · If and Otherwise",icon:"i-toggle",verb:"test",line: "now bcs 1",explain:"Run lines when the number is 1. bcs marks the lines for one value. It sits inside a bsw. The C++ is case 1: { A common slip is now bcs 1,2: English++ has no commas. Join values with &: 1&2.",say:"",category:"tests-choices",goal:"Run lines when the number is 1.",prog:"n is 1\nn bsw now\n  now bcs 1\n    out prn \"one\"\n  now bcs 2\n    out prn \"two\"",see:"one",learned:"bcs marks the lines for one value. It sits inside a bsw.",inp:"",slip:{"bad": "now bcs 1,2", "says": "Line 3: English++ has no commas. Use & between values: add&1&2.", "why": "English++ has no commas. Join values with &: 1&2."},ask:"Set n to 2. What prints?",answer:"n is 2\nn bsw now\n  now bcs 1\n    out prn \"one\"\n  now bcs 2\n    out prn \"two\"",answerSee:"two",cpp:"case 1: {"},
{name:"No Case Matched Block",short:"bdf",chapter:"English++ Book Ch. 11 · If and Otherwise",icon:"i-toggle",verb:"test",line: "now bdf now",explain:"Run lines when no case matches. bdf is the fall-back. It runs when no bcs matched. The C++ is default: { A common slip is now bdf: Two words. Fill the empty spot with now.",say:"",category:"tests-choices",goal:"Run lines when no case matches.",prog:"n is 9\nn bsw now\n  now bcs 1\n    out prn \"one\"\n  now bdf now\n    out prn \"something else\"",see:"something else",learned:"bdf is the fall-back. It runs when no bcs matched.",inp:"",slip:{"bad": "now bdf", "says": "Line 5: This line has 2 words. Every line has exactly 3: who, the root, and what. If there is nothing to say in a spot, fill it with now, like now ebk now.", "why": "Two words. Fill the empty spot with now."},ask:"Set n to 1. What prints?",answer:"n is 1\nn bsw now\n  now bcs 1\n    out prn \"one\"\n  now bdf now\n    out prn \"something else\"",answerSee:"one",cpp:"default: {"},
{name:"Count Up Block",short:"flt",chapter:"English++ Book Ch. 12 · Loops",icon:"i-repeat",verb:"count",line: "i flt 3",explain:"Count 0, 1, 2. flt counts from 0 while the count is less than 3. It never reaches 3. The C++ is for (int i = 0; i < 3; ++i) { A common slip is i flt 3: The print is not moved in, so it is not part of the loop.",say:"",category:"loops",goal:"Count 0, 1, 2.",prog:"i flt 3\n  out prn i",see:"0\n1\n2",learned:"flt counts from 0 while the count is less than 3. It never reaches 3.",inp:"",slip:{"bad": "i flt 3\nout prn i", "says": "", "why": "The print is not moved in, so it is not part of the loop."},ask:"Count 0 up to 4.",answer:"i flt 5\n  out prn i",answerSee:"0\n1\n2\n3\n4",cpp:"for (int i = 0; i < 3; ++i) {"},
{name:"Count Up To Block",short:"fle",chapter:"English++ Book Ch. 12 · Loops",icon:"i-repeat",verb:"count",line: "k fle 3",explain:"Count 0, 1, 2, 3, with 3 counted too. fle counts from 0 up to and with the last number. The C++ is for (; k <= 3; ++k) { A common slip is k flt 3: flt stops before 3. fle counts 3 too.",say:"",category:"loops",goal:"Count 0, 1, 2, 3, with 3 counted too.",prog:"k fle 3\n  out prn k",see:"0\n1\n2\n3",learned:"fle counts from 0 up to and with the last number.",inp:"",slip:{"bad": "k flt 3", "says": "", "why": "flt stops before 3. fle counts 3 too."},ask:"Count 0 up to and with 5.",answer:"k fle 5\n  out prn k",answerSee:"0\n1\n2\n3\n4\n5",cpp:"for (; k <= 3; ++k) {"},
{name:"Say It Five Times Block",short:"flt",chapter:"English++ Book Ch. 12 · Loops",icon:"i-repeat",verb:"count",line: "n flt 5",explain:"Say hip hip hooray five times. A loop runs the lines under it again and again. A common slip is n flt five: Write the number with digits: 5.",say:"",category:"loops",goal:"Say hip hip hooray five times.",prog:"n flt 5\n  out prn \"hooray!\"",see:"hooray!\nhooray!\nhooray!\nhooray!\nhooray!",learned:"A loop runs the lines under it again and again.",inp:"",slip:{"bad": "n flt five", "says": "Line 1: I don't know five yet. Make it first, like five is 0.", "why": "Write the number with digits: 5."},ask:"Say it 3 times.",answer:"n flt 3\n  out prn \"hooray!\"",answerSee:"hooray!\nhooray!\nhooray!",cpp:""},
{name:"Count Down Block",short:"fgt",chapter:"English++ Book Ch. 12 · Loops",icon:"i-repeat",verb:"count",line: "t fgt 0",explain:"Count down 3, 2, 1 for a rocket. fgt counts down by one while the count is more than 0. Make the count first. A common slip is t fgt 0: Without t is 3 above it, t has no start. Make t first.",say:"",category:"loops",goal:"Count down 3, 2, 1 for a rocket.",prog:"t is 3\nt fgt 0\n  out prn t\nout prn \"Liftoff!\"",see:"3\n2\n1\nLiftoff!",learned:"fgt counts down by one while the count is more than 0. Make the count first.",inp:"",slip:{"bad": "t fgt 0\n  out prn t", "says": "", "why": "Without t is 3 above it, t has no start. Make t first."},ask:"Count down from 5.",answer:"t is 5\nt fgt 0\n  out prn t\nout prn \"Liftoff!\"",answerSee:"5\n4\n3\n2\n1\nLiftoff!",cpp:""},
{name:"Count Down To Block",short:"fge",chapter:"English++ Book Ch. 12 · Loops",icon:"i-repeat",verb:"count",line: "t fge 0",explain:"Count down 3, 2, 1, 0, with 0 counted too. fge counts down and includes the last number. A common slip is t fgt 0: fgt stops before 0. fge counts 0 too.",say:"",category:"loops",goal:"Count down 3, 2, 1, 0, with 0 counted too.",prog:"t is 3\nt fge 0\n  out prn t",see:"3\n2\n1\n0",learned:"fge counts down and includes the last number.",inp:"",slip:{"bad": "t fgt 0", "says": "", "why": "fgt stops before 0. fge counts 0 too."},ask:"Count down from 2 to 0.",answer:"t is 2\nt fge 0\n  out prn t",answerSee:"2\n1\n0",cpp:""},
{name:"Each Item Block",short:"fea",chapter:"English++ Book Ch. 12 · Loops",icon:"i-repeat",verb:"count",line: "s fea scores",explain:"Visit each item in a list. fea walks the list one item at a time. s is the item each time. The C++ is for (auto& s : scores) { A common slip is scores fea s: The item name comes first, the list last.",say:"",category:"loops",goal:"Visit each item in a list.",prog:"scores is 90&72&85\ns fea scores\n  out prn s",see:"90\n72\n85",learned:"fea walks the list one item at a time. s is the item each time.",inp:"",slip:{"bad": "scores fea s", "says": "Line 2: I don't know s yet. Make it first, like s is 0.", "why": "The item name comes first, the list last."},ask:"Print each pet in cat&dog&fish.",answer:"pets is \"cat\"&\"dog\"&\"fish\"\np fea pets\n  out prn p",answerSee:"cat\ndog\nfish",cpp:"for (auto& s : scores) {"},
{name:"Each Letter Block",short:"fea",chapter:"English++ Book Ch. 12 · Loops",icon:"i-repeat",verb:"count",line: "c fea \"abc\"",explain:"Visit each letter in a text. fea also walks through text, one letter at a time. A common slip is c fea abc: No quotes, so it looks for a thing called abc.",say:"",category:"loops",goal:"Visit each letter in a text.",prog:"c fea \"abc\"\n  out prn c",see:"a\nb\nc",learned:"fea also walks through text, one letter at a time.",inp:"",slip:{"bad": "c fea abc", "says": "Line 1: I don't know abc yet. Make it first, like abc is 0.", "why": "No quotes, so it looks for a thing called abc."},ask:"Print each letter of hi.",answer:"c fea \"hi\"\n  out prn c",answerSee:"h\ni",cpp:""},
{name:"Add Up a List Block",short:"add",chapter:"English++ Book Ch. 12 · Loops",icon:"i-repeat",verb:"count",line: "total add s",explain:"Add every score into total. Start total at 0, then add each item to it inside the loop. A common slip is total is s: is swaps total each time, so only the last item is kept. add keeps adding.",say:"",category:"loops",goal:"Add every score into total.",prog:"scores is 2&3&5\ntotal is 0\ns fea scores\n  total add s\nout prn total",see:"10",learned:"Start total at 0, then add each item to it inside the loop.",inp:"",slip:{"bad": "total is s", "says": "", "why": "is swaps total each time, so only the last item is kept. add keeps adding."},ask:"Add up 10&20&30.",answer:"scores is 10&20&30\ntotal is 0\ns fea scores\n  total add s\nout prn total",answerSee:"60",cpp:""},
{name:"While Less Block",short:"wlt",chapter:"English++ Book Ch. 12 · Loops",icon:"i-repeat",verb:"count",line: "n wlt 100",explain:"Keep doubling n while it is less than 100. wlt repeats while the test stays yes. Something inside must change, or it never stops. The C++ is while (n < 100) { A common slip is n wlt 100: n never changes, so the loop never stops.",say:"",category:"loops",goal:"Keep doubling n while it is less than 100.",prog:"n is 1\nn wlt 100\n  n aml 2\nout prn n",see:"128",learned:"wlt repeats while the test stays yes. Something inside must change, or it never stops.",inp:"",slip:{"bad": "n wlt 100\n  out prn n", "says": "", "why": "n never changes, so the loop never stops."},ask:"Keep tripling while n is less than 50.",answer:"n is 1\nn wlt 50\n  n aml 3\nout prn n",answerSee:"81",cpp:"while (n < 100) {"},
{name:"While Bigger Block",short:"wgt",chapter:"English++ Book Ch. 12 · Loops",icon:"i-repeat",verb:"count",line: "d wgt 2",explain:"Keep halving d while it is more than 2. wgt repeats while the left one is bigger. The C++ is while (d > 2) { A common slip is d wgt 2: d only grows, so it is always more than 2. The loop never stops.",say:"",category:"loops",goal:"Keep halving d while it is more than 2.",prog:"d is 40\nd wgt 2\n  d adv 2\n  out prn d",see:"20\n10\n5\n2",learned:"wgt repeats while the left one is bigger.",inp:"",slip:{"bad": "d wgt 2\n  d add 2", "says": "", "why": "d only grows, so it is always more than 2. The loop never stops."},ask:"Start d at 100.",answer:"d is 100\nd wgt 2\n  d adv 2\n  out prn d",answerSee:"50\n25\n12\n6\n3\n1",cpp:"while (d > 2) {"},
{name:"Forever Loop Block",short:"wfv",chapter:"English++ Book Ch. 12 · Loops",icon:"i-repeat",verb:"count",line: "now wfv now",explain:"Loop forever, and stop with a break. wfv loops forever. Use ebk inside to get out. The C++ is while (true) { A common slip is now wfv now: Nothing stops it, so it runs forever. Add a break.",say:"",category:"loops",goal:"Loop forever, and stop with a break.",prog:"n is 0\nnow wfv now\n  n add 1\n  n ieq 3\n    now ebk now\nout prn n",see:"3",learned:"wfv loops forever. Use ebk inside to get out.",inp:"",slip:{"bad": "now wfv now\n  n add 1", "says": "", "why": "Nothing stops it, so it runs forever. Add a break."},ask:"Stop at 5 instead.",answer:"n is 0\nnow wfv now\n  n add 1\n  n ieq 5\n    now ebk now\nout prn n",answerSee:"5",cpp:"while (true) {"},
{name:"Break Out Block",short:"ebk",chapter:"English++ Book Ch. 12 · Loops",icon:"i-repeat",verb:"count",line: "now ebk n==3",explain:"Leave the loop when n is 3. ebk with a test leaves the loop the moment the test is yes. The C++ is if (n == 3) break; A common slip is now ebk n == 3: Spaces make five words. Write n==3.",say:"",category:"loops",goal:"Leave the loop when n is 3.",prog:"n flt 10\n  now ebk n==3\n  out prn n",see:"0\n1\n2",learned:"ebk with a test leaves the loop the moment the test is yes.",inp:"",slip:{"bad": "now ebk n == 3", "says": "Line 2: This line has 5 words. Every line has exactly 3: who, the root, and what. Text with spaces goes in quotes, and & joins values into one word: add&1&2.", "why": "Spaces make five words. Write n==3."},ask:"Leave when n is 5.",answer:"n flt 10\n  now ebk n==5\n  out prn n",answerSee:"0\n1\n2\n3\n4",cpp:"if (n == 3) break;"},
{name:"Skip a Turn Block",short:"enx",chapter:"English++ Book Ch. 12 · Loops",icon:"i-repeat",verb:"count",line: "i enx i==1",explain:"Skip number 1 and keep going. enx skips the rest of this turn and goes on to the next one. The C++ is if (i == 1) continue; A common slip is i ebk i==1: ebk leaves the whole loop. enx only skips one turn.",say:"",category:"loops",goal:"Skip number 1 and keep going.",prog:"i flt 4\n  i enx i==1\n  out prn i",see:"0\n2\n3",learned:"enx skips the rest of this turn and goes on to the next one.",inp:"",slip:{"bad": "i ebk i==1", "says": "", "why": "ebk leaves the whole loop. enx only skips one turn."},ask:"Skip number 2.",answer:"i flt 4\n  i enx i==2\n  out prn i",answerSee:"0\n1\n3",cpp:"if (i == 1) continue;"},
{name:"Do First Block",short:"bdo",chapter:"English++ Book Ch. 12 · Loops",icon:"i-repeat",verb:"count",line: "now bdo now",explain:"Run the lines once first, then test. bdo runs its lines, then the line under it decides if it goes again. The C++ is do { A common slip is now bdo now: The until line goes after the block, not inside it.",say:"",category:"loops",goal:"Run the lines once first, then test.",prog:"n is 0\nnow bdo now\n  n add 2\nn uge 6\nout prn n",see:"6",learned:"bdo runs its lines, then the line under it decides if it goes again.",inp:"",slip:{"bad": "now bdo now\n  n add 2\n  n uge 6", "says": "", "why": "The until line goes after the block, not inside it."},ask:"Add 3 each time until n is 9 or more.",answer:"n is 0\nnow bdo now\n  n add 3\nn uge 9\nout prn n",answerSee:"9",cpp:"do {"},
{name:"Until At Least Block",short:"uge",chapter:"English++ Book Ch. 12 · Loops",icon:"i-repeat",verb:"count",line: "n uge 6",explain:"Go again until n is 6 or more. uge ends a bdo block. The block always runs once, even when n starts at 10. The C++ is } while (!(n >= 6)); A common slip is n uge6: The value is its own word: n uge 6.",say:"",category:"loops",goal:"Go again until n is 6 or more.",prog:"n is 10\nnow bdo now\n  n add 2\nn uge 6\nout prn n",see:"12",learned:"uge ends a bdo block. The block always runs once, even when n starts at 10.",inp:"",slip:{"bad": "n uge6", "says": "Line 4: This line has 2 words. Every line has exactly 3: who, the root, and what. If there is nothing to say in a spot, fill it with now, like now ebk now.", "why": "The value is its own word: n uge 6."},ask:"Start n at 0. What prints?",answer:"n is 0\nnow bdo now\n  n add 2\nn uge 6\nout prn n",answerSee:"6",cpp:"} while (!(n >= 6));"},
{name:"A Loop in a Loop Block",short:"flt",chapter:"English++ Book Ch. 12 · Loops",icon:"i-repeat",verb:"count",line: "j flt 2",explain:"Print every pair of numbers. A loop inside a loop runs fully for each turn of the outside one. A common slip is i flt 2: Both loops use i, so they mix up. Give the inside one its own name.",say:"",category:"loops",goal:"Print every pair of numbers.",prog:"i flt 2\n  j flt 2\n    out prn i&j",see:"0 0\n0 1\n1 0\n1 1",learned:"A loop inside a loop runs fully for each turn of the outside one.",inp:"",slip:{"bad": "i flt 2\n  i flt 2", "says": "", "why": "Both loops use i, so they mix up. Give the inside one its own name."},ask:"Make the inside loop count to 3.",answer:"i flt 2\n  j flt 3\n    out prn i&j",answerSee:"0 0\n0 1\n0 2\n1 0\n1 1\n1 2",cpp:""},
{name:"Turn It Around Block",short:"prn",chapter:"English++ Book Ch. 13 · More Ways With Text",icon:"i-link",verb:"join",line: "out prn trv&\"abc\"",explain:"Write a text backwards. trv gives the text in reverse order. The C++ is std::cout << epp::Reversed(std::string(\"abc\")) << std::endl; A common slip is out prn trv&abc: No quotes, so it looks for a thing called abc.",say:"",category:"text",goal:"Write a text backwards.",prog:"out prn trv&\"abc\"",see:"cba",learned:"trv gives the text in reverse order.",inp:"",slip:{"bad": "out prn trv&abc", "says": "Line 1: I don't know abc yet. Make it first, like abc is 0.", "why": "No quotes, so it looks for a thing called abc."},ask:"Reverse the word stop.",answer:"out prn trv&\"stop\"",answerSee:"pots",cpp:"std::cout << epp::Reversed(std::string(\"abc\")) << std::endl;"},
{name:"Trim the Spaces Block",short:"is",chapter:"English++ Book Ch. 13 · More Ways With Text",icon:"i-link",verb:"join",line: "trimmed is tti&t",explain:"Cut the spaces off both ends of a text. tti trims spaces from the start and the end. The brackets show where the text begins and ends. A common slip is trimmed is t: Without tti, the spaces stay.",say:"",category:"text",goal:"Cut the spaces off both ends of a text.",prog:"t is \"  hi  \"\ntrimmed is tti&t\nout prn \"[\"+trimmed+\"]\"",see:"[hi]",learned:"tti trims spaces from the start and the end. The brackets show where the text begins and ends.",inp:"",slip:{"bad": "trimmed is t", "says": "", "why": "Without tti, the spaces stay."},ask:"Trim the text   ok  .",answer:"t is \"   ok  \"\ntrimmed is tti&t\nout prn \"[\"+trimmed+\"]\"",answerSee:"[ok]",cpp:""},
{name:"Starts With Block",short:"prn",chapter:"English++ Book Ch. 13 · More Ways With Text",icon:"i-link",verb:"join",line: "out prn tbg&t&\"He\"",explain:"Ask if a text starts with He. tbg answers yes when the text begins with the part. The C++ is std::cout << (t.starts_with(\"He\") ? \"yes\" : \"nay\") << std::endl; A common slip is out prn ted&t&\"He\": ted checks the end. tbg checks the start.",say:"",category:"text",goal:"Ask if a text starts with He.",prog:"t is \"Hello\"\nout prn tbg&t&\"He\"",see:"yes",learned:"tbg answers yes when the text begins with the part.",inp:"",slip:{"bad": "out prn ted&t&\"He\"", "says": "", "why": "ted checks the end. tbg checks the start."},ask:"Ask if Hello starts with Ha.",answer:"t is \"Hello\"\nout prn tbg&t&\"Ha\"",answerSee:"nay",cpp:"std::cout << (t.starts_with(\"He\") ? \"yes\" : \"nay\") << std::endl;"},
{name:"Ends With Block",short:"prn",chapter:"English++ Book Ch. 13 · More Ways With Text",icon:"i-link",verb:"join",line: "out prn ted&f&\".txt\"",explain:"Ask if a file name ends with .txt. ted answers yes when the text ends with the part. A common slip is out prn ted&f&\"txt.\": The letters must be in the same order as at the end.",say:"",category:"text",goal:"Ask if a file name ends with .txt.",prog:"f is \"notes.txt\"\nout prn ted&f&\".txt\"",see:"yes",learned:"ted answers yes when the text ends with the part.",inp:"",slip:{"bad": "out prn ted&f&\"txt.\"", "says": "", "why": "The letters must be in the same order as at the end."},ask:"Ask if notes.txt ends with .png.",answer:"f is \"notes.txt\"\nout prn ted&f&\".png\"",answerSee:"nay",cpp:""},
{name:"Where Is It Block",short:"prn",chapter:"English++ Book Ch. 13 · More Ways With Text",icon:"i-link",verb:"join",line: "out prn tps&t&\"l\"",explain:"Find where the first l is. tps gives the position of the first match. Positions start at 0. The C++ is std::cout << epp::FindPosition(t, \"l\") << std::endl; A common slip is out prn tps&\"l\"&t: The big text comes first, then what to find.",say:"",category:"text",goal:"Find where the first l is.",prog:"t is \"hello\"\nout prn tps&t&\"l\"",see:"2",learned:"tps gives the position of the first match. Positions start at 0.",inp:"",slip:{"bad": "out prn tps&\"l\"&t", "says": "", "why": "The big text comes first, then what to find."},ask:"Find where o is.",answer:"t is \"hello\"\nout prn tps&t&\"o\"",answerSee:"4",cpp:"std::cout << epp::FindPosition(t, \"l\") << std::endl;"},
{name:"Count a Part Block",short:"prn",chapter:"English++ Book Ch. 13 · More Ways With Text",icon:"i-link",verb:"join",line: "out prn tct&song&\"la\"",explain:"Count how many times la shows up. tct counts how many times the part appears. The C++ is std::cout << epp::CountOf(song, std::string(\"la\")) << std::endl; A common slip is out prn tct&song: tct needs the text and the part to count.",say:"",category:"text",goal:"Count how many times la shows up.",prog:"song is \"la la la\"\nout prn tct&song&\"la\"",see:"3",learned:"tct counts how many times the part appears.",inp:"",slip:{"bad": "out prn tct&song", "says": "Line 2: tct (count) takes 2 values: tct&s&\"a\".", "why": "tct needs the text and the part to count."},ask:"Count the a letters in banana.",answer:"song is \"banana\"\nout prn tct&song&\"a\"",answerSee:"3",cpp:"std::cout << epp::CountOf(song, std::string(\"la\")) << std::endl;"},
{name:"Split Into Words Block",short:"prn",chapter:"English++ Book Ch. 13 · More Ways With Text",icon:"i-link",verb:"join",line: "out prn twd&t",explain:"Break a sentence into a list of words. twd splits a text at the spaces and gives a list. The C++ is std::cout << epp::SplitWords(t) << std::endl; A common slip is out prn twd t: Four words. Join with &.",say:"",category:"text",goal:"Break a sentence into a list of words.",prog:"t is \"I like cats\"\nout prn twd&t",see:"[I, like, cats]",learned:"twd splits a text at the spaces and gives a list.",inp:"",slip:{"bad": "out prn twd t", "says": "Line 2: This line has 4 words. Every line has exactly 3: who, the root, and what. Text with spaces goes in quotes, and & joins values into one word: add&1&2.", "why": "Four words. Join with &."},ask:"Split We love dogs.",answer:"t is \"We love dogs\"\nout prn twd&t",answerSee:"[We, love, dogs]",cpp:"std::cout << epp::SplitWords(t) << std::endl;"},
{name:"Split at a Mark Block",short:"prn",chapter:"English++ Book Ch. 13 · More Ways With Text",icon:"i-link",verb:"join",line: "out prn tsp&\"a,b,c\"&\",\"",explain:"Break a text at every comma. tsp splits at the mark you give it. The comma is fine inside quotes. The C++ is std::cout << epp::Split(std::string(\"a,b,c\"), \",\") << std::endl; A common slip is out prn tsp&\"a,b,c\": tsp needs the mark to split at.",say:"",category:"text",goal:"Break a text at every comma.",prog:"out prn tsp&\"a,b,c\"&\",\"",see:"[a, b, c]",learned:"tsp splits at the mark you give it. The comma is fine inside quotes.",inp:"",slip:{"bad": "out prn tsp&\"a,b,c\"", "says": "Line 1: tsp (split) takes 2 values: tsp&s&\",\".", "why": "tsp needs the mark to split at."},ask:"Split red-blue-green at the -.",answer:"out prn tsp&\"red-blue-green\"&\"-\"",answerSee:"[red, blue, green]",cpp:"std::cout << epp::Split(std::string(\"a,b,c\"), \",\") << std::endl;"},
{name:"Say It Again Block",short:"prn",chapter:"English++ Book Ch. 13 · More Ways With Text",icon:"i-link",verb:"join",line: "out prn tre&\"ha\"&3",explain:"Repeat a text 3 times. tre gives the text repeated that many times. The C++ is std::cout << epp::Repeated(std::string(\"ha\"), 3) << std::endl; A common slip is out prn \"ha\"*3: * is for numbers. Use tre to repeat text.",say:"",category:"text",goal:"Repeat a text 3 times.",prog:"out prn tre&\"ha\"&3",see:"hahaha",learned:"tre gives the text repeated that many times.",inp:"",slip:{"bad": "out prn \"ha\"*3", "says": "Line 1: Text can only be joined, with +. * works on numbers.", "why": "* is for numbers. Use tre to repeat text."},ask:"Repeat la 4 times.",answer:"out prn tre&\"la\"&4",answerSee:"lalalala",cpp:"std::cout << epp::Repeated(std::string(\"ha\"), 3) << std::endl;"},
{name:"Two Decimal Places Block",short:"prn",chapter:"English++ Book Ch. 13 · More Ways With Text",icon:"i-link",verb:"join",line: "out prn tfx&price&2",explain:"Show a price with exactly 2 numbers after the dot. tfx shows a decimal with that many places. The C++ is std::cout << epp::WithDecimalPlaces(price, 2) << std::endl; A common slip is out prn tfx&price: tfx needs how many places to show.",say:"",category:"text",goal:"Show a price with exactly 2 numbers after the dot.",prog:"price is 3.5\nout prn tfx&price&2",see:"3.50",learned:"tfx shows a decimal with that many places.",inp:"",slip:{"bad": "out prn tfx&price", "says": "Line 2: tfx (with decimal places) takes 2 values: tfx&x&2.", "why": "tfx needs how many places to show."},ask:"Show 2.345 with one place.",answer:"price is 2.345\nout prn tfx&price&1",answerSee:"2.3",cpp:"std::cout << epp::WithDecimalPlaces(price, 2) << std::endl;"},
{name:"Fill In the Blanks Block",short:"prn",chapter:"English++ Book Ch. 13 · More Ways With Text",icon:"i-link",verb:"join",line: "out prn tfa&\"{} has {}\"&name&n",explain:"Fill blanks in a sentence with values. tfa fills each {} with the next value, in order. A common slip is out prn tfa&\"{} has {}\"&name: Two blanks but only one value, so it can't fill them in and nothing prints.",say:"",category:"text",goal:"Fill blanks in a sentence with values.",prog:"name is \"Ada\"\nn is 3\nout prn tfa&\"{} has {}\"&name&n",see:"Ada has 3",learned:"tfa fills each {} with the next value, in order.",inp:"",slip:{"bad": "out prn tfa&\"{} has {}\"&name", "says": "", "why": "Two blanks but only one value, so it can't fill them in and nothing prints."},ask:"Make it say Bo has 5.",answer:"name is \"Bo\"\nn is 5\nout prn tfa&\"{} has {}\"&name&n",answerSee:"Bo has 5",cpp:""},
{name:"Title Case Block",short:"prn",chapter:"English++ Book Ch. 13 · More Ways With Text",icon:"i-link",verb:"join",line: "out prn ttc&\"hi there\"",explain:"Give each word a big first letter. ttc makes the first letter of each word big. The C++ is std::cout << epp::TitleCase(std::string(\"hi there\")) << std::endl; A common slip is out prn tuc&\"hi there\": tuc makes every letter big. ttc only the first of each word.",say:"",category:"text",goal:"Give each word a big first letter.",prog:"out prn ttc&\"hi there\"",see:"Hi There",learned:"ttc makes the first letter of each word big.",inp:"",slip:{"bad": "out prn tuc&\"hi there\"", "says": "", "why": "tuc makes every letter big. ttc only the first of each word."},ask:"Title case good night.",answer:"out prn ttc&\"good night\"",answerSee:"Good Night",cpp:"std::cout << epp::TitleCase(std::string(\"hi there\")) << std::endl;"},
{name:"Is It a Digit Block",short:"ieq",chapter:"English++ Book Ch. 13 · More Ways With Text",icon:"i-link",verb:"join",line: "tdg&c ieq yes",explain:"Do something only when a letter is a digit. tdg answers yes for 0 to 9. The C++ is if (epp::LetterIsDigit(c)) { A common slip is tdg&c ieq \"yes\": With quotes, \"yes\" is text, not a yes-or-no.",say:"",category:"text",goal:"Do something only when a letter is a digit.",prog:"c is '7'\ntdg&c ieq yes\n  out prn \"a digit\"",see:"a digit",learned:"tdg answers yes for 0 to 9.",inp:"",slip:{"bad": "tdg&c ieq \"yes\"", "says": "Line 2: I can't compare a yes or no with a text. To turn a number into text use txt&x, and to read a number out of text use tnm&s.", "why": "With quotes, \"yes\" is text, not a yes-or-no."},ask:"Try it with the letter x. What prints?",answer:"c is 'x'\ntdg&c ieq yes\n  out prn \"a digit\"\nnow oth now\n  out prn \"not a digit\"",answerSee:"not a digit",cpp:"if (epp::LetterIsDigit(c)) {"},
{name:"Ask a Question Block",short:"get",chapter:"English++ Book Ch. 14 · Talking With Your Program",icon:"i-keyboard",verb:"listen",line: "name get \"Name? \"",explain:"Ask for a name, then say hi. get shows the question, waits for typing, and keeps the answer. The C++ is std::string name;\nepp::AskOrStop(\"Name? \", name); A common slip is name get Name?: No quotes around the question, so it looks for a thing called Name.",say:"",category:"talking-watching",goal:"Ask for a name, then say hi.",prog:"name is \"\"\nname get \"Name? \"\nout prn \"Hi, @name!\"",see:"Name? Hi, Ada!",learned:"get shows the question, waits for typing, and keeps the answer.",inp:"Ada\n",slip:{"bad": "name get Name?", "says": "Line 2: I don't know Name yet. Make it first, like Name is 0. Did you mean name?", "why": "No quotes around the question, so it looks for a thing called Name."},ask:"Ask for a pet instead.",answer:"pet is \"\"\npet get \"Pet? \"\nout prn \"I like @pet\"",answerSee:"Pet? I like Ada",cpp:"std::string name;\nepp::AskOrStop(\"Name? \", name);"},
{name:"Ask for a Number Block",short:"get",chapter:"English++ Book Ch. 14 · Talking With Your Program",icon:"i-keyboard",verb:"listen",line: "age get \"Age? \"",explain:"Ask for a number and do math with it. If the name holds a number, get keeps a number. A common slip is age get \"Age?\": It works, but the typing touches the question. End it with a space: \"Age? \".",say:"",category:"talking-watching",goal:"Ask for a number and do math with it.",prog:"age is 0\nage get \"Age? \"\nout prn age+1",see:"Age? 9",learned:"If the name holds a number, get keeps a number.",inp:"8\n",slip:{"bad": "age get \"Age?\"", "says": "", "why": "It works, but the typing touches the question. End it with a space: \"Age? \"."},ask:"Print double the age.",answer:"age is 0\nage get \"Age? \"\nout prn age*2",answerSee:"Age? 16",cpp:""},
{name:"Read the Keyboard Block",short:"get",chapter:"English++ Book Ch. 14 · Talking With Your Program",icon:"i-keyboard",verb:"listen",line: "a get inp",explain:"Read a number with no question shown. inp is the keyboard. get inp reads what is typed. The C++ is epp::AskOrStop(\"\", a); A common slip is a get keyboard: The keyboard is the 3-letter word inp.",say:"",category:"talking-watching",goal:"Read a number with no question shown.",prog:"a is 0\na get inp\nout prn a*10",see:"40",learned:"inp is the keyboard. get inp reads what is typed.",inp:"4\n",slip:{"bad": "a get keyboard", "says": "Line 2: I don't know keyboard yet. Make it first, like keyboard is 0.", "why": "The keyboard is the 3-letter word inp."},ask:"Print a plus 1.",answer:"a is 0\na get inp\nout prn a+1",answerSee:"5",cpp:"epp::AskOrStop(\"\", a);"},
{name:"Read a Whole Line Block",short:"gln",chapter:"English++ Book Ch. 14 · Talking With Your Program",icon:"i-keyboard",verb:"listen",line: "line gln \"Say something: \"",explain:"Read a whole line, spaces and all. gln keeps the whole line. get stops at the first space. The C++ is std::string line;\nepp::AskOrStop(\"Say something: \", line); A common slip is line get \"Say something: \": get stops at the first space, so you only keep hello.",say:"",category:"talking-watching",goal:"Read a whole line, spaces and all.",prog:"line is \"\"\nline gln \"Say something: \"\nout prn \"You said: @line\"",see:"Say something: You said: hello there",learned:"gln keeps the whole line. get stops at the first space.",inp:"hello there\n",slip:{"bad": "line get \"Say something: \"", "says": "", "why": "get stops at the first space, so you only keep hello."},ask:"Ask for a song name.",answer:"song is \"\"\nsong gln \"Song: \"\nout prn song",answerSee:"Song: hello there",cpp:"std::string line;\nepp::AskOrStop(\"Say something: \", line);"},
{name:"Read Every Line Block",short:"wln",chapter:"English++ Book Ch. 14 · Talking With Your Program",icon:"i-keyboard",verb:"listen",line: "line wln inp",explain:"Read lines until there are no more. wln loops once for each line that comes in. The C++ is std::string line;\nwhile (std::getline(std::cin, line)) { A common slip is line gln inp: gln reads just one line. wln keeps reading every line.",say:"",category:"talking-watching",goal:"Read lines until there are no more.",prog:"line is \"\"\nline wln inp\n  out prn \"got @line\"",see:"got red\ngot blue",learned:"wln loops once for each line that comes in.",inp:"red\nblue\n",slip:{"bad": "line gln inp", "says": "", "why": "gln reads just one line. wln keeps reading every line."},ask:"Print each line with a star.",answer:"line is \"\"\nline wln inp\n  out prn \"* @line\"",answerSee:"* red\n* blue",cpp:"std::string line;\nwhile (std::getline(std::cin, line)) {"},
{name:"Make a List Block",short:"is",chapter:"English++ Book Ch. 17 · Lists",icon:"i-swap-h",verb:"turn",line: "v is 5&3&9",explain:"Make a list of three numbers. & joins values into a list. C++ calls it a vector. A common slip is v is 5 3 9: Spaces make five words. Join items with &.",say:"",category:"lists",goal:"Make a list of three numbers.",prog:"v is 5&3&9\nout prn v",see:"[5, 3, 9]",learned:"& joins values into a list. C++ calls it a vector.",inp:"",slip:{"bad": "v is 5 3 9", "says": "Line 1: This line has 5 words. Every line has exactly 3: who, the root, and what. Text with spaces goes in quotes, and & joins values into one word: add&1&2.", "why": "Spaces make five words. Join items with &."},ask:"Make a list of 1, 2 and 3.",answer:"v is 1&2&3\nout prn v",answerSee:"[1, 2, 3]",cpp:""},
{name:"A List of Names Block",short:"is",chapter:"English++ Book Ch. 17 · Lists",icon:"i-swap-h",verb:"turn",line: "names is \"Ada\"&\"Bo\"",explain:"Make a list of texts. A list can hold texts too. Each text gets its quotes. A common slip is names is \"Ada&Bo\": That is one text with & inside. Each name needs its own quotes.",say:"",category:"lists",goal:"Make a list of texts.",prog:"names is \"Ada\"&\"Bo\"\nout prn names",see:"[Ada, Bo]",learned:"A list can hold texts too. Each text gets its quotes.",inp:"",slip:{"bad": "names is \"Ada&Bo\"", "says": "", "why": "That is one text with & inside. Each name needs its own quotes."},ask:"Add a third name, Cy.",answer:"names is \"Ada\"&\"Bo\"&\"Cy\"\nout prn names",answerSee:"[Ada, Bo, Cy]",cpp:""},
{name:"An Empty List Block",short:"mak",chapter:"English++ Book Ch. 17 · Lists",icon:"i-swap-h",verb:"turn",line: "scores mak vec@num",explain:"Make an empty list for numbers. vec@num is a list of whole numbers. A new one is empty. The C++ is std::vector<int> scores{}; A common slip is scores mak vec: Say what the list holds: vec@num.",say:"",category:"lists",goal:"Make an empty list for numbers.",prog:"scores mak vec@num\nout prn cct&scores",see:"0",learned:"vec@num is a list of whole numbers. A new one is empty.",inp:"",slip:{"bad": "scores mak vec", "says": "Line 1: vec has to say what it holds: vec@num.", "why": "Say what the list holds: vec@num."},ask:"Make an empty list for texts.",answer:"words mak vec@txt\nout prn cct&words",answerSee:"0",cpp:"std::vector<int> scores{};"},
{name:"Add to the End Block",short:"add",chapter:"English++ Book Ch. 17 · Lists",icon:"i-swap-h",verb:"turn",line: "scores add 7",explain:"Put 7 at the end of the list. add on a list puts the item at the end. A common slip is scores is 7: is makes scores just the number 7. add puts 7 into the list.",say:"",category:"lists",goal:"Put 7 at the end of the list.",prog:"scores mak vec@num\nscores add 7\nscores add 2\nout prn scores",see:"[7, 2]",learned:"add on a list puts the item at the end.",inp:"",slip:{"bad": "scores is 7", "says": "Line 2: scores is a vector of whole numbers, so it can't take a whole number.", "why": "is makes scores just the number 7. add puts 7 into the list."},ask:"Add 4, then 8.",answer:"scores mak vec@num\nscores add 4\nscores add 8\nout prn scores",answerSee:"[4, 8]",cpp:""},
{name:"Get One Item Block",short:"prn",chapter:"English++ Book Ch. 17 · Lists",icon:"i-swap-h",verb:"turn",line: "out prn v@0",explain:"Get the first item of a list. @ and a position gets one item. The first one is at 0. A common slip is out prn v@3: There are only 3 items, at 0, 1 and 2. @3 is past the end.",say:"",category:"lists",goal:"Get the first item of a list.",prog:"v is 5&3&9\nout prn v@0",see:"5",learned:"@ and a position gets one item. The first one is at 0.",inp:"",slip:{"bad": "out prn v@3", "says": "", "why": "There are only 3 items, at 0, 1 and 2. @3 is past the end."},ask:"Get the last item, 9.",answer:"v is 5&3&9\nout prn v@2",answerSee:"9",cpp:""},
{name:"Change One Item Block",short:"is",chapter:"English++ Book Ch. 17 · Lists",icon:"i-swap-h",verb:"turn",line: "v@1 is 7",explain:"Change the second item to 7. is works on one item too: v@1 is the second item. A common slip is v@1 add 7: add puts 7 more on that item, making 10, not 7.",say:"",category:"lists",goal:"Change the second item to 7.",prog:"v is 5&3&9\nv@1 is 7\nout prn v",see:"[5, 7, 9]",learned:"is works on one item too: v@1 is the second item.",inp:"",slip:{"bad": "v@1 add 7", "says": "", "why": "add puts 7 more on that item, making 10, not 7."},ask:"Change the first item to 0.",answer:"v is 5&3&9\nv@0 is 0\nout prn v",answerSee:"[0, 3, 9]",cpp:""},
{name:"Count the Items Block",short:"prn",chapter:"English++ Book Ch. 17 · Lists",icon:"i-swap-h",verb:"turn",line: "out prn cct&v",explain:"Count how many items are in a list. cct gives how many items a list holds. A common slip is out prn tsz&v: tsz is for text. cct counts a list.",say:"",category:"lists",goal:"Count how many items are in a list.",prog:"v is 5&3&9\nout prn cct&v",see:"3",learned:"cct gives how many items a list holds.",inp:"",slip:{"bad": "out prn tsz&v", "says": "Line 2: tsz wants a text, but v is a vector of whole numbers.", "why": "tsz is for text. cct counts a list."},ask:"Count the items in 1&1&1&1.",answer:"v is 1&1&1&1\nout prn cct&v",answerSee:"4",cpp:""},
{name:"Put It In Block",short:"lin",chapter:"English++ Book Ch. 17 · Lists",icon:"i-swap-h",verb:"turn",line: "v lin 0&8",explain:"Put 8 at the very front. lin puts a value in at a position: first the place, then the value. The C++ is v.insert(v.begin() + 0, 8); A common slip is v lin 8&0: The place comes first, then the value. Here it tries place 8, past the end, and the program stops.",say:"",category:"lists",goal:"Put 8 at the very front.",prog:"v is 5&3&9\nv lin 0&8\nout prn v",see:"[8, 5, 3, 9]",learned:"lin puts a value in at a position: first the place, then the value.",inp:"",slip:{"bad": "v lin 8&0", "says": "", "why": "The place comes first, then the value. Here it tries place 8, past the end, and the program stops."},ask:"Put 1 in at place 2.",answer:"v is 5&3&9\nv lin 2&1\nout prn v",answerSee:"[5, 3, 1, 9]",cpp:"v.insert(v.begin() + 0, 8);"},
{name:"Take a Value Out Block",short:"lrm",chapter:"English++ Book Ch. 17 · Lists",icon:"i-swap-h",verb:"turn",line: "v lrm 3",explain:"Take every 3 out of the list. lrm removes every item equal to the value. The C++ is std::erase(v, 3); A common slip is v ldx 3: ldx removes by place. lrm removes by value.",say:"",category:"lists",goal:"Take every 3 out of the list.",prog:"v is 3&5&3&9\nv lrm 3\nout prn v",see:"[5, 9]",learned:"lrm removes every item equal to the value.",inp:"",slip:{"bad": "v ldx 3", "says": "", "why": "ldx removes by place. lrm removes by value."},ask:"Take every 5 out of 5&1&5.",answer:"v is 5&1&5\nv lrm 5\nout prn v",answerSee:"[1]",cpp:"std::erase(v, 3);"},
{name:"Take a Place Out Block",short:"ldx",chapter:"English++ Book Ch. 17 · Lists",icon:"i-swap-h",verb:"turn",line: "v ldx 0",explain:"Take out the first item. ldx removes the item at that place. The C++ is v.erase(v.begin() + 0); A common slip is v lrm 0: lrm removes items equal to 0. ldx removes place 0.",say:"",category:"lists",goal:"Take out the first item.",prog:"v is 5&3&9\nv ldx 0\nout prn v",see:"[3, 9]",learned:"ldx removes the item at that place.",inp:"",slip:{"bad": "v lrm 0", "says": "", "why": "lrm removes items equal to 0. ldx removes place 0."},ask:"Take out the last item, place 2.",answer:"v is 5&3&9\nv ldx 2\nout prn v",answerSee:"[5, 3]",cpp:"v.erase(v.begin() + 0);"},
{name:"Take the Last Off Block",short:"lpl",chapter:"English++ Book Ch. 17 · Lists",icon:"i-swap-h",verb:"turn",line: "v lpl now",explain:"Take the last item off the end. lpl pops the last item off. The C++ is v.pop_back(); A common slip is v lpl: Two words. Fill the last spot with now.",say:"",category:"lists",goal:"Take the last item off the end.",prog:"v is 5&3&9\nv lpl now\nout prn v",see:"[5, 3]",learned:"lpl pops the last item off.",inp:"",slip:{"bad": "v lpl", "says": "Line 2: This line has 2 words. Every line has exactly 3: who, the root, and what. If there is nothing to say in a spot, fill it with now, like now ebk now.", "why": "Two words. Fill the last spot with now."},ask:"Pop twice from 1&2&3&4.",answer:"v is 1&2&3&4\nv lpl now\nv lpl now\nout prn v",answerSee:"[1, 2]",cpp:"v.pop_back();"},
{name:"Sort It Block",short:"lso",chapter:"English++ Book Ch. 17 · Lists",icon:"i-swap-h",verb:"turn",line: "v lso now",explain:"Put the list in order, smallest first. lso sorts the list itself. The C++ is std::sort(v.begin(), v.end()); A common slip is out prn lso&v: lso changes the list. For a sorted copy, use cso&v.",say:"",category:"lists",goal:"Put the list in order, smallest first.",prog:"v is 5&3&9\nv lso now\nout prn v",see:"[3, 5, 9]",learned:"lso sorts the list itself.",inp:"",slip:{"bad": "out prn lso&v", "says": "Line 2: I don't know lso yet. Make it first, like lso is 0. Did you mean lsu (shuffle) or lss (sort, keeping ties in order)?", "why": "lso changes the list. For a sorted copy, use cso&v."},ask:"Sort 30&10&20.",answer:"v is 30&10&20\nv lso now\nout prn v",answerSee:"[10, 20, 30]",cpp:"std::sort(v.begin(), v.end());"},
{name:"Turn It Back Block",short:"lrv",chapter:"English++ Book Ch. 17 · Lists",icon:"i-swap-h",verb:"turn",line: "v lrv now",explain:"Turn the list around, last to first. lrv reverses the list itself. The C++ is std::reverse(v.begin(), v.end()); A common slip is v lso now: lso sorts. lrv turns it around.",say:"",category:"lists",goal:"Turn the list around, last to first.",prog:"v is 1&2&3\nv lrv now\nout prn v",see:"[3, 2, 1]",learned:"lrv reverses the list itself.",inp:"",slip:{"bad": "v lso now", "says": "", "why": "lso sorts. lrv turns it around."},ask:"Reverse 7&8&9.",answer:"v is 7&8&9\nv lrv now\nout prn v",answerSee:"[9, 8, 7]",cpp:"std::reverse(v.begin(), v.end());"},
{name:"Empty It Block",short:"lwp",chapter:"English++ Book Ch. 17 · Lists",icon:"i-swap-h",verb:"turn",line: "v lwp now",explain:"Wipe every item out. lwp wipes the list. It is empty, with 0 items. The C++ is v.clear(); A common slip is v is now: now is not a list. Use lwp to wipe it.",say:"",category:"lists",goal:"Wipe every item out.",prog:"v is 5&3&9\nv lwp now\nout prn cct&v",see:"0",learned:"lwp wipes the list. It is empty, with 0 items.",inp:"",slip:{"bad": "v is now", "says": "Line 2: now only fills an empty spot. It isn't a value here.", "why": "now is not a list. Use lwp to wipe it."},ask:"Wipe it, then add 1.",answer:"v is 5&3&9\nv lwp now\nv add 1\nout prn v",answerSee:"[1]",cpp:"v.clear();"},
{name:"Fill It Block",short:"lfl",chapter:"English++ Book Ch. 17 · Lists",icon:"i-swap-h",verb:"turn",line: "v lfl 0",explain:"Set every item to 0. lfl puts the same value in every place. The C++ is std::fill(v.begin(), v.end(), 0); A common slip is v is 0: That makes v the number 0, not a list. lfl fills each item.",say:"",category:"lists",goal:"Set every item to 0.",prog:"v is 5&3&9\nv lfl 0\nout prn v",see:"[0, 0, 0]",learned:"lfl puts the same value in every place.",inp:"",slip:{"bad": "v is 0", "says": "Line 2: v is a vector of whole numbers, so it can't take a whole number.", "why": "That makes v the number 0, not a list. lfl fills each item."},ask:"Fill it with 7.",answer:"v is 5&3&9\nv lfl 7\nout prn v",answerSee:"[7, 7, 7]",cpp:"std::fill(v.begin(), v.end(), 0);"},
{name:"Make It Longer Block",short:"lrs",chapter:"English++ Book Ch. 17 · Lists",icon:"i-swap-h",verb:"turn",line: "v lrs 5",explain:"Make the list 5 items long. lrs resizes the list. New places start at 0. A common slip is v lrs five: Write the size with digits: 5.",say:"",category:"lists",goal:"Make the list 5 items long.",prog:"v is 1&2\nv lrs 5\nout prn v",see:"[1, 2, 0, 0, 0]",learned:"lrs resizes the list. New places start at 0.",inp:"",slip:{"bad": "v lrs five", "says": "Line 2: I don't know five yet. Make it first, like five is 0.", "why": "Write the size with digits: 5."},ask:"Resize it to 3.",answer:"v is 1&2\nv lrs 3\nout prn v",answerSee:"[1, 2, 0]",cpp:""},
{name:"Each Item, Numbered Block",short:"fea",chapter:"English++ Book Ch. 17 · Lists",icon:"i-swap-h",verb:"turn",line: "k&n fea cnu&names",explain:"Print each name with its number. cnu numbers the items. fea gives the number and the item together. The C++ is for (auto& [k, n] : epp::Numbered(names)) { A common slip is k n fea cnu&names: Four words. Join the two names with &.",say:"",category:"lists",goal:"Print each name with its number.",prog:"names is \"Ada\"&\"Bo\"\nk&n fea cnu&names\n  out prn k&n",see:"0 Ada\n1 Bo",learned:"cnu numbers the items. fea gives the number and the item together.",inp:"",slip:{"bad": "k n fea cnu&names", "says": "Line 2: This line has 4 words. Every line has exactly 3: who, the root, and what. Text with spaces goes in quotes, and & joins values into one word: add&1&2.", "why": "Four words. Join the two names with &."},ask:"Do it for three pets.",answer:"pets is \"cat\"&\"dog\"&\"fish\"\nk&p fea cnu&pets\n  out prn k&p",answerSee:"0 cat\n1 dog\n2 fish",cpp:"for (auto& [k, n] : epp::Numbered(names)) {"},
{name:"Add Them All Block",short:"prn",chapter:"English++ Book Ch. 18 · Asking a List",icon:"i-swap-h",verb:"turn",line: "out prn csm&v",explain:"Add up every number in the list. csm gives the sum of the list. The C++ is std::cout << std::accumulate(v.begin(), v.end(), int{}) << std::endl; A common slip is out prn v+v: That is not the sum of the items. Use csm.",say:"",category:"lists",goal:"Add up every number in the list.",prog:"v is 5&3&9\nout prn csm&v",see:"17",learned:"csm gives the sum of the list.",inp:"",slip:{"bad": "out prn v+v", "says": "Line 2: I can't do + with a vector of whole numbers. Math works on numbers.", "why": "That is not the sum of the items. Use csm."},ask:"Add up 10&20&30.",answer:"v is 10&20&30\nout prn csm&v",answerSee:"60",cpp:"std::cout << std::accumulate(v.begin(), v.end(), int{}) << std::endl;"},
{name:"Biggest Item Block",short:"prn",chapter:"English++ Book Ch. 18 · Asking a List",icon:"i-swap-h",verb:"turn",line: "out prn cmx&v",explain:"Find the biggest number in the list. cmx gives the biggest item. The C++ is std::cout << *std::max_element(v.begin(), v.end()) << std::endl; A common slip is out prn nmx&v: nmx compares two numbers. cmx looks through a list.",say:"",category:"lists",goal:"Find the biggest number in the list.",prog:"v is 5&3&9\nout prn cmx&v",see:"9",learned:"cmx gives the biggest item.",inp:"",slip:{"bad": "out prn nmx&v", "says": "Line 2: nmx (the biggest) takes 2 values: nmx&a&b.", "why": "nmx compares two numbers. cmx looks through a list."},ask:"Find the biggest in 4&12&7.",answer:"v is 4&12&7\nout prn cmx&v",answerSee:"12",cpp:"std::cout << *std::max_element(v.begin(), v.end()) << std::endl;"},
{name:"Smallest Item Block",short:"prn",chapter:"English++ Book Ch. 18 · Asking a List",icon:"i-swap-h",verb:"turn",line: "out prn cmn&v",explain:"Find the smallest number in the list. cmn gives the smallest item. The C++ is std::cout << *std::min_element(v.begin(), v.end()) << std::endl; A common slip is out prn cmn v: Four words. Join with &.",say:"",category:"lists",goal:"Find the smallest number in the list.",prog:"v is 5&3&9\nout prn cmn&v",see:"3",learned:"cmn gives the smallest item.",inp:"",slip:{"bad": "out prn cmn v", "says": "Line 2: This line has 4 words. Every line has exactly 3: who, the root, and what. Text with spaces goes in quotes, and & joins values into one word: add&1&2.", "why": "Four words. Join with &."},ask:"Find the smallest in 4&12&7.",answer:"v is 4&12&7\nout prn cmn&v",answerSee:"4",cpp:"std::cout << *std::min_element(v.begin(), v.end()) << std::endl;"},
{name:"The Average Block",short:"prn",chapter:"English++ Book Ch. 18 · Asking a List",icon:"i-swap-h",verb:"turn",line: "out prn cav&v",explain:"Find the average of the list. cav adds them up and shares by how many there are. The C++ is std::cout << epp::Average(v) << std::endl; A common slip is out prn csm&v/3: That works only for 3 items. cav works for any number of items.",say:"",category:"lists",goal:"Find the average of the list.",prog:"v is 2&4&6\nout prn cav&v",see:"4",learned:"cav adds them up and shares by how many there are.",inp:"",slip:{"bad": "out prn csm&v/3", "says": "Line 2: I can't do / with a vector of whole numbers. Math works on numbers.", "why": "That works only for 3 items. cav works for any number of items."},ask:"Find the average of 10&20.",answer:"v is 10&20\nout prn cav&v",answerSee:"15",cpp:"std::cout << epp::Average(v) << std::endl;"},
{name:"Is It In There Block",short:"prn",chapter:"English++ Book Ch. 18 · Asking a List",icon:"i-swap-h",verb:"turn",line: "out prn chs&v&9",explain:"Ask if 9 is in the list. chs answers yes when the list has the value. The C++ is std::cout << (epp::Has(v, 9) ? \"yes\" : \"nay\") << std::endl; A common slip is out prn chs&9&v: The list comes first, then the value.",say:"",category:"lists",goal:"Ask if 9 is in the list.",prog:"v is 5&3&9\nout prn chs&v&9",see:"yes",learned:"chs answers yes when the list has the value.",inp:"",slip:{"bad": "out prn chs&9&v", "says": "Line 2: chs wants a collection, but 9 is a whole number.", "why": "The list comes first, then the value."},ask:"Ask if 4 is in the list.",answer:"v is 5&3&9\nout prn chs&v&4",answerSee:"nay",cpp:"std::cout << (epp::Has(v, 9) ? \"yes\" : \"nay\") << std::endl;"},
{name:"How Many of It Block",short:"prn",chapter:"English++ Book Ch. 18 · Asking a List",icon:"i-swap-h",verb:"turn",line: "out prn chm&v&3",explain:"Count how many 3s are in the list. chm counts how many items equal the value. A common slip is out prn cct&v: cct counts every item. chm counts just one value.",say:"",category:"lists",goal:"Count how many 3s are in the list.",prog:"v is 3&5&3&3\nout prn chm&v&3",see:"3",learned:"chm counts how many items equal the value.",inp:"",slip:{"bad": "out prn cct&v", "says": "", "why": "cct counts every item. chm counts just one value."},ask:"Count the 5s.",answer:"v is 3&5&3&3\nout prn chm&v&5",answerSee:"1",cpp:""},
{name:"Where Is It in the List Block",short:"prn",chapter:"English++ Book Ch. 18 · Asking a List",icon:"i-swap-h",verb:"turn",line: "out prn cps&v&9",explain:"Find the place of 9. cps gives the place of the value. Places start at 0. The C++ is std::cout << epp::IndexOf(v, 9) << std::endl; A common slip is out prn v@9: v@9 asks for place 9. cps finds where 9 is.",say:"",category:"lists",goal:"Find the place of 9.",prog:"v is 5&3&9\nout prn cps&v&9",see:"2",learned:"cps gives the place of the value. Places start at 0.",inp:"",slip:{"bad": "out prn v@9", "says": "", "why": "v@9 asks for place 9. cps finds where 9 is."},ask:"Find the place of 5.",answer:"v is 5&3&9\nout prn cps&v&5",answerSee:"0",cpp:"std::cout << epp::IndexOf(v, 9) << std::endl;"},
{name:"First and Last Block",short:"prn",chapter:"English++ Book Ch. 18 · Asking a List",icon:"i-swap-h",verb:"turn",line: "out prn cla&v",explain:"Get the last item. cfr gives the first item and cla the last. The C++ is std::cout << v.back() << std::endl; A common slip is out prn v@3: There is no place 3 in a list of 3. cla gets the last safely.",say:"",category:"lists",goal:"Get the last item.",prog:"v is 5&3&9\nout prn cfr&v\nout prn cla&v",see:"5\n9",learned:"cfr gives the first item and cla the last.",inp:"",slip:{"bad": "out prn v@3", "says": "", "why": "There is no place 3 in a list of 3. cla gets the last safely."},ask:"Get the last of 1&2.",answer:"v is 1&2\nout prn cla&v",answerSee:"2",cpp:"std::cout << v.back() << std::endl;"},
{name:"A Sorted Copy Block",short:"prn",chapter:"English++ Book Ch. 18 · Asking a List",icon:"i-swap-h",verb:"turn",line: "out prn cso&v",explain:"Print the list sorted, but keep the list as it was. cso gives a sorted copy. The list itself does not change. The C++ is std::cout << epp::SortedCopy(v) << std::endl; A common slip is v lso now: lso changes the list itself. cso leaves it alone.",say:"",category:"lists",goal:"Print the list sorted, but keep the list as it was.",prog:"v is 5&3&9\nout prn cso&v\nout prn v",see:"[3, 5, 9]\n[5, 3, 9]",learned:"cso gives a sorted copy. The list itself does not change.",inp:"",slip:{"bad": "v lso now", "says": "", "why": "lso changes the list itself. cso leaves it alone."},ask:"Print a reversed copy with crv.",answer:"v is 5&3&9\nout prn crv&v\nout prn v",answerSee:"[9, 3, 5]\n[5, 3, 9]",cpp:"std::cout << epp::SortedCopy(v) << std::endl;"},
{name:"Join Into Text Block",short:"prn",chapter:"English++ Book Ch. 18 · Asking a List",icon:"i-swap-h",verb:"turn",line: "out prn ctx&names&\", \"",explain:"Make one text from a list, with commas between. ctx joins the items into one text, with your mark between them. The C++ is std::cout << epp::Join(names, std::string(\", \")) << std::endl; A common slip is out prn ctx&names: ctx needs the mark to put between items.",say:"",category:"lists",goal:"Make one text from a list, with commas between.",prog:"names is \"Ada\"&\"Bo\"&\"Cy\"\nout prn ctx&names&\", \"",see:"Ada, Bo, Cy",learned:"ctx joins the items into one text, with your mark between them.",inp:"",slip:{"bad": "out prn ctx&names", "says": "Line 2: ctx (joined into a text) takes 2 values: ctx&names&\", \".", "why": "ctx needs the mark to put between items."},ask:"Join them with \" and \".",answer:"names is \"Ada\"&\"Bo\"&\"Cy\"\nout prn ctx&names&\" and \"",answerSee:"Ada and Bo and Cy",cpp:"std::cout << epp::Join(names, std::string(\", \")) << std::endl;"},
{name:"Count From To Block",short:"prn",chapter:"English++ Book Ch. 18 · Asking a List",icon:"i-swap-h",verb:"turn",line: "out prn crg&0&5",explain:"Make the list 0, 1, 2, 3, 4. crg counts from the first number up to, but not with, the second. The C++ is std::cout << epp::Counted(0, 5, 1) << std::endl; A common slip is out prn crg&5: crg needs a start and an end.",say:"",category:"lists",goal:"Make the list 0, 1, 2, 3, 4.",prog:"out prn crg&0&5",see:"[0, 1, 2, 3, 4]",learned:"crg counts from the first number up to, but not with, the second.",inp:"",slip:{"bad": "out prn crg&5", "says": "Line 1: crg (counted) takes 2 values: crg&0&10&2.", "why": "crg needs a start and an end."},ask:"Make 1 up to 9.",answer:"out prn crg&1&10",answerSee:"[1, 2, 3, 4, 5, 6, 7, 8, 9]",cpp:"std::cout << epp::Counted(0, 5, 1) << std::endl;"},
{name:"A Part of a List Block",short:"prn",chapter:"English++ Book Ch. 18 · Asking a List",icon:"i-swap-h",verb:"turn",line: "out prn ccu&v&1&2",explain:"Take 2 items, starting at place 1. ccu gives a part: where to start, then how many. The C++ is std::cout << epp::PartOf(v, 1, 2) << std::endl; A common slip is out prn ccu&v&1: With only a start, ccu gives everything from there to the end. Add how many: ccu&v&1&2.",say:"",category:"lists",goal:"Take 2 items, starting at place 1.",prog:"v is 5&3&9&4\nout prn ccu&v&1&2",see:"[3, 9]",learned:"ccu gives a part: where to start, then how many.",inp:"",slip:{"bad": "out prn ccu&v&1", "says": "", "why": "With only a start, ccu gives everything from there to the end. Add how many: ccu&v&1&2."},ask:"Take the first 3 items.",answer:"v is 5&3&9&4\nout prn ccu&v&0&3",answerSee:"[5, 3, 9]",cpp:"std::cout << epp::PartOf(v, 1, 2) << std::endl;"},
{name:"Make a Map Block",short:"mak",chapter:"English++ Book Ch. 19 · Maps",icon:"i-grid",verb:"file",line: "ages mak map@txt@num",explain:"Make a map that links names to ages. A map links a key to a value. map@txt@num has text keys and number values. The C++ is std::map<std::string, int> ages{}; A common slip is ages mak map: Say the kinds: map@txt@num.",say:"",category:"maps-collections",goal:"Make a map that links names to ages.",prog:"ages mak map@txt@num\nages add \"Ada\"&8\nout prn ages",see:"{Ada: 8}",learned:"A map links a key to a value. map@txt@num has text keys and number values.",inp:"",slip:{"bad": "ages mak map", "says": "Line 1: map has to say what it holds: map@txt@num.", "why": "Say the kinds: map@txt@num."},ask:"Make a map from pets to legs.",answer:"legs mak map@txt@num\nlegs add \"cat\"&4\nout prn legs",answerSee:"{cat: 4}",cpp:"std::map<std::string, int> ages{};"},
{name:"Put In a Map Block",short:"add",chapter:"English++ Book Ch. 19 · Maps",icon:"i-grid",verb:"file",line: "ages add \"Bo\"&9",explain:"Link Bo to 9. add on a map takes the key, then the value. A common slip is ages add 9&\"Bo\": The key comes first, then the value.",say:"",category:"maps-collections",goal:"Link Bo to 9.",prog:"ages mak map@txt@num\nages add \"Bo\"&9\nout prn ages",see:"{Bo: 9}",learned:"add on a map takes the key, then the value.",inp:"",slip:{"bad": "ages add 9&\"Bo\"", "says": "Line 2: ages has a text for its keys, not a whole number.", "why": "The key comes first, then the value."},ask:"Add Cy who is 7.",answer:"ages mak map@txt@num\nages add \"Cy\"&7\nout prn ages",answerSee:"{Cy: 7}",cpp:""},
{name:"Look Up a Key Block",short:"prn",chapter:"English++ Book Ch. 19 · Maps",icon:"i-grid",verb:"file",line: "out prn ages@\"Ada\"",explain:"Find Ada's age. @ and a key gives that key's value. The C++ is std::cout << ages[\"Ada\"] << std::endl; A common slip is out prn ages@Ada: No quotes, so it looks for a thing called Ada.",say:"",category:"maps-collections",goal:"Find Ada's age.",prog:"ages mak map@txt@num\nages add \"Ada\"&8\nout prn ages@\"Ada\"",see:"8",learned:"@ and a key gives that key's value.",inp:"",slip:{"bad": "out prn ages@Ada", "says": "", "why": "No quotes, so it looks for a thing called Ada."},ask:"Look up Bo, who is 9.",answer:"ages mak map@txt@num\nages add \"Bo\"&9\nout prn ages@\"Bo\"",answerSee:"9",cpp:"std::cout << ages[\"Ada\"] << std::endl;"},
{name:"Change a Value Block",short:"is",chapter:"English++ Book Ch. 19 · Maps",icon:"i-grid",verb:"file",line: "ages@\"Ada\" is 9",explain:"Change Ada's age to 9. @ and a key works with is to change a value. A common slip is ages@Ada is 9: No quotes, so it looks for a thing called Ada. Keys that are text need quotes.",say:"",category:"maps-collections",goal:"Change Ada's age to 9.",prog:"ages mak map@txt@num\nages add \"Ada\"&8\nages@\"Ada\" is 9\nout prn ages@\"Ada\"",see:"9",learned:"@ and a key works with is to change a value.",inp:"",slip:{"bad": "ages@Ada is 9", "says": "Line 3: ages@Ada can't be changed: it isn't a place that holds a value.", "why": "No quotes, so it looks for a thing called Ada. Keys that are text need quotes."},ask:"Make Ada 10.",answer:"ages mak map@txt@num\nages add \"Ada\"&8\nages@\"Ada\" is 10\nout prn ages@\"Ada\"",answerSee:"10",cpp:""},
{name:"Take a Key Out Block",short:"lrm",chapter:"English++ Book Ch. 19 · Maps",icon:"i-grid",verb:"file",line: "ages lrm \"Ada\"",explain:"Take Ada out of the map. lrm on a map removes the key and its value. The C++ is ages.erase(\"Ada\"); A common slip is ages lrm 8: Remove by key, not by value.",say:"",category:"maps-collections",goal:"Take Ada out of the map.",prog:"ages mak map@txt@num\nages add \"Ada\"&8\nages add \"Bo\"&9\nages lrm \"Ada\"\nout prn ages",see:"{Bo: 9}",learned:"lrm on a map removes the key and its value.",inp:"",slip:{"bad": "ages lrm 8", "says": "Line 4: ages holds texts, not a whole number.", "why": "Remove by key, not by value."},ask:"Take Bo out instead.",answer:"ages mak map@txt@num\nages add \"Ada\"&8\nages add \"Bo\"&9\nages lrm \"Bo\"\nout prn ages",answerSee:"{Ada: 8}",cpp:"ages.erase(\"Ada\");"},
{name:"Is the Key There Block",short:"prn",chapter:"English++ Book Ch. 19 · Maps",icon:"i-grid",verb:"file",line: "out prn chs&ages&\"Bo\"",explain:"Ask if Bo is in the map. chs on a map asks about the keys. A common slip is out prn chs&ages&8: chs looks at the keys, not the values.",say:"",category:"maps-collections",goal:"Ask if Bo is in the map.",prog:"ages mak map@txt@num\nages add \"Ada\"&8\nout prn chs&ages&\"Bo\"",see:"nay",learned:"chs on a map asks about the keys.",inp:"",slip:{"bad": "out prn chs&ages&8", "says": "", "why": "chs looks at the keys, not the values."},ask:"Ask about Ada.",answer:"ages mak map@txt@num\nages add \"Ada\"&8\nout prn chs&ages&\"Ada\"",answerSee:"yes",cpp:""},
{name:"All the Keys Block",short:"prn",chapter:"English++ Book Ch. 19 · Maps",icon:"i-grid",verb:"file",line: "out prn cky&ages",explain:"Get a list of every key. cky gives the keys. A map keeps its keys in order. The C++ is std::cout << epp::KeysOf(ages) << std::endl; A common slip is out prn cvl&ages: cvl gives the values. cky gives the keys.",say:"",category:"maps-collections",goal:"Get a list of every key.",prog:"ages mak map@txt@num\nages add \"Bo\"&9\nages add \"Ada\"&8\nout prn cky&ages",see:"[Ada, Bo]",learned:"cky gives the keys. A map keeps its keys in order.",inp:"",slip:{"bad": "out prn cvl&ages", "says": "", "why": "cvl gives the values. cky gives the keys."},ask:"Get every value instead.",answer:"ages mak map@txt@num\nages add \"Bo\"&9\nages add \"Ada\"&8\nout prn cvl&ages",answerSee:"[8, 9]",cpp:"std::cout << epp::KeysOf(ages) << std::endl;"},
{name:"Walk a Map Block",short:"fea",chapter:"English++ Book Ch. 19 · Maps",icon:"i-grid",verb:"file",line: "k&a fea ages",explain:"Print each name and age. fea on a map gives the key and the value each time. A common slip is k fea ages: One name gets the whole pair. Use k&a for key and value.",say:"",category:"maps-collections",goal:"Print each name and age.",prog:"ages mak map@txt@num\nages add \"Ada\"&8\nages add \"Bo\"&9\nk&a fea ages\n  out prn k&a",see:"Ada 8\nBo 9",learned:"fea on a map gives the key and the value each time.",inp:"",slip:{"bad": "k fea ages", "says": "", "why": "One name gets the whole pair. Use k&a for key and value."},ask:"Walk a map of pets and legs.",answer:"legs mak map@txt@num\nlegs add \"cat\"&4\nlegs add \"hen\"&2\np&n fea legs\n  out prn p&n",answerSee:"cat 4\nhen 2",cpp:""},
{name:"A Fast Map Block",short:"mak",chapter:"English++ Book Ch. 19 · Maps",icon:"i-grid",verb:"file",line: "ages mak hsh@txt@num",explain:"Make a hash map, a fast map with no order. hsh works like map but faster, and its keys are in no order. The C++ is std::unordered_map<std::string, int> ages{}; A common slip is ages mak hash@txt@num: The kind is the 3-letter word hsh.",say:"",category:"maps-collections",goal:"Make a hash map, a fast map with no order.",prog:"ages mak hsh@txt@num\nages add \"Ada\"&8\nout prn ages@\"Ada\"",see:"8",learned:"hsh works like map but faster, and its keys are in no order.",inp:"",slip:{"bad": "ages mak hash@txt@num", "says": "Line 1: I don't know the kind hash. Did you mean hsh? Kinds look like num, dec, txt, ltr, yno, vec@num, map@txt@num, or a class's name.", "why": "The kind is the 3-letter word hsh."},ask:"Make a fast map of colors to numbers.",answer:"c mak hsh@txt@num\nc add \"red\"&1\nout prn c@\"red\"",answerSee:"1",cpp:"std::unordered_map<std::string, int> ages{};"},
{name:"A Set Block",short:"mak",chapter:"English++ Book Ch. 20 · Other Collections",icon:"i-grid",verb:"file",line: "seen mak set@txt",explain:"Keep names with no repeats. A set keeps each value once, in order. The C++ is std::set<std::string> seen{}; A common slip is seen mak vec@txt: A list keeps repeats. A set does not.",say:"",category:"maps-collections",goal:"Keep names with no repeats.",prog:"seen mak set@txt\nseen add \"Ada\"\nseen add \"Ada\"\nseen add \"Bo\"\nout prn cct&seen",see:"2",learned:"A set keeps each value once, in order.",inp:"",slip:{"bad": "seen mak vec@txt", "says": "", "why": "A list keeps repeats. A set does not."},ask:"Add Cy too. How many now?",answer:"seen mak set@txt\nseen add \"Ada\"\nseen add \"Bo\"\nseen add \"Cy\"\nout prn cct&seen",answerSee:"3",cpp:"std::set<std::string> seen{};"},
{name:"A Pair Block",short:"is",chapter:"English++ Book Ch. 20 · Other Collections",icon:"i-grid",verb:"file",line: "spot is par&3&4",explain:"Keep two values together. par holds two values. @first and @second get them. The C++ is std::pair<int, int> spot = std::pair<int, int>(3, 4); A common slip is out prn spot@0: A pair has first and second, not places.",say:"",category:"maps-collections",goal:"Keep two values together.",prog:"spot is par&3&4\nout prn spot@first\nout prn spot@second",see:"3\n4",learned:"par holds two values. @first and @second get them.",inp:"",slip:{"bad": "out prn spot@0", "says": "Line 1: I don't know spot yet. Make it first, like spot is 0.", "why": "A pair has first and second, not places."},ask:"Make a pair of 10 and 20 and print the second.",answer:"spot is par&10&20\nout prn spot@second",answerSee:"20",cpp:"std::pair<int, int> spot = std::pair<int, int>(3, 4);"},
{name:"A Stack Block",short:"mak",chapter:"English++ Book Ch. 20 · Other Collections",icon:"i-grid",verb:"file",line: "plates mak stk@num",explain:"Stack plates: the last one on comes off first. A stack adds on top. lpl takes the top off. The C++ is std::stack<int> plates{}; A common slip is plates mak stack@num: The kind is the 3-letter word stk.",say:"",category:"maps-collections",goal:"Stack plates: the last one on comes off first.",prog:"plates mak stk@num\nplates add 1\nplates add 2\nout prn plates@top&\nplates lpl now\nout prn plates@top&",see:"2\n1",learned:"A stack adds on top. lpl takes the top off.",inp:"",slip:{"bad": "plates mak stack@num", "says": "Line 1: I don't know the kind stack. Did you mean stk? Kinds look like num, dec, txt, ltr, yno, vec@num, map@txt@num, or a class's name.", "why": "The kind is the 3-letter word stk."},ask:"Stack 5 then 6. Which is on top?",answer:"plates mak stk@num\nplates add 5\nplates add 6\nout prn plates@top&",answerSee:"6",cpp:"std::stack<int> plates{};"},
{name:"A Queue Block",short:"mak",chapter:"English++ Book Ch. 20 · Other Collections",icon:"i-grid",verb:"file",line: "line mak que@txt",explain:"A line of people: first in, first out. A queue adds at the back. lpf takes from the front. The C++ is std::queue<std::string> line{}; A common slip is line mak queue@txt: The kind is the 3-letter word que.",say:"",category:"maps-collections",goal:"A line of people: first in, first out.",prog:"line mak que@txt\nline add \"Ada\"\nline add \"Bo\"\nout prn line@front&\nline lpf now\nout prn line@front&",see:"Ada\nBo",learned:"A queue adds at the back. lpf takes from the front.",inp:"",slip:{"bad": "line mak queue@txt", "says": "Line 1: I don't know the kind queue. Did you mean que? Kinds look like num, dec, txt, ltr, yno, vec@num, map@txt@num, or a class's name.", "why": "The kind is the 3-letter word que."},ask:"Queue Cy then Di. Who is at the front?",answer:"line mak que@txt\nline add \"Cy\"\nline add \"Di\"\nout prn line@front&",answerSee:"Cy",cpp:"std::queue<std::string> line{};"},
{name:"Maybe a Value Block",short:"mak",chapter:"English++ Book Ch. 20 · Other Collections",icon:"i-grid",verb:"file",line: "found mak opt@num",explain:"Keep a value that might not be there. opt holds a value or nothing. nil means nothing. The C++ is std::optional<int> found{}; A common slip is found mak num: A plain num is never nothing. opt can be.",say:"",category:"maps-collections",goal:"Keep a value that might not be there.",prog:"found mak opt@num\nfound ieq nil\n  out prn \"nothing yet\"\nfound is 5\nout prn found@value_or&0",see:"nothing yet\n5",learned:"opt holds a value or nothing. nil means nothing.",inp:"",slip:{"bad": "found mak num", "says": "", "why": "A plain num is never nothing. opt can be."},ask:"Leave it empty and print value_or 0.",answer:"found mak opt@num\nout prn found@value_or&0",answerSee:"0",cpp:"std::optional<int> found{};"},
{name:"Make a Function Block",short:"dfn",chapter:"English++ Book Ch. 21 · Functions",icon:"i-play-circle",verb:"run",line: "greet dfn now",explain:"Make a function that says hi. dfn makes a function. now as the last word means it gives nothing back. A common slip is greet dfn: Two words. Fill the last spot with now.",say:"",category:"functions",goal:"Make a function that says hi.",prog:"now greet now\n\ngreet dfn now\n  out prn \"Hi!\"",see:"Hi!",learned:"dfn makes a function. now as the last word means it gives nothing back.",inp:"",slip:{"bad": "greet dfn", "says": "Line 3: This line has 2 words. Every line has exactly 3: who, the root, and what. If there is nothing to say in a spot, fill it with now, like now ebk now.", "why": "Two words. Fill the last spot with now."},ask:"Make cheer that prints Yay!",answer:"now cheer now\n\ncheer dfn now\n  out prn \"Yay!\"",answerSee:"Yay!",cpp:""},
{name:"Run a Function Block",short:"greet",chapter:"English++ Book Ch. 21 · Functions",icon:"i-play-circle",verb:"run",line: "now greet now",explain:"Run the function greet. now name now runs a function that takes nothing. A common slip is greet: One word. A line has three: now greet now.",say:"",category:"functions",goal:"Run the function greet.",prog:"now greet now\nnow greet now\n\ngreet dfn now\n  out prn \"Hi!\"",see:"Hi!\nHi!",learned:"now name now runs a function that takes nothing.",inp:"",slip:{"bad": "greet", "says": "Line 1: This line has 1 word. Every line has exactly 3: who, the root, and what. If there is nothing to say in a spot, fill it with now, like now ebk now.", "why": "One word. A line has three: now greet now."},ask:"Run greet three times.",answer:"now greet now\nnow greet now\nnow greet now\n\ngreet dfn now\n  out prn \"Hi!\"",answerSee:"Hi!\nHi!\nHi!",cpp:""},
{name:"Take a Value Block",short:"dpm",chapter:"English++ Book Ch. 21 · Functions",icon:"i-play-circle",verb:"run",line: "who dpm txt",explain:"Make greet take a name. dpm gives the function a value to take, and its kind. A common slip is who dpm text: The kind is the 3-letter word txt.",say:"",category:"functions",goal:"Make greet take a name.",prog:"now greet \"Ada\"\n\ngreet dfn now\n  who dpm txt\n  out prn \"Hi, @who!\"",see:"Hi, Ada!",learned:"dpm gives the function a value to take, and its kind.",inp:"",slip:{"bad": "who dpm text", "says": "", "why": "The kind is the 3-letter word txt."},ask:"Greet Bo.",answer:"now greet \"Bo\"\n\ngreet dfn now\n  who dpm txt\n  out prn \"Hi, @who!\"",answerSee:"Hi, Bo!",cpp:""},
{name:"Give an Answer Back Block",short:"ert",chapter:"English++ Book Ch. 21 · Functions",icon:"i-play-circle",verb:"run",line: "add_up ert a+b",explain:"Make add_up give back a+b. ert gives an answer back. The function's name comes first. The C++ is return a + b; A common slip is add_up ert a + b: Spaces make five words. Write a+b.",say:"",category:"functions",goal:"Make add_up give back a+b.",prog:"out prn add_up&2&3\n\nadd_up dfn num\n  a dpm num\n  b dpm num\n  add_up ert a+b",see:"5",learned:"ert gives an answer back. The function's name comes first.",inp:"",slip:{"bad": "add_up ert a + b", "says": "Line 6: This line has 5 words. Every line has exactly 3: who, the root, and what. Write math with no spaces: x is a+b.", "why": "Spaces make five words. Write a+b."},ask:"Make it give back a*b instead.",answer:"out prn times&2&3\n\ntimes dfn num\n  a dpm num\n  b dpm num\n  times ert a*b",answerSee:"6",cpp:"return a + b;"},
{name:"A Function That Answers Block",short:"dfn",chapter:"English++ Book Ch. 21 · Functions",icon:"i-play-circle",verb:"run",line: "doubled dfn num",explain:"Make doubled, a function that gives back a number. The last word of dfn is the kind it gives back. A common slip is doubled dfn now: now means it gives nothing back, so ert n*2 has nowhere to go.",say:"",category:"functions",goal:"Make doubled, a function that gives back a number.",prog:"out prn doubled&4\n\ndoubled dfn num\n  n dpm num\n  doubled ert n*2",see:"8",learned:"The last word of dfn is the kind it gives back.",inp:"",slip:{"bad": "doubled dfn now", "says": "", "why": "now means it gives nothing back, so ert n*2 has nowhere to go."},ask:"Make triple.",answer:"out prn triple&4\n\ntriple dfn num\n  n dpm num\n  triple ert n*3",answerSee:"12",cpp:""},
{name:"Use the Answer Block",short:"is",chapter:"English++ Book Ch. 21 · Functions",icon:"i-play-circle",verb:"run",line: "y is doubled&4",explain:"Keep a function's answer in a name. name&value runs the function and gives its answer. A common slip is y is doubled 4: Four words. Join the function and its value with &.",say:"",category:"functions",goal:"Keep a function's answer in a name.",prog:"y is doubled&4\nout prn y+1\n\ndoubled dfn num\n  n dpm num\n  doubled ert n*2",see:"9",learned:"name&value runs the function and gives its answer.",inp:"",slip:{"bad": "y is doubled 4", "says": "Line 1: This line has 4 words. Every line has exactly 3: who, the root, and what. Text with spaces goes in quotes, and & joins values into one word: add&1&2.", "why": "Four words. Join the function and its value with &."},ask:"Keep doubled of 10 in z.",answer:"z is doubled&10\nout prn z\n\ndoubled dfn num\n  n dpm num\n  doubled ert n*2",answerSee:"20",cpp:""},
{name:"Two Values In Block",short:"greet",chapter:"English++ Book Ch. 21 · Functions",icon:"i-play-circle",verb:"run",line: "now greet \"Ada\"&3",explain:"Run a function with two values. & joins the values, in the same order as the dpm lines. The C++ is greet(\"Ada\", 3); A common slip is now greet 3&\"Ada\": The order must match the dpm lines: the name first, then the number.",say:"",category:"functions",goal:"Run a function with two values.",prog:"now greet \"Ada\"&3\n\ngreet dfn now\n  who dpm txt\n  times dpm num\n  i flt times\n    out prn \"Hi, @who!\"",see:"Hi, Ada!\nHi, Ada!\nHi, Ada!",learned:"& joins the values, in the same order as the dpm lines.",inp:"",slip:{"bad": "now greet 3&\"Ada\"", "says": "Line 1: greet wants a text for who, but 3 is a whole number.", "why": "The order must match the dpm lines: the name first, then the number."},ask:"Greet Bo twice.",answer:"now greet \"Bo\"&2\n\ngreet dfn now\n  who dpm txt\n  times dpm num\n  i flt times\n    out prn \"Hi, @who!\"",answerSee:"Hi, Bo!\nHi, Bo!",cpp:"greet(\"Ada\", 3);"},
{name:"Leave Early Block",short:"ert",chapter:"English++ Book Ch. 21 · Functions",icon:"i-play-circle",verb:"run",line: "check ert now",explain:"Leave a function early when the value is bad. ert now leaves the function right away, giving nothing back. A common slip is check ert: Two words. Fill the last spot with now.",say:"",category:"functions",goal:"Leave a function early when the value is bad.",prog:"now check -1\nnow check 5\n\ncheck dfn now\n  n dpm num\n  n ilt 0\n    out prn \"no minus!\"\n    check ert now\n  out prn \"ok: @n\"",see:"no minus!\nok: 5",learned:"ert now leaves the function right away, giving nothing back.",inp:"",slip:{"bad": "check ert", "says": "Line 8: This line has 2 words. Every line has exactly 3: who, the root, and what. If there is nothing to say in a spot, fill it with now, like now ebk now.", "why": "Two words. Fill the last spot with now."},ask:"Run check with 0.",answer:"now check 0\n\ncheck dfn now\n  n dpm num\n  n ilt 0\n    out prn \"no minus!\"\n    check ert now\n  out prn \"ok: @n\"",answerSee:"ok: 0",cpp:""},
{name:"A Yes-No Function Block",short:"dfn",chapter:"English++ Book Ch. 21 · Functions",icon:"i-play-circle",verb:"run",line: "is_even dfn yno",explain:"Make a function that answers yes or nay. A function can give back a yes-or-no. A common slip is is_even dfn bool: The kind is the 3-letter word yno.",say:"",category:"functions",goal:"Make a function that answers yes or nay.",prog:"out prn is_even&4\nout prn is_even&7\n\nis_even dfn yno\n  n dpm num\n  is_even ert n%2==0",see:"yes\nnay",learned:"A function can give back a yes-or-no.",inp:"",slip:{"bad": "is_even dfn bool", "says": "Line 4: I don't know the kind bool. Kinds look like num, dec, txt, ltr, yno, vec@num, map@txt@num, or a class's name.", "why": "The kind is the 3-letter word yno."},ask:"Ask about 10.",answer:"out prn is_even&10\n\nis_even dfn yno\n  n dpm num\n  is_even ert n%2==0",answerSee:"yes",cpp:""},
{name:"A Function Calls Itself Block",short:"ert",chapter:"English++ Book Ch. 21 · Functions",icon:"i-play-circle",verb:"run",line: "fact ert n*fact&n-1",explain:"Work out 5 times 4 times 3 times 2 times 1. A function can run itself. The n ile 1 test stops it. A common slip is fact ert n*fact&n: fact&n runs itself with the same n again and again, until the program crashes. Make n smaller each time: n-1.",say:"",category:"functions",goal:"Work out 5 times 4 times 3 times 2 times 1.",prog:"out prn fact&5\n\nfact dfn num\n  n dpm num\n  n ile 1\n    fact ert 1\n  fact ert n*fact&n-1",see:"120",learned:"A function can run itself. The n ile 1 test stops it.",inp:"",slip:{"bad": "fact ert n*fact&n", "says": "", "why": "fact&n runs itself with the same n again and again, until the program crashes. Make n smaller each time: n-1."},ask:"Work out fact of 4.",answer:"out prn fact&4\n\nfact dfn num\n  n dpm num\n  n ile 1\n    fact ert 1\n  fact ert n*fact&n-1",answerSee:"24",cpp:""},
{name:"A Function in a Name Block",short:"dlm",chapter:"English++ Book Ch. 22 · Functions in a Name",icon:"i-play-circle",verb:"run",line: "twice dlm num",explain:"Make a tiny function and keep it in a name. dlm makes a lambda: a function made right where you need it. The C++ is auto twice = [&](int n) -> int { A common slip is twice dfn num: That works too, but dfn is a whole function. dlm is the tiny kind.",say:"",category:"functions",goal:"Make a tiny function and keep it in a name.",prog:"twice dlm num\n  n dpm num\n  twice ert n*2\nout prn twice&21",see:"42",learned:"dlm makes a lambda: a function made right where you need it.",inp:"",slip:{"bad": "twice dfn num\n  n dpm num\n  twice ert n*2\nout prn twice&21", "says": "", "why": "That works too, but dfn is a whole function. dlm is the tiny kind."},ask:"Make plus_one.",answer:"plus_one dlm num\n  n dpm num\n  plus_one ert n+1\nout prn plus_one&9",answerSee:"10",cpp:"auto twice = [&](int n) -> int {"},
{name:"A Lambda Sees Names Block",short:"ert",chapter:"English++ Book Ch. 22 · Functions in a Name",icon:"i-play-circle",verb:"run",line: "plus ert n+base",explain:"Use base, a name made outside the lambda. A dlm lambda can see names around it. A common slip is plus ert n + base: Spaces make five words. Write n+base.",say:"",category:"functions",goal:"Use base, a name made outside the lambda.",prog:"base is 10\nplus dlm num\n  n dpm num\n  plus ert n+base\nout prn plus&5",see:"15",learned:"A dlm lambda can see names around it.",inp:"",slip:{"bad": "plus ert n + base", "says": "Line 4: This line has 5 words. Every line has exactly 3: who, the root, and what. Write math with no spaces: x is a+b.", "why": "Spaces make five words. Write n+base."},ask:"Set base to 100.",answer:"base is 100\nplus dlm num\n  n dpm num\n  plus ert n+base\nout prn plus&5",answerSee:"105",cpp:""},
{name:"Keep a Function Block",short:"mak",chapter:"English++ Book Ch. 22 · Functions in a Name",icon:"i-play-circle",verb:"run",line: "keep mak fun@num@num",explain:"Make a name that can hold any function from num to num. fun@num@num holds a function that gives a num and takes a num. A common slip is keep mak fun: Say the kinds: fun@num@num.",say:"",category:"functions",goal:"Make a name that can hold any function from num to num.",prog:"twice dlm num\n  n dpm num\n  twice ert n*2\nkeep mak fun@num@num\nkeep is twice\nout prn keep&4",see:"8",learned:"fun@num@num holds a function that gives a num and takes a num.",inp:"",slip:{"bad": "keep mak fun", "says": "", "why": "Say the kinds: fun@num@num."},ask:"Keep a lambda that adds 3.",answer:"add3 dlm num\n  n dpm num\n  add3 ert n+3\nkeep mak fun@num@num\nkeep is add3\nout prn keep&4",answerSee:"7",cpp:""},
{name:"Its Own Copies Block",short:"dlv",chapter:"English++ Book Ch. 22 · Functions in a Name",icon:"i-play-circle",verb:"run",line: "tick dlv num",explain:"Make a lambda that keeps its own copy of x. dlv copies the names it uses, so x outside stays 1. A common slip is tick dlm num: dlm changes the real x. dlv keeps its own copy.",say:"",category:"functions",goal:"Make a lambda that keeps its own copy of x.",prog:"x is 1\ntick dlv num\n  x add 1\n  tick ert x\nout prn tick&\nout prn tick&\nout prn x",see:"2\n3\n1",learned:"dlv copies the names it uses, so x outside stays 1.",inp:"",slip:{"bad": "tick dlm num", "says": "", "why": "dlm changes the real x. dlv keeps its own copy."},ask:"Start x at 10. What prints?",answer:"x is 10\ntick dlv num\n  x add 1\n  tick ert x\nout prn tick&\nout prn x",answerSee:"11\n10",cpp:""},
{name:"Keep Only Some Block",short:"prn",chapter:"English++ Book Ch. 23 · Lists and Functions Together",icon:"i-play-circle",verb:"run",line: "out prn cft&v&big",explain:"Keep only the numbers bigger than 4. cft keeps the items where the function says yes. The C++ is std::cout << epp::KeepIf(v, big) << std::endl; A common slip is out prn cft&big&v: The list comes first, then the function.",say:"",category:"functions",goal:"Keep only the numbers bigger than 4.",prog:"v is 2&5&9&1\nbig dlm yno\n  n dpm num\n  big ert n>4\nout prn cft&v&big",see:"[5, 9]",learned:"cft keeps the items where the function says yes.",inp:"",slip:{"bad": "out prn cft&big&v", "says": "Line 5: cft wants a collection, but big is a function.", "why": "The list comes first, then the function."},ask:"Keep only the even numbers.",answer:"v is 2&5&9&4\neven dlm yno\n  n dpm num\n  even ert n%2==0\nout prn cft&v&even",answerSee:"[2, 4]",cpp:"std::cout << epp::KeepIf(v, big) << std::endl;"},
{name:"Change Every Item Block",short:"prn",chapter:"English++ Book Ch. 23 · Lists and Functions Together",icon:"i-play-circle",verb:"run",line: "out prn cmp&v&twice",explain:"Double every number. cmp sends each item through the function and gives a new list. A common slip is out prn cmp&v&twice&3: cmp takes the list and one function.",say:"",category:"functions",goal:"Double every number.",prog:"v is 1&2&3\ntwice dlm num\n  n dpm num\n  twice ert n*2\nout prn cmp&v&twice",see:"[2, 4, 6]",learned:"cmp sends each item through the function and gives a new list.",inp:"",slip:{"bad": "out prn cmp&v&twice&3", "says": "Line 5: cmp (each one through a function) takes 2 values: cmp&scores&twice.", "why": "cmp takes the list and one function."},ask:"Square every number.",answer:"v is 1&2&3\nsq dlm num\n  n dpm num\n  sq ert n*n\nout prn cmp&v&sq",answerSee:"[1, 4, 9]",cpp:""},
{name:"Sort Your Way Block",short:"lso",chapter:"English++ Book Ch. 23 · Lists and Functions Together",icon:"i-play-circle",verb:"run",line: "v lso bigger",explain:"Sort the list from biggest to smallest. lso with a function sorts by your rule: a comes first when it says yes. A common slip is v lso now: now sorts smallest first. Give your function to sort your way.",say:"",category:"functions",goal:"Sort the list from biggest to smallest.",prog:"v is 5&3&9\nbigger dlm yno\n  a dpm num\n  b dpm num\n  bigger ert a>b\nv lso bigger\nout prn v",see:"[9, 5, 3]",learned:"lso with a function sorts by your rule: a comes first when it says yes.",inp:"",slip:{"bad": "v lso now", "says": "", "why": "now sorts smallest first. Give your function to sort your way."},ask:"Sort 1&4&2 biggest first.",answer:"v is 1&4&2\nbigger dlm yno\n  a dpm num\n  b dpm num\n  bigger ert a>b\nv lso bigger\nout prn v",answerSee:"[4, 2, 1]",cpp:""},
{name:"All of Them Block",short:"prn",chapter:"English++ Book Ch. 23 · Lists and Functions Together",icon:"i-play-circle",verb:"run",line: "out prn cea&v&big",explain:"Ask if every number is bigger than 4. cea answers yes only when the function says yes for every item. A common slip is out prn can&v&big: can asks if any one passes. cea asks about all of them.",say:"",category:"functions",goal:"Ask if every number is bigger than 4.",prog:"v is 5&6&9\nbig dlm yno\n  n dpm num\n  big ert n>4\nout prn cea&v&big",see:"yes",learned:"cea answers yes only when the function says yes for every item.",inp:"",slip:{"bad": "out prn can&v&big", "says": "", "why": "can asks if any one passes. cea asks about all of them."},ask:"Try it with 5&1&9.",answer:"v is 5&1&9\nbig dlm yno\n  n dpm num\n  big ert n>4\nout prn cea&v&big",answerSee:"nay",cpp:""},
{name:"Any of Them Block",short:"prn",chapter:"English++ Book Ch. 23 · Lists and Functions Together",icon:"i-play-circle",verb:"run",line: "out prn can&v&big",explain:"Ask if any number is bigger than 4. can answers yes when at least one item passes. A common slip is out prn chs&v&big: chs looks for a value. can runs your test.",say:"",category:"functions",goal:"Ask if any number is bigger than 4.",prog:"v is 1&2&9\nbig dlm yno\n  n dpm num\n  big ert n>4\nout prn can&v&big",see:"yes",learned:"can answers yes when at least one item passes.",inp:"",slip:{"bad": "out prn chs&v&big", "says": "", "why": "chs looks for a value. can runs your test."},ask:"Try it with 1&2&3.",answer:"v is 1&2&3\nbig dlm yno\n  n dpm num\n  big ert n>4\nout prn can&v&big",answerSee:"nay",cpp:""},
{name:"Roll It Up Block",short:"prn",chapter:"English++ Book Ch. 23 · Lists and Functions Together",icon:"i-play-circle",verb:"run",line: "out prn crl&v&1&times",explain:"Multiply all the numbers together. crl starts at a value and folds each item in with the function. The C++ is std::cout << epp::RolledUp(v, 1, times) << std::endl; A common slip is out prn crl&v&0&times: Starting at 0 makes everything 0. Times starts at 1.",say:"",category:"functions",goal:"Multiply all the numbers together.",prog:"v is 2&3&4\ntimes dlm num\n  a dpm num\n  b dpm num\n  times ert a*b\nout prn crl&v&1&times",see:"24",learned:"crl starts at a value and folds each item in with the function.",inp:"",slip:{"bad": "out prn crl&v&0&times", "says": "", "why": "Starting at 0 makes everything 0. Times starts at 1."},ask:"Add them all, starting at 0.",answer:"v is 2&3&4\nplus dlm num\n  a dpm num\n  b dpm num\n  plus ert a+b\nout prn crl&v&0&plus",answerSee:"9",cpp:"std::cout << epp::RolledUp(v, 1, times) << std::endl;"},
{name:"A Starting Value Block",short:"dpm",chapter:"English++ Book Ch. 24 · More About Functions",icon:"i-play-circle",verb:"run",line: "word dpm \"Hello\"",explain:"Give a value a default, used when none is given. dpm with a value makes that value the default. The C++ is void hello(std::string who, std::string word = \"Hello\");   (a default value) A common slip is word dpm Hello: No quotes, so it looks for a thing called Hello.",say:"",category:"functions",goal:"Give a value a default, used when none is given.",prog:"now say now\nnow say \"Bye\"\n\nsay dfn now\n  word dpm \"Hello\"\n  out prn word",see:"Hello\nBye",learned:"dpm with a value makes that value the default.",inp:"",slip:{"bad": "word dpm Hello", "says": "", "why": "No quotes, so it looks for a thing called Hello."},ask:"Make the default Hi.",answer:"now say now\n\nsay dfn now\n  word dpm \"Hi\"\n  out prn word",answerSee:"Hi",cpp:"void hello(std::string who, std::string word = \"Hello\");   (a default value)"},
{name:"Change the Real One Block",short:"dpm",chapter:"English++ Book Ch. 24 · More About Functions",icon:"i-play-circle",verb:"run",line: "n dpm ref@num",explain:"Let a function change the name you hand it. ref@num hands over the real name, not a copy. A common slip is n dpm num: num hands a copy, so x stays 1.",say:"",category:"functions",goal:"Let a function change the name you hand it.",prog:"x is 1\nnow bump x\nout prn x\n\nbump dfn now\n  n dpm ref@num\n  n add 1",see:"2",learned:"ref@num hands over the real name, not a copy.",inp:"",slip:{"bad": "n dpm num", "says": "", "why": "num hands a copy, so x stays 1."},ask:"Bump x twice.",answer:"x is 1\nnow bump x\nnow bump x\nout prn x\n\nbump dfn now\n  n dpm ref@num\n  n add 1",answerSee:"3",cpp:""},
{name:"Look but Don't Touch Block",short:"dpm",chapter:"English++ Book Ch. 24 · More About Functions",icon:"i-play-circle",verb:"run",line: "v dpm see@vec@num",explain:"Hand a big list in without copying it, and without changing it. see hands the real list in, but only to look at. The C++ is int top_of(const std::vector<int>& v) {   (see@ hands the list over without copying it) A common slip is v dpm vec@num: That copies the whole list each time. see is faster.",say:"",category:"functions",goal:"Hand a big list in without copying it, and without changing it.",prog:"v is 5&3&9\nout prn total&v\n\ntotal dfn num\n  v dpm see@vec@num\n  total ert csm&v",see:"17",learned:"see hands the real list in, but only to look at.",inp:"",slip:{"bad": "v dpm vec@num", "says": "", "why": "That copies the whole list each time. see is faster."},ask:"Hand in 1&2&3.",answer:"v is 1&2&3\nout prn total&v\n\ntotal dfn num\n  v dpm see@vec@num\n  total ert csm&v",answerSee:"6",cpp:"int top_of(const std::vector<int>& v) {   (see@ hands the list over without copying it)"},
{name:"Another Name Block",short:"mrf",chapter:"English++ Book Ch. 24 · More About Functions",icon:"i-play-circle",verb:"run",line: "also mrf x",explain:"Make a second name for the same box. mrf makes a reference: another name for the same box. The C++ is int& also = x; A common slip is also is x: is makes a copy, so x stays 1.",say:"",category:"functions",goal:"Make a second name for the same box.",prog:"x is 1\nalso mrf x\nalso add 1\nout prn x",see:"2",learned:"mrf makes a reference: another name for the same box.",inp:"",slip:{"bad": "also is x", "says": "", "why": "is makes a copy, so x stays 1."},ask:"Set also to 50. What is x?",answer:"x is 1\nalso mrf x\nalso is 50\nout prn x",answerSee:"50",cpp:"int& also = x;"},
{name:"Give Back Two Block",short:"dfn",chapter:"English++ Book Ch. 24 · More About Functions",icon:"i-play-circle",verb:"run",line: "split dfn tup@num@num",explain:"Give back two answers at once. tup holds a few values. Give them back with &. A common slip is split dfn num: num is one value. tup@num@num holds two.",say:"",category:"functions",goal:"Give back two answers at once.",prog:"a&b is split&17\nout prn a&b\n\nsplit dfn tup@num@num\n  n dpm num\n  q is n/5\n  r is n%5\n  split ert q&r",see:"3 2",learned:"tup holds a few values. Give them back with &.",inp:"",slip:{"bad": "split dfn num", "says": "", "why": "num is one value. tup@num@num holds two."},ask:"Split 23 by 5.",answer:"a&b is split&23\nout prn a&b\n\nsplit dfn tup@num@num\n  n dpm num\n  q is n/5\n  r is n%5\n  split ert q&r",answerSee:"4 3",cpp:""},
{name:"Check It Is Block",short:"seq",chapter:"English++ Book Ch. 25 · Checks and Tests",icon:"i-clipboard",verb:"check",line: "x seq 3",explain:"Stop the program if x is not 3. seq is a check: it stops the program unless the two are equal. The C++ is if (!(x == 3)) epp::ShouldFail(2, \"x seq 3\", x, 3); A common slip is x seq 4: x is 3, not 4, so the check stops the program with a message.",say:"",category:"checks-tests",goal:"Stop the program if x is not 3.",prog:"x is 3\nx seq 3\nout prn \"x is 3, all good\"",see:"x is 3, all good",learned:"seq is a check: it stops the program unless the two are equal.",inp:"",slip:{"bad": "x seq 4", "says": "", "why": "x is 3, not 4, so the check stops the program with a message."},ask:"Check that y is 10.",answer:"y is 10\ny seq 10\nout prn \"y is 10\"",answerSee:"y is 10",cpp:"if (!(x == 3)) epp::ShouldFail(2, \"x seq 3\", x, 3);"},
{name:"Check It Is Not Block",short:"sne",chapter:"English++ Book Ch. 25 · Checks and Tests",icon:"i-clipboard",verb:"check",line: "x sne 0",explain:"Make sure x is not 0 before you divide by it. sne stops the program unless the two are different. A common slip is x sne 4: x is 4, so the check stops the program.",say:"",category:"checks-tests",goal:"Make sure x is not 0 before you divide by it.",prog:"x is 4\nx sne 0\nout prn 12/x",see:"3",learned:"sne stops the program unless the two are different.",inp:"",slip:{"bad": "x sne 4", "says": "", "why": "x is 4, so the check stops the program."},ask:"Check that name is not empty.",answer:"name is \"Ada\"\nname sne \"\"\nout prn name",answerSee:"Ada",cpp:""},
{name:"Check It Is Bigger Block",short:"sgt",chapter:"English++ Book Ch. 25 · Checks and Tests",icon:"i-clipboard",verb:"check",line: "age sgt 0",explain:"Make sure an age is more than 0. sgt stops the program unless the left one is bigger. A common slip is age sgt 8: 8 is not bigger than 8, so the check stops the program.",say:"",category:"checks-tests",goal:"Make sure an age is more than 0.",prog:"age is 8\nage sgt 0\nout prn \"age ok\"",see:"age ok",learned:"sgt stops the program unless the left one is bigger.",inp:"",slip:{"bad": "age sgt 8", "says": "", "why": "8 is not bigger than 8, so the check stops the program."},ask:"Check that score is more than 50.",answer:"score is 70\nscore sgt 50\nout prn \"pass\"",answerSee:"pass",cpp:""},
{name:"Check At Least Block",short:"sge",chapter:"English++ Book Ch. 25 · Checks and Tests",icon:"i-clipboard",verb:"check",line: "lives sge 1",explain:"Make sure there is at least 1 life. sge stops the program unless the left one is bigger or the same. A common slip is lives sgt 1: sgt needs more than 1, so 1 life stops the program. sge lets 1 pass.",say:"",category:"checks-tests",goal:"Make sure there is at least 1 life.",prog:"lives is 1\nlives sge 1\nout prn \"still playing\"",see:"still playing",learned:"sge stops the program unless the left one is bigger or the same.",inp:"",slip:{"bad": "lives sgt 1", "says": "", "why": "sgt needs more than 1, so 1 life stops the program. sge lets 1 pass."},ask:"Check that coins is at least 5.",answer:"coins is 5\ncoins sge 5\nout prn \"enough\"",answerSee:"enough",cpp:""},
{name:"Check It Is Smaller Block",short:"slt",chapter:"English++ Book Ch. 25 · Checks and Tests",icon:"i-clipboard",verb:"check",line: "speed slt 100",explain:"Make sure the speed is under 100. slt stops the program unless the left one is smaller. A common slip is speed slt 60: 60 is not smaller than 60, so the check stops the program.",say:"",category:"checks-tests",goal:"Make sure the speed is under 100.",prog:"speed is 60\nspeed slt 100\nout prn \"safe\"",see:"safe",learned:"slt stops the program unless the left one is smaller.",inp:"",slip:{"bad": "speed slt 60", "says": "", "why": "60 is not smaller than 60, so the check stops the program."},ask:"Check that temp is under 40.",answer:"temp is 30\ntemp slt 40\nout prn \"fine\"",answerSee:"fine",cpp:""},
{name:"Check At Most Block",short:"sle",chapter:"English++ Book Ch. 25 · Checks and Tests",icon:"i-clipboard",verb:"check",line: "bag sle 10",explain:"Make sure the bag holds 10 things or fewer. sle stops the program unless the left one is smaller or the same. A common slip is bag slt 10: slt needs less than 10, so 10 stops the program. sle lets 10 pass.",say:"",category:"checks-tests",goal:"Make sure the bag holds 10 things or fewer.",prog:"bag is 10\nbag sle 10\nout prn \"it fits\"",see:"it fits",learned:"sle stops the program unless the left one is smaller or the same.",inp:"",slip:{"bad": "bag slt 10", "says": "", "why": "slt needs less than 10, so 10 stops the program. sle lets 10 pass."},ask:"Check that size is at most 3.",answer:"size is 3\nsize sle 3\nout prn \"small enough\"",answerSee:"small enough",cpp:""},
{name:"Write a Test Block",short:"bts",chapter:"English++ Book Ch. 25 · Checks and Tests",icon:"i-clipboard",verb:"check",line: "now bts \"adding small numbers\"",explain:"Write a test that checks add_up. bts makes a test with a name. Run Tests runs each test and says if it passed. The C++ is static void EppTest1() { A common slip is now bts adding: The test's name is text, so it needs quotes.",say:"",category:"checks-tests",goal:"Write a test that checks add_up.",prog:"out prn add_up&1&2\n\nnow bts \"adding small numbers\"\n  a is add_up&1&2\n  a seq 3\n\nadd_up dfn num\n  a dpm num\n  b dpm num\n  add_up ert a+b",see:"test: adding small numbers\n    passed\n1 of 1 tests passed.",learned:"bts makes a test with a name. Run Tests runs each test and says if it passed.",inp:"",slip:{"bad": "now bts adding", "says": "Line 3: I don't know adding yet. Make it first, like adding is 0.", "why": "The test's name is text, so it needs quotes."},ask:"Add a test that adding 0 changes nothing.",answer:"out prn add_up&5&0\n\nnow bts \"adding zero changes nothing\"\n  a is add_up&5&0\n  a seq 5\n\nadd_up dfn num\n  a dpm num\n  b dpm num\n  add_up ert a+b",answerSee:"test: adding zero changes nothing\n    passed\n1 of 1 tests passed.",cpp:"static void EppTest1() {"},
{name:"Make a Class Block",short:"dcl",chapter:"English++ Book Ch. 26 · Your Own Kinds of Things",icon:"i-say",verb:"find",line: "Dog dcl now",explain:"Make a new kind of thing called Dog. dcl makes a class: your own kind of thing. The lines moved in under it belong to it. The C++ is class Dog { A common slip is Dog dcl: Two words. Fill the last spot with now.",say:"",category:"classes",goal:"Make a new kind of thing called Dog.",prog:"rex mak Dog\nrex@name is \"Rex\"\nout prn rex@name\n\nDog dcl now\n  name dfd txt",see:"Rex",learned:"dcl makes a class: your own kind of thing. The lines moved in under it belong to it.",inp:"",slip:{"bad": "Dog dcl", "says": "Line 5: This line has 2 words. Every line has exactly 3: who, the root, and what. If there is nothing to say in a spot, fill it with now, like now ebk now.", "why": "Two words. Fill the last spot with now."},ask:"Make a Cat class with a name.",answer:"tom mak Cat\ntom@name is \"Tom\"\nout prn tom@name\n\nCat dcl now\n  name dfd txt",answerSee:"Tom",cpp:"class Dog {"},
{name:"A Field Block",short:"dfd",chapter:"English++ Book Ch. 26 · Your Own Kinds of Things",icon:"i-say",verb:"find",line: "age dfd 3",explain:"Give every Dog an age that starts at 3. dfd makes a field. Every Dog gets its own age. The C++ is int age = 3; A common slip is age is 3: Inside a class, a field is made with dfd, not is.",say:"",category:"classes",goal:"Give every Dog an age that starts at 3.",prog:"rex mak Dog\nout prn rex@age\n\nDog dcl now\n  age dfd 3",see:"3",learned:"dfd makes a field. Every Dog gets its own age.",inp:"",slip:{"bad": "age is 3", "says": "", "why": "Inside a class, a field is made with dfd, not is."},ask:"Give every Dog legs, starting at 4.",answer:"rex mak Dog\nout prn rex@legs\n\nDog dcl now\n  legs dfd 4",answerSee:"4",cpp:"int age = 3;"},
{name:"A Text Field Block",short:"dfd",chapter:"English++ Book Ch. 26 · Your Own Kinds of Things",icon:"i-say",verb:"find",line: "name dfd txt",explain:"Give every Dog a name that starts empty. dfd with a kind makes an empty field of that kind. A common slip is name dfd text: The kind is the 3-letter word txt.",say:"",category:"classes",goal:"Give every Dog a name that starts empty.",prog:"rex mak Dog\nrex@name is \"Rex\"\nout prn rex@name\n\nDog dcl now\n  name dfd txt",see:"Rex",learned:"dfd with a kind makes an empty field of that kind.",inp:"",slip:{"bad": "name dfd text", "says": "Line 6: I don't know text yet. Make it first, like text is 0.", "why": "The kind is the 3-letter word txt."},ask:"Add a color field to Dog.",answer:"rex mak Dog\nrex@color is \"brown\"\nout prn rex@color\n\nDog dcl now\n  color dfd txt",answerSee:"brown",cpp:""},
{name:"Reach Inside Block",short:"prn",chapter:"English++ Book Ch. 26 · Your Own Kinds of Things",icon:"i-say",verb:"find",line: "out prn rex@age",explain:"Read one field of one dog. @ reaches inside a thing to one of its fields. A common slip is out prn rex.age: English++ uses @ to reach inside, not a dot.",say:"",category:"classes",goal:"Read one field of one dog.",prog:"rex mak Dog\nout prn rex@age\n\nDog dcl now\n  age dfd 3",see:"3",learned:"@ reaches inside a thing to one of its fields.",inp:"",slip:{"bad": "out prn rex.age", "says": "Line 2: English++ has no dots, except inside a number like 2.5. Use @ to reach inside something: rex@speed. A file name goes in quotes.", "why": "English++ uses @ to reach inside, not a dot."},ask:"Print rex's legs.",answer:"rex mak Dog\nout prn rex@legs\n\nDog dcl now\n  legs dfd 4",answerSee:"4",cpp:""},
{name:"Change a Field Block",short:"is",chapter:"English++ Book Ch. 26 · Your Own Kinds of Things",icon:"i-say",verb:"find",line: "rex@age is 5",explain:"Change one dog's age. @ and is change one field of one thing. Other dogs keep their own age. A common slip is Dog@age is 5: Dog is the kind. Change the age of one dog, like rex.",say:"",category:"classes",goal:"Change one dog's age.",prog:"rex mak Dog\nrex@age is 5\nout prn rex@age\n\nDog dcl now\n  age dfd 3",see:"5",learned:"@ and is change one field of one thing. Other dogs keep their own age.",inp:"",slip:{"bad": "Dog@age is 5", "says": "Line 2: Dog has no shared age. Only fields made with dsh and functions made with dsf belong to the class itself.", "why": "Dog is the kind. Change the age of one dog, like rex."},ask:"Make rex 7.",answer:"rex mak Dog\nrex@age is 7\nout prn rex@age\n\nDog dcl now\n  age dfd 3",answerSee:"7",cpp:""},
{name:"A Method Block",short:"dfn",chapter:"English++ Book Ch. 26 · Your Own Kinds of Things",icon:"i-say",verb:"find",line: "bark dfn now",explain:"Give every Dog a bark. dfn inside a class makes a method: something every Dog can do. A common slip is bark dfn: Two words. Fill the last spot with now.",say:"",category:"classes",goal:"Give every Dog a bark.",prog:"rex mak Dog\nrex bark now\n\nDog dcl now\n  bark dfn now\n    out prn \"Woof!\"",see:"Woof!",learned:"dfn inside a class makes a method: something every Dog can do.",inp:"",slip:{"bad": "bark dfn", "says": "Line 5: This line has 2 words. Every line has exactly 3: who, the root, and what. If there is nothing to say in a spot, fill it with now, like now ebk now.", "why": "Two words. Fill the last spot with now."},ask:"Give Dog a sit method that prints Sitting.",answer:"rex mak Dog\nrex sit now\n\nDog dcl now\n  sit dfn now\n    out prn \"Sitting\"",answerSee:"Sitting",cpp:""},
{name:"Run a Method Block",short:"bark",chapter:"English++ Book Ch. 26 · Your Own Kinds of Things",icon:"i-say",verb:"find",line: "rex bark now",explain:"Tell rex to bark. thing method now runs that thing's method. The C++ is rex.bark(); A common slip is rex barks now: Dog has bark, not barks. The name must match.",say:"",category:"classes",goal:"Tell rex to bark.",prog:"rex mak Dog\nrex bark now\n\nDog dcl now\n  bark dfn now\n    out prn \"Woof!\"",see:"Woof!",learned:"thing method now runs that thing's method.",inp:"",slip:{"bad": "rex barks now", "says": "Line 2: Dog has no barks. Did you mean bark? It has: bark.", "why": "Dog has bark, not barks. The name must match."},ask:"Make rex bark twice.",answer:"rex mak Dog\nrex bark now\nrex bark now\n\nDog dcl now\n  bark dfn now\n    out prn \"Woof!\"",answerSee:"Woof!\nWoof!",cpp:"rex.bark();"},
{name:"A Maker Block",short:"dmk",chapter:"English++ Book Ch. 26 · Your Own Kinds of Things",icon:"i-say",verb:"find",line: "Dog dmk now",explain:"Run lines each time a new Dog is made. dmk makes the maker. It runs when a new Dog is made and can take values. The C++ is Dog(std::string n);\nDog::Dog(std::string n) { A common slip is Cat dmk now: Inside Dog, the maker must be named Dog.",say:"",category:"classes",goal:"Run lines each time a new Dog is made.",prog:"rex mak Dog&\"Rex\"\nrex bark now\n\nDog dcl now\n  name dfd txt\n  Dog dmk now\n    given dpm txt\n    name is given\n  bark dfn now\n    out prn \"@name says woof\"",see:"Rex says woof",learned:"dmk makes the maker. It runs when a new Dog is made and can take values.",inp:"",slip:{"bad": "Cat dmk now", "says": "Line 6: dmk starts with the class's name: Dog dmk now.", "why": "Inside Dog, the maker must be named Dog."},ask:"Make a dog called Bo.",answer:"bo mak Dog&\"Bo\"\nbo bark now\n\nDog dcl now\n  name dfd txt\n  Dog dmk now\n    given dpm txt\n    name is given\n  bark dfn now\n    out prn \"@name says woof\"",answerSee:"Bo says woof",cpp:"Dog(std::string n);\nDog::Dog(std::string n) {"},
{name:"Make One With a Name Block",short:"mak",chapter:"English++ Book Ch. 26 · Your Own Kinds of Things",icon:"i-say",verb:"find",line: "rex mak Dog&\"Rex\"",explain:"Make a Dog and hand its maker a name. mak Kind&value makes one thing and hands the value to its maker. A common slip is rex mak Dog: The maker takes a name, so you have to give one.",say:"",category:"classes",goal:"Make a Dog and hand its maker a name.",prog:"rex mak Dog&\"Rex\"\nrex bark now\n\nDog dcl now\n  name dfd txt\n  Dog dmk now\n    given dpm txt\n    name is given\n  bark dfn now\n    out prn \"@name says woof\"",see:"Rex says woof",learned:"mak Kind&value makes one thing and hands the value to its maker.",inp:"",slip:{"bad": "rex mak Dog", "says": "Line 1: Dog takes 1 value, but it was given 0.", "why": "The maker takes a name, so you have to give one."},ask:"Make two dogs, Ada and Bo.",answer:"a mak Dog&\"Ada\"\nb mak Dog&\"Bo\"\na bark now\nb bark now\n\nDog dcl now\n  name dfd txt\n  Dog dmk now\n    given dpm txt\n    name is given\n  bark dfn now\n    out prn \"@name says woof\"",answerSee:"Ada says woof\nBo says woof",cpp:""},
{name:"Use a Field in a Method Block",short:"prn",chapter:"English++ Book Ch. 26 · Your Own Kinds of Things",icon:"i-say",verb:"find",line: "out prn \"@name says woof\"",explain:"Let the method use the dog's own name. Inside a method, @name means this dog's own name. A common slip is out prn \"name says woof\": Without @, it prints the word name.",say:"",category:"classes",goal:"Let the method use the dog's own name.",prog:"rex mak Dog&\"Rex\"\nrex bark now\n\nDog dcl now\n  name dfd txt\n  Dog dmk now\n    given dpm txt\n    name is given\n  bark dfn now\n    out prn \"@name says woof\"",see:"Rex says woof",learned:"Inside a method, @name means this dog's own name.",inp:"",slip:{"bad": "out prn \"name says woof\"", "says": "", "why": "Without @, it prints the word name."},ask:"Make it print Rex wags.",answer:"rex mak Dog&\"Rex\"\nrex wag now\n\nDog dcl now\n  name dfd txt\n  Dog dmk now\n    given dpm txt\n    name is given\n  wag dfn now\n    out prn \"@name wags\"",answerSee:"Rex wags",cpp:""},
{name:"A Method That Answers Block",short:"dkn",chapter:"English++ Book Ch. 26 · Your Own Kinds of Things",icon:"i-say",verb:"find",line: "dog_years dkn num",explain:"Work out a dog's age in dog years. dkn makes a method that only looks. It can't change the dog. A common slip is dog_years dkn num: dkn only looks, so changing age inside it is refused.",say:"",category:"classes",goal:"Work out a dog's age in dog years.",prog:"rex mak Dog\nout prn rex@dog_years\n\nDog dcl now\n  age dfd 3\n  dog_years dkn num\n    dog_years ert age*7",see:"21",learned:"dkn makes a method that only looks. It can't change the dog.",inp:"",slip:{"bad": "dog_years dkn num\n    age add 1", "says": "", "why": "dkn only looks, so changing age inside it is refused."},ask:"Work out cat years: age times 6.",answer:"tom mak Cat\nout prn tom@cat_years\n\nCat dcl now\n  age dfd 3\n  cat_years dkn num\n    cat_years ert age*6",answerSee:"18",cpp:""},
{name:"A Secret Field Block",short:"dsc",chapter:"English++ Book Ch. 26 · Your Own Kinds of Things",icon:"i-say",verb:"find",line: "pin dsc 1234",explain:"Keep a field that only the class can see. dsc makes a secret field. Only the class's own methods can use it. A common slip is out prn b@pin: pin is a secret, so code outside the class can't read it.",say:"",category:"classes",goal:"Keep a field that only the class can see.",prog:"b mak Bank\nout prn b@check&1234\n\nBank dcl now\n  pin dsc 1234\n  check dfn yno\n    tried dpm num\n    check ert tried==pin",see:"yes",learned:"dsc makes a secret field. Only the class's own methods can use it.",inp:"",slip:{"bad": "out prn b@pin", "says": "Line 2: pin is a secret in Bank, so it can only be used inside it.", "why": "pin is a secret, so code outside the class can't read it."},ask:"Check with 1111. What prints?",answer:"b mak Bank\nout prn b@check&1111\n\nBank dcl now\n  pin dsc 1234\n  check dfn yno\n    tried dpm num\n    check ert tried==pin",answerSee:"nay",cpp:""},
{name:"A Shared Field Block",short:"dsh",chapter:"English++ Book Ch. 26 · Your Own Kinds of Things",icon:"i-say",verb:"find",line: "made dsh 0",explain:"Count how many dogs were made. dsh makes one field that every Dog shares. Reach it with Dog@made. The C++ is static inline int made = 0; A common slip is made dfd 0: dfd gives each dog its own count, so each one is just 1.",say:"",category:"classes",goal:"Count how many dogs were made.",prog:"a mak Dog\nb mak Dog\nout prn Dog@made\n\nDog dcl now\n  made dsh 0\n  Dog dmk now\n    made add 1",see:"2",learned:"dsh makes one field that every Dog shares. Reach it with Dog@made.",inp:"",slip:{"bad": "made dfd 0", "says": "", "why": "dfd gives each dog its own count, so each one is just 1."},ask:"Make three dogs. What prints?",answer:"a mak Dog\nb mak Dog\nc mak Dog\nout prn Dog@made\n\nDog dcl now\n  made dsh 0\n  Dog dmk now\n    made add 1",answerSee:"3",cpp:"static inline int made = 0;"},
{name:"Goodbye Block",short:"dds",chapter:"English++ Book Ch. 26 · Your Own Kinds of Things",icon:"i-say",verb:"find",line: "Dog dds now",explain:"Run lines when a Dog is gone. dds runs when the thing goes away, here at the end of the block. The C++ is ~Dog();\nDog::~Dog() { A common slip is Dog dds: Two words. Fill the last spot with now.",say:"",category:"classes",goal:"Run lines when a Dog is gone.",prog:"now bbl now\n  rex mak Dog\n  out prn \"inside\"\nout prn \"after\"\n\nDog dcl now\n  Dog dds now\n    out prn \"bye, dog\"",see:"inside\nbye, dog\nafter",learned:"dds runs when the thing goes away, here at the end of the block.",inp:"",slip:{"bad": "Dog dds", "says": "Line 7: This line has 2 words. Every line has exactly 3: who, the root, and what. If there is nothing to say in a spot, fill it with now, like now ebk now.", "why": "Two words. Fill the last spot with now."},ask:"Make it say see you instead.",answer:"now bbl now\n  rex mak Dog\nout prn \"after\"\n\nDog dcl now\n  Dog dds now\n    out prn \"see you\"",answerSee:"see you\nafter",cpp:"~Dog();\nDog::~Dog() {"},
{name:"This Thing Block",short:"is",chapter:"English++ Book Ch. 26 · Your Own Kinds of Things",icon:"i-say",verb:"find",line: "slf@x is x",explain:"Set the field x from a value that is also called x. slf means this thing. slf@x is the field, and x alone is the value handed in. The C++ is this->x = x; A common slip is x is x: That sets the value to itself. The field stays 0.",say:"",category:"classes",goal:"Set the field x from a value that is also called x.",prog:"p mak Spot&5\nout prn p@x\n\nSpot dcl now\n  x dfd 0\n  Spot dmk now\n    x dpm num\n    slf@x is x",see:"5",learned:"slf means this thing. slf@x is the field, and x alone is the value handed in.",inp:"",slip:{"bad": "x is x", "says": "", "why": "That sets the value to itself. The field stays 0."},ask:"Make a Spot with 9.",answer:"p mak Spot&9\nout prn p@x\n\nSpot dcl now\n  x dfd 0\n  Spot dmk now\n    x dpm num\n    slf@x is x",answerSee:"9",cpp:"this->x = x;"},
{name:"A Child Class Block",short:"dcl",chapter:"English++ Book Ch. 27 · Children",icon:"i-say",verb:"find",line: "Dog dcl Animal",explain:"Make Dog a child of Animal, so it gets all of Animal. Dog dcl Animal means a Dog is an Animal. It gets Animal's fields and methods. The C++ is class Dog : public Animal { A common slip is Dog dcl animal: Names care about big and small letters. The class is Animal.",say:"",category:"classes",goal:"Make Dog a child of Animal, so it gets all of Animal.",prog:"rex mak Dog\nrex speak now\n\nAnimal dcl now\n  speak dvr now\n    out prn \"...\"\n\nDog dcl Animal\n  wag dfn now\n    out prn \"wag\"",see:"...",learned:"Dog dcl Animal means a Dog is an Animal. It gets Animal's fields and methods.",inp:"",slip:{"bad": "Dog dcl animal", "says": "Line 8: I don't know the kind animal. Did you mean Animal? Kinds look like num, dec, txt, ltr, yno, vec@num, map@txt@num, or a class's name.", "why": "Names care about big and small letters. The class is Animal."},ask:"Make rex wag too.",answer:"rex mak Dog\nrex speak now\nrex wag now\n\nAnimal dcl now\n  speak dvr now\n    out prn \"...\"\n\nDog dcl Animal\n  wag dfn now\n    out prn \"wag\"",answerSee:"...\nwag",cpp:"class Dog : public Animal {"},
{name:"Can Be Redone Block",short:"dvr",chapter:"English++ Book Ch. 27 · Children",icon:"i-say",verb:"find",line: "speak dvr now",explain:"Let a child redo speak its own way. dvr makes a method that a child class may redo. A common slip is speak dfn now: A dfn method can't be redone. The child's dov is refused.",say:"",category:"classes",goal:"Let a child redo speak its own way.",prog:"rex mak Dog\nrex speak now\n\nAnimal dcl now\n  speak dvr now\n    out prn \"...\"\n\nDog dcl Animal\n  speak dov now\n    out prn \"Woof\"",see:"Woof",learned:"dvr makes a method that a child class may redo.",inp:"",slip:{"bad": "speak dfn now", "says": "", "why": "A dfn method can't be redone. The child's dov is refused."},ask:"Make a Cat that says Meow.",answer:"tom mak Cat\ntom speak now\n\nAnimal dcl now\n  speak dvr now\n    out prn \"...\"\n\nCat dcl Animal\n  speak dov now\n    out prn \"Meow\"",answerSee:"Meow",cpp:""},
{name:"Redo It Block",short:"dov",chapter:"English++ Book Ch. 27 · Children",icon:"i-say",verb:"find",line: "speak dov now",explain:"Make Dog say Woof instead of ... dov redoes the parent's method for this child. A common slip is speak dov: Two words. Fill the last spot with now.",say:"",category:"classes",goal:"Make Dog say Woof instead of ...",prog:"rex mak Dog\nrex speak now\n\nAnimal dcl now\n  speak dvr now\n    out prn \"...\"\n\nDog dcl Animal\n  speak dov now\n    out prn \"Woof\"",see:"Woof",learned:"dov redoes the parent's method for this child.",inp:"",slip:{"bad": "speak dov", "says": "Line 9: This line has 2 words. Every line has exactly 3: who, the root, and what. If there is nothing to say in a spot, fill it with now, like now ebk now.", "why": "Two words. Fill the last spot with now."},ask:"Make Dog say Grr.",answer:"rex mak Dog\nrex speak now\n\nAnimal dcl now\n  speak dvr now\n    out prn \"...\"\n\nDog dcl Animal\n  speak dov now\n    out prn \"Grr\"",answerSee:"Grr",cpp:""},
{name:"Hand It to the Parent Block",short:"dbs",chapter:"English++ Book Ch. 27 · Children",icon:"i-say",verb:"find",line: "now dbs given",explain:"Pass the name up to Animal's maker. dbs hands values to the parent's maker, so Animal is made first. The C++ is Dog::Dog(std::string given) : Animal(given) {   (dbs hands given to the parent's maker) A common slip is now dbs: Two words. Give what the parent needs: now dbs given.",say:"",category:"classes",goal:"Pass the name up to Animal's maker.",prog:"rex mak Dog&\"Rex\"\nout prn rex@name\n\nAnimal dcl now\n  name dfd txt\n  Animal dmk now\n    given dpm txt\n    name is given\n\nDog dcl Animal\n  Dog dmk now\n    given dpm txt\n    now dbs given",see:"Rex",learned:"dbs hands values to the parent's maker, so Animal is made first.",inp:"",slip:{"bad": "now dbs", "says": "Line 13: This line has 2 words. Every line has exactly 3: who, the root, and what. If there is nothing to say in a spot, fill it with now, like now ebk now.", "why": "Two words. Give what the parent needs: now dbs given."},ask:"Make a dog called Bo.",answer:"bo mak Dog&\"Bo\"\nout prn bo@name\n\nAnimal dcl now\n  name dfd txt\n  Animal dmk now\n    given dpm txt\n    name is given\n\nDog dcl Animal\n  Dog dmk now\n    given dpm txt\n    now dbs given",answerSee:"Bo",cpp:"Dog::Dog(std::string given) : Animal(given) {   (dbs hands given to the parent's maker)"},
{name:"Must Be Redone Block",short:"dmb",chapter:"English++ Book Ch. 27 · Children",icon:"i-say",verb:"find",line: "sound dmb txt",explain:"Say every animal must have a sound, but don't say what. dmb makes a method with no lines. Every child must redo it with dov. The C++ is virtual std::string sound() = 0; A common slip is a mak Animal: An Animal has no sound yet, so you can't make one. Make a child that redoes sound.",say:"",category:"classes",goal:"Say every animal must have a sound, but don't say what.",prog:"rex mak Dog\nout prn rex@sound\n\nAnimal dcl now\n  sound dmb txt\n\nDog dcl Animal\n  sound dov txt\n    sound ert \"Woof\"",see:"Woof",learned:"dmb makes a method with no lines. Every child must redo it with dov.",inp:"",slip:{"bad": "a mak Animal", "says": "Line 1: Animal can't be made by itself, because sound still has to be redone (dmb). Make a child that redoes it.", "why": "An Animal has no sound yet, so you can't make one. Make a child that redoes sound."},ask:"Add a Cat that gives back Meow.",answer:"tom mak Cat\nout prn tom@sound\n\nAnimal dcl now\n  sound dmb txt\n\nCat dcl Animal\n  sound dov txt\n    sound ert \"Meow\"",answerSee:"Meow",cpp:"virtual std::string sound() = 0;"},
{name:"A List of Children Block",short:"mak",chapter:"English++ Book Ch. 27 · Children",icon:"i-say",verb:"find",line: "pets mak vec@own@Animal",explain:"Keep dogs and cats in one list, and let each speak its own way. own@Animal holds any child of Animal. Each one runs its own speak. The C++ is std::vector<std::unique_ptr<Animal>> pets{}; A common slip is pets mak vec@Animal: A plain Animal list keeps only the Animal part, so every pet says ...",say:"",category:"classes",goal:"Keep dogs and cats in one list, and let each speak its own way.",prog:"pets mak vec@own@Animal\nd mwn Dog\npets add d\nc mwn Cat\npets add c\np fea pets\n  p speak now\n\nAnimal dcl now\n  speak dvr now\n    out prn \"...\"\n\nDog dcl Animal\n  speak dov now\n    out prn \"Woof\"\n\nCat dcl Animal\n  speak dov now\n    out prn \"Meow\"",see:"Woof\nMeow",learned:"own@Animal holds any child of Animal. Each one runs its own speak.",inp:"",slip:{"bad": "pets mak vec@Animal", "says": "", "why": "A plain Animal list keeps only the Animal part, so every pet says ..."},ask:"Add a second Dog.",answer:"pets mak vec@own@Animal\nd mwn Dog\npets add d\ne mwn Dog\npets add e\np fea pets\n  p speak now\n\nAnimal dcl now\n  speak dvr now\n    out prn \"...\"\n\nDog dcl Animal\n  speak dov now\n    out prn \"Woof\"",answerSee:"Woof\nWoof",cpp:"std::vector<std::unique_ptr<Animal>> pets{};"},
{name:"Two Parents Block",short:"dcl",chapter:"English++ Book Ch. 27 · Children",icon:"i-say",verb:"find",line: "Duck dcl Swimmer&Flyer",explain:"Make a Duck that can swim and fly. & joins parents, so a class can have more than one. A common slip is Duck dcl Swimmer Flyer: Four words. Join the parents with &.",say:"",category:"classes",goal:"Make a Duck that can swim and fly.",prog:"d mak Duck\nd swim now\nd fly now\n\nSwimmer dcl now\n  swim dfn now\n    out prn \"splash\"\n\nFlyer dcl now\n  fly dfn now\n    out prn \"flap\"\n\nDuck dcl Swimmer&Flyer",see:"splash\nflap",learned:"& joins parents, so a class can have more than one.",inp:"",slip:{"bad": "Duck dcl Swimmer Flyer", "says": "Line 13: This line has 4 words. Every line has exactly 3: who, the root, and what. Text with spaces goes in quotes, and & joins values into one word: add&1&2.", "why": "Four words. Join the parents with &."},ask:"Make a Frog that can only swim.",answer:"f mak Frog\nf swim now\n\nSwimmer dcl now\n  swim dfn now\n    out prn \"splash\"\n\nFrog dcl Swimmer",answerSee:"splash",cpp:""},
{name:"A Struct Block",short:"dst",chapter:"English++ Book Ch. 28 · More Kinds of Your Own",icon:"i-say",verb:"find",line: "Spot dst now",explain:"Keep x and y together as one Spot. dst makes a struct: a simple bundle of fields, open to everyone. The C++ is struct Spot { A common slip is Spot dst: Two words. Fill the last spot with now.",say:"",category:"classes",goal:"Keep x and y together as one Spot.",prog:"p is Spot&3&4\nout prn p@x+p@y\n\nSpot dst now\n  x dfd 0\n  y dfd 0",see:"7",learned:"dst makes a struct: a simple bundle of fields, open to everyone.",inp:"",slip:{"bad": "Spot dst", "says": "Line 4: This line has 2 words. Every line has exactly 3: who, the root, and what. If there is nothing to say in a spot, fill it with now, like now ebk now.", "why": "Two words. Fill the last spot with now."},ask:"Make a Spot at 10 and 20.",answer:"p is Spot&10&20\nout prn p@x+p@y\n\nSpot dst now\n  x dfd 0\n  y dfd 0",answerSee:"30",cpp:"struct Spot {"},
{name:"A Few Choices Block",short:"den",chapter:"English++ Book Ch. 28 · More Kinds of Your Own",icon:"i-say",verb:"find",line: "Mood den happy&sad",explain:"Make a kind with just a few choices. den makes an enum: a kind with a fixed list of choices. The C++ is enum class Mood { happy, sad }; A common slip is Mood den happy sad: Four words. Join the choices with &.",say:"",category:"classes",goal:"Make a kind with just a few choices.",prog:"m is Mood@sad\nm ieq Mood@sad\n  out prn \"oh no\"\n\nMood den happy&sad",see:"oh no",learned:"den makes an enum: a kind with a fixed list of choices.",inp:"",slip:{"bad": "Mood den happy sad", "says": "Line 5: This line has 4 words. Every line has exactly 3: who, the root, and what. Text with spaces goes in quotes, and & joins values into one word: add&1&2.", "why": "Four words. Join the choices with &."},ask:"Add a third choice, sleepy, and pick it.",answer:"m is Mood@sleepy\nm ieq Mood@sleepy\n  out prn \"zzz\"\n\nMood den happy&sad&sleepy",answerSee:"zzz",cpp:"enum class Mood { happy, sad };"},
{name:"Pick a Choice Block",short:"is",chapter:"English++ Book Ch. 28 · More Kinds of Your Own",icon:"i-say",verb:"find",line: "m is Mood@happy",explain:"Pick happy from Mood. Kind@choice picks one choice. The C++ is Mood m = Mood::happy; A common slip is m is Mood@glad: Mood has no glad. Pick one of its choices: happy or sad.",say:"",category:"classes",goal:"Pick happy from Mood.",prog:"m is Mood@happy\nm ieq Mood@happy\n  out prn \"yay\"\n\nMood den happy&sad",see:"yay",learned:"Kind@choice picks one choice.",inp:"",slip:{"bad": "m is Mood@glad", "says": "Line 1: Mood has no choice called glad. Its choices: happy, sad. Did you mean sad?", "why": "Mood has no glad. Pick one of its choices: happy or sad."},ask:"Pick sad instead.",answer:"m is Mood@sad\nm ieq Mood@sad\n  out prn \"oh no\"\n\nMood den happy&sad",answerSee:"oh no",cpp:"Mood m = Mood::happy;"},
{name:"Switch on a Choice Block",short:"bcs",chapter:"English++ Book Ch. 28 · More Kinds of Your Own",icon:"i-say",verb:"find",line: "now bcs happy",explain:"Do something different for each mood. Inside bsw, a case can name a choice from the enum. The C++ is case Mood::happy: { A common slip is now bcs \"happy\": happy is a choice, not text. No quotes.",say:"",category:"classes",goal:"Do something different for each mood.",prog:"m is Mood@sad\nm bsw now\n  now bcs happy\n    out prn \"yay\"\n  now bcs sad\n    out prn \"oh no\"\n\nMood den happy&sad",see:"oh no",learned:"Inside bsw, a case can name a choice from the enum.",inp:"",slip:{"bad": "now bcs \"happy\"", "says": "Line 3: bsw is checking a Mood, but \"happy\" is a text.", "why": "happy is a choice, not text. No quotes."},ask:"Set m to happy. What prints?",answer:"m is Mood@happy\nm bsw now\n  now bcs happy\n    out prn \"yay\"\n  now bcs sad\n    out prn \"oh no\"\n\nMood den happy&sad",answerSee:"yay",cpp:"case Mood::happy: {"},
{name:"Your Own Plus Block",short:"dop",chapter:"English++ Book Ch. 28 · More Kinds of Your Own",icon:"i-say",verb:"find",line: "+ dop Spot",explain:"Teach + how to add two Spots. dop teaches a mark like + what to do with your kind. The C++ is Spot operator+(const Spot& o);\nSpot Spot::operator+(const Spot& o) { A common slip is + dop: Two words. Say what it gives back: + dop Spot.",say:"",category:"classes",goal:"Teach + how to add two Spots.",prog:"a is Spot&1&2\nb is Spot&3&4\nc is a+b\nout prn c@x&c@y\n\nSpot dst now\n  x dfd 0\n  y dfd 0\n  + dop Spot\n    o dpm see@Spot\n    r is Spot&x+o@x&y+o@y\n    + ert r",see:"4 6",learned:"dop teaches a mark like + what to do with your kind.",inp:"",slip:{"bad": "+ dop", "says": "Line 9: This line has 2 words. Every line has exactly 3: who, the root, and what. If there is nothing to say in a spot, fill it with now, like now ebk now.", "why": "Two words. Say what it gives back: + dop Spot."},ask:"Add Spot 10&10 and Spot 1&1.",answer:"a is Spot&10&10\nb is Spot&1&1\nc is a+b\nout prn c@x&c@y\n\nSpot dst now\n  x dfd 0\n  y dfd 0\n  + dop Spot\n    o dpm see@Spot\n    r is Spot&x+o@x&y+o@y\n    + ert r",answerSee:"11 11",cpp:"Spot operator+(const Spot& o);\nSpot Spot::operator+(const Spot& o) {"},
{name:"A Short Name for a Kind Block",short:"dal",chapter:"English++ Book Ch. 28 · More Kinds of Your Own",icon:"i-say",verb:"find",line: "Row dal vec@num",explain:"Give vec@num a short name, Row. dal makes an alias: a new name for a kind you already have. The C++ is using Row = std::vector<int>; A common slip is Row dal vec: Say the whole kind: vec@num.",say:"",category:"classes",goal:"Give vec@num a short name, Row.",prog:"r mak Row\nr add 1\nr add 2\nout prn r\n\nRow dal vec@num",see:"[1, 2]",learned:"dal makes an alias: a new name for a kind you already have.",inp:"",slip:{"bad": "Row dal vec", "says": "Line 6: vec has to say what it holds: vec@num.", "why": "Say the whole kind: vec@num."},ask:"Make Names a short name for vec@txt.",answer:"n mak Names\nn add \"Ada\"\nout prn n\n\nNames dal vec@txt",answerSee:"[Ada]",cpp:"using Row = std::vector<int>;"},
{name:"A Stand-In Kind Block",short:"dtp",chapter:"English++ Book Ch. 29 · Any Kind",icon:"i-say",verb:"find",line: "T dtp now",explain:"Write one function that works for numbers and text. dtp makes T a stand-in kind. T is filled in each time the function is used. The C++ is template <typename T>   (written above the class or function under it) A common slip is bigger dfn T: Without T dtp now on the line above, T is not a kind yet.",say:"",category:"classes",goal:"Write one function that works for numbers and text.",prog:"out prn bigger&3&9\nout prn bigger&\"apple\"&\"pear\"\n\nT dtp now\nbigger dfn T\n  x dpm T\n  y dpm T\n  x igt y\n    bigger ert x\n  bigger ert y",see:"9\npear",learned:"dtp makes T a stand-in kind. T is filled in each time the function is used.",inp:"",slip:{"bad": "bigger dfn T", "says": "Line 4: I don't know the kind T. Kinds look like num, dec, txt, ltr, yno, vec@num, map@txt@num, or a class's name.", "why": "Without T dtp now on the line above, T is not a kind yet."},ask:"Use it with 2.5 and 1.5.",answer:"out prn bigger&2.5&1.5\n\nT dtp now\nbigger dfn T\n  x dpm T\n  y dpm T\n  x igt y\n    bigger ert x\n  bigger ert y",answerSee:"2.5",cpp:"template <typename T>   (written above the class or function under it)"},
{name:"A Box for Anything Block",short:"mak",chapter:"English++ Book Ch. 29 · Any Kind",icon:"i-say",verb:"find",line: "n mak Box@num",explain:"Make a Box that holds a number. Box@num fills T with num. Box@txt would fill it with text. The C++ is Box<int> n{}; A common slip is n mak Box: Box has to say what it holds: Box@num.",say:"",category:"classes",goal:"Make a Box that holds a number.",prog:"n mak Box@num\nn@item is 7\nout prn n@item\n\nT dtp now\nBox dcl now\n  item dfd T",see:"7",learned:"Box@num fills T with num. Box@txt would fill it with text.",inp:"",slip:{"bad": "n mak Box", "says": "Line 1: Box has to say what it holds: Box@num.", "why": "Box has to say what it holds: Box@num."},ask:"Make a Box for text.",answer:"t mak Box@txt\nt@item is \"hi\"\nout prn t@item\n\nT dtp now\nBox dcl now\n  item dfd T",answerSee:"hi",cpp:"Box<int> n{};"},
{name:"Take Any Kind Block",short:"dpm",chapter:"English++ Book Ch. 29 · Any Kind",icon:"i-say",verb:"find",line: "x dpm any",explain:"Take a value of any kind at all. any lets C++ work out the kind each time the function runs. The C++ is void show(auto x) {   (any lets the parameter be any kind) A common slip is x dpm anything: The word is any.",say:"",category:"classes",goal:"Take a value of any kind at all.",prog:"now show 5\nnow show \"five\"\n\nshow dfn now\n  x dpm any\n  out prn \"It is: @x\"",see:"It is: 5\nIt is: five",learned:"any lets C++ work out the kind each time the function runs.",inp:"",slip:{"bad": "x dpm anything", "says": "", "why": "The word is any."},ask:"Show yes.",answer:"now show yes\n\nshow dfn now\n  x dpm any\n  out prn \"It is: @x\"",answerSee:"It is: 1",cpp:"void show(auto x) {   (any lets the parameter be any kind)"},
{name:"Point At It Block",short:"mpt",chapter:"English++ Book Ch. 30 · Pointers",icon:"i-box",verb:"use",line: "p mpt x",explain:"Make p point at x. mpt makes a pointer. *p is the thing p points at. The C++ is int* p = &x; A common slip is p mpt 5: A pointer points at a name you made, not at a plain number.",say:"",category:"pointers",goal:"Make p point at x.",prog:"x is 5\np mpt x\nout prn *p",see:"5",learned:"mpt makes a pointer. *p is the thing p points at.",inp:"",slip:{"bad": "p mpt 5", "says": "Line 2: A pointer points at a thing you made, not a value like 5.", "why": "A pointer points at a name you made, not at a plain number."},ask:"Point q at y, which holds 8.",answer:"y is 8\nq mpt y\nout prn *q",answerSee:"8",cpp:"int* p = &x;"},
{name:"What It Points At Block",short:"prn",chapter:"English++ Book Ch. 30 · Pointers",icon:"i-box",verb:"use",line: "out prn *p",explain:"Print the value p points at. * in front of a pointer gives what it points at. The C++ is std::cout << *p << std::endl; A common slip is out prn p: That prints where x lives in memory, not 5.",say:"",category:"pointers",goal:"Print the value p points at.",prog:"x is 5\np mpt x\nout prn *p",see:"5",learned:"* in front of a pointer gives what it points at.",inp:"",slip:{"bad": "out prn p", "says": "", "why": "That prints where x lives in memory, not 5."},ask:"Point at y, which holds 2, and print it.",answer:"y is 2\np mpt y\nout prn *p",answerSee:"2",cpp:"std::cout << *p << std::endl;"},
{name:"Change Through It Block",short:"is",chapter:"English++ Book Ch. 30 · Pointers",icon:"i-box",verb:"use",line: "*p is 7",explain:"Change x by going through p. *p is changes the thing p points at, so x changes. The C++ is *p = 7; A common slip is p is 7: That changes the pointer, not x. Use *p.",say:"",category:"pointers",goal:"Change x by going through p.",prog:"x is 5\np mpt x\n*p is 7\nout prn x",see:"7",learned:"*p is changes the thing p points at, so x changes.",inp:"",slip:{"bad": "p is 7", "says": "Line 3: p is a ptr@num, so it can't take a whole number.", "why": "That changes the pointer, not x. Use *p."},ask:"Make x 100 through p.",answer:"x is 5\np mpt x\n*p is 100\nout prn x",answerSee:"100",cpp:"*p = 7;"},
{name:"A Pointer to Nothing Block",short:"mak",chapter:"English++ Book Ch. 30 · Pointers",icon:"i-box",verb:"use",line: "q mak ptr@num",explain:"Make a pointer that points at nothing yet. A new ptr@num starts as nil: nothing. The C++ is int* q = nullptr; A common slip is q mak ptr: Say what it points to: ptr@num.",say:"",category:"pointers",goal:"Make a pointer that points at nothing yet.",prog:"q mak ptr@num\nq ieq nil\n  out prn \"q points at nothing\"",see:"q points at nothing",learned:"A new ptr@num starts as nil: nothing.",inp:"",slip:{"bad": "q mak ptr", "says": "Line 1: ptr has to say what it holds: ptr@num.", "why": "Say what it points to: ptr@num."},ask:"Make a pointer to text and check it is nil.",answer:"q mak ptr@txt\nq ieq nil\n  out prn \"nothing yet\"",answerSee:"nothing yet",cpp:"int* q = nullptr;"},
{name:"Make With New Block",short:"mnw",chapter:"English++ Book Ch. 30 · Pointers",icon:"i-box",verb:"use",line: "old mnw Dog&\"Ann\"",explain:"Make a Dog with new. You clean it up yourself. mnw makes a new thing and gives a pointer to it. It stays until edl. A common slip is old mnw dog&\"Ann\": The kind is Dog, with a big D.",say:"",category:"pointers",goal:"Make a Dog with new. You clean it up yourself.",prog:"old mnw Dog&\"Ann\"\nold bark now\nnow edl old\n\nDog dcl now\n  name dfd txt\n  Dog dmk now\n    given dpm txt\n    name is given\n  bark dfn now\n    out prn \"@name says woof\"",see:"Ann says woof",learned:"mnw makes a new thing and gives a pointer to it. It stays until edl.",inp:"",slip:{"bad": "old mnw dog&\"Ann\"", "says": "Line 1: I don't know the kind dog. Did you mean Dog? Kinds look like num, dec, txt, ltr, yno, vec@num, map@txt@num, or a class's name.", "why": "The kind is Dog, with a big D."},ask:"Make one called Bo.",answer:"b mnw Dog&\"Bo\"\nb bark now\nnow edl b\n\nDog dcl now\n  name dfd txt\n  Dog dmk now\n    given dpm txt\n    name is given\n  bark dfn now\n    out prn \"@name says woof\"",answerSee:"Bo says woof",cpp:""},
{name:"Delete It Block",short:"edl",chapter:"English++ Book Ch. 30 · Pointers",icon:"i-box",verb:"use",line: "now edl old",explain:"Delete a thing you made with mnw. edl deletes the thing and sets the pointer to nil. A common slip is now edl: Two words. Say what to delete: now edl old.",say:"",category:"pointers",goal:"Delete a thing you made with mnw.",prog:"old mnw Dog&\"Ann\"\nold bark now\nnow edl old\nold ieq nil\n  out prn \"gone\"\n\nDog dcl now\n  name dfd txt\n  Dog dmk now\n    given dpm txt\n    name is given\n  bark dfn now\n    out prn \"@name says woof\"",see:"Ann says woof\ngone",learned:"edl deletes the thing and sets the pointer to nil.",inp:"",slip:{"bad": "now edl", "says": "Line 3: This line has 2 words. Every line has exactly 3: who, the root, and what. If there is nothing to say in a spot, fill it with now, like now ebk now.", "why": "Two words. Say what to delete: now edl old."},ask:"Make and delete a Dog called Cy.",answer:"c mnw Dog&\"Cy\"\nc bark now\nnow edl c\nc ieq nil\n  out prn \"gone\"\n\nDog dcl now\n  name dfd txt\n  Dog dmk now\n    given dpm txt\n    name is given\n  bark dfn now\n    out prn \"@name says woof\"",answerSee:"Cy says woof\ngone",cpp:""},
{name:"Owned by One Block",short:"mwn",chapter:"English++ Book Ch. 30 · Pointers",icon:"i-box",verb:"use",line: "d mwn Dog&\"Rex\"",explain:"Make a Dog that cleans itself up. mwn makes an owned pointer. When d is done, the Dog is cleaned up. No edl. The C++ is auto d = std::make_unique<Dog>(\"Rex\"); A common slip is d mwn Dgo&\"Rex\": A typo in the kind. The compiler doesn't know Dgo.",say:"",category:"pointers",goal:"Make a Dog that cleans itself up.",prog:"d mwn Dog&\"Rex\"\nd bark now\n\nDog dcl now\n  name dfd txt\n  Dog dmk now\n    given dpm txt\n    name is given\n  bark dfn now\n    out prn \"@name says woof\"",see:"Rex says woof",learned:"mwn makes an owned pointer. When d is done, the Dog is cleaned up. No edl.",inp:"",slip:{"bad": "d mwn Dgo&\"Rex\"", "says": "Line 1: I don't know the kind Dgo. Did you mean flo? Kinds look like num, dec, txt, ltr, yno, vec@num, map@txt@num, or a class's name.", "why": "A typo in the kind. The compiler doesn't know Dgo."},ask:"Make an owned Dog called Max.",answer:"m mwn Dog&\"Max\"\nm bark now\n\nDog dcl now\n  name dfd txt\n  Dog dmk now\n    given dpm txt\n    name is given\n  bark dfn now\n    out prn \"@name says woof\"",answerSee:"Max says woof",cpp:"auto d = std::make_unique<Dog>(\"Rex\");"},
{name:"Hand It Over Block",short:"mmv",chapter:"English++ Book Ch. 30 · Pointers",icon:"i-box",verb:"use",line: "e mmv d",explain:"Move the owned Dog from d to e. mmv moves a thing to a new owner. The old one is left empty. A common slip is e mmv dog: There is no dog. Move the name you made: e mmv d.",say:"",category:"pointers",goal:"Move the owned Dog from d to e.",prog:"d mwn Dog&\"Rex\"\ne mmv d\ne bark now\nd ieq nil\n  out prn \"d is empty now\"\n\nDog dcl now\n  name dfd txt\n  Dog dmk now\n    given dpm txt\n    name is given\n  bark dfn now\n    out prn \"@name says woof\"",see:"Rex says woof\nd is empty now",learned:"mmv moves a thing to a new owner. The old one is left empty.",inp:"",slip:{"bad": "e mmv dog", "says": "Line 2: I don't know dog yet. Make it first, like dog is 0. Did you mean Dog?", "why": "There is no dog. Move the name you made: e mmv d."},ask:"Move it again, from e to f.",answer:"d mwn Dog&\"Rex\"\ne mmv d\nf mmv e\nf bark now\n\nDog dcl now\n  name dfd txt\n  Dog dmk now\n    given dpm txt\n    name is given\n  bark dfn now\n    out prn \"@name says woof\"",answerSee:"Rex says woof",cpp:""},
{name:"Shared by Many Block",short:"msh",chapter:"English++ Book Ch. 30 · Pointers",icon:"i-box",verb:"use",line: "s1 msh Dog&\"Sam\"",explain:"Make a Dog that two names can share. msh makes a shared pointer. It counts its owners and cleans up after the last one. A common slip is s1 mwn Dog&\"Sam\": An owned pointer has only one owner, so it has no use_count, and C++ refuses the line. Use msh to share.",say:"",category:"pointers",goal:"Make a Dog that two names can share.",prog:"s1 msh Dog&\"Sam\"\ns2 is s1\ns2 bark now\nout prn s1@use_count\n\nDog dcl now\n  name dfd txt\n  Dog dmk now\n    given dpm txt\n    name is given\n  bark dfn now\n    out prn \"@name says woof\"",see:"Sam says woof\n2",learned:"msh makes a shared pointer. It counts its owners and cleans up after the last one.",inp:"",slip:{"bad": "s1 mwn Dog&\"Sam\"\ns2 is s1\nout prn s1@use_count", "says": "", "why": "An owned pointer has only one owner, so it has no use_count, and C++ refuses the line. Use msh to share."},ask:"Add a third sharer. What is use_count?",answer:"s1 msh Dog&\"Sam\"\ns2 is s1\ns3 is s1\nout prn s1@use_count\n\nDog dcl now\n  name dfd txt\n  Dog dmk now\n    given dpm txt\n    name is given\n  bark dfn now\n    out prn \"@name says woof\"",answerSee:"3",cpp:""},
{name:"A Family Field Block",short:"dfm",chapter:"English++ Book Ch. 31 · More Tricks for Your Classes",icon:"i-say",verb:"find",line: "energy dfm 5",explain:"Keep a field that children can use but others can't. dfm makes a family field: the class and its children can use it. The C++ is protected: int energy = 5; public: A common slip is out prn r@energy: energy is for the family only, so code outside can't read it.",say:"",category:"classes",goal:"Keep a field that children can use but others can't.",prog:"r mak Robot\nr run now\n\nMachine dcl now\n  energy dfm 5\n\nRobot dcl Machine\n  run dfn now\n    out prn \"energy: @energy\"",see:"energy: 5",learned:"dfm makes a family field: the class and its children can use it.",inp:"",slip:{"bad": "out prn r@energy", "says": "Line 2: energy is family only in Robot, so it can only be used inside it and its children.", "why": "energy is for the family only, so code outside can't read it."},ask:"Start energy at 9.",answer:"r mak Robot\nr run now\n\nMachine dcl now\n  energy dfm 9\n\nRobot dcl Machine\n  run dfn now\n    out prn \"energy: @energy\"",answerSee:"energy: 9",cpp:"protected: int energy = 5; public:"},
{name:"A Hidden Method Block",short:"dhd",chapter:"English++ Book Ch. 31 · More Tricks for Your Classes",icon:"i-say",verb:"find",line: "warm_up dhd now",explain:"Keep a method that only the class itself can run. dhd hides a method. Only the class's own methods can run it. A common slip is r warm_up now: warm_up is hidden, so code outside the class can't run it.",say:"",category:"classes",goal:"Keep a method that only the class itself can run.",prog:"r mak Robot\nr start now\n\nRobot dcl now\n  start dfn now\n    now warm_up now\n    out prn \"Ready!\"\n  warm_up dhd now\n    out prn \"Warming up...\"",see:"Warming up...\nReady!",learned:"dhd hides a method. Only the class's own methods can run it.",inp:"",slip:{"bad": "r warm_up now", "says": "Line 2: warm_up is a secret in Robot, so it can only be used inside it.", "why": "warm_up is hidden, so code outside the class can't run it."},ask:"Add a hidden beep that start runs too.",answer:"r mak Robot\nr start now\n\nRobot dcl now\n  start dfn now\n    now beep now\n    out prn \"Ready!\"\n  beep dhd now\n    out prn \"beep\"",answerSee:"beep\nReady!",cpp:""},
{name:"A Family Method Block",short:"dfy",chapter:"English++ Book Ch. 31 · More Tricks for Your Classes",icon:"i-say",verb:"find",line: "recharge dfy now",explain:"Make a method that children can run but others can't. dfy makes a family method: the class and its children can run it. A common slip is r recharge now: recharge is for the family only, so code outside can't run it.",say:"",category:"classes",goal:"Make a method that children can run but others can't.",prog:"r mak Robot\nr wake now\n\nMachine dcl now\n  recharge dfy now\n    out prn \"charging\"\n\nRobot dcl Machine\n  wake dfn now\n    now recharge now\n    out prn \"awake\"",see:"charging\nawake",learned:"dfy makes a family method: the class and its children can run it.",inp:"",slip:{"bad": "r recharge now", "says": "Line 2: recharge is family only in Machine, so it can only be used inside it and its children.", "why": "recharge is for the family only, so code outside can't run it."},ask:"Make it print full power.",answer:"r mak Robot\nr wake now\n\nMachine dcl now\n  recharge dfy now\n    out prn \"full power\"\n\nRobot dcl Machine\n  wake dfn now\n    now recharge now",answerSee:"full power",cpp:""},
{name:"A Shared Method Block",short:"dsf",chapter:"English++ Book Ch. 31 · More Tricks for Your Classes",icon:"i-say",verb:"find",line: "report dsf txt",explain:"Make a method that belongs to the kind, not to one thing. dsf makes a shared method. Run it on the kind: Dog@report&. The C++ is static std::string report();\nstd::string Dog::report() { A common slip is report dfn txt: A dfn method needs one dog to run on, so Dog@report& is refused when C++ builds it. dsf runs on the kind itself.",say:"",category:"classes",goal:"Make a method that belongs to the kind, not to one thing.",prog:"a mak Dog\nb mak Dog\nout prn Dog@report&\n\nDog dcl now\n  made dsh 0\n  Dog dmk now\n    made add 1\n  report dsf txt\n    report ert \"Dogs: \"+txt&made",see:"Dogs: 2",learned:"dsf makes a shared method. Run it on the kind: Dog@report&.",inp:"",slip:{"bad": "report dfn txt", "says": "", "why": "A dfn method needs one dog to run on, so Dog@report& is refused when C++ builds it. dsf runs on the kind itself."},ask:"Make one more Dog. What prints?",answer:"a mak Dog\nb mak Dog\nc mak Dog\nout prn Dog@report&\n\nDog dcl now\n  made dsh 0\n  Dog dmk now\n    made add 1\n  report dsf txt\n    report ert \"Dogs: \"+txt&made",answerSee:"Dogs: 3",cpp:"static std::string report();\nstd::string Dog::report() {"},
{name:"Try Something Block",short:"btr",chapter:"English++ Book Ch. 33 · When Things Go Wrong",icon:"i-shield-check",verb:"try",line: "now btr now",explain:"Try lines that might go wrong. btr tries the lines under it. If one throws a problem, bch catches it. The C++ is try { A common slip is now btr: Two words. Fill the last spot with now.",say:"",category:"errors",goal:"Try lines that might go wrong.",prog:"now btr now\n  now etw \"oops\"\ne bch now\n  out prn \"caught: @e\"",see:"caught: oops",learned:"btr tries the lines under it. If one throws a problem, bch catches it.",inp:"",slip:{"bad": "now btr", "says": "Line 1: This line has 2 words. Every line has exactly 3: who, the root, and what. If there is nothing to say in a spot, fill it with now, like now ebk now.", "why": "Two words. Fill the last spot with now."},ask:"Throw the problem too hot instead.",answer:"now btr now\n  now etw \"too hot\"\ne bch now\n  out prn \"caught: @e\"",answerSee:"caught: too hot",cpp:"try {"},
{name:"Catch the Problem Block",short:"bch",chapter:"English++ Book Ch. 33 · When Things Go Wrong",icon:"i-shield-check",verb:"try",line: "e bch now",explain:"Catch the problem and keep going. bch catches the problem. e holds its message. The C++ is } catch (const std::exception& e) { A common slip is e bch now: The print is not moved in, so it is not part of the catch.",say:"",category:"errors",goal:"Catch the problem and keep going.",prog:"now btr now\n  now etw \"oops\"\ne bch now\n  out prn \"caught: @e\"\nout prn \"still running\"",see:"caught: oops\nstill running",learned:"bch catches the problem. e holds its message.",inp:"",slip:{"bad": "e bch now\nout prn \"caught: @e\"", "says": "", "why": "The print is not moved in, so it is not part of the catch."},ask:"Print sorry, then the message.",answer:"now btr now\n  now etw \"oops\"\ne bch now\n  out prn \"sorry: @e\"",answerSee:"sorry: oops",cpp:"} catch (const std::exception& e) {"},
{name:"Throw a Problem Block",short:"etw",chapter:"English++ Book Ch. 33 · When Things Go Wrong",icon:"i-shield-check",verb:"try",line: "now etw \"too big\"",explain:"Stop a function with a problem when a value is bad. etw throws a problem. The nearest bch catches it. A common slip is now etw too big: Four words. The message is text, so it needs quotes.",say:"",category:"errors",goal:"Stop a function with a problem when a value is bad.",prog:"now btr now\n  now check 50\ne bch now\n  out prn e\n\ncheck dfn now\n  n dpm num\n  n igt 10\n    now etw \"too big\"\n  out prn \"fine\"",see:"too big",learned:"etw throws a problem. The nearest bch catches it.",inp:"",slip:{"bad": "now etw too big", "says": "Line 9: This line has 4 words. Every line has exactly 3: who, the root, and what. Text with spaces goes in quotes, and & joins values into one word: add&1&2.", "why": "Four words. The message is text, so it needs quotes."},ask:"Run check with 5. What prints?",answer:"now btr now\n  now check 5\ne bch now\n  out prn e\n\ncheck dfn now\n  n dpm num\n  n igt 10\n    now etw \"too big\"\n  out prn \"fine\"",answerSee:"fine",cpp:""},
{name:"A Bad Number Block",short:"is",chapter:"English++ Book Ch. 33 · When Things Go Wrong",icon:"i-shield-check",verb:"try",line: "n is tnm&\"abc\"",explain:"Catch a text that is not a number. tnm throws a problem when the text holds no number. A common slip is n is tnm&abc: No quotes, so it looks for a thing called abc.",say:"",category:"errors",goal:"Catch a text that is not a number.",prog:"now btr now\n  n is tnm&\"abc\"\n  out prn n\ne bch now\n  out prn \"that was not a number\"",see:"that was not a number",learned:"tnm throws a problem when the text holds no number.",inp:"",slip:{"bad": "n is tnm&abc", "says": "Line 2: I don't know abc yet. Make it first, like abc is 0.", "why": "No quotes, so it looks for a thing called abc."},ask:"Try it with 42. What prints?",answer:"now btr now\n  n is tnm&\"42\"\n  out prn n\ne bch now\n  out prn \"that was not a number\"",answerSee:"42",cpp:""},
{name:"Nobody Catches It Block",short:"etw",chapter:"English++ Book Ch. 33 · When Things Go Wrong",icon:"i-shield-check",verb:"try",line: "now etw \"no plan\"",explain:"See what happens when no one catches a problem. A problem nobody catches stops the program and says why. A common slip is now etw no plan: Four words. Put the message in quotes.",say:"",category:"errors",goal:"See what happens when no one catches a problem.",prog:"out prn \"start\"\nnow etw \"no plan\"\nout prn \"never printed\"",see:"start\n\nThe program stopped on line 2:\n    now etw \"no plan\"\nThe problem: no plan   (on the problem screen)",learned:"A problem nobody catches stops the program and says why.",inp:"",slip:{"bad": "now etw no plan", "says": "Line 2: This line has 4 words. Every line has exactly 3: who, the root, and what. Text with spaces goes in quotes, and & joins values into one word: add&1&2.", "why": "Four words. Put the message in quotes."},ask:"Catch it this time.",answer:"out prn \"start\"\nnow btr now\n  now etw \"no plan\"\ne bch now\n  out prn \"caught it\"",answerSee:"start\ncaught it",cpp:""},
{name:"Huge From Text Block",short:"hug&",chapter:"English++ Book Ch. 34 · Bits and Huge Numbers",icon:"i-star",verb:"read",line: "x is hug&\"123456789012345678901234567890\"",explain:"Makes x a huge number from the text \"123456789012345678901234567890\", too big for a normal number. The C++ is epp::Huge x = epp::Huge(\"123456789012345678901234567890\"); Leaving off hug& still builds, but prints a wrong number: -4362896299872285998.",say:"",category:"bits-big"},
{name:"Complex Block",short:"cpx",chapter:"English++ Book Ch. 34 · Bits and Huge Numbers",icon:"i-waves",verb:"pair",line: "p mak cpx&1.0&2.0",explain:"Makes a complex number p with real part 1.0 and imaginary part 2.0. The C++ is std::complex<double> p(1.0, 2.0); A common slip is giving three numbers: the compiler says a complex number is made with its two parts.",say:"",category:"bits-big"},
{name:"Bit And Block",short:"nnd",chapter:"English++ Book Ch. 34 · Bits and Huge Numbers",icon:"i-box",verb:"bit",line: "out prn nnd&a&b",explain:"Prints the bits that are on in both a and b; 6 is 110 and 3 is 011, so it prints 2. The C++ is std::cout << (a & b) << std::endl; A common slip is out prn a&b: the & only joins values, so it prints 6 3.",say:"",category:"bits-big"},
{name:"Bit Or Block",short:"nor",chapter:"English++ Book Ch. 34 · Bits and Huge Numbers",icon:"i-box",verb:"bit",line: "out prn nor&a&b",explain:"Prints the bits that are on in a or b; 6 is 110 and 3 is 011, so it prints 7. The C++ is std::cout << (a | b) << std::endl; A common slip is C++'s a|b: the compiler refuses the single bar and points to aor.",say:"",category:"bits-big"},
{name:"Bit Xor Block",short:"nxr",chapter:"English++ Book Ch. 34 · Bits and Huge Numbers",icon:"i-box",verb:"bit",line: "out prn nxr&a&b",explain:"Prints the bits on in just one of a and b; 6 is 110 and 3 is 011, so it prints 5. The C++ is std::cout << (a ^ b) << std::endl; A common slip is C++'s a^b: the compiler refuses the hat and points to npw for powers and axr for bits.",say:"",category:"bits-big"},
{name:"Bit Not Block",short:"nnt",chapter:"English++ Book Ch. 34 · Bits and Huge Numbers",icon:"i-box",verb:"bit",line: "out prn nnt&a",explain:"Prints a, which is 6, with every bit flipped: -7. The C++ is std::cout << (~(a)) << std::endl; A common slip is C++'s tilde, ~a: the compiler refuses it and points to ant.",say:"",category:"bits-big"},
{name:"Shift Left Block",short:"nsl",chapter:"English++ Book Ch. 34 · Bits and Huge Numbers",icon:"i-box",verb:"shift",line: "out prn nsl&a&2",explain:"Prints a, which is 6, with its bits moved 2 places left: 24. The C++ is std::cout << (a << 2) << std::endl; A common slip is C++'s a<<2: the compiler refuses it and says << is written with a root.",say:"",category:"bits-big"},
{name:"Shift Right Block",short:"nsr",chapter:"English++ Book Ch. 34 · Bits and Huge Numbers",icon:"i-box",verb:"shift",line: "out prn nsr&a&1",explain:"Prints a, which is 6, with its bits moved 1 place right: 3. The C++ is std::cout << (a >> 1) << std::endl; A common slip is leaving off how far, nsr&a: nsr takes 2 values.",say:"",category:"bits-big"},
{name:"Bytes Size Block",short:"nsz",chapter:"English++ Book Ch. 34 · Bits and Huge Numbers",icon:"i-box",verb:"size",line: "out prn nsz&x",explain:"Prints how many bytes x takes in memory; x is a whole number, so it prints 4. The C++ is std::cout << static_cast<int>(sizeof(x)) << std::endl; A common slip is asking about a kind, nsz&num: num is a kind, not a value, and the compiler refuses it.",say:"",category:"bits-big"},
{name:"Lowest Number Block",short:"nlw",chapter:"English++ Book Ch. 34 · Bits and Huge Numbers",icon:"i-box",verb:"lowest",line: "out prn nlw",explain:"Prints the lowest value a whole number box can hold: -2147483648. The C++ is std::cout << std::numeric_limits<int>::lowest() << std::endl; A common slip is giving it a value, nlw&1: nlw takes no values.",say:"",category:"bits-big"},
{name:"Huge Positive Block",short:"pbg",chapter:"English++ Book Ch. 34 · Bits and Huge Numbers",icon:"i-box",verb:"big",line: "huge mak pbg",explain:"Makes an empty box named huge for a very big whole number that is never below zero. The C++ is unsigned long long huge{}; A common slip is skipping this line: huge is 18446744073709551615 alone makes an int, and printing it gives -1.",say:"",category:"bits-big",mk:"46.10"},
{name:"Write File Block",short:"hwr",chapter:"English++ Book Ch. 35 · Files",icon:"i-file",verb:"save",line: "\"a.txt\" hwr \"hello\"",explain:"Writes \"hello\" into the file a.txt, replacing whatever was there; no line end is added. The C++ is epp::WriteWholeFile(\"a.txt\", \"hello\"); A common slip is writing twice and expecting both: a second hwr \"bye\" leaves only bye.",say:"",category:"files"},
{name:"Append Block",short:"hap",chapter:"English++ Book Ch. 35 · Files",icon:"i-file",verb:"add on",line: "\"a.txt\" hap \"more\"",explain:"Adds \"more\" to the end of the file a.txt, keeping what was already there. The C++ is epp::AppendToFile(\"a.txt\", \"more\"); No line end is added for you: after \"one\", two hap \"more\" lines give onemoremore. Add \\n yourself.",say:"",category:"files"},
{name:"Copy File Block",short:"hcp b",chapter:"English++ Book Ch. 35 · Files",icon:"i-box",verb:"use",line: "\"a\" hcp \"b\"",explain:"Copies the file \"a\" to \"b\", writing over b if it is already there. The C++ is std::filesystem::copy_file(\"a\", \"b\", std::filesystem::copy_options::overwrite_existing); A common slip is copying a file that does not exist: the program stops with a filesystem error, cannot copy file.",say:"",category:"files"},
{name:"Move File Block",short:"hmv b",chapter:"English++ Book Ch. 35 · Files",icon:"i-box",verb:"use",line: "\"a\" hmv \"b\"",explain:"Moves the file \"a\" to the new name \"b\", so it is only at b afterwards. The C++ is std::filesystem::rename(\"a\", \"b\"); A common slip is moving a file that does not exist: the program stops with a filesystem error, cannot rename.",say:"",category:"files"},
{name:"Remove File Block",short:"a.txt hrm",chapter:"English++ Book Ch. 35 · Files",icon:"i-box",verb:"use",line: "\"a.txt\" hrm now",explain:"Removes \"a.txt\". It is fine if the file is not there. The C++ is std::filesystem::remove_all(\"a.txt\"); Careful: on a folder it removes everything inside too; after \"box\" hrm now, hex&\"box/a.txt\" prints nay.",say:"",category:"files"},
{name:"Make Folder Block",short:"box hmk",chapter:"English++ Book Ch. 35 · Files",icon:"i-box",verb:"use",line: "\"box\" hmk now",explain:"Makes the folder \"box\", along with any missing folders above it. The C++ is std::filesystem::create_directories(\"box\"); A common slip is writing into a folder that was never made: \"nobox/a.txt\" hwr \"hi\" stops with I can't write the file nobox/a.txt.",say:"",category:"files"},
{name:"Open To Read Block",short:"mfi a.txt",chapter:"English++ Book Ch. 35 · Files",icon:"i-box",verb:"use",line: "f mfi \"a.txt\"",explain:"Opens \"a.txt\" for reading, through the name f. The C++ is std::ifstream f(\"a.txt\"); A common slip is expecting an error when the file is missing: reading a line from \"nope.txt\" gives empty text and the program carries on.",say:"",category:"files"},
{name:"Open To Write Block",short:"mfo a.txt",chapter:"English++ Book Ch. 35 · Files",icon:"i-box",verb:"use",line: "f mfo \"a.txt\"",explain:"Opens \"a.txt\" for writing, through the name f. The C++ is std::ofstream f(\"a.txt\"); A common slip is expecting it to add to the end: mfo empties a file that already exists, so after it hsz&\"a.txt\" prints 0.",say:"",category:"files"},
{name:"Open Later Block",short:"open later.txt",chapter:"English++ Book Ch. 35 · Files",icon:"i-play",verb:"call",line: "f open \"later.txt\"",explain:"Asks the file f, made empty with f mak ofs, to open \"later.txt\" for writing; it then writes hi into it. The C++ is f.open(\"later.txt\"); A common slip is skipping f mak ofs: f open \"later.txt\" alone is stopped with I don't know f yet.",say:"",category:"files"},
{name:"Hand A File Block",short:"note_it f&finished",chapter:"English++ Book Ch. 35 · Files",icon:"i-play",verb:"call",line: "now note_it f&\"finished\"",explain:"Runs note_it with the open file f and the text \"finished\", so it writes - finished into log.txt. The C++ is note_it(f, \"finished\"); A common slip is a space instead of &: now note_it f \"finished\" is 4 words, and the compiler stops it.",say:"",category:"files"},
{name:"Hand A Group Block",short:"show_all g",chapter:"English++ Book Ch. 35 · Files",icon:"i-play",verb:"call",line: "now show_all g",explain:"Runs show_all with g, the file opened to read log.txt, so it prints - started and - finished. The C++ is show_all(g); A common slip is handing it the file name: now show_all \"log.txt\" is stopped because show_all wants a file to read, but \"log.txt\" is a text.",say:"",category:"files"},
{name:"Line From File Block",short:"gln f 2",chapter:"English++ Book Ch. 35 · Files",icon:"i-box",verb:"use",line: "rest gln f",explain:"Reads the rest of the current line of f into rest. After a get f reads 7 and 8, it takes the leftover end of that line, so the next read starts at last line. The C++ is std::getline(f, rest); A common slip is leaving it out: the next line read is then empty, and an extra blank line prints.",say:"",category:"files"},
{name:"Whole File Block",short:"hrd",chapter:"English++ Book Ch. 35 · Files",icon:"i-box",verb:"read",line: "out prn hrd&\"notes.txt\"",explain:"Reads all of \"notes.txt\" and prints it: Remember the milk. and then an empty line, since the file ends with its own new line. The C++ is std::cout << epp::ReadWholeFile(std::string(\"notes.txt\")) << std::endl; A common slip is a missing file: the program stops with I can't open the file missing.txt.",say:"",category:"files"},
{name:"File Lines Block",short:"hln",chapter:"English++ Book Ch. 35 · Files",icon:"i-box",verb:"lines",line: "out prn hln&name",explain:"Reads the file named in name, notes.txt, and prints its lines as a list: [one, two]. The C++ is std::cout << epp::ReadLines(name) << std::endl; A common slip is a file name with no quotes: hln&notes.txt is stopped, since English++ has no dots outside a number.",say:"",category:"files"},
{name:"File Exists Block",short:"hex",chapter:"English++ Book Ch. 35 · Files",icon:"i-box",verb:"exists",line: "out prn hex&name",explain:"Prints yes or nay for whether the file named in name, notes.txt, exists: nay before it is written, yes after, nay after hrm. The C++ is std::cout << (std::filesystem::exists(name) ? \"yes\" : \"nay\") << std::endl; A common slip is a typo in the name: hex&nme is stopped with I don't know nme yet.",say:"",category:"files"},
{name:"File Size Block",short:"hsz",chapter:"English++ Book Ch. 35 · Files",icon:"i-box",verb:"size",line: "out prn hsz&name",explain:"Prints how many bytes are in the file named in name; it holds hello, so it prints 5. The C++ is std::filesystem::file_size(name) inside the print. A common slip is asking the size of a missing file: the program stops with a filesystem error, cannot get file size. Check with hex first.",say:"",category:"files"},
{name:"Folder List Block",short:"hls",chapter:"English++ Book Ch. 35 · Files",icon:"i-box",verb:"files",line: "out prn hls&\"box\"",explain:"Prints the names of the files in the folder \"box\"; after the copy and move it prints [a.txt, c.txt]. The C++ is std::cout << epp::ListFolder(std::string(\"box\")) << std::endl; A common slip is trusting an empty list: hls&\"nobox\" on a folder that does not exist also prints [], with no error.",say:"",category:"files"},
{name:"Write Stream Block",short:"ofs",chapter:"English++ Book Ch. 35 · Files",icon:"i-box",verb:"file",line: "file dpm ref@ofs",explain:"Says note_it takes file, a reference to the caller's open file to write, so both - started and - finished land in one log. The C++ is void note_it(std::ofstream& file, std::string what) { A common slip is leaving off ref@: file dpm ofs takes the file over, and later writes by the caller are lost.",say:"",category:"files",mk:"46.21"},
{name:"Read Stream Block",short:"ifs",chapter:"English++ Book Ch. 35 · Files",icon:"i-box",verb:"file",line: "file dpm ref@ifs",explain:"Says show_all takes file, a reference to the caller's open file to read, and prints each of its lines: - started, - finished. The C++ is void show_all(std::ifstream& file) { A common slip is passing a file opened to write: show_all wants a file to read, so the compiler stops it.",say:"",category:"files",mk:"46.21"},
{name:"Wait Block",short:"rwt",chapter:"English++ Book Ch. 37 · The Clock",icon:"i-hourglass",verb:"wait",line: "now rwt 100",explain:"Pauses the program for 100 milliseconds, a tenth of a second, then goes on. The C++ is std::this_thread::sleep_for(std::chrono::milliseconds(100)); A common slip is thinking the number is seconds: now rwt 1 waits just one millisecond.",say:"",category:"clock-threads"},
{name:"Today Date Block",short:"kda",chapter:"English++ Book Ch. 37 · The Clock",icon:"i-nodes",verb:"todays",line: "out prn kda",explain:"Prints today's date, like 2026-11-28; it changes with the day it runs. The C++ is std::cout << epp::DateTodayText() << std::endl; A common slip is the plain word: out prn date stops the build, and the compiler asks if you meant kda.",say:"",category:"clock-threads"},
{name:"Time Now Block",short:"ktm",chapter:"English++ Book Ch. 37 · The Clock",icon:"i-nodes",verb:"time",line: "out prn ktm",explain:"Prints the clock time right now, like 21:23:55. The C++ is std::cout << epp::TimeNowText() << std::endl; A common slip is a long name like out prn time: time is not a root, so the compiler says it doesn't know time yet.",say:"",category:"clock-threads"},
{name:"Week Day Block",short:"kwk",chapter:"English++ Book Ch. 37 · The Clock",icon:"i-nodes",verb:"day",line: "out prn kwk",explain:"Prints today's day name, like Saturday. The C++ is std::cout << epp::DayOfWeekText() << std::endl; A common slip is handing it a value, as in kwk&1; kwk takes no values, and the compiler says so.",say:"",category:"clock-threads"},
{name:"Current Year Block",short:"kyr",chapter:"English++ Book Ch. 37 · The Clock",icon:"i-nodes",verb:"year",line: "out prn kyr",explain:"Prints the year it is now, like 2026. The C++ is std::cout << epp::CurrentYear() << std::endl; A common slip is spelling the word out, as in kyear; the root is just kyr, and the compiler says it doesn't know kyear yet.",say:"",category:"clock-threads"},
{name:"Current Month Block",short:"kmo",chapter:"English++ Book Ch. 37 · The Clock",icon:"i-nodes",verb:"month",line: "out prn kmo",explain:"Prints the month it is now as a number, like 11 for November. The C++ is std::cout << epp::CurrentMonth() << std::endl; A common slip is mixing it up with kmi, which gives the minute, not the month.",say:"",category:"clock-threads"},
{name:"Month Day Block",short:"kdy",chapter:"English++ Book Ch. 37 · The Clock",icon:"i-nodes",verb:"day",line: "out prn kdy",explain:"Prints the day of the month as a number, like 28. The C++ is std::cout << epp::CurrentDayOfMonth() << std::endl; A common slip is mixing it up with kwk, which gives the day's name, like Saturday, not its number.",say:"",category:"clock-threads"},
{name:"Current Hour Block",short:"khr",chapter:"English++ Book Ch. 37 · The Clock",icon:"i-nodes",verb:"hour",line: "out prn khr",explain:"Prints the hour it is now, as a number on a 24-hour clock, like 21. The C++ is std::cout << epp::CurrentHour() << std::endl; A common slip is adding a value after it, as in out prn khr 1; that is 4 words, and every line must be exactly 3.",say:"",category:"clock-threads"},
{name:"Current Minute Block",short:"kmi",chapter:"English++ Book Ch. 37 · The Clock",icon:"i-nodes",verb:"minute",line: "out prn kmi",explain:"Prints the minute it is now, like 23. The C++ is std::cout << epp::CurrentMinute() << std::endl; A common slip is mixing it up with kmo, which gives the month, not the minute.",say:"",category:"clock-threads"},
{name:"Current Second Block",short:"kse",chapter:"English++ Book Ch. 37 · The Clock",icon:"i-nodes",verb:"second",line: "out prn kse",explain:"Prints the second it is now, from 0 to 59, like 55. The C++ is std::cout << epp::CurrentSecond() << std::endl; A common slip is mixing it up with kms, which counts milliseconds since the program started, not the clock's seconds.",say:"",category:"clock-threads"},
{name:"Thread Block",short:"mtd",chapter:"English++ Book Ch. 38 · At the Same Time",icon:"i-nodes",verb:"start",line: "t mtd count_to&3",explain:"Starts a thread named t that runs count_to with 3, beside the main program; it prints 0, 1, 2. The C++ is std::thread t(count_to, 3); A common slip is round brackets, count_to(3): English++ has none, so use count_to&3.",say:"",category:"clock-threads"},
{name:"Join Block",short:"rjn",chapter:"English++ Book Ch. 38 · At the Same Time",icon:"i-nodes",verb:"wait for",line: "t rjn now",explain:"Waits here until thread t has finished, so All done. prints last. The C++ is t.join(); A common slip is leaving this line out: the program reaches its end while t is still running and stops with an error.",say:"",category:"clock-threads"},
{name:"Lock Block",short:"blk",chapter:"English++ Book Ch. 38 · At the Same Time",icon:"i-lock",verb:"guard",line: "m blk now",explain:"Locks the mutex m so only one thread at a time runs the indented lines under it; the lock lets go when they finish. The C++ is { std::lock_guard<std::mutex> m_held(m); A common slip is not indenting those lines: the compiler says nothing is inside this blk.",say:"",category:"clock-threads"},
{name:"Later Answer Block",short:"msy work&5",chapter:"English++ Book Ch. 38 · At the Same Time",icon:"i-box",verb:"use",line: "a msy work&5",explain:"Starts work with 5 running on its own right away and keeps the answer to come in a; a@get waits for it and prints 10. The C++ is auto a = std::async(std::launch::async, work, 5); A common slip is printing a without @get: the compiler passes it, but the C++ will not build.",say:"",category:"clock-threads"},
{name:"Later Answer Two Block",short:"msy slow_add&1&2",chapter:"English++ Book Ch. 38 · At the Same Time",icon:"i-box",verb:"use",line: "answer msy slow_add&1&2",explain:"Starts slow_add with 1 and 2 running on its own, so I can do other things now. prints first, then answer@get waits and prints 3. The C++ is auto answer = std::async(std::launch::async, slow_add, 1, 2); A common slip is calling answer@get twice: the second one stops the program.",say:"",category:"clock-threads"},
{name:"Each At Once Block",short:"fpr v",chapter:"English++ Book Ch. 38 · At the Same Time",icon:"i-box",verb:"use",line: "n fpr v",explain:"Walks every item of v, calling it n, and may split the work over several cores; each n is made 10 times bigger, so v prints [10, 20, 30, 40]. The C++ is std::for_each(std::execution::par, v.begin(), v.end(), [&](auto& n) { A common slip is walking a plain number: n fpr 4 is stopped; to count, use flt.",say:"",category:"clock-threads"},
{name:"Thread With A Value Block",short:"mtd say_hi&there",chapter:"English++ Book Ch. 38 · At the Same Time",icon:"i-nodes",verb:"start",line: "t mtd say_hi&\"there\"",explain:"Starts a thread t that runs say_hi with \"there\", beside the rest of the program; it prints hi there. The C++ is std::thread t(say_hi, \"there\"); A common slip is never calling t rjn now or t rdt now: the program dies at the end with terminate called without an active exception.",say:"",category:"clock-threads"},
{name:"Let Thread Go Block",short:"t rdt",chapter:"English++ Book Ch. 38 · At the Same Time",icon:"i-box",verb:"use",line: "t rdt now",explain:"Lets the thread t run on its own; nothing waits for it, so the Book sleeps 300 ms to let hi there print before bye. The C++ is t.detach(); A common slip is waiting on it after that: t rjn now after t rdt now stops the program with a std::system_error.",say:"",category:"clock-threads"},
{name:"Thread With Many Values Block",short:"mtd add_name&names&guard&Ada",chapter:"English++ Book Ch. 38 · At the Same Time",icon:"i-nodes",verb:"start",line: "t1 mtd add_name&names&guard&\"Ada\"",explain:"Starts thread t1 running add_name with the same names list and guard lock, plus \"Ada\"; with t2 adding Bob, names ends with 2. The C++ is std::thread t1(add_name, std::ref(names), std::ref(guard), \"Ada\"); A common slip is a dpm without ref@: the thread fills its own copy, and the count prints 0.",say:"",category:"clock-threads"},
{name:"Thread List Block",short:"thd",chapter:"English++ Book Ch. 38 · At the Same Time",icon:"i-nodes",verb:"thread",line: "workers mak vec@thd",explain:"Makes workers, an empty list of threads; the Book starts 3 into it, waits on each, and prints 3. The C++ is std::vector<std::thread> workers{}; A common slip is skipping the w rjn now loop: it still prints 3, then the program dies with terminate called without an active exception.",say:"",category:"clock-threads"},
{name:"Atomic Block",short:"atm",chapter:"English++ Book Ch. 38 · At the Same Time",icon:"i-nodes",verb:"atomic",line: "total mak atm@num",explain:"Makes total, a whole number many threads can add to safely; two threads add 1 a thousand times each, so total@load prints 2000. The C++ is std::atomic<int> total{}; A common slip is atm@txt: text cannot be atomic, so the compiler passes it but the C++ will not build.",say:"",category:"clock-threads"},
{name:"Mutex Block",short:"mtx",chapter:"English++ Book Ch. 38 · At the Same Time",icon:"i-nodes",verb:"mutex",line: "guard mak mtx",explain:"Makes guard, a lock that lets one thread in at a time; both threads add their name while holding it, so names counts 2. The C++ is std::mutex guard{}; A common slip is m dpm mtx without ref@: a lock cannot be copied, so the C++ will not build.",say:"",category:"clock-threads",mk:"46.10"},
{name:"Future List Block",short:"fut",chapter:"English++ Book Ch. 38 · At the Same Time",icon:"i-nodes",verb:"async",line: "results mak vec@fut@num",explain:"Makes results, an empty list of answers still to come, each a whole number; filled with squares of 0, 1 and 2, it prints 0, 1 and 4. The C++ is std::vector<std::future<int>> results{}; A common slip is printing r without @get: the compiler passes it, but the C++ will not build.",say:"",category:"clock-threads"},
{name:"Send Block",short:"c add",chapter:"English++ Book Ch. 39 · Threads That Talk",icon:"i-go",verb:"send",line: "c add i+1",explain:"Sends the number i+1 down the channel c, so the loop sends 1 to 5 and the reader adds them to 15. The C++ is c.push(i + 1); A common slip is sending a text down a chn@num; the compiler says c holds whole numbers, so it can't take a text.",say:"",category:"clock-threads"},
{name:"Close Block",short:"close",chapter:"English++ Book Ch. 39 · Threads That Talk",icon:"i-stop",verb:"close",line: "c close now",explain:"Closes the channel c, telling the reader nothing more is coming, so its fea loop can end. The C++ is c.close(); A common slip is forgetting this line: the reader keeps waiting for more and the program never finishes.",say:"",category:"clock-threads"},
{name:"Each Thread Block",short:"mtl",chapter:"English++ Book Ch. 39 · Threads That Talk",icon:"i-nodes",verb:"own",line: "seen mtl 0",explain:"Makes seen, starting at 0, with a separate copy for every thread; here main prints 1, the thread prints 5, then main prints 1 again. The C++ is thread_local int seen = 0; A common slip is seen is 0 instead: show can't see a main-program name, and the compiler says so.",say:"",category:"clock-threads"},
{name:"Wake One Block",short:"cv notify_one",chapter:"English++ Book Ch. 39 · Threads That Talk",icon:"i-play",verb:"call",line: "cv notify_one now",explain:"Wakes one thread waiting on cv; here the go thread sets ready to yes, then wakes the waiting main thread. The C++ is cv.notify_one(); A common slip is leaving the third word off: cv notify_one has 2 words; fill the spot with now.",say:"",category:"clock-threads"},
{name:"Wait For It Block",short:"wait g&check",chapter:"English++ Book Ch. 39 · Threads That Talk",icon:"i-play",verb:"call",line: "cv wait g&check",explain:"Lets go of the lock g and sleeps until check gives yes; when go sets ready and wakes it, the program goes on and prints yes. The C++ is cv.wait(g, check); A common slip is waiting without the lock: cv wait check passes the compiler, but the C++ will not build.",say:"",category:"clock-threads"},
{name:"Thread Runs Method Block",short:"mtd show",chapter:"English++ Book Ch. 39 · Threads That Talk",icon:"i-nodes",verb:"start",line: "v mtd show",explain:"Starts a thread v that runs show. seen is one per thread, so v sees its own fresh seen: it prints 5, and main still prints 1. The C++ is std::thread v(show); A common slip is a trailing &: v mtd show& is stopped with There is an & with nothing after it in show&.",say:"",category:"clock-threads"},
{name:"Get From Channel Block",short:"is c@get&",chapter:"English++ Book Ch. 39 · Threads That Talk",icon:"i-box",verb:"read",line: "x is c@get&",explain:"Makes x the whole number handed back by calling get on c. c must be a thing that has a get function. The C++ is int x = c.get(); A common slip is leaving off the &: x is c@get reads it as a field, and the C++ then looks for a member named get that is not called.",say:"",category:"clock-threads",mk:"46.5"},
{name:"Channel Block",short:"chn",chapter:"English++ Book Ch. 39 · Threads That Talk",icon:"i-nodes",verb:"channel",line: "c mak chn@num",explain:"Makes c, a channel that carries whole numbers from one thread to another; feed sends 1 to 5 and the walk adds them, so total prints 15. The C++ is epp::Channel<int> c{}; A common slip is forgetting c close now in the sender: the n fea c loop then waits forever.",say:"",category:"clock-threads"},
{name:"Wait Condition Block",short:"cnd",chapter:"English++ Book Ch. 39 · Threads That Talk",icon:"i-nodes",verb:"threads",line: "cv mak cnd",explain:"Makes cv, a condition a thread can sleep on until another thread wakes it; here main waits until ready is yes, then prints yes. The C++ is std::condition_variable_any cv{}; A common slip is waiting when no thread ever calls cv notify_one now: the program hangs.",say:"",category:"clock-threads",mk:"46.10"},
{name:"Group Block",short:"dgr",chapter:"English++ Book Ch. 40 · Groups and Other Files",icon:"i-folder",verb:"gather",line: "geo dgr now",explain:"Starts a group named geo, so the area under it is reached as geo@area and can't clash with cash@area. The C++ is namespace geo { A common slip is calling plain area&3: outside the group, the compiler doesn't know area.",say:"",category:"files"},
{name:"Import Block",short:"xim",chapter:"English++ Book Ch. 40 · Groups and Other Files",icon:"i-folder",verb:"bring",line: "now xim \"tools.epp\"",explain:"Brings in the English++ file tools.epp, so its twice can be used and twice&21 prints 42. This line writes no C++ of its own; the file's code lands in the C++, like int twice(int n) { A common slip is a wrong file name: the compiler says it can't find it.",say:"",category:"files"},
{name:"Command Block",short:"rcm",chapter:"English++ Book Ch. 41 · The World Outside",icon:"i-monitor",verb:"command",line: "now rcm \"echo Hello from Windows\"",explain:"Runs the command echo Hello from Windows, which prints Hello from Windows, then the program carries on. The C++ is epp::RunCommand(\"echo Hello from Windows\"); A common slip is leaving off the quotes: the command's words then count as separate words and the line is too long.",say:"",category:"outside-world"},
{name:"Run Command Block",short:"xcm",chapter:"English++ Book Ch. 41 · The World Outside",icon:"i-play",verb:"command",line: "said is xcm&\"echo hello\"",explain:"Runs echo hello and makes said hold what it printed, hello, with the last line break cut off. The C++ is std::string said = epp::CommandOutput(std::string(\"echo hello\")); A common slip is using rcm here: rcm only runs a command and gives no value back, so the compiler refuses rcm&\"echo hello\".",say:"",category:"outside-world"},
{name:"Exit Code Block",short:"xcd",chapter:"English++ Book Ch. 41 · The World Outside",icon:"i-play",verb:"commands",line: "out prn xcd&\"exit 3\"",explain:"Runs the command exit 3 and prints the code it ended with; on Windows that is 3. The C++ is std::cout << epp::CommandExitCode(std::string(\"exit 3\")) << std::endl; A common slip is a space instead of &, xcd \"exit 3\", which makes the line 4 words.",say:"",category:"outside-world"},
{name:"Program Words Block",short:"xag",chapter:"English++ Book Ch. 41 · The World Outside",icon:"i-play",verb:"words",line: "out prn cct&xag",explain:"Prints how many words the program was given when it started; run with none, it prints 0. The C++ is std::cout << static_cast<int>(epp::ProgramArguments().size()) << std::endl; A common slip is tsz&xag: tsz counts a text's letters, and xag is a list, so the compiler refuses.",say:"",category:"outside-world"},
{name:"Environment Value Block",short:"xev",chapter:"English++ Book Ch. 41 · The World Outside",icon:"i-play",verb:"value",line: "out prn xev&\"SURELY_NOT_SET\"",explain:"Prints the environment value named SURELY_NOT_SET; nothing has that name, so it prints an empty line. The C++ is std::cout << epp::EnvironmentValue(std::string(\"SURELY_NOT_SET\")) << std::endl; A common slip is leaving off the quotes: the compiler then hunts for a box named SURELY_NOT_SET.",say:"",category:"outside-world"},
{name:"Web Page Block",short:"xwb",chapter:"English++ Book Ch. 41 · The World Outside",icon:"i-play",verb:"web",line: "page is xwb&\"http://example.com\"",explain:"Makes page hold the text of the web page at http://example.com. Here online is nay, so this line is skipped and only Done. prints. The C++ is std::string page = epp::WebPageText(std::string(\"http://example.com\")); A common slip is leaving the address unquoted: the compiler stops at its colon.",say:"",category:"outside-world"},
{name:"Write Bytes Block",short:"hby",chapter:"English++ Book Ch. 42 · Bytes, Codes and Other Computers",icon:"i-file",verb:"save",line: "\"a.bin\" hby bytes",explain:"Writes the list bytes, here just 65, into the file a.bin exactly as raw bytes, with no text rules. The C++ is epp::WriteBytes(\"a.bin\", bytes); A common slip is handing it a text, like \"A\": hby wants a vec@byt list, and the compiler says so.",say:"",category:"outside-world"},
{name:"Hash Block",short:"xha",chapter:"English++ Book Ch. 42 · Bytes, Codes and Other Computers",icon:"i-key",verb:"fingerprint",line: "out prn xha&\"abc\"",explain:"Prints the SHA-256 fingerprint of the text abc, starting ba7816bf. The same text always gives the same 64 letters. The C++ is std::cout << epp::Sha256(std::string(\"abc\")) << std::endl; A common slip is leaving off the quotes: xha&abc looks for a box named abc.",say:"",category:"outside-world"},
{name:"Server Block",short:"srv",chapter:"English++ Book Ch. 42 · Bytes, Codes and Other Computers",icon:"i-net",verb:"listen",line: "door mak srv&0",explain:"Makes a server named door; port 0 asks for any free port, and it listens only on this computer, 127.0.0.1. The C++ is epp::Server door(0); A common slip is a space before the port, srv 0, which makes the line 4 words.",say:"",category:"outside-world"},
{name:"Socket Block",short:"sck",chapter:"English++ Book Ch. 42 · Bytes, Codes and Other Computers",icon:"i-link",verb:"connect",line: "c mak sck&\"127.0.0.1\"&p",explain:"Makes a socket named c that connects to this same computer, 127.0.0.1, on port p. The C++ is epp::Socket c(\"127.0.0.1\", p); A common slip is leaving the address unquoted: the compiler stops at its dots.",say:"",category:"outside-world"},
{name:"Post Block",short:"xpo",chapter:"English++ Book Ch. 42 · Bytes, Codes and Other Computers",icon:"i-cloud",verb:"send",line: "answer is xpo&\"http://127.0.0.1:1/form\"&\"name=Ada\"",explain:"Posts name=Ada to the page http://127.0.0.1:1/form and makes answer hold the reply. Nothing listens there, so the bch prints nobody answered. The C++ is std::string answer = epp::WebPost(std::string(\"http://127.0.0.1:1/form\"), std::string(\"name=Ada\")); A common slip is giving only the address: xpo takes 2 values.",say:"",category:"outside-world"},
{name:"Nanosecond Clock Block",short:"kns",chapter:"English++ Book Ch. 42 · Bytes, Codes and Other Computers",icon:"i-nodes",verb:"since",line: "start is kns",explain:"Makes start the nanoseconds since the program began; a later reading is never smaller, so stop>=start prints yes. The C++ is long long start = epp::NanosecondsSinceStart(); A common slip is a typo in the word: start is knss is stopped with I don't know knss yet.",say:"",category:"clock-threads"},
{name:"Filled Time Block",short:"kfa",chapter:"English++ Book Ch. 42 · Bytes, Codes and Other Computers",icon:"i-nodes",verb:"filled",line: "year is kfa&\"%Y\"",explain:"Makes year the time now filled into the pattern \"%Y\", the four-digit year, so tsz&year prints 4. The C++ is std::string year = epp::TimeFilled(std::string(\"%Y\")); A common slip is leaving off the quotes: kfa&%Y is stopped with I don't know what % is doing in kfa&%Y.",say:"",category:"clock-threads"},
{name:"Send Text Block",short:"send hello there",chapter:"English++ Book Ch. 42 · Bytes, Codes and Other Computers",icon:"i-play",verb:"call",line: "c send \"hello there\\n\"",explain:"Sends the text hello there and a new line down the connection c. The C++ is c.send(\"hello there\\n\"); A common slip is leaving off the quotes: c send hello is read as a name, and the compiler says I don't know hello yet.",say:"",category:"outside-world"},
{name:"Read Bytes Block",short:"hrb",chapter:"English++ Book Ch. 42 · Bytes, Codes and Other Computers",icon:"i-play",verb:"read",line: "back is hrb&\"bytes.bin\"",explain:"Makes back the list of bytes read from \"bytes.bin\"; the file holds 1 and 200, so cct&back prints 2. The C++ is std::vector<unsigned char> back = epp::ReadBytes(std::string(\"bytes.bin\")); A common slip is a file name with no quotes: hrb&bytes.bin is stopped, since English++ has no dots outside a number.",say:"",category:"outside-world"},
{name:"Encode Block",short:"xbe",chapter:"English++ Book Ch. 42 · Bytes, Codes and Other Computers",icon:"i-play",verb:"base",line: "code is xbe&\"hello\"",explain:"Makes code the text \"hello\" written in base 64, so printing code shows aGVsbG8=. The C++ is std::string code = epp::ToBase64(std::string(\"hello\")); A common slip is leaving off the quotes: xbe&hello reads hello as a name, and the compiler says I don't know hello yet.",say:"",category:"outside-world"},
{name:"Decode Block",short:"xbd",chapter:"English++ Book Ch. 42 · Bytes, Codes and Other Computers",icon:"i-play",verb:"base",line: "out prn xbd&code",explain:"Turns code, the base 64 text aGVsbG8=, back into plain text and prints hello. The C++ is std::cout << epp::FromBase64(code) << std::endl; A common slip is decoding text that was never base 64, like xbd&\"hello\": there is no error, it just prints scrambled bytes.",say:"",category:"outside-world"},
{name:"JSON Value Block",short:"jsn",chapter:"English++ Book Ch. 42 · Bytes, Codes and Other Computers",icon:"i-play",verb:"json",line: "n mak jsn",explain:"Makes n an empty JSON value; after n add 1 and n add \"two\", printing n shows [1,\"two\"]. The C++ is epp::Json n{}; A common slip is spelling the kind json: n mak json is stopped with I don't know the kind json. Did you mean jsn?",say:"",category:"outside-world",mk:"46.10"},
{name:"Library Block",short:"xlb",chapter:"English++ Book Ch. 43 · Any C++, Any Library",icon:"i-book",verb:"load",line: "now xlb raylib",explain:"Brings the raylib library into the program, so words like InitWindow and DrawText work. This line writes no line in main; it becomes #include \"englishpp_raylib.h\" at the top. A common slip is quoting the name: xlb takes the bare name raylib.",say:"",category:"outside-world"},
{name:"Include Block",short:"xic",chapter:"English++ Book Ch. 43 · Any C++, Any Library",icon:"i-book",verb:"include",line: "now xic \"<vector>\"",explain:"Includes the C++ header vector, so the xpp lines after it can use vector. The C++ is #include <vector> at the top of the file. A common slip is leaving off the quotes and angle brackets: xic needs \"<vector>\" in quotes.",say:"",category:"outside-world"},
{name:"C++ Here Block",short:"xpp",chapter:"English++ Book Ch. 43 · Any C++, Any Library",icon:"i-braces",verb:"write",line: "now xpp \"int a = 1;\"",explain:"Puts the C++ int a = 1; into the program exactly as written, for the rare line English++ has no words for. The C++ is int a = 1; A common slip is dropping the semicolon: English++ passes the text on unchecked, and the C++ compiler then stops.",say:"",category:"outside-world"},
{name:"Fill With Method Block",short:"fill 5",chapter:"English++ Book Ch. 43 · Any C++, Any Library",icon:"i-play",verb:"call",line: "b fill 5",explain:"Asks b, a Bag from the C++ header shop.h, to run its fill with 5. The C++ is b.fill(5); A common slip is leaving out the value: b fill has only 2 words, and the compiler stops it.",say:"",category:"outside-world"},
{name:"Plain C++ Function Block",short:"is std@stoi&12",chapter:"English++ Book Ch. 43 · Any C++, Any Library",icon:"i-box",verb:"read",line: "n is std@stoi&\"12\"",explain:"Calls C++'s own std::stoi on the text \"12\", so n is the number 12 and n+1 prints 13. The C++ is auto n = std::stoi(\"12\"); A common slip is passing a number: std@stoi&12 passes the compiler, but the C++ will not build, since stoi wants text.",say:"",category:"outside-world",mk:"46.5"},
{name:"Outside C++ Block",short:"xgl ...",chapter:"English++ Book Ch. 43 · Any C++, Any Library",icon:"i-box",verb:"use",line: "now xgl \"...\"",explain:"Writes the C++ inside the quotes, as is, outside every function, for the rare thing English++ cannot say; here \"...\" stands in for that C++. The C++ is ... A common slip is a running line like \"std::cout << 1;\" there: outside a function it is not allowed, and the C++ will not build.",say:"",category:"outside-world"},
{name:"Using Block",short:"xus std",chapter:"English++ Book Ch. 43 · Any C++, Any Library",icon:"i-box",verb:"use",line: "now xus std",explain:"Works like using namespace std; in C++, so the C++ written after it with xpp can drop the std:: part. The C++ is using namespace std; A common slip is forgetting the header: cout with only <vector> included will not build; add now xic \"<iostream>\" too.",say:"",category:"outside-world"},
{name:"Method On A Thing Block",short:"ring 4",chapter:"English++ Book Ch. 43 · Any C++, Any Library",icon:"i-play",verb:"call",line: "t ring 4",explain:"Asks t, a Till from the group shop in the C++ header shop.h, to run its ring with 4. The C++ is t.ring(4); A common slip is a space between values: t ring 4 5 is 4 words; join values with &.",say:"",category:"outside-world"},
{name:"C++ Method Block",short:"push_back 3",chapter:"English++ Book Ch. 43 · Any C++, Any Library",icon:"i-play",verb:"call",line: "v push_back 3",explain:"Calls push_back on the C++ vector v, adding 3 to its end; after 3 and 4, v@size& prints 2. The C++ is v.push_back(3); A common slip is two values at once: v push_back 3&4 passes the compiler, but the C++ will not build, since push_back takes one.",say:"",category:"outside-world"},
];

var chapters = [
 {
  "title": "Hello!",
  "chapter": "English++ Book Ch. 2 · out prn, and Run (F5)",
  "line": "out prn \"Hello, V!\"",
  "content": {
   "story": [
    "A program is a list of things for a computer to do, one line at a time. In English++ every line is three words, and you can read each one out loud: out prn \"Hello, V!\" means the screen, print a line, Hello, V!.",
    "out is the screen. prn is the root: the word that says what happens. The text in quote marks is what gets printed, and it counts as one word however many spaces it has.",
    "Your English++ turns into C++, the language big games and apps are written in, and the C++ turns into something your computer can run. So what you make is a real program."
   ],
   "big": "Every line is three words — who, the root, and what — and out prn prints a line.",
   "caption": "Three words go in; the Output panel says hello. Tap Play.",
   "demo": [
    "out · prn · \"Hello, V!\"",
    "English++ → C++",
    "C++ → a real program",
    "Output: Hello, V!"
   ]
  },
  "deep": {
   "more": [
    "Lines run from top to bottom, one after the other, so the order you write them in is the order they happen.",
    "Words in quote marks are text, and the computer prints text exactly as you wrote it — capital letters, spaces and all."
   ],
   "ex": {
    "code": "x is 6\nx add 1\nout prn x",
    "walk": [
     "Line 1: x is 6 — a box called x holds 6.",
     "Line 2: x add 1 — add 1 to x, so it holds 7.",
     "Line 3: out prn x — print it: 7."
    ]
   },
   "mistake": "Writing out prn \"Hello, V! with no closing quote mark. English++ can't tell where the text stops, and the Studio says so."
  }
 },
 {
  "title": "Your First Program",
  "chapter": "English++ Book Ch. 3 · New Project, Run, and note",
  "line": "out prn \"One\"",
  "content": {
   "story": [
    "Open English++ Studio, click New Project, pick Console App, and leave the Form box on English++ — the one that says three words on every line. Give it a name like MyFirstProgram and click Create.",
    "The Studio writes main.epp for you. Press F5 (or the Run button) and look at the Output panel at the bottom: your words are there.",
    "A line that starts with note is for people. The computer skips it, so notes can say anything at all — what the program is for, or something to remember.",
    "Press Ctrl+S to save your program. The Studio also saves it each time you run it, so your work won't get lost.",
    "Saving means your program is kept in its file, so you can close the Studio and come back to it tomorrow."
   ],
   "big": "New Project → Console App → F5; lines run in order, and note lines are for people.",
   "caption": "The lines run from top to bottom; the note is skipped. Tap Play.",
   "demo": [
    "note This program counts to two.",
    "out prn 1",
    "note Now the second one.",
    "out prn 2"
   ]
  },
  "deep": {
   "more": [
    "A program can have as many lines as you like. Each one runs after the one above it, so moving lines around changes what happens first.",
    "Build .exe (Ctrl+Shift+B) turns your program into a Windows program of its own that runs without the Studio.",
    "Ctrl+S saves your work, and the Studio saves it when you run, too."
   ],
   "ex": {
    "code": "note This program counts to two.\nout prn 1\nnote Now the second one.\nout prn 2",
    "walk": [
     "Line 1: a note — skipped.",
     "Line 2: prints 1.",
     "Line 3: a note — skipped.",
     "Line 4: prints 2."
    ]
   },
   "mistake": "Putting the lines in the wrong order. The computer does exactly what the lines say, in exactly the order they're written."
  }
 },
 {
  "title": "The Three Words",
  "chapter": "English++ Book Ch. 4 · who · root · what, now, @ and &",
  "line": [
   "now wfv now",
   "c is a+b"
  ],
  "content": {
   "story": [
    "Every line has three spots. The first is who — the thing the line is about. The middle is the root — what happens. The last is what — the value or thing it uses. A line with more or fewer words is a mistake.",
    "Spaces split a line into words, so math is written with no spaces: c is a+b is three words, but c is a + b is five. Text in quote marks is one word, spaces and all.",
    "When a spot has nothing to say, fill it with now. now wfv now means while forever: it needs no who and no what. Lines moved in by two spaces belong to the line above them, and the block ends where they stop moving in."
   ],
   "big": "Three spots on every line; now fills an empty spot; @ reaches in and & hands values.",
   "caption": "Each line splits into who, the root and what. Tap Play.",
   "demo": [
    "x · is · 6",
    "c · is · a+b",
    "now · wfv · now",
    "out · prn · scores@0"
   ]
  },
  "deep": {
   "more": [
    "English++ has none of C++'s marks: no curly brackets (move lines in instead), no round brackets, no commas (use &), no semicolons and no colons.",
    "Two marks do the work inside a word. @ reaches in — read it as of or at: scores@0, rex@speed. & gives values — read it as with or and: add_up&1&2, 90&72&85."
   ],
   "ex": {
    "code": "n is 0\nnow wfv now\n  n add 1\n  now ebk n==3\nout prn n",
    "walk": [
     "Line 1: n starts at 0.",
     "Line 2: now wfv now — repeat forever the lines moved in under it.",
     "Line 3: add 1 to n each time round.",
     "Line 4: break out of the loop when n is 3.",
     "Line 5: prints 3."
    ]
   },
   "mistake": "Spaces around math marks. c is a + b has five words, and the Studio says: This line has 5 words. Every line has exactly 3."
  }
 },
 {
  "title": "How to Read a Root",
  "chapter": "English++ Book Ch. 5 · 21 families, and jobs",
  "line": [
   "scores lso now",
   "out prn cso&v"
  ],
  "content": {
   "story": [
    "Every root has three letters, and you can read one you have never seen. The first letter is the family: a is arithmetic, c is collection, d is define, f is for, i is if, l is list, m is make, n is number, t is text, w is while — 21 families in all.",
    "The other two letters are the job, and a job means the same thing in every family. so is sort, so lso sorts a list and cso gives a sorted copy. rv is reversed: lrv, crv, trv. mx is the biggest: nmx, cmx.",
    "Six jobs compare two things and you'll use them all the time: eq equal, ne not equal, lt less than, le less or equal, gt greater than, ge greater or equal. ilt is if less than, wgt is while greater than, olt is otherwise if less than."
   ],
   "big": "The first letter of a root is its family and the other two are its job — so you can read words you've never met.",
   "caption": "A family letter and a job snap together into a root. Tap Play.",
   "demo": [
    "l (list) + so (sort) → lso",
    "c (collection) + so → cso",
    "i (if) + gt → igt",
    "w (while) + gt → wgt"
   ]
  },
  "deep": {
   "more": [
    "There is no j, q, v, y or z family. You don't need them.",
    "The chart is frozen: a root never changes what it means, so what you learn stays true. New roots may be added, but old ones never change."
   ],
   "ex": {
    "code": "scores is 3&1&2\ntidy is cso&scores\nout prn tidy\nout prn scores\nscores lso now\nout prn scores",
    "walk": [
     "Line 1: a list of three numbers.",
     "Lines 2–3: cso — collection, sort — gives a sorted copy: [1, 2, 3].",
     "Line 4: the list itself is unchanged: [3, 1, 2].",
     "Lines 5–6: lso — list, sort — sorts the list itself: [1, 2, 3]."
    ]
   },
   "mistake": "Mixing up the c and l families. c roots ask about a collection and leave it alone; l roots change it."
  }
 },
 {
  "title": "Names and Values",
  "chapter": "English++ Book Ch. 6 · is, mak, mkn and the kinds",
  "line": [
   "score is 7",
   "score mak num"
  ],
  "content": {
   "story": [
    "A name is a box with a label. is puts a value in it: age is 7. English++ works out the kind from the value — 7 is a whole number, 2.5 is a decimal, \"Ada\" is a text, 'A' is a letter, yes is a yes or no.",
    "mak makes an empty box of a kind you choose: score mak num makes a whole number that starts at 0. The kinds have short names: num, big, sml, pos, byt, dec, flo, txt, ltr and yno.",
    "A box keeps its kind. Put 6.0 in a box that holds a decimal and it stays a decimal. mkn makes a constant — LIMIT mkn 100 — and a constant can never change."
   ],
   "big": "is gives a name a value, mak makes an empty box of a kind, and mkn makes one that never changes.",
   "caption": "Five boxes, five kinds: a number, a decimal, a text, a letter and a yes or no. Tap Play.",
   "demo": [
    "age is 7",
    "price is 2.5",
    "name is \"Ada\"",
    "first is 'A'",
    "ready is yes"
   ]
  },
  "deep": {
   "more": [
    "Names can be as long as you like: letters, digits and _, starting with a letter. score_total is one name.",
    "num&, dec&, txt&, ltr& and yno& turn a value into another kind: num&2.9 is 2, txt&42 is the text 42, and yno&0 is nay."
   ],
   "ex": {
    "code": "age is 7\nprice is 2.5\nname is \"Ada\"\nfirst is 'A'\nready is yes\nout prn age\nout prn price\nout prn name\nout prn first\nout prn ready",
    "walk": [
     "Lines 1–5: five boxes of five kinds.",
     "Lines 6–10: print each one: 7, 2.5, Ada, A and yes."
    ]
   },
   "mistake": "Changing a constant. LIMIT mkn 100 and later LIMIT add 1 stops the Studio: a constant can never change."
  }
 },
 {
  "title": "Printing",
  "chapter": "English++ Book Ch. 7 · prn, put, @ in text, and &",
  "line": [
   "out prn \"@name is @age years old.\"",
   "out prn name&age"
  ],
  "content": {
   "story": [
    "prn prints and goes to the next line. put prints and stays on the same line, so the next thing printed lands right after it.",
    "@ inside a text swaps a name for its value: \"Hi @name\" prints Hi Ada. It reaches further too: \"The first score is @scores@0.\" To print a real @, write @@.",
    "& joins values, and prn prints them with a space between: out prn name&age prints Ada 36.",
    "Two text words help you line things up. tfx shows a decimal with the number of places you choose: tfx&price&2 shows 2.50, with two places after the point.",
    "tpa pads a text with spaces, so it fills a width: tpa&\"Ada\"&6 makes Ada six letters wide, with spaces after it."
   ],
   "big": "prn prints a line, put stays on it, @name fills in a value, and & prints several values with spaces.",
   "caption": "put keeps the line going; prn finishes it. Tap Play.",
   "demo": [
    "out put \"Score: \"",
    "out prn 1",
    "out prn \"@name is @age years old.\"",
    "out prn name&age"
   ]
  },
  "deep": {
   "more": [
    "Text can hold \\n to start a new line in the middle, so one prn can print two lines.",
    "err prn prints to the error channel instead of the screen's normal output — the place for messages about something going wrong.",
    "tfx picks how many places a decimal shows, and tpa pads a text to a width."
   ],
   "ex": {
    "code": "name is \"Ada\"\nage is 36\nout put \"Name: \"\nout prn name\nout prn \"@name is @age.\"\nout prn name&age&\"years\"\nout prn \"Mail me @@ home.\"\n\nprice is 2.5\nout prn tfx&price&2\nname is tpa&\"Ada\"&6\nout prn \"[@name]\"",
    "walk": [
     "Lines 1–2: two boxes.",
     "Lines 3–4: put and prn share a line: Name: Ada.",
     "Line 5: Ada is 36.",
     "Line 6: three values with spaces: Ada 36 years.",
     "Line 7: @@ prints one @: Mail me @ home.",
     "Line 9: price is 2.5 — a decimal.",
     "Line 10: out prn tfx&price&2 — print it with 2 places after the point: 2.50.",
     "Line 11: name is tpa&\"Ada\"&6 — pad Ada with spaces, so it is 6 letters wide.",
     "Line 12: out prn \"[@name]\" — print it in square brackets, so you can see the spaces: [Ada   ]."
    ]
   },
   "mistake": "Forgetting the space at the end of a put. out put \"Score:\" and then out prn 1 prints Score:1."
  }
 },
 {
  "title": "Math",
  "chapter": "English++ Book Ch. 8 · add asb aml adv amd, + - * / %, n roots",
  "line": [
   "x add 5",
   "total is a+b"
  ],
  "content": {
   "story": [
    "The a family changes a number in place: add, asb (subtract), aml (multiply), adv (divide), amd (remainder) and apw (power). x add 5 adds 5 to x.",
    "Math in one word uses + - * / %, with no spaces. Times and divide come before plus and minus, just like in school, so a+b*2 works out b*2 first.",
    "A whole number divided by a whole number stays whole: 7/2 is 3. Use a decimal, like 7.0/2, to keep the part after the point. The n family works out numbers: nsq&16 is the square root, nmx&a&b the bigger one, nra&1&6 a random number.",
    "There are four ways to turn a decimal into a whole number. nro rounds to the nearest: nro&2.5 is 3. ndn rounds down and nup rounds up: ndn&2.9 is 2, and nup&2.1 is 3. nwh keeps just the whole part: nwh&-2.9 is -2.",
    "nkb keeps a number between two others. nkb&5&0&10 is 5, because 5 is already between 0 and 10. nkb&50&0&10 is 10, and nkb&-2&0&10 is 0. It is great for keeping a player on the screen.",
    "For drawing and moving things there are shape and angle words. Angles are in radians: a half turn is npi radians, about 3.14. ncr&27 is the cube root, 3. nhy&3&4 is the long side of a right triangle, 5. nsn, nco and ntn are sine, cosine and tangent, and nas, nac and nat go the other way. nep is e to a power, nlg the natural log, and nlx the log to base 10.",
    "Inside the computer every whole number is made of bits, tiny on-off switches: 6 is 110 and 3 is 011. and keeps the bits on in both, aor turns on the bits on in either, and axr keeps the bits on in just one. asl pushes the bits left, asr pushes them right, and ant flips every bit."
   ],
   "big": "a roots change a number in place; + - * / % work it out in one word; whole numbers divide to whole numbers.",
   "caption": "x grows and shrinks as each a root changes it. Tap Play.",
   "demo": [
    "x is 10",
    "x add 5 → 15",
    "x asb 3 → 12",
    "x aml 2 → 24",
    "x adv 4 → 6"
   ]
  },
  "deep": {
   "more": [
    "% is the remainder: 17%5 is 2. n%2 is 0 for even numbers and 1 for odd ones.",
    "now rsd 7 sets the seed of the random numbers, so nra gives the same ones every run — handy for testing.",
    "nro rounds, ndn rounds down, nup rounds up, and nwh keeps the whole part.",
    "nkb keeps a number between two others — too big becomes the top, too small becomes the bottom.",
    "npi is pi, ncr is the cube root, nhy is the longest side, and the rest are sines, cosines and logs.",
    "and, aor, axr, asl, asr and ant work on the bits of a number, one switch at a time."
   ],
   "ex": {
    "code": "x is 10\nx add 5\nout prn x\nx asb 3\nout prn x\nx aml 2\nout prn x\nx adv 4\nout prn x\nout prn 7/2\nout prn 7.0/2\nout prn 7%2\n\nout prn nro&2.5\nout prn ndn&2.9\nout prn nup&2.1\nout prn nwh&-2.9\n\nout prn nkb&5&0&10\nout prn nkb&50&0&10\nout prn nkb&-2&0&10\n\nout prn npi\nout prn ncr&27\nout prn nhy&3&4\nout prn nsn&0\nout prn nco&0\nout prn ntn&0\nout prn nas&0\nout prn nac&1\nout prn nat&0\nout prn nep&0\nout prn nlg&1\nout prn nlx&100\n\nx is 6\nx and 3\nout prn x\nx is 6\nx aor 3\nout prn x\nx is 6\nx axr 3\nout prn x\nx is 6\nx asl 2\nout prn x\nx is 6\nx asr 1\nout prn x\nx ant 0\nout prn x",
    "walk": [
     "Lines 1–3: 15.",
     "Lines 4–5: 12.",
     "Lines 6–7: 24.",
     "Lines 8–9: 6.",
     "Line 10: whole numbers: 3.",
     "Line 11: a decimal: 3.5.",
     "Line 12: the remainder of 7 divided by 2: 1.",
     "Line 14: out prn nro&2.5 — round 2.5 to the nearest whole number: 3.",
     "Line 15: out prn ndn&2.9 — round 2.9 down: 2.",
     "Line 16: out prn nup&2.1 — round 2.1 up: 3.",
     "Line 17: out prn nwh&-2.9 — keep the whole part of -2.9: -2.",
     "Line 19: out prn nkb&5&0&10 — 5 is between 0 and 10 already, so it stays 5.",
     "Line 20: out prn nkb&50&0&10 — 50 is too big, so it becomes 10.",
     "Line 21: out prn nkb&-2&0&10 — -2 is too small, so it becomes 0.",
     "Line 23: out prn npi — pi: 3.14159.",
     "Line 24: out prn ncr&27 — the cube root of 27: 3.",
     "Line 25: out prn nhy&3&4 — the longest side of a triangle with sides 3 and 4: 5.",
     "Line 26: out prn nsn&0 — sine of 0: 0.",
     "Line 27: out prn nco&0 — cosine of 0: 1.",
     "Line 28: out prn ntn&0 — tangent of 0: 0.",
     "Line 29: out prn nas&0 — arcsine of 0: 0.",
     "Line 30: out prn nac&1 — arccosine of 1: 0.",
     "Line 31: out prn nat&0 — arctangent of 0: 0.",
     "Line 32: out prn nep&0 — e to the power of 0: 1.",
     "Line 33: out prn nlg&1 — the log of 1: 0.",
     "Line 34: out prn nlx&100 — the log to base 10 of 100: 2.",
     "Line 36: x is 6 — 6 in bits is 110.",
     "Line 37: x and 3 — keep the bits that are on in both 110 and 011: 010, which is 2.",
     "Line 38: out prn x — prints 2.",
     "Line 39: x is 6 — start again at 6.",
     "Line 40: x aor 3 — keep the bits that are on in either: 111, which is 7.",
     "Line 41: out prn x — prints 7.",
     "Line 42: x is 6 — start again at 6.",
     "Line 43: x axr 3 — keep the bits that are on in exactly one: 101, which is 5.",
     "Line 44: out prn x — prints 5.",
     "Line 45: x is 6 — start again at 6.",
     "Line 46: x asl 2 — move the bits two places left: 11000, which is 24.",
     "Line 47: out prn x — prints 24.",
     "Line 48: x is 6 — start again at 6.",
     "Line 49: x asr 1 — move the bits one place right: 11, which is 3.",
     "Line 50: out prn x — prints 3.",
     "Line 51: x ant 0 — flip the bits of 0. Every bit was off, so now every bit is on, which is -1.",
     "Line 52: out prn x — prints -1."
    ]
   },
   "mistake": "Expecting 7/2 to be 3.5. Two whole numbers give a whole answer; write 7.0/2."
  }
 },
 {
  "title": "Text",
  "chapter": "English++ Book Ch. 9 · +, @position, and the t family",
  "line": [
   "whole is first+\" \"+last",
   "out prn tuc&t"
  ],
  "content": {
   "story": [
    "+ joins texts: first+\" \"+last makes Ada Lovelace. The space in the middle sits inside quote marks, so the whole join is still one word.",
    "A text is a row of letters, and @ reaches in by position, from 0: word@0 is the first letter.",
    "The t family works with text: tsz the size, tuc uppercase, tlc lowercase, ths has, tbg begins with, ted ends with, tps the position of, trp replaced, tcu part of, tsp split.",
    "Sometimes you want any text shaped a certain way — any number, say — rather than one exact word. A pattern, also called a regular expression, describes that shape.",
    "tmt asks if a text matches a pattern: tmt&\"a2\"&\"[0-9]+\" is yes, because a2 has a digit in it.",
    "tma finds all the matches: tma&t&\"[0-9]+\" gives [2, 10].",
    "trx replaces by pattern: trx&t&\"[0-9]+\"&\"some\" turns every number into the word some."
   ],
   "big": "+ joins text, @ reaches a letter by position, and t roots ask about or change a text.",
   "caption": "Two names snap together with a space between. Tap Play.",
   "demo": [
    "first is \"Ada\"",
    "last is \"Lovelace\"",
    "whole is first+\" \"+last",
    "Output: Ada Lovelace"
   ]
  },
  "deep": {
   "more": [
    "tps gives -1 when the text isn't there, so tps&t&\"z\" is -1 for a t without a z.",
    "txt&42 turns a number into text so it can be joined with +; tnm&\"42\" turns text back into a number.",
    "tmt tests a pattern, tma finds every match, and trx replaces by pattern."
   ],
   "ex": {
    "code": "t is \"Hello\"\nout prn tsz&t\nout prn t@0\nout prn tuc&t\nout prn ths&t&\"lo\"\nout prn tbg&t&\"He\"\nout prn tps&t&\"l\"\nout prn trp&t&\"l\"&\"L\"\n\nout prn tmt&\"a2\"&\"[0-9]+\"\nout prn tmt&\"ab\"&\"[0-9]+\"\nout prn tmt&\"a2\"&\"^[0-9]+$\"\nt is \"I have 2 cats and 10 fish\"\nout prn tma&t&\"[0-9]+\"\nout prn trx&t&\"[0-9]+\"&\"some\"",
    "walk": [
     "Line 1: t holds the text Hello.",
     "Line 2: tsz counts the letters: 5.",
     "Line 3: the first letter, H.",
     "Line 4: HELLO.",
     "Line 5: yes, it has lo.",
     "Line 6: yes, it begins with He.",
     "Line 7: the first l is at position 2.",
     "Line 8: trp replaces every l with L: HeLLo.",
     "Line 10: out prn tmt&\"a2\"&\"[0-9]+\" — does a2 match the pattern [0-9]+, which means one or more digits? Yes.",
     "Line 11: out prn tmt&\"ab\"&\"[0-9]+\" — ab has no digits, so nay.",
     "Line 12: out prn tmt&\"a2\"&\"^[0-9]+$\" — ^ means the start of the text, and $ means the end. This asks for digits from the start to the end, and a2 doesn't have that, so nay.",
     "Line 13: t is \"I have 2 cats and 10 fish\" — a text with two numbers in it.",
     "Line 14: out prn tma&t&\"[0-9]+\" — find all the numbers: [2, 10].",
     "Line 15: out prn trx&t&\"[0-9]+\"&\"some\" — replace every number with some: I have some cats and some fish."
    ]
   },
   "mistake": "Joining a number to text with +. \"Age: \"+age stops the Studio; write \"Age: \"+txt&age or \"Age: @age\"."
  }
 },
 {
  "title": "Yes, No and Tests",
  "chapter": "English++ Book Ch. 10 · yes, nay, == != < > && || !",
  "line": [
   "old_enough is age>=6",
   "out prn age>5&&tall"
  ],
  "content": {
   "story": [
    "A test gives back a yes or no. age>=6 is yes when age is 6 or more. The marks are == (equal), != (not equal), <, <=, > and >=.",
    "Tests join with && (and: both must be yes) and || (or: one is enough). ! flips a yes or no: !tall is nay when tall is yes.",
    "A yes or no prints as yes or nay. Texts compare too: \"apple\"<\"pear\" is yes, because a comes before p."
   ],
   "big": "Comparisons give yes or nay, and && || ! join and flip them.",
   "caption": "Each test lights up yes or nay. Tap Play.",
   "demo": [
    "age>=6 → yes",
    "age==8 → nay",
    "age>5&&tall → yes",
    "!tall → nay"
   ]
  },
  "deep": {
   "more": [
    "A test can be kept in a box: old_enough is age>=6. Then old_enough can be used anywhere a yes or no goes.",
    "yno&0 is nay and yno&5 is yes: any number but 0 counts as yes."
   ],
   "ex": {
    "code": "age is 7\ntall is yes\nold_enough is age>=6\nout prn old_enough\nout prn age==8\nout prn age>5&&tall\nout prn age>9||tall\nout prn !tall",
    "walk": [
     "Line 4: yes.",
     "Line 5: nay.",
     "Line 6: both are yes: yes.",
     "Line 7: one is yes: yes.",
     "Line 8: nay."
    ]
   },
   "mistake": "Writing = for a test. A test is ==, and = isn't an English++ mark at all."
  }
 },
 {
  "title": "If and Otherwise",
  "chapter": "English++ Book Ch. 11 · i family, o family, oth, bsw",
  "line": [
   "x ilt 3",
   "now oth now"
  ],
  "content": {
   "story": [
    "The i family asks a question: x igt 3 means if x is greater than 3, do the lines moved in under it. ieq, ine, ilt, ile, igt and ige cover every comparison.",
    "The o family is otherwise, and comes right after an if: olt asks a second question only when the first said no. now oth now catches all the other times.",
    "When one value is checked against many, bsw is neater: day bsw now, then a now bcs 6&7 line for each case and now bdf now for the rest.",
    "You can also put a whole test in the first spot and add ieq yes to ask if it passes: x>3&&name==\"Ada\" ieq yes asks whether x is more than 3 and the name is Ada. x%2 ieq 0 asks whether x is even."
   ],
   "big": "i asks, o asks again, oth catches the rest, and bsw picks by value.",
   "caption": "Only one door opens: the first test that says yes. Tap Play.",
   "demo": [
    "x ilt 2 → no",
    "x olt 5 → yes",
    "Output: medium"
   ]
  },
  "deep": {
   "more": [
    "An if and its otherwise lines are one choice: only the first one whose test passes runs.",
    "Lines moved in can hold more ifs. Each level moves in two more spaces.",
    "Put a whole test first and add ieq yes to ask if it passes."
   ],
   "ex": {
    "code": "x is 4\nx ilt 2\n  out prn \"small\"\nx olt 5\n  out prn \"medium\"\nnow oth now\n  out prn \"large\"\nday is 6\nday bsw now\n  now bcs 6&7\n    out prn \"the weekend\"\n  now bcs 1\n    out prn \"Monday\"\n  now bdf now\n    out prn \"a work day\"\n\nx is 6\nname is \"Ada\"\nx>3&&name==\"Ada\" ieq yes\n  out prn \"both\"\nx%2 ieq 0\n  out prn \"even\"",
    "walk": [
     "Lines 1–7: 4 isn't less than 2, but it is less than 5, so: medium.",
     "Lines 8–15: day is 6, which matches the case 6&7: the weekend.",
     "Line 17: x is 6 — a number.",
     "Line 18: name is \"Ada\" — a text.",
     "Line 19: x>3&&name==\"Ada\" ieq yes — is x more than 3 and is the name Ada? Yes, so the next line runs.",
     "Line 20: out prn \"both\" — prints both.",
     "Line 21: x%2 ieq 0 — is x even? 6 divided by 2 leaves 0, so yes.",
     "Line 22: out prn \"even\" — prints even."
    ]
   },
   "mistake": "Putting a line between an if and its otherwise. The otherwise line must come straight after the if block."
  }
 },
 {
  "title": "Loops",
  "chapter": "English++ Book Ch. 12 · f family, w family, wfv, ebk, enx, bdo",
  "line": [
   "i flt 5",
   "d wgt 2"
  ],
  "content": {
   "story": [
    "The f family counts. i flt 3 runs the lines under it with i as 0, 1 and 2. fle includes the limit, and fgt counts down: count is 3, then count fgt 0 goes 3, 2, 1. If the name already has a value, counting starts there.",
    "fea walks through a collection: n fea scores. The w family repeats while a test passes — lives wgt 0 — and now wfv now repeats forever.",
    "now ebk now breaks out of a loop and now enx now skips to the next turn. Either can take a test: now ebk n==3. now bdo now runs its lines once first, and a u line after it says when to stop."
   ],
   "big": "f counts, fea walks, w repeats while, wfv repeats forever — ebk leaves and enx skips.",
   "caption": "The counter moves along; the loop stops at the limit. Tap Play.",
   "demo": [
    "count is 3",
    "count fgt 0",
    "3 · 2 · 1",
    "Blast off!"
   ]
  },
  "deep": {
   "more": [
    "ebk and enx can name a loop: a ebk now leaves the loop counting with a, even from inside another loop.",
    "A do block always runs at least once: now bdo now, the lines, then n uge 6 — until n is 6 or more."
   ],
   "ex": {
    "code": "count is 3\ncount fgt 0\n  out prn count\nout prn \"Blast off!\"\ntotal is 0\nnums is 4&5&6\nn fea nums\n  total add n\nout prn total\ni is 0\ni wlt 10\n  i add 3\nout prn i",
    "walk": [
     "Lines 1–4: 3, 2, 1, then Blast off!.",
     "Lines 5–9: walk 4, 5 and 6, adding each to total: 15.",
     "Lines 10–13: add 3 while i is below 10 — 3, 6, 9, 12 — then print 12."
    ]
   },
   "mistake": "A while loop where nothing changes. lives wgt 0 with no lives asb 1 inside runs forever."
  }
 },
 {
  "title": "More Ways With Text",
  "chapter": "English++ Book Ch. 13 · tre, tct, tdg, tlr, tws, tfa, ttp",
  "line": [
   "out prn tre&\"ha\"&3",
   "out prn tfa&\"{} has {} points\"&name&score"
  ],
  "content": {
   "story": [
    "Text can do a few more tricks, all in the t family. They give you an answer and leave your text alone. tre repeats a text: tre&\"ha\"&3 is hahaha. tct counts how many times a small piece is in a bigger text.",
    "Three words ask about one letter: tlr asks if it's a letter, tdg if it's a digit, and tws if it's white space, like a space. Walk through a text with fea and you can sort out its letters.",
    "tfa fills in a pattern. Each {} is a hole, and the values go in, in order: tfa&\"{} has {} points\"&name&score. A hole can say how it wants its value to look: {:.2f} keeps two places after the point, and {:>5} lines it up on the right in five spaces. ttp tells you what kind a thing is, as text."
   ],
   "big": "tre repeats, tct counts, tdg tlr tws ask about a letter, tfa fills in a pattern, and ttp names a kind.",
   "caption": "The holes in a pattern fill up with values. Tap Play.",
   "demo": [
    "tre&\"ha\"&3 → hahaha",
    "tct&\"la la la\"&\"la\" → 3",
    "tfa&\"{} has {} points\"&\"Ada\"&9",
    "→ Ada has 9 points"
   ]
  },
  "deep": {
   "more": [
    "tfa uses the same pattern language as C++'s std::format, so a pattern you learn here works in C++ too.",
    "ttp&5 is num and ttp&\"hi\" is txt — handy when a function takes any kind and you want to know which one it got."
   ],
   "ex": {
    "code": "out prn tre&\"ha\"&3\nsong is \"la la la\"\nout prn tct&song&\"la\"\ns is \"Room 12\"\ndigits is 0\nc fea s\n  tdg&c ieq yes\n    digits add 1\nout prn digits\nname is \"Ada\"\nscore is 9\nout prn tfa&\"{} has {} points\"&name&score\nout prn tfa&\"[{:>5}]\"&42\nout prn ttp&score",
    "walk": [
     "Line 1: prints hahaha.",
     "Lines 2–3: la is in the song 3 times, so it prints 3.",
     "Lines 4–9: walk through Room 12 and count the digits: prints 2.",
     "Lines 10–12: prints Ada has 9 points.",
     "Line 13: 42 gets room for five, pushed right: prints [   42].",
     "Line 14: score holds a number, so ttp prints num."
    ]
   },
   "mistake": "Giving tfa fewer values than holes. Every {} needs a value to put in it."
  }
 },
 {
  "title": "Talking With Your Program",
  "chapter": "English++ Book Ch. 14 · get",
  "line": [
   "name get \"Name? \"",
   "guess mak num"
  ],
  "content": {
   "story": [
    "get shows a question, waits for the person to type an answer and press Enter, and keeps it in the name in the first spot: name get \"Name? \".",
    "The box's kind says what to get. Make it first — age mak num — and get wants a number. A text box takes anything.",
    "Put a space at the end of the question, so the answer doesn't touch it.",
    "Getting a whole line",
    "get reads one word. So if you ask for a name and somebody types Ada Lovelace, you only get Ada.",
    "gln means get a line. It reads the whole line, spaces and all.",
    "story gln \"Tell me something: \" reads a whole sentence into story.",
    "Reading until there's no more",
    "wln means while there are lines. It repeats once for every line it can read.",
    "This is how you read lots of input.",
    "In the Studio, the keyboard never runs out, so press Shift+F5 to stop this program. This matters most with files, as you'll see in the chapter called Files.",
    "A small conversation",
    "Here's all of that working together: ask a name, ask an age, and answer in a way that fits.",
    "If the age is less than 13, the program says you're still a kid. Otherwise it works out how many years ago you stopped being one."
   ],
   "big": "get asks, waits, and keeps the answer — of the kind the box already holds.",
   "caption": "The program asks, and the answer lands in the box. Tap Play.",
   "demo": [
    "name get \"Name? \"",
    "Name? Sam",
    "out prn \"Hi @name!\"",
    "Hi Sam!"
   ]
  },
  "deep": {
   "more": [
    "A yes or no box takes yes or nay. Anything else, and the Studio asks again.",
    "wln reads lines one at a time until there are no more: line wln inp.",
    "gln reads a whole line, spaces and all — get reads one word only.",
    "wln repeats once for every line there is to read.",
    "Ask, read, choose, and answer — a whole conversation in a few lines."
   ],
   "ex": {
    "answers": [
     "I like cats a lot",
     "Ada",
     "36"
    ],
    "code": "story gln \"Tell me something: \"\nout prn \"You said: @story\"\nname get \"What is your name? \"\nage mak num\nage get \"How old are you? \"\nage ilt 13\n  out prn \"Hi, @name! You're still a kid.\"\nnow oth now\n  years is age-13\n  out prn \"Hi, @name! You stopped being a kid @years years ago.\"",
    "walk": [
     "Line 1: gln asks Tell me something: and reads the whole line typed, spaces and all: I like cats a lot.",
     "Line 2: prints You said: I like cats a lot",
     "Line 3: asks What is your name? and Ada is typed, so name holds Ada.",
     "Line 4: make age as a number box first.",
     "Line 5: asks How old are you? and 36 is typed, kept as a number.",
     "Line 6: is 36 less than 13? No, so line 7 is skipped.",
     "Line 8: otherwise, run the lines moved in below.",
     "Line 9: years is 36-13, which is 23.",
     "Line 10: prints Hi, Ada! You stopped being a kid 23 years ago."
    ]
   },
   "mistake": "Getting a number into a text box. \"9\"+1 isn't 10; make the box with mak num first."
  }
 },
 {
  "title": "Watching Your Program Run",
  "chapter": "English++ Book Ch. 15 · Watching Your Program Run",
  "line": "total add i+1",
  "content": {
   "story": [
    "Sometimes your program runs but does the wrong thing.",
    "Here is a program that should add up 1, 2, 3, 4 and 5. The answer should be 15. But it prints 10.",
    "The mistake is hard to see: i flt 5 counts 0, 1, 2, 3, 4 — it never reaches 5. So the program adds 0+1+2+3+4, which is 10.",
    "Instead of staring at it, you can watch the program run. The Studio has a debugger for that."
   ],
   "big": "The debugger lets you watch your program run, one line at a time.",
   "caption": "Follow the numbers as your program runs — the debugger shows you every value.",
   "demo": [
    "total is 0",
    "i flt 5",
    "total add i",
    "out prn total",
    "→ 10 — not 15!",
    "total add i+1",
    "→ 15"
   ]
  },
  "deep": {
   "more": [
    "Press F9 on a line to put a red dot there — that's a breakpoint. The program stops there each time it reaches the line.",
    "Press F6 to start. The program stops at the first breakpoint. The line it is on lights up, and a bar at the bottom shows the names and the values.",
    "F10 runs one line, so you can see the values change. When a value changes, it shows in bold.",
    "F11 steps into a function, and Shift+F11 runs the rest of the function. The call stack shows how you got there.",
    "Press Ctrl+F5 to run with no build, using the Reader. It is much slower, but fine for a small program."
   ],
   "ex": {
    "code": "total is 0\ni flt 5\n  total add i\nout prn total",
    "walk": [
     "Line 1: total is 0 — start with nothing in total.",
     "Line 2: i flt 5 — count from 0 up to 4. The loop never reaches 5.",
     "Line 3: total add i — add i to the total.",
     "Line 4: out prn total — prints 10, not 15. Put a breakpoint on line 3, and the Debug panel shows total going 0, 1, 3, 6, 10. That's how you see that 5 is never added."
    ]
   },
   "mistake": "Don't guess at a wrong answer. Set a breakpoint, watch the values change, and the bug will show itself."
  }
 },
 {
  "title": "Project: Guess the Number",
  "chapter": "English++ Book Ch. 16 · a whole game, step by step",
  "line": [
   "secret is nra&1&100",
   "guess ilt secret"
  ],
  "content": {
   "story": [
    "The computer picks a secret number and you try to guess it. Build it a step at a time, and run it after every step.",
    "Pick the number with nra&1&100. Make the guess box with guess mak num so get knows it wants a number. Then three things can happen: too low (ilt), too high (ogt) or right (oth).",
    "Keep asking with now wfv now, leave with now ebk now when the guess is right, and count the tries with tries add 1. When testing, set secret to 42 so it doesn't change every run."
   ],
   "big": "A real game from a loop, an if, an otherwise and a counter.",
   "caption": "Too high, too low, right! — in three tries. Tap Play.",
   "demo": [
    "Your guess? 50 · Too high",
    "Your guess? 25 · Too low",
    "Your guess? 42",
    "Right, in 3 tries!"
   ]
  },
  "deep": {
   "more": [
    "now rsd 3 makes the random numbers the same every run, so you can test the real game. Take it out to play for real.",
    "A good next step: tell the player how far off they are, or stop after ten tries."
   ],
   "ex": {
    "answers": [
     "50",
     "25",
     "42"
    ],
    "code": "secret is 42\ntries is 0\nguess mak num\nnow wfv now\n  guess get \"Your guess? \"\n  tries add 1\n  guess ilt secret\n    out prn \"Too low\"\n  guess ogt secret\n    out prn \"Too high\"\n  now oth now\n    out prn \"Right, in @tries tries!\"\n    now ebk now",
    "walk": [
     "Lines 1–3: the secret, a counter, and a number box.",
     "Lines 4–6: ask, and count each try.",
     "Lines 7–13: too low, too high, or right — and then leave the loop.",
     "With 50, 25 and 42: Too high, Too low, Right, in 3 tries!"
    ]
   },
   "mistake": "Making the guess box inside the loop. Make it once, before the loop starts."
  }
 },
 {
  "title": "Lists",
  "chapter": "English++ Book Ch. 17 · 1&2&3, vec@num, @position, l family",
  "line": [
   "scores is 90&72&85",
   "v add 4"
  ],
  "content": {
   "story": [
    "A list keeps many values in order. scores is 90&72&85 makes one, and it prints as [90, 72, 85]. An empty one is made with scores mak vec@num — a vector of numbers.",
    "@ reaches an item by position, from 0: scores@0 is the first. Put a position in the who spot to change one: scores@1 is 75. A position past the end stops the program with a plain message on that line.",
    "add puts an item on the end. The l family changes a list: lin inserts, lrm removes a value, ldx removes a position, lpl pops the last, lso sorts and lrv reverses.",
    "Changing a list",
    "Four more l words change a list.",
    "lsu shuffles a list, like a deck of cards: cards lsu now mixes the cards up, so what it prints is different each time.",
    "lfl fills every spot with one value: v lfl 7 makes every item 7.",
    "luq drops the repeats: after v luq now, each value is in there only once.",
    "lrs changes how many spots a list has: v lrs 5 makes it 5 long, and the new spots start at 0."
   ],
   "big": "A list holds values in order; @ reaches by position from 0; add grows it and l roots change it.",
   "caption": "Items slide into numbered slots, starting at 0. Tap Play.",
   "demo": [
    "v is 5&3&9",
    "v add 4 → [5, 3, 9, 4]",
    "v lin 0&8 → [8, 5, 3, 9, 4]",
    "v lrm 3 → [8, 5, 9, 4]"
   ]
  },
  "deep": {
   "more": [
    "fea walks a list item by item, and changing the item inside the walk changes the list: s fea scores, then s aml 10.",
    "cct&scores is how many items a list has, so i flt cct&scores walks every position.",
    "lsu shuffles, lfl fills, luq drops repeats, and lrs changes the size."
   ],
   "ex": {
    "code": "v is 5&3&9\nv add 4\nout prn v\nv lin 0&8\nout prn v\nv lrm 3\nout prn v\nv ldx 0\nout prn v\nv lpl now\nout prn v\n\nv is 1&2&3\nv lfl 7\nout prn v\nv lrs 5\nout prn v\nv lrs 2\nout prn v",
    "walk": [
     "Lines 1–3: 4 goes on the end: [5, 3, 9, 4].",
     "Lines 4–5: 8 goes in at 0: [8, 5, 3, 9, 4].",
     "Lines 6–7: the 3 is removed: [8, 5, 9, 4].",
     "Lines 8–9: position 0 is removed: [5, 9, 4].",
     "Lines 10–11: the last is popped: [5, 9].",
     "Line 13: v is 1&2&3 — v now holds a new list of three numbers.",
     "Line 14: v lfl 7 — fill every spot with 7.",
     "Line 15: out prn v — prints [7, 7, 7].",
     "Line 16: v lrs 5 — make it 5 long. The new spots start at 0.",
     "Line 17: out prn v — prints [7, 7, 7, 0, 0].",
     "Line 18: v lrs 2 — make it 2 long.",
     "Line 19: out prn v — prints [7, 7]."
    ]
   },
   "mistake": "Counting positions from 1. In a list of three, the last one is @2, and @3 stops the program."
  }
 },
 {
  "title": "Asking a List",
  "chapter": "English++ Book Ch. 18 · cct csm cmx cmn cav chs cps cso",
  "line": [
   "out prn cct&scores",
   "out prn cmx&v"
  ],
  "content": {
   "story": [
    "The c family asks a collection a question and leaves it as it was. cct is how many, csm the sum, cmx the biggest, cmn the smallest and cav the average.",
    "chs asks if a value is there (yes or nay), chm how many times, and cps where — -1 when it isn't there. cfr and cla are the first and the last.",
    "cso gives a sorted copy and crv a reversed one, while the list itself stays put. ctx joins the items into one text, with the text you give between them.",
    "More answers from a list",
    "Four more c words ask a list things.",
    "cpd multiplies every item together: cpd&v is 48 for 2, 4 and 6.",
    "cme is the middle value when the list is in order, and cde is how spread out the numbers are.",
    "cra picks one at random — perfect for games. Each time you run it, it may pick a different one."
   ],
   "big": "c roots ask a list how many, how much, which and where — and never change it.",
   "caption": "The list answers questions, and stays just as it was. Tap Play.",
   "demo": [
    "cct&v → 4",
    "csm&v → 25",
    "cmx&v → 9",
    "chs&v&7 → nay"
   ]
  },
  "deep": {
   "more": [
    "The average is a decimal even for whole numbers: cav of 1 and 2 is 1.5.",
    "ctx&names&\", \" makes Ada, Bob, Cy — the text in the last spot goes between the items, not after the last one.",
    "cpd multiplies, cme is the middle, cde is the spread, and cra picks one at random."
   ],
   "ex": {
    "code": "v is 5&9&2&9\nout prn cct&v\nout prn csm&v\nout prn cmx&v\nout prn cmn&v\nout prn chm&v&9\nout prn cps&v&9\nout prn cso&v\nout prn v\nnames is \"Ada\"&\"Bob\"&\"Cy\"\nout prn ctx&names&\", \"\n\nv is 2&4&9\nout prn cav&v\nout prn cme&v\nw is 2&4&6\nout prn cde&w",
    "walk": [
     "Lines 2–5: 4 items, a sum of 25, 9 at the most and 2 at the least.",
     "Line 6: 9 is there twice: 2.",
     "Line 7: the first 9 is at position 1.",
     "Line 8: a sorted copy: [2, 5, 9, 9].",
     "Line 9: the list is unchanged: [5, 9, 2, 9].",
     "Lines 10–11: Ada, Bob, Cy.",
     "Line 13: v is 2&4&9 — a list of three numbers.",
     "Line 14: out prn cav&v — the average: 5.",
     "Line 15: out prn cme&v — the middle value: 4.",
     "Line 16: w is 2&4&6 — another list.",
     "Line 17: out prn cde&w — how spread out the numbers are: 1.63299."
    ]
   },
   "mistake": "Expecting cso to sort the list itself. cso gives a copy; use scores lso now to sort the list."
  }
 },
 {
  "title": "Maps",
  "chapter": "English++ Book Ch. 19 · map@txt@num, @key, k&v fea",
  "line": [
   "ages mak map@txt@num",
   "ages@\"Ada\" is 36"
  ],
  "content": {
   "story": [
    "A map finds a value by its key, like a dictionary finds a meaning by its word. ages mak map@txt@num makes a map from texts to numbers.",
    "@ with a key reaches in: ages@\"Ada\" is 36 files 36 under Ada, and ages@\"Ada\" reads it back. A map prints in key order: {Ada: 36, Bob: 41}.",
    "Reading a key that isn't there adds it, with 0 — which makes counting easy: counts@word add 1. Ask first with chs&ages&\"Zed\" when you don't want that.",
    "Taking one out",
    "lrm removes a key from a map.",
    "ages lrm \"Ada\" takes Ada out of the map, and cct counts the keys that are left.",
    "lwp wipes them all: after ages lwp now, the map is empty.",
    "A faster map",
    "hsh is another kind of map, called a hash map.",
    "It is usually faster when it gets big. But it keeps its keys in no special order.",
    "So use map, unless your program is too slow. Everything else works the same: you put things in with @, and ask with chs."
   ],
   "big": "A map keeps values under keys, in key order; @key reads or writes, and a missing key is added.",
   "caption": "Each name opens its own drawer. Tap Play.",
   "demo": [
    "ages@\"Ada\" is 36",
    "ages@\"Bob\" is 41",
    "ages → {Ada: 36, Bob: 41}",
    "ages@\"Ada\" → 36"
   ]
  },
  "deep": {
   "more": [
    "Walking a map names both parts: k&v fea ages gives each key and its value, in key order.",
    "cct&ages is how many keys there are, and ages lwp now wipes them all.",
    "lrm takes one key out of a map, and lwp wipes them all.",
    "hsh is a faster map that keeps its keys in no special order."
   ],
   "ex": {
    "code": "counts mak map@txt@num\ntext is \"the cat and the dog and the fish\"\nword fea twd&text\n  counts@word add 1\nout prn counts\nk&n fea counts\n  n igt 1\n    out prn \"@k: @n\"\n\nages is map&\"Ada\"&36\nages add \"Bob\"&41\nages lrm \"Ada\"\nout prn ages\nout prn cct&ages\nages lwp now\nout prn ages\n\nfast mak hsh@txt@num\nfast@\"Ada\" is 36\nout prn fast@\"Ada\"\nout prn chs&fast&\"Ada\"",
    "walk": [
     "Lines 1–2: an empty map and a text.",
     "Lines 3–4: twd splits the text into words; each one adds 1 to its own count.",
     "Line 5: prints {and: 2, cat: 1, dog: 1, fish: 1, the: 3}.",
     "Lines 6–8: walk every word k and its count n, and print the ones seen more than once: and: 2, then the: 3.",
     "Line 10: ages is map&\"Ada\"&36 — a map with Ada in it.",
     "Line 11: ages add \"Bob\"&41 — add Bob.",
     "Line 12: ages lrm \"Ada\" — take Ada out.",
     "Line 13: out prn ages — prints {Bob: 41}.",
     "Line 14: out prn cct&ages — how many keys are left? 1.",
     "Line 15: ages lwp now — wipe them all.",
     "Line 16: out prn ages — prints {}.",
     "Line 18: fast mak hsh@txt@num — make a hash map from texts to numbers.",
     "Line 19: fast@\"Ada\" is 36 — put Ada in.",
     "Line 20: out prn fast@\"Ada\" — prints 36.",
     "Line 21: out prn chs&fast&\"Ada\" — is Ada in there? Prints yes."
    ]
   },
   "mistake": "Reading a key to check for it. ages@\"Zed\" adds Zed with 0; ask chs&ages&\"Zed\" instead."
  }
 },
 {
  "title": "Other Collections",
  "chapter": "English++ Book Ch. 20 · set, bag, lst, stk, que, hep",
  "line": [
   "seen mak set@txt",
   "plates mak stk@num"
  ],
  "content": {
   "story": [
    "A set keeps each thing once, in order: add cat twice and it still holds one. It prints with curly marks: {cat, dog}. A bag is a set that keeps no order and is quick to ask.",
    "A stack is a pile of plates: the last one on is the first one off. A queue is a line at a shop: first in, first served. hep is a priority queue that always gives the biggest first.",
    "lst is a linked list, handy for adding and taking at both ends: lpf pops the first and lpl the last.",
    "Array: a size that never changes",
    "An arr holds a set number of things, and that number never changes.",
    "You put its kind first, and then its size: arr@num@7 is an array of 7 numbers.",
    "It starts filled with zeros. days@0 is 5 puts 5 in the first spot.",
    "Pair: two things",
    "A par holds two things. You reach them with first and second.",
    "par& makes one: par&3&4 is a pair of 3 and 4.",
    "You can also make one with mak and set its parts: named@first is \"Ada\" and named@second is 36.",
    "Tuple: a few things",
    "A tup holds as many things as you like, of any kinds.",
    "To open one up, give each part a name, joined with &: name&age&ok is person.",
    "You'll see this again soon, when a function gives back two answers at once.",
    "Maybe: a value that may not be there",
    "Sometimes there's no answer. If you search for a word and it isn't there, what do you give back?",
    "An opt can hold a value, or it can hold nothing at all. nil means nothing.",
    "found@value gives you the value, and found@value_or&0 gives you 0 when there is nothing there.",
    "opt& makes one straight away: x is opt&7.",
    "One of several kinds",
    "An alt holds one value, which can be any of the kinds you list.",
    "thing mak alt@num@txt is a thing that can be a number or a text.",
    "thing@txt says the text in thing. If it holds a number at the time, your program stops and says so.",
    "Adding at both ends",
    "A normal list is slow at adding to its front. Everything has to shuffle along to make room.",
    "A dqu is quick at both ends. lin puts a value at a position: line lin 0&1 puts 1 at the front.",
    "lpf pops the first one. A lst is the same idea, but you can't reach a position in it with @ — you have to walk through it."
   ],
   "big": "Pick the collection that matches the job: set for once each, stk for a pile, que for a line.",
   "caption": "cat is added twice, but the set keeps one. Tap Play.",
   "demo": [
    "seen add \"cat\"",
    "seen add \"dog\"",
    "seen add \"cat\"",
    "seen → {cat, dog}"
   ]
  },
  "deep": {
   "more": [
    "chs works on a set or a bag, and there it's the fastest way to ask: have I seen this before?",
    "Sets and lists walk the same way: x fea seen. A stack or a queue doesn't — you only see its next thing, with @top or @front, and take it with lpl.",
    "An arr has a size that never changes, and starts filled with zeros.",
    "A par holds two things, reached with @first and @second.",
    "A tup holds a few things of any kinds, and you open it with names joined by &.",
    "An opt holds a value or nothing at all — nil means nothing.",
    "An alt holds one value that can be any of the kinds you list.",
    "A dqu is quick at both ends, and lin puts a value at a position."
   ],
   "ex": {
    "code": "seen mak set@txt\nseen add \"cat\"\nseen add \"dog\"\nseen add \"cat\"\nout prn seen\nout prn cct&seen\nout prn chs&seen&\"dog\"\nseen lrm \"cat\"\nout prn seen\n\ndays mak arr@num@7\ndays@0 is 5\nout prn days\nout prn cct&days\n\nspot is par&3&4\nout prn spot\nout prn spot@first\nout prn spot@second\nnamed mak par@txt@num\nnamed@first is \"Ada\"\nnamed@second is 36\nout prn named\n\nperson is tup&\"Ada\"&36&yes\nname&age&ok is person\nout prn name\nout prn age\nout prn ok\n\nfound mak opt@num\nfound ieq nil\n  out prn \"nothing yet\"\nout prn found@value_or&0\nfound is 7\nfound ine nil\n  out prn found@value\n\nthing mak alt@num@txt\nthing is 5\nout prn thing\nthing is \"five\"\nout prn thing\nout prn thing@txt\n\nline mak dqu@num\nline add 2\nline add 3\nline lin 0&1\nout prn line\nline lpf now\nout prn line\nout prn line@0",
    "walk": [
     "Lines 1–5: the second cat isn't kept: {cat, dog}.",
     "Line 6: 2.",
     "Line 7: yes.",
     "Lines 8–9: {dog}.",
     "Line 11: days mak arr@num@7 — make an array of 7 numbers.",
     "Line 12: days@0 is 5 — put 5 in the first spot.",
     "Line 13: out prn days — prints [5, 0, 0, 0, 0, 0, 0].",
     "Line 14: out prn cct&days — how many spots? 7.",
     "Line 16: spot is par&3&4 — make a pair of 3 and 4.",
     "Line 17: out prn spot — prints (3, 4).",
     "Line 18: out prn spot@first — prints 3.",
     "Line 19: out prn spot@second — prints 4.",
     "Line 20: named mak par@txt@num — make a pair of a text and a number.",
     "Line 21: named@first is \"Ada\" — put Ada in the first spot.",
     "Line 22: named@second is 36 — put 36 in the second spot.",
     "Line 23: out prn named — prints (Ada, 36).",
     "Line 25: person is tup&\"Ada\"&36&yes — make a tuple of a text, a number, and a yes or no.",
     "Line 26: name&age&ok is person — open it up into three names.",
     "Line 27: out prn name — prints Ada.",
     "Line 28: out prn age — prints 36.",
     "Line 29: out prn ok — prints yes.",
     "Line 31: found mak opt@num — make a maybe-number. It starts with nothing in it.",
     "Line 32: found ieq nil — is it nothing? Yes, so the next line runs.",
     "Line 33: out prn \"nothing yet\" — prints nothing yet.",
     "Line 34: out prn found@value_or&0 — print the value, or 0 if there is none: 0.",
     "Line 35: found is 7 — now it holds 7.",
     "Line 36: found ine nil — is it not nothing? Yes.",
     "Line 37: out prn found@value — prints 7.",
     "Line 39: thing mak alt@num@txt — make a thing that can be a number or a text.",
     "Line 40: thing is 5 — put 5 in it.",
     "Line 41: out prn thing — prints 5.",
     "Line 42: thing is \"five\" — now put five in it, as a text.",
     "Line 43: out prn thing — prints five.",
     "Line 44: out prn thing@txt — say the text in thing: five.",
     "Line 46: line mak dqu@num — make a deque of numbers.",
     "Line 47: line add 2 — add 2.",
     "Line 48: line add 3 — add 3.",
     "Line 49: line lin 0&1 — put 1 at position 0, at the front.",
     "Line 50: out prn line — prints [1, 2, 3].",
     "Line 51: line lpf now — pop the first one off.",
     "Line 52: out prn line — prints [2, 3].",
     "Line 53: out prn line@0 — the first one now is 2."
    ]
   },
   "mistake": "Using a list when each thing should be there once. A set does the checking for you."
  }
 },
 {
  "title": "Functions",
  "chapter": "English++ Book Ch. 21 · dfn, dpm, ert, f&1&2, now f",
  "line": [
   "add_up dfn num",
   "add_up ert a+b"
  ],
  "content": {
   "story": [
    "A function is a little program with a name. add_up dfn num defines one that gives back a whole number. Its dpm lines say what it takes — a dpm num — and ert hands the answer back: add_up ert a+b.",
    "Use it with &: add_up&1&2 is 3, anywhere a value goes. A function that gives back nothing says now in the last spot, and runs on a line of its own: now hello \"Ada\".",
    "A function can be written below the lines that use it. Its boxes are its own: a name inside it is a different box from the same name outside.",
    "Leaving early",
    "ert leaves the function straight away.",
    "In a function that gives back nothing, write ert now.",
    "In check_age, a child under 13 hears \"Too young.\" and the function ends there — it never reaches \"Welcome!\".",
    "Boxes everyone can see",
    "mgl makes a global: one box that every function can see.",
    "Put it at the top level, not inside a function.",
    "score mgl 0 makes a box called score that starts at 0, and score_up adds to it each time it runs.",
    "A second name for a box",
    "mrf gives a box a second name. Both names mean the same box.",
    "also mrf x makes also a second name for x. also add 1 changes x too.",
    "mlo does the same, but the second name can only look: peek mlo x lets you read x through peek, but you can't change it that way.",
    "Two answers at once",
    "A function can give back two things or more. Say so with tup@, then give each answer a name when you use it.",
    "divide dfn tup@num@num gives back two numbers: the whole part and the rest.",
    "q&r is divide&17&5 opens the two answers up into q and r: 3, with 2 left over.",
    "A function that uses itself",
    "A function can run itself. It's called recursion.",
    "It has to have a way to stop, or it would go on forever.",
    "factorial&5 is 5 times factorial&4, which is 4 times factorial&3, and so on down to 1. The answer is 120.",
    "When you get it wrong",
    "The Studio checks every function and every use of it, before anything runs.",
    "Too few values, or too many: out prn add_up&1 gives add_up only one value, but it takes two.",
    "The wrong kind of value: out prn add_up&1&\"two\" hands it text where it wants a number.",
    "Forgetting to give something back: a function that promises a number must end with ert. And your names can't be the same as a root."
   ],
   "big": "dfn names a job, dpm says what it takes, ert gives the answer back, and & runs it.",
   "caption": "1 and 2 go in; add_up hands 3 back. Tap Play.",
   "demo": [
    "add_up&1&2",
    "a is 1 · b is 2",
    "add_up ert a+b",
    "→ 3"
   ]
  },
  "deep": {
   "more": [
    "A parameter can have a starting value instead of a kind — y dpm 1 — so it can be left out when the function is run.",
    "A parameter is a copy. To change the caller's box, take a reference: n dpm ref@num.",
    "ert leaves a function straight away, and in a function that gives nothing back it is ert now.",
    "mgl makes a global box that every function can see.",
    "mrf gives a box a second name, and mlo gives a second name that can only look.",
    "tup@ lets a function give back two answers at once, and & opens them up.",
    "Recursion is a function that runs itself — and it must have a way to stop.",
    "The Studio catches function mistakes before anything runs: wrong count, wrong kind, or a missing answer."
   ],
   "ex": {
    "code": "x is add_up&1&2\ny is add_up&x&10\nout prn y\nnow hello \"Ada\"\n\nadd_up dfn num\n  a dpm num\n  b dpm num\n  add_up ert a+b\n\nhello dfn now\n  who dpm txt\n  out prn \"Hello, @who!\"\n\nnow check_age 5\nnow check_age 20\ncheck_age dfn now\n  age dpm num\n  age ilt 13\n    out prn \"Too young.\"\n    check_age ert now\n  out prn \"Welcome!\"\n\nnow score_up 2\nnow score_up 3\nout prn score\nscore mgl 0\nscore_up dfn now\n  n dpm num\n  score add n\n\nx is 1\nalso mrf x\nalso add 1\nout prn x\npeek mlo x\nx add 1\nout prn peek\n\nq&r is divide&17&5\nout prn \"@q, with @r left over\"\ndivide dfn tup@num@num\n  a dpm num\n  b dpm num\n  whole is a/b\n  rest is a%b\n  divide ert whole&rest\n\nout prn factorial&5\nfactorial dfn num\n  n dpm num\n  n ile 1\n    factorial ert 1\n  smaller is factorial&n-1\n  factorial ert n*smaller",
    "walk": [
     "Line 1: x is 3.",
     "Lines 2–3: y is 13.",
     "Line 4: Hello, Ada!.",
     "Lines 6–9: add_up takes two numbers and gives back their sum.",
     "Lines 11–13: hello takes a text and gives back nothing.",
     "Line 15: now check_age 5 — run check_age with 5.",
     "Line 16: now check_age 20 — run it again with 20.",
     "Line 17: check_age dfn now — define check_age, which gives back nothing.",
     "Line 18: age dpm num — it takes age, a number.",
     "Line 19: age ilt 13 — if age is less than 13...",
     "Line 20: out prn \"Too young.\" — print Too young.",
     "Line 21: check_age ert now — leave the function right here. Welcome! never prints for a 5-year-old.",
     "Line 22: out prn \"Welcome!\" — for 20, the test fails, so this line runs: Welcome!",
     "Line 24: now score_up 2 — add 2 to the score.",
     "Line 25: now score_up 3 — add 3.",
     "Line 26: out prn score — prints 5.",
     "Line 27: score mgl 0 — the global box, starting at 0.",
     "Line 28: score_up dfn now — define score_up.",
     "Line 29: n dpm num — it takes n.",
     "Line 30: score add n — add n to the score.",
     "Line 32: x is 1 — a box called x holds 1.",
     "Line 33: also mrf x — give x a second name, also.",
     "Line 34: also add 1 — add 1 through the second name. x is 2 now, too.",
     "Line 35: out prn x — prints 2.",
     "Line 36: peek mlo x — give x a look-only second name, peek.",
     "Line 37: x add 1 — add 1 to x. Now x is 3.",
     "Line 38: out prn peek — peek can only look, and it sees 3.",
     "Line 40: q&r is divide&17&5 — run divide with 17 and 5, and put the two answers in q and r.",
     "Line 41: out prn \"@q, with @r left over\" — prints 3, with 2 left over.",
     "Line 42: divide dfn tup@num@num — define divide, which gives back two numbers.",
     "Line 43: a dpm num — it takes a.",
     "Line 44: b dpm num — it takes b.",
     "Line 45: whole is a/b — 17 divided by 5 is 3.",
     "Line 46: rest is a%b — the remainder is 2.",
     "Line 47: divide ert whole&rest — give back both.",
     "Line 49: out prn factorial&5 — print factorial of 5: 120.",
     "Line 50: factorial dfn num — define factorial, which gives back a number.",
     "Line 51: n dpm num — it takes n.",
     "Line 52: n ile 1 — if n is 1 or less...",
     "Line 53: factorial ert 1 — give back 1. That's the way out.",
     "Line 54: smaller is factorial&n-1 — work out factorial of one less.",
     "Line 55: factorial ert n*smaller — give back n times that."
    ]
   },
   "mistake": "Forgetting ert. A function that says it gives back a num must reach an ert line, or the Studio stops it."
  }
 },
 {
  "title": "Functions in a Name",
  "chapter": "English++ Book Ch. 22 · dlm, lambdas",
  "line": [
   "twice dlm num",
   "out prn twice&21"
  ],
  "content": {
   "story": [
    "dlm makes a function that lives in a name — a lambda. twice dlm num, with its dpm and ert lines moved in under it, is a function called twice made right there, in the middle of the program.",
    "It's run like any function: twice&21 is 42. Because it's a name, it can be handed to other functions.",
    "cft keeps the items a function says yes to, and cmp runs a function on every item: cft&scores&big, cmp&scores&twice.",
    "The kind of a function",
    "Functions have a kind too. It's fun@.",
    "After it comes the kind it gives back, and then the kinds it takes: fun@num@txt means a function that gives a number and takes a text.",
    "With it, a box can hold a function, or a parameter can take one: say_size mak fun@num@txt holds sizer.",
    "run_twice takes a function as a parameter and runs it twice: once with \"one\" and once with \"three\"."
   ],
   "big": "dlm makes a function in a name, right where you need it.",
   "caption": "21 goes into twice and 42 comes out. Tap Play.",
   "demo": [
    "twice dlm num",
    "  n dpm num",
    "  twice ert n*2",
    "twice&21 → 42"
   ]
  },
  "deep": {
   "more": [
    "A lambda can use the boxes around it. dlv makes one that keeps copies of them, so it still works after they're gone.",
    "A function that gives back yes or no is a test you can name: big dlm yno.",
    "fun@ is the kind of a function — what it gives back, then what it takes."
   ],
   "ex": {
    "code": "twice dlm num\n  n dpm num\n  twice ert n*2\nout prn twice&21\nhalf dlm num\n  n dpm num\n  half ert n/2\nx is twice&5\nout prn half&x\n\nsay_size mak fun@num@txt\nsizer dlm num\n  s dpm txt\n  sizer ert tsz&s\nsay_size is sizer\nout prn say_size&\"hello\"\nout prn run_twice&sizer\nrun_twice dfn num\n  f dpm fun@num@txt\n  a is f&\"one\"\n  b is f&\"three\"\n  run_twice ert a+b",
    "walk": [
     "Lines 1–4: twice&21 is 42.",
     "Lines 5–7: a second lambda, half.",
     "Lines 8–9: twice&5 is 10, and half of that is 5.",
     "Line 11: say_size mak fun@num@txt — make a box that holds a function giving a number and taking a text.",
     "Line 12: sizer dlm num — make a small function called sizer, giving a number.",
     "Line 13: s dpm txt — it takes s, a text.",
     "Line 14: sizer ert tsz&s — give back how many letters s has.",
     "Line 15: say_size is sizer — put sizer in the box.",
     "Line 16: out prn say_size&\"hello\" — run it with hello: 5.",
     "Line 17: out prn run_twice&sizer — hand sizer to run_twice: 8.",
     "Line 18: run_twice dfn num — define run_twice.",
     "Line 19: f dpm fun@num@txt — it takes f, a function.",
     "Line 20: a is f&\"one\" — run f with one: 3.",
     "Line 21: b is f&\"three\" — run f with three: 5.",
     "Line 22: run_twice ert a+b — give back 3+5, which is 8."
    ]
   },
   "mistake": "Running two functions in one word. half&twice&5 hands both twice and 5 to half; a word holds one run, so use two lines."
  }
 },
 {
  "title": "Lists and Functions Together",
  "chapter": "English++ Book Ch. 23 · cea can cnn crl czp cnu ccu crg cbf cgr cjn lrw lss mhp",
  "line": [
   "out prn cea&scores&passed",
   "out prn crl&v&1&times"
  ],
  "content": {
   "story": [
    "Once a function is kept in a name, you can hand it to a list, and the list uses it to answer harder questions. cea asks if each one passes, can if any does, and cnn if none does. crl rolls a list up: it starts with a value and rolls each item into it with your function.",
    "czp zips two lists together, so you get one from each at a time: n&a fea czp&names&ages. cnu numbers each item from 0. cun, cbt and cot give what's in either list, in both, or only in the first. ccu cuts out part of a list, and crg makes one by counting, with a step if you like.",
    "In a sorted list, cbf finds a value by halves, like a word in a dictionary, and cpb says where. cgr groups items by a label your function gives them, and cjn joins a list of lists into one. lrw rotates a list, lss sorts it and keeps ties in their order, and mhp makes a heap with the smallest on top."
   ],
   "big": "Hand a function to a list and it answers: does each pass, does any, what does it roll up to — and lists can be zipped, cut, counted and grouped.",
   "caption": "Each score meets the test, and the list answers. Tap Play.",
   "demo": [
    "passed: n>80",
    "cea&scores&passed → nay",
    "can&scores&passed → yes",
    "crl&2&3&4 from 1 with times → 24"
   ]
  },
  "deep": {
   "more": [
    "The function goes in by its name, with no &: cea&scores&passed. With & after it, passed& would run it instead.",
    "cft keeps the items a function says yes to, and cmp runs a function on every item: both give back a new list."
   ],
   "ex": {
    "code": "scores is 70&85&92\npassed dlm yno\n  n dpm num\n  passed ert n>80\nout prn cea&scores&passed\nout prn can&scores&passed\nout prn cft&scores&passed\nv is 2&3&4\ntimes dlm num\n  a dpm num\n  b dpm num\n  times ert a*b\nout prn crl&v&1&times\nnames is \"Ada\"&\"Bo\"\nages is 10&12\nn&a fea czp&names&ages\n  out prn \"@n is @a\"\nout prn crg&0&10&2\nout prn ccu&v&1&2",
    "walk": [
     "Lines 1–4: a test: is the number above 80?",
     "Lines 5–7: not every score passes (nay), at least one does (yes), and cft keeps the passing ones: [85, 92].",
     "Lines 8–13: start at 1 and multiply by 2, 3 and 4: 24.",
     "Lines 14–17: Ada is 10, then Bo is 12.",
     "Line 18: [0, 2, 4, 6, 8].",
     "Line 19: two items of v from position 1: [3, 4]."
    ]
   },
   "mistake": "Writing cea&scores&passed& with an & after the function. The function goes in by its name alone."
  }
 },
 {
  "title": "More About Functions",
  "chapter": "English++ Book Ch. 24 · any number of values, msv, dlv, dcx, gnr, eyd, bdr",
  "line": [
   "n msv 0",
   "now bdr now"
  ],
  "content": {
   "story": [
    "If a function's last parameter is a list, it takes all the values left over, so you can hand it as many as you like: add_all&1&2&3&4. msv makes a name that stays between calls; it starts only once, on the first call.",
    "A function in a name can see the names around it. dlm uses those names themselves; dlv takes its own copies when it's made, so what it does stays inside it. dcx makes a function C++ can work out while it builds your program.",
    "A generator hands out one value at a time, and only runs as far as you ask: its kind is gnr@num, and eyd hands over a value and waits. bdr is a block that runs when the block around it ends, however it ends — so the cleaning up sits right next to the setting up."
   ],
   "big": "Functions can take any number of values, remember between calls, keep their own copies, hand out values one at a time, and clean up after themselves.",
   "caption": "tick remembers its count between calls. Tap Play.",
   "demo": [
    "tick& → 1",
    "tick& → 2",
    "tick& → 3",
    "n msv 0 starts only once"
   ]
  },
  "deep": {
   "more": [
    "A generator can describe something endless — all the even numbers — because it only runs when a fea asks for one more.",
    "Several bdr blocks run in the opposite order to how they were written: the last one in is the first one out."
   ],
   "ex": {
    "code": "out prn add_all&1&2&3&4\nout prn add_all&5\nout prn tick&\nout prn tick&\nn fea evens&\n  out prn n\n  n igt 4\n    now ebk now\nnow bdr now\n  out prn \"this comes last\"\nout prn \"this comes first\"\n\nadd_all dfn num\n  xs dpm vec@num\n  add_all ert csm&xs\n\ntick dfn num\n  n msv 0\n  n add 1\n  tick ert n\n\nevens dfn gnr@num\n  i is 0\n  now wfv now\n    evens eyd i\n    i add 2",
    "walk": [
     "Lines 1–2: the leftover values make a list: 10, then 5.",
     "Lines 3–4: n stays between calls: 1, then 2.",
     "Lines 5–8: the generator hands out 0, 2, 4, 6, and the walk stops after 6.",
     "Lines 9–11: this comes first, then — as the program ends — this comes last."
    ]
   },
   "mistake": "Expecting a dlv lambda to change the names around it. It changes its own copies; use dlm for that."
  }
 },
 {
  "title": "Checks and Tests",
  "chapter": "English++ Book Ch. 25 · s family, bts",
  "line": [
   "x seq 3",
   "now bts \"adding small numbers\""
  ],
  "content": {
   "story": [
    "The s family is should. x seq 3 means x should equal 3: if it doesn't, the program stops right there and says which line. sne, slt, sle, sgt and sge cover the rest.",
    "A check catches a mistake the moment it happens, instead of three screens later when something prints the wrong thing.",
    "now bts \"adding small numbers\" names a test. The Studio's Run Tests runs every test, and each should line in it must hold."
   ],
   "big": "s lines check that something is true and stop the program on the line where it isn't.",
   "caption": "Each check passes, and the program carries on. Tap Play.",
   "demo": [
    "x is 3",
    "x seq 3 ✓",
    "x sgt 2 ✓",
    "All the checks passed."
   ]
  },
  "deep": {
   "more": [
    "Put checks where a mistake would hurt: before a division, after reading a file, at the start of a function.",
    "Tests live beside the program, and Run Tests reports which ones failed and on which line."
   ],
   "ex": {
    "code": "x is 3\nx seq 3\nx sgt 2\na is 2\na sne 3\na sle 2\nout prn \"All the checks passed.\"",
    "walk": [
     "Lines 1–3: x equals 3 and is greater than 2.",
     "Lines 4–6: a isn't 3, and is 2 or less.",
     "Line 7: All the checks passed."
    ]
   },
   "mistake": "Using a check for something a person types. A check stops the program; ask again with a loop instead."
  }
 },
 {
  "title": "Your Own Kinds of Things",
  "chapter": "English++ Book Ch. 26 · dcl, dfd, dmk, a@age, a bark now",
  "line": [
   "Dog dcl now",
   "age dfd 3"
  ],
  "content": {
   "story": [
    "dcl starts a class: your own kind of thing. Under it, dfd lines say what each one has (fields) and dfn lines say what it can do (methods). rex mak Dog makes one, rex@name reaches a field, and rex bark now runs a method. Printing a thing shows every field: Dog(name: Rex, age: 3).",
    "Each thing made from a class has its own fields, so changing one dog's age leaves the other alone. Inside the class, methods use fields by their plain names.",
    "dmk runs by itself when a thing is made, and its dpm lines take the values handed in: Dog&\"Tom\"&5. dds is the opposite: it runs when the thing goes away at the end of its block. slf means this very thing, so slf@x is the field when a parameter is also called x.",
    "dsc makes a secret field and dhd a hidden method: only the class's own methods can use them, and a secret never prints. dkn makes a method that promises not to change any field, and the Studio holds it to that.",
    "dsh makes one field shared by the whole class, and dsf a function that belongs to the class. Reach both through the class name: Dog@made, Dog@report&. Two things of the same kind compare with ==, which checks every field."
   ],
   "big": "dcl invents a kind; dfd is what it has, dfn what it can do, and dmk what happens when one is made.",
   "caption": "One plan, two dogs, each with its own name. Tap Play.",
   "demo": [
    "a mak Dog",
    "a@name is \"Rex\"",
    "a bark now",
    "Rex says woof!"
   ]
  },
  "deep": {
   "more": [
    "Inside the class, its own fields are plain names: the bark function says @name, and it means this dog's name.",
    "Each thing made from a class has its own fields. Changing a@age doesn't touch b@age.",
    "slf means this very thing — its field, not the parameter with the same name.",
    "dsc makes a secret field and dhd a hidden function — only the class itself can use them.",
    "dkn is a function that promises not to change any field.",
    "dsh is a field shared by the whole class, and dsf is a function shared by the whole class.",
    "dds runs by itself when a thing goes away — the opposite of dmk.",
    "== compares two things of the same kind by checking every field."
   ],
   "ex": {
    "code": "a mak Dog&\"Rex\"\nb mak Dog&\"Tom\"&5\na bark now\nout prn a\nout prn b\nout prn a==b\nacct mak Bank\nacct pay_in 50\nout prn acct@balance\nout prn acct\n\nDog dcl now\n  name dfd txt\n  age dfd 1\n  Dog dmk now\n    n dpm txt\n    y dpm 1\n    name is n\n    age is y\n  bark dfn now\n    out prn \"@name says woof!\"\n\nBank dcl now\n  owner dfd \"Ada\"\n  money dsc 0\n  pay_in dfn now\n    n dpm num\n    n igt 0\n      money add n\n  balance dfn num\n    balance ert money",
    "walk": [
     "Lines 1–2: make two dogs; dmk puts the name in, and Tom also gets age 5 (Rex keeps the starting 1).",
     "Line 3: a barks: Rex says woof!",
     "Lines 4–5: Dog(name: Rex, age: 1) and Dog(name: Tom, age: 5).",
     "Line 6: the fields differ, so a==b prints nay.",
     "Lines 7–8: make an account and pay in 50 through pay_in.",
     "Line 9: balance gives back the secret money: 50.",
     "Line 10: Bank(owner: Ada) — the secret money never prints.",
     "Lines 12–21: the Dog plan: two fields, a maker that takes n and y, and bark.",
     "Lines 23–31: the Bank plan: owner, a secret money field, pay_in (only adds amounts above 0), and balance."
    ]
   },
   "mistake": "Reaching for a field the class doesn't have. a@colour stops the Studio: a Dog has no colour."
  }
 },
 {
  "title": "Children",
  "chapter": "English++ Book Ch. 27 · Dog dcl Animal, dbs, dvr, dov",
  "line": [
   "Dog dcl Animal",
   "now dbs given"
  ],
  "content": {
   "story": [
    "Put a parent's name in the last spot of dcl and the new class is its child: Dog dcl Animal. A Dog has everything an Animal has and can do everything an Animal can, and adds its own.",
    "When a child is made, the parent part is made first. now dbs given hands values up to the parent's maker.",
    "dvr marks a function a child may do its own way, and dov is the child's own version. Each kind of animal can answer sound differently, and the right one is used every time.",
    "Family secrets",
    "A secret field can only be seen by its own class. Not even its children can see it.",
    "dfm makes a family field: its own class and all its children can use it, but nobody else can.",
    "dfy does the same for a function: rest dfy now can be run by the class and its children.",
    "In the example, Dog's report runs rest to add 1 to energy, and gives back 6."
   ],
   "big": "A child class gets everything its parent has; dbs makes the parent part, and dov redoes a job its own way.",
   "caption": "The Animal part is made, then the Dog part. Tap Play.",
   "demo": [
    "d mak Dog&\"Rex\"",
    "An animal is made.",
    "A dog is made.",
    "Dog(name: Rex, tricks: 0)"
   ]
  },
  "deep": {
   "more": [
    "dmb is a job every child must do its own way — the parent only promises it.",
    "A child can have its own children: Puppy dcl Dog gets everything a Dog and an Animal have.",
    "dfm is a family field and dfy a family function — the class and its children can use them, nobody else can."
   ],
   "ex": {
    "code": "d mak Dog&\"Rex\"\nd eat now\nout prn d@report\nout prn d@name\n\nAnimal dcl now\n  name dfd txt\n  energy dfm 5\n  Animal dmk now\n    n dpm txt\n    name is n\n    out prn \"An animal is made.\"\n  eat dfn now\n    out prn \"@name is eating.\"\n  rest dfy now\n    energy add 1\n\nDog dcl Animal\n  tricks dfd 0\n  Dog dmk now\n    given dpm txt\n    now dbs given\n    out prn \"A dog is made.\"\n  report dfn num\n    now rest now\n    report ert energy",
    "walk": [
     "Line 1: make Rex. The Animal part is made first (An animal is made.), then the Dog part (A dog is made.).",
     "Line 2: eat comes from the parent: Rex is eating.",
     "Line 3: report runs the family function rest, so energy goes from 5 to 6, and prints 6.",
     "Line 4: the name came up through dbs: Rex.",
     "Lines 6–16: Animal, the parent: a name, a family field energy, a maker that keeps the name, eat, and a family function rest.",
     "Lines 18–26: Dog, the child: tricks, a maker whose first job is now dbs given, and report, which can use rest and energy because they belong to the family."
    ]
   },
   "mistake": "Forgetting now dbs in a child's maker when the parent's maker needs a value."
  }
 },
 {
  "title": "More Kinds of Your Own",
  "chapter": "English++ Book Ch. 28 · dst, den",
  "line": [
   "Spot dst now",
   "Mood den happy&sad"
  ],
  "content": {
   "story": [
    "dst is a struct: a simple class that just holds values together. Spot dst now with x dfd 0 and y dfd 0 under it is a point on a grid.",
    "A struct is made by handing its fields in order: a is Spot&1&2 sets x to 1 and y to 2. It prints the same way a class does: Spot(x: 1, y: 2).",
    "den makes a kind with a fixed list of choices: Mood den happy&sad&sleepy. A Mood can only ever be one of those.",
    "Unions",
    "You'll almost never need this one.",
    "dun makes a union. It looks like a struct, but all of its fields share the same memory.",
    "So it can only hold one at a time. It saves a tiny bit of memory, and programs that talk directly to hardware sometimes need it.",
    "It doesn't print by itself.",
    "Short names for kinds",
    "dal gives a kind a shorter name. It's the same kind, just easier to read. People call it an alias.",
    "Row dal vec@num says Row means a list of numbers.",
    "Grid dal vec@Row says Grid means a list of Rows — a grid of numbers.",
    "Math with your own kinds",
    "dop says what a math mark does to your own kind. Then you can add two Spots, just as if they were numbers.",
    "You can do this for + - * / % == != < > <= >=.",
    "If you make <, then a list of your things can be sorted: a list of Cards sorts by rank."
   ],
   "big": "dst holds values together; den gives a kind a fixed set of choices.",
   "caption": "Two numbers travel together as one Spot. Tap Play.",
   "demo": [
    "a is Spot&1&2",
    "Spot(x: 1, y: 2)",
    "a@y → 2",
    "a@x is 5"
   ]
  },
  "deep": {
   "more": [
    "A struct is the right choice when a thing is just its values, with no jobs of its own.",
    "bsw works well with a den kind: one case for each choice.",
    "A dun is a union — all its fields share the same memory, so it holds only one at a time.",
    "dal gives a kind a shorter name — an alias.",
    "dop says what a math mark does to your own kind."
   ],
   "ex": {
    "code": "Mood den happy&sad&sleepy\nRow dal vec@num\nGrid dal vec@Row\na is Spot&1&2\nb is Spot&3&4\nout prn a@y\na@x is 5\nout prn a\nc is a+b\nout prn c\nm is Mood@sleepy\nout prn m\ng mak Grid\ng add 1&2\nout prn g\nu mak Both\nu@whole is 65\nout prn u@whole\n\nSpot dst now\n  x dfd 0\n  y dfd 0\n  + dop Spot\n    o dpm see@Spot\n    r is Spot&x+o@x&y+o@y\n    + ert r\n\nBoth dun now\n  whole dfd num\n  part dfd dec",
    "walk": [
     "Line 1: Mood can only be happy, sad or sleepy.",
     "Lines 2–3: Row is a short name for a list of numbers, and Grid for a list of Rows.",
     "Lines 4–6: two Spots; a@y prints 2.",
     "Lines 7–8: change a's x to 5: Spot(x: 5, y: 2).",
     "Lines 9–10: + adds the two x's and the two y's: Spot(x: 8, y: 6).",
     "Lines 11–12: a choice prints by its name: sleepy.",
     "Lines 13–15: a Grid with one Row: [[1, 2]].",
     "Lines 16–18: a union holding 65 in whole: 65.",
     "Lines 20–26: the Spot struct, with + defined by dop.",
     "Lines 28–30: the union Both: whole and part share the same memory."
    ]
   },
   "mistake": "Handing a struct more values than it has fields."
  }
 },
 {
  "title": "Any Kind",
  "chapter": "English++ Book Ch. 29 · any, dtp",
  "line": [
   "x dpm any",
   "T dtp now"
  ],
  "content": {
   "story": [
    "Some jobs work the same for numbers, texts and anything else. x dpm any takes a value of any kind, and C++ works out the kind each time the function is used.",
    "T dtp now makes a kind that gets filled in later — a template. Lines under it can use T as a kind: a box of T, a list of T.",
    "Write the job once, and it works for every kind that can do what the lines ask."
   ],
   "big": "any and dtp let one function or class work for every kind.",
   "caption": "The same function takes a number, then a text. Tap Play.",
   "demo": [
    "now show 5",
    "It is: 5",
    "now show \"five\"",
    "It is: five"
   ]
  },
  "deep": {
   "more": [
    "A kind filled in later still has to make sense: adding two things only works for kinds that can be added.",
    "A class can take a kind too: Box dst now under T dtp now holds a T, whatever T turns out to be."
   ],
   "ex": {
    "code": "now tell 5\nnow tell \"five\"\nnow tell 2.5\n\ntell dfn now\n  x dpm any\n  out prn \"It is: @x\"",
    "walk": [
     "Lines 1–3: It is: 5, It is: five and It is: 2.5.",
     "Lines 5–7: one function, tell, for every kind: x dpm any takes whatever it is given."
    ]
   },
   "mistake": "Asking an any value for something only one kind can do, like tsz on a number."
  }
 },
 {
  "title": "Pointers",
  "chapter": "English++ Book Ch. 30 · mpt, mnw, msh, mwn, edl",
  "line": [
   "p mpt x",
   "p mnw Torch"
  ],
  "content": {
   "story": [
    "A pointer is a box that holds the place of another box. p mpt x makes p point at x, and *p is x itself: change *p and x changes.",
    "p mnw Torch makes a new Torch in memory and points p at it. Something made with mnw stays until now edl p deletes it.",
    "msh and mwn make pointers that tidy up after themselves: a shared one lasts while anyone still points at it, and an owned one belongs to one name. Most programs want those.",
    "Moving a pointer",
    "When you add an own pointer to a list, English++ moves it for you. That's what you saw in the Children chapter.",
    "mmv means move. After that, the old box holds nothing.",
    "mmv works on other things too. Moving a long list is much faster than copying it, because nothing has to be copied.",
    "A pointer to a number",
    "ptr@num means a pointer to a number.",
    "A new pointer starts as nil, so you can test for it: q ieq nil asks if q points at nothing.",
    "If you use a nil pointer, your program stops and tells you where."
   ],
   "big": "A pointer holds the place of a box; msh and mwn tidy up by themselves.",
   "caption": "p points at x; change *p and x changes. Tap Play.",
   "demo": [
    "x is 5",
    "p mpt x",
    "*p is 7",
    "x → 7"
   ]
  },
  "deep": {
   "more": [
    "nil is a pointer that points at nothing. Ask before using one that might be nil.",
    "English++ leaves out moving a pointer with p add 1, a way to go wrong with no message. Use a position in a list instead, which is checked.",
    "mmv moves a thing — after that, the old box holds nothing.",
    "ptr@num is a pointer to a number, and a new pointer starts as nil."
   ],
   "ex": {
    "studio": true,
    "code": "x is 5\np mpt x\nout prn *p\n*p is 7\nout prn x\nt msh Torch\nout prn t@lit\na mwn Torch\na@name is \"big\"\nb mmv a\nout prn b@name\na ieq nil\n  out prn \"a holds nothing now\"\nq mak ptr@num\nq ieq nil\n  out prn \"q points at nothing\"\nq mpt x\nq ine nil\n  out prn *q\n\nTorch dcl now\n  name dfd txt\n  lit dfd yes",
    "walk": [
     "Lines 1–3: p points at x: prints 5.",
     "Lines 4–5: changing *p changes x: 7.",
     "Lines 6–7: a shared Torch: its lit field prints yes.",
     "Lines 8–11: a owns a Torch named big; mmv moves it to b, and b@name prints big.",
     "Lines 12–13: a holds nothing now, so it prints a holds nothing now.",
     "Lines 14–16: a new pointer to a number starts as nil: q points at nothing.",
     "Lines 17–19: point q at x; now it isn't nil, so it prints *q: 7.",
     "Lines 21–23: the Torch class, with a name and a lit field."
    ]
   },
   "mistake": "Using a pointer after edl. The memory is gone; make it with msh and it can't happen."
  }
 },
 {
  "title": "More Tricks for Your Classes",
  "chapter": "English++ Book Ch. 31 · at dop, call dop, += dop, ptr@Dog&p, dbb, tkn",
  "line": [
   "call dop num",
   "ready dbb 1"
  ],
  "content": {
   "story": [
    "Your classes can act like the kinds that come with the language. An operator called at lets one be reached with @, like a list: rows@3. It gives back a reference, so you can change what's there too.",
    "An operator called call lets a thing be called with &: a&3. dop also takes += and the marks like it, and that's what add uses on your own kinds.",
    "ptr@Dog&p asks what a pointer to an Animal really points at: a pointer to the Dog, or nil if it isn't one. dbb makes a field that takes only a few bits. A parameter of kind tkn@Kept says hand me this thing to keep, so a class can say how it's moved."
   ],
   "big": "Operators let your own kinds be reached with @, called with &, and added to with add — just like the built-in ones.",
   "caption": "A thing that remembers 5, called like a function. Tap Play.",
   "demo": [
    "a mak Adder&5",
    "a&3",
    "call ert n+k",
    "→ 8"
   ]
  },
  "deep": {
   "more": [
    "A field made with dbb saves room when there are lots of small things: ready dbb 1 holds one bit.",
    "Moving is faster than copying. mmv moves a thing, and a dmk that takes tkn@ says how."
   ],
   "ex": {
    "code": "add5 mak Adder&5\nadd10 mak Adder&10\nout prn add5&3\nout prn add10&3\nout prn add5\n\nAdder dst now\n  k dfd 0\n  call dop num\n    n dpm num\n    call ert n+k",
    "walk": [
     "Lines 1–2: two Adders, one keeping 5 and one keeping 10.",
     "Lines 3–4: called like functions: 8, then 13.",
     "Line 5: printed as a thing: Adder(k: 5).",
     "Lines 7–11: call dop says what happens when it's called."
    ]
   },
   "mistake": "Writing call as a plain dfn. Only an operator made with dop lets a thing be called with &."
  }
 },
 {
  "title": "Project: A Pet Shop",
  "chapter": "English++ Book Ch. 32 · a class with jobs",
  "line": [
   "Pet dcl now",
   "p feed 5"
  ],
  "content": {
   "story": [
    "A pet that gets hungry while you wait, and full when you feed it. A Pet class has a name and a hunger, and two jobs: wait and feed.",
    "wait adds 2 to hunger. feed takes some food and takes it off the hunger — but never below 0, which nmx&hunger-food&0 makes sure of.",
    "Each Pet has its own hunger, so a shop can keep many."
   ],
   "big": "A class with fields and jobs makes something that changes as you use it.",
   "caption": "Rex waits twice, gets hungry, then eats. Tap Play.",
   "demo": [
    "p mak Pet&\"Rex\"",
    "p wait now · p wait now",
    "hunger → 4",
    "p feed 5 → 0"
   ]
  },
  "deep": {
   "more": [
    "Keep many pets of different kinds in one list: shop mak vec@own@Pet, make each one with mwn (d mwn Dog&\"Rex\"), add it to the shop, then p fea shop visits each one.",
    "A next step: a pet that's too hungry says so — add an if to wait."
   ],
   "ex": {
    "code": "p mak Pet&\"Rex\"\np wait now\np wait now\nout prn p@hunger\np feed 5\nout prn p@hunger\nout prn p\n\nPet dcl now\n  name dfd txt\n  hunger dfd 0\n  Pet dmk now\n    n dpm txt\n    name is n\n  wait dfn now\n    hunger add 2\n  feed dfn now\n    food dpm num\n    hunger is nmx&hunger-food&0",
    "walk": [
     "Lines 1–4: two waits: 4.",
     "Lines 5–6: fed 5, and never below 0: 0.",
     "Line 7: Pet(name: Rex, hunger: 0)."
    ]
   },
   "mistake": "Letting hunger go below zero. nmx&hunger-food&0 keeps it at 0 or more."
  }
 },
 {
  "title": "When Things Go Wrong",
  "chapter": "English++ Book Ch. 33 · btr, bch, etw",
  "line": [
   "now btr now",
   "e bch now"
  ],
  "content": {
   "story": [
    "Some lines can go wrong: tnm&\"oops\" can't turn oops into a number. Put them under now btr now — try — and the program jumps to the catch instead of stopping.",
    "The catch comes straight after: e bch now catches the problem and calls it e, so \"caught: @e\" says what went wrong.",
    "etw throws a problem of your own: now etw \"An age can't be below zero.\" The nearest catch gets it — even one in the function that called yours.",
    "Ending the program yourself",
    "ext ends the program right away. Its third word is a number that the program gives back to whatever started it.",
    "0 means all went well, and anything else means something went wrong.",
    "Your whole program also gives back a number when it reaches the end. It's 0, unless you say otherwise with main ert 1."
   ],
   "big": "btr tries, bch catches the problem as e, and etw throws one of your own.",
   "caption": "The problem jumps out of the try and lands in the catch. Tap Play.",
   "demo": [
    "now btr now",
    "  n is tnm&\"not a number\"",
    "e bch now",
    "  caught: invalid stoi argument"
   ]
  },
  "deep": {
   "more": [
    "A line after the one that went wrong, inside the try, doesn't run. The program goes on after the catch.",
    "now etw now inside a catch passes the same problem on to the next catch out.",
    "ext ends the program right away — 0 means all went well."
   ],
   "ex": {
    "code": "now btr now\n  now set_age -3\n  out prn \"not reached\"\ne bch now\n  out prn \"caught: @e\"\nnow set_age 7\n\nset_age dfn now\n  age dpm num\n  age ilt 0\n    now etw \"An age can't be below zero.\"\n  out prn \"Age set.\"\n\nout prn \"Bye.\"\nnow ext 0\nout prn \"not reached\"",
    "walk": [
     "Lines 1–5: set_age throws, so not reached is skipped: caught: An age can't be below zero.",
     "Line 6: Age set.",
     "Lines 8–12: the function checks its value and throws.",
     "Line 14: out prn \"Bye.\" — prints Bye.",
     "Line 15: now ext 0 — end the program right here, giving back 0.",
     "Line 16: out prn \"not reached\" — this line never runs."
    ]
   },
   "mistake": "Putting a line between the try block and e bch now. The catch must come straight after."
  }
 },
 {
  "title": "Bits and Huge Numbers",
  "chapter": "English++ Book Ch. 34 · nnd nor nxr nnt nsl nsr, nsz, nlw, pbg, hug, cpx",
  "line": [
   "out prn nnd&a&b",
   "x mak hug"
  ],
  "content": {
   "story": [
    "Every number is made of bits: tiny switches that are on or off. nnd, nor and nxr give the and, or and xor of two numbers' bits; nnt flips them all; nsl and nsr shift them left and right. 6 is 110 and 3 is 011, so nnd&6&3 is 010, which is 2.",
    "nsz says how many bytes a thing takes: 4 for a num, 8 for a big. nlw is the lowest whole number a num can hold, and pbg is a whole number that can't go below 0, with all 64 bits for the number.",
    "A num stops at about 2 billion and a big at about 9 billion billion. hug doesn't stop: it's a whole number as long as your computer's memory. 25 times 24 times 23 and so on down to 1 is 15511210043330985984000000, and a hug holds it exactly. cpx is a complex number, with two parts."
   ],
   "big": "Bit words reach the switches inside a number, and hug is a whole number of any size.",
   "caption": "Bits switch on and off, and a hug grows past every limit. Tap Play.",
   "demo": [
    "6 → 110 · 3 → 011",
    "nnd&6&3 → 010 → 2",
    "x mak hug",
    "25! → 15511210043330985984000000"
   ]
  },
  "deep": {
   "more": [
    "hug&\"123456789012345678901234567890\" makes a huge number from text, big&x turns one back into a big, and x apw 100 raises one to a power.",
    "The roots and, aor, axr, asl and asr change a number's bits in place; nnd, nor, nxr, nsl and nsr give the answer as a value."
   ],
   "ex": {
    "code": "a is 6\nb is 3\nout prn nnd&a&b\nout prn nor&a&b\nout prn nxr&a&b\nout prn nsl&a&2\nx mak hug\nx is 1\ni is 2\ni wle 25\n  x aml i\n  i add 1\nout prn x\ny is hug&2\ny apw 100\nout prn y",
    "walk": [
     "Lines 1–6: and 2, or 7, xor 5, and 6 shifted left twice: 24.",
     "Lines 7–13: 25 times 24 times … times 1: 15511210043330985984000000.",
     "Lines 14–16: 2 to the power 100: 1267650600228229401496703205376."
    ]
   },
   "mistake": "Multiplying past a num's limit. A num wraps around after about 2 billion; make it a big, or a hug."
  }
 },
 {
  "title": "Files",
  "chapter": "English++ Book Ch. 35 · hwr, hap, hrd, hln, hrm",
  "line": [
   "\"a.txt\" hwr \"hello\"",
   "out prn hrd&\"notes.txt\""
  ],
  "content": {
   "story": [
    "h is the hard drive family. hwr writes a whole file: the file's name goes first and the text goes last. hap adds to the end and keeps what's there.",
    "hrd&\"a.txt\" reads a whole file into a text, and hln reads it as a list of lines. hex asks if a file exists, and hrm removes one.",
    "Reading a file that isn't there is a problem, so try it: put it under now btr now, and the catch can say the file is missing.",
    "Folders",
    "A file name with no folder means the folder your program runs in. When you press F5 in the Studio, that's your project's folder.",
    "hmk makes a folder: \"box\" hmk now makes a folder called box.",
    "hrm removes a folder too, and everything in it, for good. It doesn't go to the recycle bin, so be careful what you point it at.",
    "Copying and moving a file",
    "hcp copies a file: \"box/a.txt\" hcp \"box/b.txt\" makes a second copy called b.txt.",
    "hmv moves a file: \"box/b.txt\" hmv \"box/c.txt\" renames b.txt to c.txt, and the old name is gone.",
    "hls lists the files in a folder, so you can see what happened.",
    "Is it there?",
    "hex tells you if a file is there. hsz tells you its size, counted in bytes.",
    "A byte is about one letter. A file with hello in it is 5 bytes.",
    "If you try to read a file that isn't there, that's a problem, and you can catch it with btr and bch.",
    "Reading a file a line at a time",
    "mfi means make a file for input. Then wln reads it line by line.",
    "gln and get read from a file too, just like from the keyboard.",
    "top gln f reads the first line, a get f and b get f read the numbers 7 and 8, and rest gln f reads what's left of that same line."
   ],
   "big": "hwr writes, hap adds, hrd and hln read, and hrm removes — the file's name goes first.",
   "caption": "Lines go into the file, and come back out as a list. Tap Play.",
   "demo": [
    "name hwr \"one\\n\"",
    "name hap \"two\\n\"",
    "hln&name",
    "[one, two]"
   ]
  },
  "deep": {
   "more": [
    "\\n in a text is a new line, so each hap of a line with \\n adds one line to the file.",
    "f mfo \"notes.txt\" opens a file to write a bit at a time, and f mfi opens one to read.",
    "hmk makes a folder, and hrm removes one together with everything inside it.",
    "hcp copies a file, and hmv moves it — the old name is gone.",
    "hex asks if a file is there, and hsz says how many bytes it is.",
    "gln and wln read a file a line at a time, just like the keyboard."
   ],
   "ex": {
    "code": "name is \"notes.txt\"\nname hwr \"one\\n\"\nname hap \"two\\n\"\nout prn hln&name\nname hrm now\nnow btr now\n  out prn hrd&\"missing.txt\"\ne bch now\n  out prn \"I can't read that file.\"\n\n\"box\" hmk now\n\"box/a.txt\" hwr \"hi\"\nout prn hls&\"box\"\n\n\"box/a.txt\" hcp \"box/b.txt\"\n\"box/b.txt\" hmv \"box/c.txt\"\nout prn hls&\"box\"\n\nname is \"notes.txt\"\nout prn hex&name\nname hwr \"hello\"\nout prn hex&name\nout prn hsz&name\nname hrm now\nout prn hex&name\n\n\"notes.txt\" hwr \"first line\\n7 8\\nlast line\\n\"\nf mfi \"notes.txt\"\ntop gln f\nout prn top\na mak num\nb mak num\na get f\nb get f\nout prn a+b\nrest gln f\nline wln f\n  out prn line\nf close now\n\"notes.txt\" hrm now",
    "walk": [
     "Lines 1–4: [one, two].",
     "Line 5: the file is removed.",
     "Lines 6–9: I can't read that file.",
     "Line 11: \"box\" hmk now — make a folder called box.",
     "Line 12: \"box/a.txt\" hwr \"hi\" — write a file called a.txt inside it.",
     "Line 13: out prn hls&\"box\" — list the files in the folder: [a.txt].",
     "Line 15: \"box/a.txt\" hcp \"box/b.txt\" — copy a.txt to b.txt.",
     "Line 16: \"box/b.txt\" hmv \"box/c.txt\" — move b.txt to c.txt. The old name is gone.",
     "Line 17: out prn hls&\"box\" — list the folder: [a.txt, c.txt].",
     "Line 19: name is \"notes.txt\" — the file's name.",
     "Line 20: out prn hex&name — is it there? Not yet, so nay.",
     "Line 21: name hwr \"hello\" — write hello into it.",
     "Line 22: out prn hex&name — is it there now? Yes.",
     "Line 23: out prn hsz&name — how big is it? 5 bytes.",
     "Line 24: name hrm now — remove it.",
     "Line 25: out prn hex&name — is it there? Nay.",
     "Line 27: \"notes.txt\" hwr \"first line\\n7 8\\nlast line\\n\" — write a file with three lines in it.",
     "Line 28: f mfi \"notes.txt\" — open it for reading.",
     "Line 29: top gln f — read the first line into top.",
     "Line 30: out prn top — prints first line.",
     "Line 31: a mak num — make a number box.",
     "Line 32: b mak num — make another number box.",
     "Line 33: a get f — read 7 into a.",
     "Line 34: b get f — read 8 into b.",
     "Line 35: out prn a+b — prints 15.",
     "Line 36: rest gln f — read the rest of the line with 7 8 on it (nothing is left), so the next read starts at last line.",
     "Line 37: line wln f — while there are lines left, read one into line.",
     "Line 38: out prn line — print it: last line.",
     "Line 39: f close now — close the file.",
     "Line 40: \"notes.txt\" hrm now — remove the file."
    ]
   },
   "mistake": "Forgetting that hwr replaces the whole file. Use hap to add to it."
  }
 },
 {
  "title": "Project: A Shopping List That Remembers",
  "chapter": "English++ Book Ch. 36 · lists, files and functions together",
  "line": [
   "items add \"milk\"",
   "list dpm see@vec@txt"
  ],
  "content": {
   "story": [
    "A shopping list you add to, that's still there next time. It's a list of texts, read from a file when the program starts and saved again every time the list changes.",
    "save takes the list and writes it with one line per item: ctx&list&\"\\n\" joins the items with new lines between them.",
    "see@vec@txt takes the list to look at, without copying it and without changing it.",
    "Step 2: Taking things off",
    "Add one more choice to the menu: drop.",
    "chs checks that the thing is on the list before we say it's gone.",
    "items lrm thing takes it off the list. If it isn't on the list, the program says so instead of pretending."
   ],
   "big": "A list, a file and two functions make a program that remembers.",
   "caption": "The list goes into a file, and comes back the next day. Tap Play.",
   "demo": [
    "items is \"milk\"&\"eggs\"",
    "now save items",
    "shopping.txt",
    "milk · eggs"
   ]
  },
  "deep": {
   "more": [
    "hln reads the file back as a list of lines — the same list you saved.",
    "Ask hex&\"shopping.txt\" first: on the very first run there is no file yet.",
    "lrm takes a thing off the list — but check with chs first."
   ],
   "ex": {
    "code": "items is \"milk\"&\"eggs\"\nitems add \"bread\"\nnow save items\nback is hln&\"shopping.txt\"\nout prn back\nout prn cct&back\n\"shopping.txt\" hrm now\n\nsave dfn now\n  list dpm see@vec@txt\n  \"shopping.txt\" hwr ctx&list&\"\\n\"\n\nitems is \"milk\"&\"eggs\"\nwhat get \"add, drop, list or quit? \"\nwhat ieq \"drop\"\n  thing get \"What to drop? \"\n  has is chs&items&thing\n  has ieq yes\n    items lrm thing\n    out prn \"Gone.\"\n  now oth now\n    out prn \"That's not on the list.\"\nout prn items",
    "walk": [
     "Lines 1–3: three items, saved.",
     "Lines 4–6: read back: [milk, eggs, bread], 3 of them.",
     "Line 7: the file is tidied away.",
     "Lines 9–11: save writes one item per line.",
     "Line 13: items is \"milk\"&\"eggs\" — a list with milk and eggs.",
     "Line 14: what get \"add, drop, list or quit? \" — ask what to do.",
     "Line 15: what ieq \"drop\" — if the answer is drop...",
     "Line 16: thing get \"What to drop? \" — ask what to drop.",
     "Line 17: has is chs&items&thing — is it on the list?",
     "Line 18: has ieq yes — if it is...",
     "Line 19: items lrm thing — take it off the list.",
     "Line 20: out prn \"Gone.\" — say it's gone.",
     "Line 21: now oth now — otherwise...",
     "Line 22: out prn \"That's not on the list.\" — say so.",
     "Line 23: out prn items — print what's left: [milk]."
    ]
   },
   "mistake": "Forgetting the first run: hln on a file that isn't there yet is a problem. Ask hex first."
  }
 },
 {
  "title": "The Clock",
  "chapter": "English++ Book Ch. 37 · rwt, kel, kda, ktm",
  "line": [
   "now rwt 100",
   "t is kel"
  ],
  "content": {
   "story": [
    "now rwt 100 waits 100 milliseconds — a tenth of a second — before the next line. 1000 is a whole second.",
    "The k family tells the time: kel is the seconds since the program started, kms the milliseconds, kda today's date, ktm the time now, and kyr, kmo and kdy the year, the month and the day.",
    "kel is handy for timing: read it before a job and after, and the difference is how long the job took."
   ],
   "big": "rwt waits, and the k family reads the clock and the calendar.",
   "caption": "A countdown with a pause between each number. Tap Play.",
   "demo": [
    "3",
    "(a tenth of a second)",
    "2 · 1",
    "Go!"
   ]
  },
  "deep": {
   "more": [
    "A program that waits is still running; other threads go on while one waits.",
    "kfa&\"%Y-%m-%d\" fills in the date in any pattern you like."
   ],
   "ex": {
    "code": "n is 3\nn fgt 0\n  out prn n\n  now rwt 100\nout prn \"Go!\"",
    "walk": [
     "Lines 1–4: 3, 2, 1, with a pause after each.",
     "Line 5: Go!"
    ]
   },
   "mistake": "Writing now rwt 1 for a second. The value is milliseconds: a second is 1000."
  }
 },
 {
  "title": "At the Same Time",
  "chapter": "English++ Book Ch. 38 · mtd, rjn, mtx, blk",
  "line": [
   "t mtd count_to&3",
   "t rjn now"
  ],
  "content": {
   "story": [
    "A thread is a part of a program that runs at the same time as the rest. t mtd count_to&3 starts the function count_to running beside the program.",
    "t rjn now waits for the thread to finish. Every thread must either be joined with rjn or let go with rdt before its name goes away.",
    "Two threads changing the same thing at once can tangle it. A mutex — guard mak mtx — and a lock — m blk now — let one thread in at a time.",
    "Getting an answer later",
    "A thread doesn't give an answer back. msy does.",
    "It runs a function on the side, and hands you a future: a promise of an answer.",
    "When you ask with @get, it gives you the answer. If the answer isn't ready, it waits.",
    "The kind of answer here is fut@num: a future number.",
    "Atomics",
    "Two threads can change the same number at the same moment. Then they get in each other's way.",
    "Each one reads the number, adds 1, and writes it back. Sometimes both read the same number, so one of the adds is lost.",
    "atm fixes this for one number. An atomic number can't be interrupted. Each change is finished before the next one starts.",
    "total@load reads the number. Two threads counting to 1000 each give 2000, every time.",
    "Parallel for",
    "fpr means for, in parallel. It's written just like fea.",
    "But it spreads the work across every core of your computer. You don't have to manage any threads.",
    "So a big job can finish many times sooner.",
    "The turns run in no special order, and they can happen at the same moment. So anything they share must be an atm, or locked with a mtx. If each turn only changes its own item, there's nothing to worry about.",
    "Letting a thread go",
    "rdt means run: detach. It lets the thread go on by itself, and your program doesn't wait for it.",
    "If your program ends first, the thread just stops.",
    "rjn is the opposite: it waits for the thread to finish before going on."
   ],
   "big": "mtd starts a thread, rjn waits for it, and blk lets one thread at a time into the lines under it.",
   "caption": "Two threads add their names, one at a time through the lock. Tap Play.",
   "demo": [
    "t1 mtd add_name&…\"Ada\"",
    "t2 mtd add_name&…\"Bob\"",
    "t1 rjn now · t2 rjn now",
    "cct&names → 2"
   ]
  },
  "deep": {
   "more": [
    "A channel hands values between threads: c mak chn@num, c add 5 sends, and c@get& waits for one.",
    "Turbo builds can put a loop on every core by themselves, when it can prove that's safe.",
    "msy runs a function on the side and hands you a future — @get gives you the answer.",
    "An atm number can't be interrupted — every change finishes before the next one starts.",
    "fpr is fea on every core at once — the turns run in no special order.",
    "rdt lets a thread go on by itself — your program doesn't wait for it."
   ],
   "ex": {
    "studio": true,
    "code": "names mak vec@txt\nguard mak mtx\nt1 mtd add_name&names&guard&\"Ada\"\nt2 mtd add_name&names&guard&\"Bob\"\nt1 rjn now\nt2 rjn now\nout prn cct&names\n\nadd_name dfn now\n  list dpm ref@vec@txt\n  m dpm ref@mtx\n  who dpm txt\n  m blk now\n    list add who\n\nanswer msy slow_add&1&2\nout prn \"I can do other things now.\"\nout prn answer@get\nslow_add dfn num\n  a dpm num\n  b dpm num\n  now rwt 20\n  slow_add ert a+b\n\ntotal mak atm@num\nu1 mtd count_up&total\nu2 mtd count_up&total\nu1 rjn now\nu2 rjn now\nout prn total@load\ncount_up dfn now\n  c dpm ref@atm@num\n  i flt 1000\n    c add 1\n\nv is 1&2&3&4\nsum mak atm@num\nn fpr v\n  sum add n\nout prn sum@load\n\nt mtd say_hi&\"there\"\nt rdt now\nnow rwt 300\nout prn \"bye\"\nsay_hi dfn now\n  who dpm txt\n  out prn \"hi @who\"",
    "walk": [
     "Lines 1–2: a list and a mutex.",
     "Lines 3–6: two threads add a name each, and both are joined.",
     "Line 7: 2.",
     "Lines 9–14: the lock lets one thread at a time add to the list.",
     "Line 16: answer msy slow_add&1&2 — run slow_add with 1 and 2 on the side, and put the promise of the answer in answer.",
     "Line 17: out prn \"I can do other things now.\" — print this while the answer is still being worked out.",
     "Line 18: out prn answer@get — ask for the answer. If it isn't ready, this waits: 3.",
     "Line 19: slow_add dfn num — define slow_add.",
     "Line 20: a dpm num — it takes a.",
     "Line 21: b dpm num — it takes b.",
     "Line 22: now rwt 20 — wait 20 thousandths of a second.",
     "Line 23: slow_add ert a+b — give back a+b, which is 3.",
     "Line 25: total mak atm@num — make an atomic number.",
     "Line 26: u1 mtd count_up&total — start a thread counting up the same total.",
     "Line 27: u2 mtd count_up&total — start a second thread counting the same total.",
     "Line 28: u1 rjn now — wait for the first thread to finish.",
     "Line 29: u2 rjn now — wait for the second thread to finish.",
     "Line 30: out prn total@load — print the total: 2000. Nothing is lost.",
     "Line 31: count_up dfn now — define count_up.",
     "Line 32: c dpm ref@atm@num — it takes c, the real atomic number.",
     "Line 33: i flt 1000 — count from 0 to 999.",
     "Line 34: c add 1 — add 1 to it.",
     "Line 36: v is 1&2&3&4 — a list of four numbers.",
     "Line 37: sum mak atm@num — make an atomic number for the total.",
     "Line 38: n fpr v — for each n in v, on every core at once.",
     "Line 39: sum add n — add n to the total. The total is atomic, so nothing is lost.",
     "Line 40: out prn sum@load — prints 10.",
     "Line 42: t mtd say_hi&\"there\" — start a thread saying hi to there.",
     "Line 43: t rdt now — let it go on by itself. No waiting.",
     "Line 44: now rwt 300 — wait 300 thousandths of a second, so the thread gets a chance.",
     "Line 45: out prn \"bye\" — print bye.",
     "Line 46: say_hi dfn now — define say_hi.",
     "Line 47: who dpm txt — it takes who, a text.",
     "Line 48: out prn \"hi @who\" — prints hi there."
    ]
   },
   "mistake": "Ending the program without joining a thread."
  }
 },
 {
  "title": "Threads That Talk",
  "chapter": "English++ Book Ch. 39 · chn, cnd, mtl",
  "line": [
   "c mak chn@num",
   "c close now"
  ],
  "content": {
   "story": [
    "Threads can get in each other's way when they share things, so it's often better if they pass things along, like notes in class. A channel is a pipe between threads: one puts values in, another takes them out. Make one with chn@num — C++ has nothing like it.",
    "c add 5 sends, x is c@get& waits for one, and c close now says there are no more. n fea c walks through the values until the channel is closed and empty. No lock needed: the channel does that for you. chn@num&2 holds 2 at most, so a fast thread can't race far ahead of a slow one.",
    "cnd is a condition: inside a lock, cv wait g&ready sleeps until ready says yes, and cv notify_one now wakes one waiting thread. mtl makes a name at the top level that each thread has its own copy of."
   ],
   "big": "A channel passes values between threads with no lock; a condition lets a thread sleep until something is true.",
   "caption": "One thread sends numbers down the pipe, and the other adds them up. Tap Play.",
   "demo": [
    "c mak chn@num",
    "feed: c add 1 … 5",
    "n fea c: total add n",
    "→ 15"
   ]
  },
  "deep": {
   "more": [
    "Closing a channel matters: a walk through it ends only when it's closed and empty.",
    "mtl is useful for counters each thread keeps for itself, with no lock and no mix-up."
   ],
   "ex": {
    "studio": true,
    "code": "c mak chn@num\nt mtd feed&c\ntotal is 0\nn fea c\n  total add n\nt rjn now\nout prn total\n\nfeed dfn now\n  c dpm ref@chn@num\n  i flt 5\n    c add i+1\n  c close now",
    "walk": [
     "Lines 1–2: a channel, and a thread that feeds it.",
     "Lines 3–5: add up every value that comes down the channel.",
     "Lines 6–7: wait for the thread, then print 15.",
     "Lines 9–13: send 1 to 5, then close the channel."
    ]
   },
   "mistake": "Forgetting c close now. A walk through a channel that's never closed waits forever."
  }
 },
 {
  "title": "Groups and Other Files",
  "chapter": "English++ Book Ch. 40 · dgr, xim",
  "line": [
   "geo dgr now",
   "now xim \"tools.epp\""
  ],
  "content": {
   "story": [
    "dgr makes a group: a family of names that belong together. geo dgr now, with functions under it, and reach them with @: geo@area&3.",
    "Two groups can both have an area without a mix-up, because each is reached through its own name.",
    "A program can grow into many files. now xim \"tools.epp\" brings in another English++ file, so its functions and classes can be used here.",
    "Where things can go",
    "English++ reads your whole program before it starts, so definitions can go anywhere.",
    "But most people like this order: notes that say what the program is for, then xlb, xic and xim lines, then the main part of the program, then functions, then classes.",
    "A group holds names together, so two groups can use the same name without getting mixed up. You reach inside a group with @: geo@area and cash@area are two different functions."
   ],
   "big": "dgr groups names, and xim brings in another .epp file.",
   "caption": "A function inside a group, reached with @. Tap Play.",
   "demo": [
    "shout dgr now",
    "  say dfn txt",
    "shout@say&\"hello\"",
    "HELLO"
   ]
  },
  "deep": {
   "more": [
    "xim brings a file in once, however many files ask for it.",
    "Keep each file about one thing: tools.epp for tools, shapes.epp for shapes.",
    "Definitions can go anywhere, but most people put notes first, then the main part, then functions, then classes."
   ],
   "ex": {
    "studio": true,
    "code": "out prn geo@area&3\nout prn cash@area&3\n\ngeo dgr now\n  area dfn num\n    side dpm num\n    area ert side*side\n\ncash dgr now\n  area dfn txt\n    code dpm num\n    area ert \"region @code\"",
    "walk": [
     "Line 1: run area in geo with 3: 3 times 3 is 9.",
     "Line 2: run area in cash with 3: region 3.",
     "Lines 4–7: the group geo, with an area that squares a side.",
     "Lines 9–12: the group cash, with its own area that gives back a text."
    ]
   },
   "mistake": "Calling a group's function without the group: say&\"hello\" isn't found; write shout@say&\"hello\"."
  }
 },
 {
  "title": "The World Outside",
  "chapter": "English++ Book Ch. 41 · rcm, xcm, xev, xwb",
  "line": [
   "now rcm \"echo Hello from Windows\"",
   "page is xwb&\"http://example.com\""
  ],
  "content": {
   "story": [
    "rcm runs a command on the PC, as if you typed it in a Windows command window: now rcm \"echo Hello from Windows\".",
    "xcm&\"dir\" runs a command and gives back what it printed, and xcd gives its exit code. xev&\"PATH\" reads an environment value, and xag the words the program was started with.",
    "xwb&\"http://example.com\" reads a web page's text, and xpo sends text to a web address."
   ],
   "big": "The x and r roots reach outside the program: commands, settings and the web.",
   "caption": "The program asks Windows to run a command. Tap Play.",
   "demo": [
    "now rcm \"echo Hi\"",
    "Hi",
    "xev&\"PATH\"",
    "C:\\Windows;…"
   ]
  },
  "deep": {
   "more": [
    "A web page might not answer, so ask for one under now btr now.",
    "xha&s is a SHA-256 hash, and xbe and xbd turn text into base 64 and back."
   ],
   "ex": {
    "code": "online is nay\nonline ieq yes\n  page is xwb&\"http://example.com\"\n  out prn tsz&page\nout prn \"Done.\"",
    "walk": [
     "Line 1: online is nay, so the web is left alone.",
     "Lines 2–4: only when online is yes is the page read.",
     "Line 5: Done."
    ]
   },
   "mistake": "Running a command that waits for typing. rcm waits until the command ends."
  }
 },
 {
  "title": "Bytes, Codes and Other Computers",
  "chapter": "English++ Book Ch. 42 · hby, hrb, kns, kfa, xha, xbe, xbd, tjs, srv, sck, xpo",
  "line": [
   "out prn xha&\"abc\"",
   "code is xbe&\"hello\""
  ],
  "content": {
   "story": [
    "Some files, like pictures, hold plain numbers from 0 to 255: bytes. hby writes a list of bytes to a file and hrb reads them back. kns is a clock in nanoseconds, and kfa&\"%Y-%m-%d\" fills in the date in a pattern.",
    "xha gives a text a SHA-256 hash, like a fingerprint: the same text always gives the same one, and you can't get the text back from it. xbe turns text into base 64, which uses only plain letters and numbers, and xbd turns it back.",
    "tjs reads JSON — text that looks like lists and maps — into a jsn you can reach into with @. srv is a server that waits for someone to connect and sck is one end of a connection; 127.0.0.1 always means this computer. xpo sends text to a web page and gives back its answer.",
    "Very small times and pretty dates",
    "kns is a clock that counts in nanoseconds. A nanosecond is a billionth of a second.",
    "Take the time before and after a job, and you can see how long it took: stop is kns, then out prn stop>=start.",
    "kfa means clock: filled in. Give it a pattern, and it fills in the date and time. %Y is the year, %m is the month and %d is the day."
   ],
   "big": "Bytes in files, fingerprints and base 64, JSON, and talking to other programs.",
   "caption": "hello becomes aGVsbG8= and comes back again. Tap Play.",
   "demo": [
    "xha&\"abc\" → ba7816bf…",
    "xbe&\"hello\" → aGVsbG8=",
    "xbd&\"aGVsbG8=\" → hello",
    "hby · hrb → bytes"
   ]
  },
  "deep": {
   "more": [
    "A mistake in JSON text is a problem you can catch, and it says which line it's on.",
    "A server only listens on this computer unless you ask for more: srv&8080&\"0.0.0.0\" listens on the network too.",
    "kns counts nanoseconds, and kfa fills in a date from a pattern."
   ],
   "ex": {
    "code": "out prn xha&\"abc\"\ncode is xbe&\"hello\"\nout prn code\nout prn xbd&code\nbytes mak vec@byt\nbytes add byt&1\nbytes add byt&200\n\"bytes.bin\" hby bytes\nback is hrb&\"bytes.bin\"\nout prn cct&back\nout prn num&back@1\n\"bytes.bin\" hrm now\n\nstart is kns\ntotal is 0\ni flt 1000\n  total add i\nstop is kns\nout prn stop>=start\nyear is kfa&\"%Y\"\nout prn tsz&year",
    "walk": [
     "Line 1: the SHA-256 of abc: ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad.",
     "Lines 2–4: aGVsbG8=, then hello again.",
     "Lines 5–9: two bytes written and read back.",
     "Lines 10–11: 2 bytes, and the second is 200.",
     "Line 12: the file is tidied away.",
     "Line 14: start is kns — note the time now, in nanoseconds.",
     "Line 15: total is 0 — a total to add into.",
     "Line 16: i flt 1000 — count from 0 to 999.",
     "Line 17: total add i — add i to the total.",
     "Line 18: stop is kns — note the time again.",
     "Line 19: out prn stop>=start — is the stop time after the start time? Yes.",
     "Line 20: year is kfa&\"%Y\" — fill in the year, like 2026.",
     "Line 21: out prn tsz&year — how many letters is that? 4."
    ]
   },
   "mistake": "Expecting to get the text back from a hash. A hash only goes one way; use base 64 when you need it back."
  }
 },
 {
  "title": "Any C++, Any Library",
  "chapter": "English++ Book Ch. 43 · xic, xlb, xpp, xgl",
  "line": [
   "now xlb raylib",
   "now xic \"<vector>\""
  ],
  "content": {
   "story": [
    "English++ turns into C++, so it can reach anything C++ can. now xic \"<vector>\" includes a C++ header, and now xlb raylib brings in a whole library — raylib, SDL, SFML, OpenGL or Qt.",
    "A library is a bag of new words other people made. Once it's in, its functions are run like your own: now InitWindow 800&450&\"Stars\".",
    "now xpp \"…\" drops one line of real C++ right where it stands, and now xgl \"…\" puts one outside every function, where C++ keeps its global things. They are the escape hatch for anything English++ doesn't have a word for.",
    "The C++ View",
    "Want to see how it works? Open the C++ View panel in the Studio.",
    "It shows the C++ that your program turns into. When you click on a line of your program, the C++ for that line lights up.",
    "It's a great way to learn C++, if you ever want to. It's all there, one line at a time.",
    "A library's classes",
    "A library's classes work just like your own.",
    "Here is a small library in a header file. A header next to your program can be included by its name: now xic \"shop.h\".",
    "b mak Bag makes a bag, b fill 5 fills it, and b@total& runs its total: 5.",
    "t mak shop@Till makes a Till from the shop group, and shop@tax&50 is the shop's tax function: 5.",
    "A & on its own means run it with no values. So b@total& runs total, and b@open reads a field.",
    "Children of a library's class",
    "Your own class can be a child of a library's class.",
    "Sack dcl Bag says Sack is a child of Bag.",
    "If a function has const at the end of it in C++, redo it with dkn. If it doesn't, redo it with dov.",
    "A library that isn't in the Studio",
    "Do you have a library from somewhere else? Choose Libraries > Add External Library.",
    "Give it a name. Then fill in its main header, its include folder, and its .lib and .dll files.",
    "After that, it works like the others: now xlb yourname.",
    "You can also bring in a header by hand with xic, and skip the std:: part in your C++ lines with xus: now xus std is the same as using namespace std; in C++."
   ],
   "big": "xic and xlb bring in C++ headers and libraries, and xpp writes a line of C++ by hand.",
   "caption": "A raylib window opens from three-word lines. Tap Play.",
   "demo": [
    "now xlb raylib",
    "now InitWindow 800&450&\"Stars\"",
    "now wfv now",
    "  (draw a frame)"
   ]
  },
  "deep": {
   "more": [
    "Turbo builds leave a program with xpp lines a little less fast: the compiler can't see inside the C++ it didn't write.",
    "Anything the language leaves out on purpose, like goto, has another way: ebk and enx can name a loop.",
    "The C++ View shows the C++ your program turns into, one line at a time.",
    "A library's classes work just like your own — reach them with @.",
    "Your own class can be a child of a library's class.",
    "Add a library of your own with Libraries > Add External Library, then turn it on with xlb."
   ],
   "ex": {
    "studio": true,
    "code": "now xic \"<vector>\"\nv mak std@vector@int\nv push_back 3\nv push_back 4\nout prn v@size&\nn is std@stoi&\"12\"\nout prn n+1",
    "walk": [
     "Line 1: now xic \"<vector>\" — bring in C++'s vector header.",
     "Line 2: v mak std@vector@int — make v, a C++ vector of ints.",
     "Line 3: v push_back 3 — push_back is not a root, so it runs as v's C++ function, with 3.",
     "Line 4: v push_back 4 — push 4 in too.",
     "Line 5: out prn v@size& — run size with no values and print it: 2.",
     "Line 6: n is std@stoi&\"12\" — n is what std::stoi gives for the text \"12\".",
     "Line 7: out prn n+1 — prints 13."
    ]
   },
   "mistake": "Forgetting the library line. Without now xlb raylib, InitWindow is an unknown word."
  }
 },
 {
  "title": "Project: Catch the Stars",
  "chapter": "English++ Book Ch. 44 · a raylib game",
  "line": [
   "now xlb raylib",
   "now ebk WindowShouldClose&"
  ],
  "content": {
   "story": [
    "A real window game: stars fall from the top, and you move a basket with the arrow keys to catch them. It uses raylib, a library for games.",
    "Every frame the program reads the keys, moves the basket, moves each star down, and checks if a star touched the basket. Then it draws everything.",
    "The score goes up for every star caught. Build it a step at a time: first the window, then the basket, then one star, then many."
   ],
   "big": "A game loop reads the keys, moves things, checks for catches, and draws — sixty times a second.",
   "caption": "A star falls into the basket, and the score goes up. Tap Play.",
   "demo": [
    "now xlb raylib",
    "basket moves with ← →",
    "stars fall",
    "score add 1"
   ]
  },
  "deep": {
   "more": [
    "Build .exe makes the game a program of its own, with raylib inside, to share with a friend.",
    "Turbo leaves a library program built the plain way, so it behaves exactly as raylib expects."
   ],
   "ex": {
    "studio": true,
    "code": "now xlb raylib\nnow InitWindow 800&450&\"Catch the Stars\"\nnow SetTargetFPS 60\nx is 400\nscore is 0\nnow wfv now\n  now ebk WindowShouldClose&\n  IsKeyDown&KEY_LEFT ieq yes\n    x asb 5\n  IsKeyDown&KEY_RIGHT ieq yes\n    x add 5\n  now BeginDrawing now\n  now ClearBackground BLACK\n  now DrawRectangle x&420&80&20&GOLD\n  now DrawText \"Score: @score\"&10&10&20&RAYWHITE\n  now EndDrawing now\nnow CloseWindow now",
    "walk": [
     "Lines 1–5: the window, the basket's place and the score.",
     "Lines 6–16: every frame, move the basket with the arrow keys and draw it.",
     "Line 17: close the window."
    ]
   },
   "mistake": "Moving the basket off the screen. Keep x between 0 and 720 with nkb&x&0&720."
  }
 },
 {
  "title": "The Studio's Tools",
  "chapter": "English++ Book Ch. 45 · The Studio's Tools",
  "line": "out prn \"Hello, V!\"",
  "content": {
   "story": [
    "The Studio is the program where you write English++. It has one window, and everything is in it.",
    "Most of the work happens in one panel, with the others around it. The Studio saves your work when you press Ctrl+S, and when you run.",
    "Press F5 to run, and F9 to set a breakpoint. The Studio remembers which files are open, and puts them back where they were.",
    "There is nothing to install, and no code outside the Studio. It's yours, and it works even with no internet."
   ],
   "big": "The Studio is one window, and everything you need is in it.",
   "caption": "Your Studio, your window — one place to write, run, and watch your program.",
   "demo": [
    "out prn \"Hello, V!\"",
    "→ Hello, V!",
    "Press F5 to run it"
   ]
  },
  "deep": {
   "more": [
    "The editor is in the middle. Along the bottom are Output, Problems and the C++ View. On the left are Project, Outline, Libraries, Reference and Music. Debug is on the right.",
    "Ctrl+B hides the left side and Ctrl+J the bottom. If the window gets in a mess, choose View > Reset Layout.",
    "The status bar along the very bottom gives short news: how many mistakes there are, and how long a run took.",
    "Debug shows what your names hold when you stop a program part way, with a red dot from F9. Problems lists every mistake; point at a red line to see what's wrong and how to fix it."
   ],
   "ex": {
    "code": "out prn \"Hello, V!\"",
    "walk": [
     "Line 1: out prn \"Hello, V!\" — a one-line program. Press F5 to run it; what it prints shows in the Output panel."
    ]
   },
   "mistake": "Don't hunt through menus when something goes wrong. Look at the Problems tab first — it tells you what's wrong and how to fix it."
  }
 },
 {
  "title": "When the Studio Says Something",
  "chapter": "English++ Book Ch. 46 · When the Studio Says Something",
  "line": "x is 6",
  "content": {
   "story": [
    "Sometimes the Studio tells you something is wrong. That's good: it means it caught the mistake before anything ran.",
    "Sometimes a problem waits until the program is running, and the Studio stops it and shows you where.",
    "Every message says what happened, and the Studio's job is to catch them early, before they can do any harm.",
    "The best first move is always the same: read the message, look at the line it points to, and fix it there."
   ],
   "big": "When the Studio says something, read the message and look at the line it points to.",
   "caption": "The Studio catches mistakes early — before they can do any harm.",
   "demo": [
    "x is 6",
    "x add 0.5",
    "→ A kind problem",
    "x is 1",
    "x is \"a\"",
    "→ A box keeps its kind",
    "out prn f&1&2",
    "→ Count the values"
   ]
  },
  "deep": {
   "more": [
    "The shape of a line: x is 1 2 has too many words, out prn has too few, and x is a + b has spaces in its math — write x is a+b.",
    "Names: x is y means you used a name before you made it, and out prn coutn after count is 1 means the Studio guesses what you meant. x mak nmu says that kind doesn't exist.",
    "Kinds of values: x is 6 then x add 0.5 says a whole-number box can't hold 6.5, and x is 1 then x is \"a\" says a box keeps its kind.",
    "Functions: out prn f&1&2 says count the values — it's looking for one, and you gave it two. A function that promises a number must give one back with ert.",
    "When your program stops while it's running, the Studio shows you the line. The book's advice: when you don't know what's going on, print things — put out prn x in your program to see what's in a box."
   ],
   "ex": {
    "code": "x is 6.0\nx add 0.5\nout prn x",
    "walk": [
     "Line 1: x is 6.0 — start x as a decimal. Written as x is 6, it would be a whole number, and the next line would be a mistake.",
     "Line 2: x add 0.5 — a decimal can take the half.",
     "Line 3: out prn x — prints 6.5."
    ]
   },
   "mistake": "Don't try to run a program the Studio says is wrong. Read the message, fix the line it points to, and run again."
  }
 },
 {
  "title": "Turbo: How Your Programs Get Fast",
  "chapter": "English++ Book Ch. 47 · Turbo",
  "line": "out prn fib&42",
  "content": {
   "story": [
    "Turbo makes your program faster. It is a part of the Studio, and it's on from the start.",
    "Turbo reads your whole program before it builds it, looking for ways to do the same job sooner: remembering answers, sharing a loop across cores, sorting and printing a faster way.",
    "Inside Turbo is a second compiler, the Revolutionizer. Your program becomes a list of whole numbers, math rewrites those numbers, a second compiler turns them into C++, and Visual C++ builds it.",
    "A rewritten line only goes in if it turns back into exactly the same text, so the job your program does stays the same.",
    "The checks stay, unless they are proved away. Turbo only takes out a check when it can prove the check can never fail."
   ],
   "big": "Turbo does the same job sooner: it reads your whole program, and only removes a check it can prove.",
   "caption": "The same program, the same answer — only faster.",
   "demo": [
    "out prn fib&42",
    "→ 267914296",
    "The Book's test computer: 0.007 s with Turbo, 1.3 s without"
   ]
  },
  "deep": {
   "more": [
    "fib&42 is 267914296. On the Book's test computer it took 0.007 seconds with Turbo on and 1.3 seconds with it off — nearly 200 times as fast. The Book calls this the best case.",
    "The Book timed its every-core hunt with 3 million starts on its test computer: before, it ran at about the speed of C++; with Turbo sharing it across cores, more than 5 times as fast. Other computers give other numbers.",
    "The checks stay, unless they are proved away. As of November 2026, 458 test programs were run with Turbo on and off, and 606 claims about Turbo's math were proved by Z3. On 300 random programs, a separate checker proved 83,155 of the 83,799 checks Turbo removed, found none wrong, and couldn't follow the other 644.",
    "Turbo changes a few small things: hash maps and bags come out in a different order, printing can be a little late, and files can be a little late. It leaves libraries like raylib alone, and Classic programs don't get Turbo."
   ],
   "ex": {
    "code": "out prn fib&42\n\nfib dfn num\n  n dpm num\n  n ilt 2\n    fib ert n\n  a is fib&n-1\n  b is fib&n-2\n  fib ert a+b",
    "walk": [
     "Line 1: out prn fib&42 — print what fib gives for 42: 267914296.",
     "Line 3: fib dfn num — define fib, which gives back a whole number.",
     "Line 4: n dpm num — it takes n, a whole number.",
     "Line 5: n ilt 2 — if n is less than 2,",
     "Line 6: fib ert n — give back n itself.",
     "Line 7: a is fib&n-1 — otherwise run fib for one less,",
     "Line 8: b is fib&n-2 — and for two less.",
     "Line 9: fib ert a+b — give back their sum. Turbo sees fib only uses its own value, so it remembers each answer. On the Book's test computer: 0.007 s with Turbo, 1.3 s without."
    ]
   },
   "mistake": "Don't count on Turbo for every program the way it helps fib — fib is the best case. And if a program acts strangely, turn Turbo off and run it again: if the answer changes, you may have found a bug in Turbo."
  }
 },
 {
  "title": "English++ Against C++",
  "chapter": "English++ Book Ch. 48 · English++ Against C++",
  "line": "out prn fib&42",
  "content": {
   "story": [
    "English++ turns into C++. So how does it compare? The Book shows what was measured, wins and losses both.",
    "The Book measured 25 jobs on one laptop chip, with Turbo on, on November 11, 2026. Each job was written the natural way in both English++ and C++.",
    "English++ was faster on 19 jobs, about the same on 4, and slower on 2. The middle job was 1.91 times as fast.",
    "On 13 small jobs, English++ used a little over half the lines, about a third of the typing, and no control marks. The one big speed gap there was sorting: 0.086 seconds in English++, 0.322 in C++.",
    "These are the Book's measurements on one machine, not a rule. Your computer will give other numbers, and a C++ expert can always catch up by hand, because English++ turns into C++."
   ],
   "big": "On the Book's 25 measured jobs, English++ was faster on 19, about the same on 4, and slower on 2 — on one machine.",
   "caption": "Measured, not promised: faster on 19, about the same on 4, slower on 2.",
   "demo": [
    "25 jobs measured",
    "Faster on 19",
    "About the same on 4",
    "Slower on 2",
    "Middle job: 1.91x"
   ]
  },
  "deep": {
   "more": [
    "The 25 jobs were measured with Turbo on, on one laptop, in November 2026. Each job ran in both English++ and ordinary C++.",
    "English++ was faster on 19 jobs, about the same on 4, and slower on 2. The middle job was 1.91 times as fast, and the average — leaving out fib — was 2.52 times as fast.",
    "A sorting job ran in 0.086 seconds in English++ and 0.322 seconds in C++. That's about 3.7 times as fast.",
    "No one number could be true. The fib row is a special case, some C++ rows use slow Windows habits, some rows use every core, and a row can move by a fifth with nothing changed. A C++ expert can always write by hand what English++ does."
   ],
   "ex": {
    "code": "out prn fib&42\n\nfib dfn num\n  n dpm num\n  n ilt 2\n    fib ert n\n  a is fib&n-1\n  b is fib&n-2\n  fib ert a+b",
    "walk": [
     "Line 1: out prn fib&42 — print what fib gives for 42: 267914296.",
     "Lines 3–9: fib runs itself twice for each value below it.",
     "This is the fib row of the Book's speed table: 1.386 s in C++ and 0.008 s in English++ on its test machine. The Book calls it a special case — Turbo remembers fib's answers, and C++ could do the same if somebody wrote it by hand."
    ]
   },
   "mistake": "Don't say English++ is so many times faster than C++. Say what was measured: faster on 19 of the Book's 25 jobs, about the same on 4, slower on 2, on one machine."
  }
 },
 {
  "title": "The Cheat Sheet",
  "chapter": "English++ Book Ch. 51 · The Cheat Sheet",
  "line": "out prn \"Hello, V!\"",
  "content": {
   "story": [
    "Here are the 12 lines to learn first. The book says these 12 cover about three lines out of four in the Studio's example programs.",
    "Learn them one at a time, and you can read most of the programs in this book.",
    "The rest of the words are sorted into groups, by what they do. When you want a word, look in the group that does that job.",
    "The marks are part of the cheat sheet too: @ reaches in, & gives values, and + - * / % do math with no spaces."
   ],
   "big": "The 12 to learn first cover about three lines out of four.",
   "caption": "Twelve lines. About three out of four lines in the Studio's example programs.",
   "demo": [
    "out prn x",
    "x is 6",
    "x add 1",
    "x mak num",
    "x ieq 3",
    "i flt 10",
    "x fea v",
    "f dfn num",
    "a dpm num",
    "f ert a+1",
    "Dog dcl now",
    "age dfd 3"
   ]
  },
  "deep": {
   "more": [
    "The 12, in the book's order: out prn x prints; x is 6 makes and sets; x add 1 adds; x mak num makes x, an empty whole number; x ieq 3 asks if it is 3; i flt 10 counts from 0 to 9; x fea v repeats over a list; f dfn num defines a function giving a number; a dpm num says a function takes a; f ert a+1 gives back a+1; Dog dcl now defines a class; age dfd 3 gives the class a field starting at 3.",
    "The groups are: Making and changing; Printing and asking; Choosing; Repeating; Lists; Functions and classes.",
    "The marks are: @ reaches in, & gives values, + - * / % do math with no spaces, == != < <= > >= compare, && and ||, ! not, now, and @x, a value inside text."
   ],
   "ex": {
    "code": "out prn \"Hello!\"",
    "walk": [
     "Line 1: out prn \"Hello!\" — the Book's very first program. It uses the first of the 12: out prn."
    ]
   },
   "mistake": "Don't try to learn all the words at once. Learn the 12, and look up the rest in the group that does the job."
  }
 },
 {
  "title": "The Whole Chart",
  "chapter": "English++ Book Ch. 52 · The Whole Chart",
  "line": "score add 10",
  "content": {
   "story": [
    "This is the Whole Chart: every word in English++, sorted by family.",
    "Each family is a letter, and each letter has a job. a is arithmetic, b is block, c is collection, d is define, e is exit, f is for, g is get, h is hard drive, i is if, k is clock, l is list, m is make, n is number, o is otherwise, p is put, r is run, s is should, t is text, u is until, w is while, and x is external.",
    "When you want a word, find the family that does the job, and look down its list. The chart also has a Kinds table, for what things are, and a Special words list: now, nil, yes, nay, out, err, inp, and slf.",
    "You don't have to learn it all. Learn the 12 from the Cheat Sheet, and use the chart to find the rest."
   ],
   "big": "The Whole Chart is every word in English++, sorted by family — use it to find a word, not to learn them all.",
   "caption": "Every word in English++, sorted by family.",
   "demo": [
    "a — arithmetic",
    "b — block",
    "c — collection",
    "d — define",
    "e — exit",
    "f — for",
    "g — get",
    "h — hard drive",
    "i — if",
    "k — clock",
    "l — list",
    "m — make",
    "n — number",
    "o — otherwise",
    "p — put",
    "r — run",
    "s — should",
    "t — text",
    "u — until",
    "w — while",
    "x — external"
   ]
  },
  "deep": {
   "more": [
    "The a family is arithmetic: it changes a thing in place. score add 10 adds 10, x asb 3 takes 3 away, x aml 2 multiplies by 2, x adv 4 divides by 4, x amd 5 keeps the remainder after dividing by 5, and y apw 10 raises y to the power of 10.",
    "The other families are the same idea: each word starts with its family's letter. So when you want a list word, look in the l family; when you want a text word, look in the t family.",
    "The Kinds table says what things are: num, txt, dec, yes-or-no, and the rest. The Special words list is now, nil, yes, nay, out, err, inp, and slf."
   ],
   "ex": {
    "code": "score is 0\nscore add 10\nx is 20\nx asb 3\nx aml 2\nx adv 4\nx amd 5\ny is 2\ny apw 10\nout prn score\nout prn x\nout prn y",
    "walk": [
     "Line 1: score is 0 — make score.",
     "Line 2: score add 10 — add 10 to it: 10.",
     "Line 3: x is 20 — make x.",
     "Line 4: x asb 3 — take 3 away: 17.",
     "Line 5: x aml 2 — multiply by 2: 34.",
     "Line 6: x adv 4 — divide by 4. x is a whole number, so it keeps 8.",
     "Line 7: x amd 5 — x becomes the remainder of 8 divided by 5: 3.",
     "Line 8: y is 2 — make y.",
     "Line 9: y apw 10 — y to the power of 10: 1024.",
     "Lines 10–12: print 10, 3 and 1024."
    ]
   },
   "mistake": "Don't try to learn the chart by heart. Learn the 12, and use the chart to find a word when you need one."
  }
 }
];

  var shelves = [
 {
  "title": "The Whole Chart",
  "chapter": "Beyond the basics · English++ shelf",
  "line": [
   "x igt 3",
   "x wgt 3"
  ],
  "content": {
   "story": [
    "The Whole Chart is every word in English++, and it's frozen: a word never changes what it means, so what you learn stays true. New words may be added, but never changed.",
    "Every root is a family letter and a two-letter job. a arithmetic, b block, c collection, d define, e exit, f for, g get, h hard drive, i if, k clock, l list, m make, n number, o otherwise, p put, r run, s should, t text, u until, w while, x external.",
    "A job means the same thing in every family. The six that compare — eq ne lt le gt ge — make ieq and weq and seq and ueq and the rest; rm is remove in lrm and hrm; sz is size in tsz and hsz."
   ],
   "big": "Family letter plus job makes a root, the same way every time, and the chart never changes.",
   "caption": "One job, gt, in five families. Tap Play.",
   "demo": [
    "igt · if greater than",
    "ogt · otherwise if greater",
    "wgt · while greater than",
    "sgt · should be greater",
    "fgt · count down while greater"
   ]
  },
  "deep": {
   "more": [
    "The kinds have short names too: num big sml pos byt dec flo txt ltr yno any, and the holders vec lst dqu arr stk que hep map hsh set bag par tup opt.",
    "In the Studio, point at any root to see it spelled out, letter by letter."
   ],
   "ex": {
    "code": "x is 5\nx igt 3\n  out prn \"if: bigger than 3\"\nx sgt 3\nout prn \"should: it is\"\nn is x\nn fgt 3\n  out prn n\nx wgt 3\n  x asb 1\nout prn x",
    "walk": [
     "Lines 2–3: if greater: if: bigger than 3.",
     "Lines 4–5: should be greater, and it is: should: it is.",
     "Lines 6–8: count down while greater than 3: 5, 4.",
     "Lines 9–11: take 1 while greater than 3: 3."
    ]
   },
   "mistake": "Guessing a job's meaning from English. ne is not equal, never next; check the chart's job list."
  }
 },
 {
  "title": "Ready-Made Values",
  "chapter": "Beyond the basics · English++ shelf",
  "line": [
   "out prn nsq&81",
   "out prn tuc&word"
  ],
  "content": {
   "story": [
    "English++ comes with over a hundred ready-made value words (132 in the Chart), in every program, with nothing to include. Each one is a word, then &, then what it takes.",
    "Numbers: nsq square root, nab absolute value, nmx and nmn the bigger and smaller, npw power, nfc factorial, npe is prime, nra a random number. Text: tsz tuc tlc trv trp tps ths tsp twd.",
    "Collections: cct how many, csm the sum, cmx and cmn, cav the average, chs has, cps where, cso and crv sorted and reversed copies, ctx joined into a text."
   ],
   "big": "n, t and c words with & give ready-made answers about numbers, text and collections.",
   "caption": "A toolbox opens: number tools, text tools, list tools. Tap Play.",
   "demo": [
    "nsq&81 → 9",
    "nfc&5 → 120",
    "tuc&\"hi\" → HI",
    "cmx&scores → 9"
   ]
  },
  "deep": {
   "more": [
    "Each one gives back one kind of answer: tsz a number, nsq a decimal, tuc a text, chs a yes or no.",
    "The Reference panel in the Studio lists every one, and double-clicking adds it to your program."
   ],
   "ex": {
    "code": "scores is 4&9&2&7\nout prn \"Scores: @scores\"\nout prn cmx&scores\nout prn cmn&scores\nout prn csm&scores\nout prn cav&scores\nout prn nfc&5\nout prn npe&97\nout prn nsq&81\nout prn trv&\"stressed\"",
    "walk": [
     "Line 2: Scores: [4, 9, 2, 7].",
     "Lines 3–6: 9, 2, 22 and 5.5.",
     "Line 7: 120.",
     "Line 8: yes, 97 is prime.",
     "Line 9: 9.",
     "Line 10: desserts."
    ]
   },
   "mistake": "Mixing up tsz and cct. tsz counts the letters in a text, and cct counts the items in a collection."
  }
 },
 {
  "title": "English++ Studio",
  "chapter": "Beyond the basics · English++ shelf",
  "line": [
   "out prn \"Hello from the Studio!\""
  ],
  "content": {
   "story": [
    "The Studio is where English++ is written, run and built. The editor is in the middle; Output, Problems and the C++ View are at the bottom; Project, Outline, Libraries, Reference and Music are on the left.",
    "F5 runs your program. Ctrl+Shift+B builds an .exe that runs on its own. Tab takes a suggestion, Enter moves the next line in after a line that opens a block, and Shift+Tab moves a line back out.",
    "Ctrl+/ turns a line into a note and back, F12 jumps to where a name is made, F2 renames it everywhere, and Ctrl+Shift+P finds anything the Studio can do."
   ],
   "big": "F5 runs, Ctrl+Shift+B builds, and Ctrl+Shift+P finds everything else.",
   "caption": "Type, press F5, and the Output panel answers. Tap Play.",
   "demo": [
    "New Project → Console App",
    "write main.epp",
    "F5 → Output",
    "Ctrl+Shift+B → .exe"
   ]
  },
  "deep": {
   "more": [
    "The C++ View shows the C++ your program turns into, line for line — a good way to learn C++ as you go.",
    "Turbo (Build > Turbo: Fastest Programs) is on from the start. It changes how soon a program finishes, not the job it does."
   ],
   "ex": {
    "code": "note Press F5 to run me.\nout prn \"Hello from the Studio!\"\ni flt 3\n  out prn \"line @i\"",
    "walk": [
     "Line 1: a note — skipped.",
     "Line 2: Hello from the Studio!",
     "Lines 3–4: line 0, line 1, line 2."
    ]
   },
   "mistake": "Moving lines in by hand with the space bar and getting three spaces. Let Enter and Shift+Tab do it: two spaces a level."
  }
 },
 {
  "title": "When the Studio Says Something",
  "chapter": "Beyond the basics · English++ shelf",
  "line": [
   "x is a+b",
   "x is 1&2"
  ],
  "content": {
   "story": [
    "The Studio tells you about every mistake in plain words, on the right line. The one you'll see most: This line has 4 words. Every line has exactly 3: who, the root, and what.",
    "Typed some C++ out of habit? The Studio says what to write instead: no commas (use &), no square brackets (use @ for a position), no dots except in a number (use @ to reach inside), no curly brackets (move lines in).",
    "Used a name before making it? I don't know y yet. Make it first, like y is 0 — and, if it looks like a spelling slip, Did you mean count?"
   ],
   "big": "Every mistake comes in one sentence, on the right line, with what to write instead.",
   "caption": "A wrong line, the Studio's sentence, and the fix. Tap Play.",
   "demo": [
    "x is a + b",
    "5 words — write x is a+b",
    "x is v[0]",
    "no square brackets — write v@0"
   ]
  },
  "deep": {
   "more": [
    "A problem while the program runs shows you its line too, and says what went wrong, like: It divided a whole number by zero.",
    "The Problems panel lists all your mistakes. Double-click one to jump to it."
   ],
   "ex": {
    "code": "a is 2\nb is 3\nx is a+b\nv is 1&2\nout prn x\nout prn v@0",
    "walk": [
     "Line 3: math with no spaces is one word.",
     "Line 4: & instead of a comma.",
     "Lines 5–6: 5, and @0 instead of [0]: 1."
    ]
   },
   "mistake": "Fixing the line the Studio didn't name. Start with the first message: one slip can cause the rest."
  }
 },
 {
  "title": "Better Than C++",
  "chapter": "Beyond the basics · English++ shelf",
  "line": [
   "a ebk now",
   "out prn rex"
  ],
  "content": {
   "story": [
    "The same 13 jobs, written in English++ and in C++, printing the same thing: about half the lines, about a third of the typing, and no control marks at all — 0 against 651. All 13 built in 6.69 seconds, against 14.75 for C++: more than twice as fast, because the Studio reads the C++ library once and keeps it.",
    "Some things C++ just doesn't do. A box you forgot to fill reads junk in C++; in English++ everything starts as zero or empty. Going past the end of a list reads other memory in C++; English++ stops and shows you the line.",
    "Leaving two loops at once needs a flag in C++; English++ says a ebk now. Printing a list or an object needs code in C++; English++ just prints it."
   ],
   "big": "Fewer lines, no marks, faster builds — and mistakes that stop on the right line instead of reading the wrong memory.",
   "caption": "The same job: a few lines of English++ against a page of C++. Tap Play.",
   "demo": [
    "hello · 1 line vs 5",
    "print a list · 5 vs 17",
    "leave two loops · 6 vs 15",
    "all 13 · 123 lines vs 221"
   ]
  },
  "deep": {
   "more": [
    "The safety checks cost something: reading a list by position checks the position first. Walking a list with fea costs nothing extra, and Turbo removes the checks it can prove aren't needed.",
    "The programs and the script that measures them are kept with the Studio's source code, in a folder called benchmarks, so anyone can measure again."
   ],
   "ex": {
    "code": "a flt 3\n  b flt 3\n    a*b ieq 2\n      a ebk now\n    out prn a*10+b\nout prn \"done\"",
    "walk": [
     "Lines 1–5: two counting loops print 0, 1, 2, 10, 11.",
     "Lines 3–4: when a*b is 2, a ebk now leaves both loops at once.",
     "Line 6: done."
    ]
   },
   "mistake": "Thinking safety makes English++ slow. Turbo takes away every check it can prove is never needed, and a walk with fea never had one."
  }
 },
 {
  "title": "Turbo: Faster Than C++",
  "chapter": "Beyond the basics · English++ shelf",
  "line": [
   "scores lso now",
   "ages mak map@txt@num"
  ],
  "content": {
   "story": [
    "Turbo is how the Studio builds English++ programs, and it's on from the start. It doesn't change the language or the job a program does. It just gets there sooner.",
    "Because every line is three words, the compiler can read exactly what each line touches, which a C++ compiler can't. So it proves list positions are safe and removes their checks, splits loops across every core, sorts with radix sort, keeps maps as B+ trees and remembers the answers of functions that call themselves.",
    "In the Book's table of 25 bigger jobs, measured on one laptop on November 11, 2026, the natural English++ program was faster than the natural C++ one on 19, about the same on 4 and slower on 2. Leaving out fib, it averaged 2.52 times as fast. A C++ expert can always catch up by hand: the table compares the natural way to write each job."
   ],
   "big": "Turbo makes the natural English++ program finish sooner (on most of the Book's measured jobs, sooner than natural C++) without changing the job it does.",
   "caption": "Same answers, sooner: a check proved away, a loop on every core. Tap Play.",
   "demo": [
    "fib · 178.89x (remembered answers)",
    "sort ints · 3.95x (radix sort)",
    "tree map · 5.29x (packed maps)",
    "25 jobs · 2.52x average, leaving out fib"
   ]
  },
  "deep": {
   "more": [
    "The Book lists what was checked as of November 2026: 458 test programs run with Turbo on and off and compared, 606 claims about Turbo's math proved by Z3, and a separate checker that proved 83,155 of 83,799 removed checks again on 300 random programs, with none wrong. Test builds can also put every removed check back, and stop with TURBO PROOF FAILED if one ever fires.",
    "A program that uses a library, like raylib, is built the plain way. A program with lines of C++ (xpp) keeps its proofs, but loses the fast printing, maps and files. C++ is still ahead for hand-tuned code, other kinds of computer and decades of tools."
   ],
   "ex": {
    "code": "total is 0\nv is 3&1&2\nv lso now\nn fea v\n  total add n\nout prn v\nout prn total",
    "walk": [
     "Lines 2–3: Turbo sorts numbers with radix sort, in one pass per digit.",
     "Lines 4–5: a walk with fea needs no position checks at all.",
     "Lines 6–7: [1, 2, 3] and 6 — the same answer either way."
    ]
   },
   "mistake": "Expecting Turbo to change the job a program does. It doesn't. The one way printing can differ is the order of walking a hsh or a bag, so never count on that order."
  }
 },
 {
  "title": "The Revolutionizer",
  "chapter": "Beyond the basics · English++ shelf",
  "line": [
   "best olt left",
   "n is n+1"
  ],
  "content": {
   "story": [
    "The Revolutionizer is a second compiler behind the first. A Turbo build turns English++ into a language that is only numbers, rewrites those numbers by rules of algebra, and a second compiler turns them into C++.",
    "As text, if (best > left) is a string; as numbers it's a tree that says compare, best, left — and a rule about trees can say exactly when it holds. The smaller of two becomes bits with no branch, x % 8 == 0 becomes (x & 7) == 0, and a whole loop of adding becomes one formula.",
    "It stays right by a round trip: a line is printed the way the second compiler would print it and compared letter for letter, or it goes through raw. edit distance is one of the jobs these rewrites help, and in the Book's speed table it runs 2.45 times as fast as C++."
   ],
   "big": "English++ becomes numbers, rules of algebra rewrite them, and the C++ that comes out runs faster.",
   "caption": "A line becomes a tree of numbers, and a rule makes it faster. Tap Play.",
   "demo": [
    "n is n+1",
    "→ set · two · 21 · n · 1",
    "→ the math",
    "→ C++"
   ]
  },
  "deep": {
   "more": [
    "Rules only hold where they say they hold: whole numbers only, no division by a name that might be zero, no reading a list early. Each rule was broken on purpose, 15 ways, to check that a test notices.",
    "So far 30% of the lines in the Turbo tests are ones the math can read; the rest go through raw, untouched."
   ],
   "ex": {
    "code": "best is 9\nleft is 4\nleft ilt best\n  best is left\nout prn best\ns is 0\ni flt 5\n  s add i\nout prn s",
    "walk": [
     "Lines 1–5: the smaller of two — the Revolutionizer turns this if into bits with no branch: 4.",
     "Lines 6–9: a whole loop of adding becomes n(n-1)/2: 10."
    ]
   },
   "mistake": "Thinking numbers are fast by themselves. Machine code is numbers too; the speed comes from the rules the numbers make possible."
  }
 },
 {
  "title": "Why English++ Works",
  "chapter": "Beyond the basics · how Vewu's design does its job",
  "line": [
   "x is 6",
   "x add 1",
   "x igt 3",
   "out prn x"
  ],
  "content": {
   "story": [
    "English++ is Vewu's language. Its whole design rests on one choice: every line is exactly three words — who, the root, and what — with no brackets, commas or semicolons at all.",
    "That one choice does a lot of work. A line can only take one shape, so reading a program is simple for the compiler and for you. There is no grammar to untangle: the middle word says what happens, and the Chart says exactly what each middle word means.",
    "Simple to read means the compiler can be small and exact. Every line becomes straight C++, one for one, and the Studio's C++ View shows it. x is 6 becomes int x = 6;, x add 1 becomes x += 1;, and out prn x becomes the C++ print line. Nothing is guessed.",
    "When a line is wrong, the Studio stops before anything runs, names the line, and says what to write instead. It never tries to guess what you meant.",
    "Because the Chart is frozen, a program that works today keeps working. Words can be added, but a word that is there never changes what it means.",
    "Exact and frozen also makes the language checkable. The Studio keeps a set of test programs whose C++ must stay the same byte for byte. Turbo, the fast build, must print exactly what the plain build prints.",
    "One front end can feed more than one back end. The Studio's notes describe back ends for C++, plain C (--C) and Python (Python++). They share the same reading of every line, and a back end that can't match the C++ result exactly refuses instead of guessing.",
    "Turbo makes programs fast without changing the language. It removes a safety check only when it can prove the check can never fail, and keeps every check it can't prove.",
    "What this does not prove: the checks prove the translation is right, not that your program does what you meant. And C++ can always match English++ by hand, because English++ becomes C++."
   ],
   "big": "Three words a line makes the compiler small and exact, and small and exact makes it checkable — that's the whole trick.",
   "caption": "One three-word line in, one line of C++ out. Tap Play.",
   "demo": [
    "x is 6 → int x = 6;",
    "x add 1 → x += 1;",
    "x igt 3 → if (x > 3) {",
    "out prn x → std::cout << x << std::endl;"
   ]
  },
  "deep": {
   "more": [
    "The numbers below come from the Studio's own measurement files (PROOF.md, SPEED.md and TURBO.md, written up by Opus at Vewu's direction). They were measured on one Windows laptop with Visual C++. Your computer will give other numbers.",
    "Small jobs (PROOF.md): 13 tasks written in both languages, same output. English++ used 123 lines to C++'s 221, 1,402 letters to 3,886, and 0 control marks to 651. Building took 6.69 s against 14.75 s.",
    "Real work (SPEED.md): 25 jobs, each written the natural way in both languages. Measured carefully at four code positions on 2026-11-04, English++ was faster on 17, within 3% on 8 and slower on none — 2.70 times the speed on average, or 2.27 times without the fib job. The file's own warning: this is not \"English++ is N times faster\"; a C++ expert can always catch up by hand.",
    "Turbo's proofs (TURBO.md): a separate checker that shares no code with the compiler re-checked the safety checks Turbo removed. On 300 random programs it confirmed 83,155 of 83,799 removed checks, found none wrong, and could not follow 644. The math behind removed checks was also tested on 480,000 edge cases.",
    "Where C++ is still ahead: a formula with brackets is one line in C++ and a few here; a program that uses a library gets no Turbo; C++ runs on every kind of computer and has decades of tools; and C++ lets you switch safety off."
   ],
   "ex": {
    "code": "x is 6\nx add 1\nx igt 3\n  out prn x",
    "walk": [
     "Line 1: x is 6 — make x and put 6 in it. C++: int x = 6;",
     "Line 2: x add 1 — x is now 7. C++: x += 1;",
     "Line 3: x igt 3 — if x is greater than 3, run the indented line under it. C++: if (x > 3) {",
     "Line 4: out prn x — print 7. C++: std::cout << x << std::endl; and the block closes when the indent ends.",
     "Four lines in, four lines of C++ out — the one-for-one rule from the Chart."
    ]
   },
   "mistake": "Reading the speed figures as a promise. They are one set of measurements on one laptop, of programs written the natural way in each language. A careful C++ programmer can match any of them by hand."
  }
 }
];

  var glossary = [
 [
  "argument",
  "A value you hand to a function. In English++: add_up&1&2."
 ],
 [
  "array",
  "A row of things that can't change size. In English++: arr@num@5."
 ],
 [
  "base 64",
  "A way to write anything in plain letters and numbers, safe to send anywhere. In English++: xbe and xbd."
 ],
 [
  "bit",
  "A tiny switch that is on or off; every number is made of them. In English++: nnd, nsl and their friends."
 ],
 [
  "boolean",
  "A value that's yes or no. In English++: yno."
 ],
 [
  "bug",
  "A mistake in a program."
 ],
 [
  "build",
  "Turn a program into an .exe file that runs on its own. In the Studio: Ctrl+Shift+B."
 ],
 [
  "byte",
  "8 bits: a number from 0 to 255. In English++: byt, and hby and hrb for files of bytes."
 ],
 [
  "channel",
  "A pipe that threads pass values through, with no lock needed. In English++: chn@num."
 ],
 [
  "class",
  "A plan for a kind of thing. In English++: dcl."
 ],
 [
  "collection",
  "Many things kept together: a vector, list, map, set, stack or queue."
 ],
 [
  "comment",
  "A line for people, which the computer skips. In English++: note."
 ],
 [
  "compile",
  "Turn a program into something a computer can run. F5 does this in the Studio."
 ],
 [
  "constant",
  "A value that can't change. In English++: mkn."
 ],
 [
  "constructor",
  "What runs when a thing is made. In English++: dmk."
 ],
 [
  "core",
  "One of the workers inside a computer's chip. Turbo shares a loop out across all of them."
 ],
 [
  "crash",
  "When a program stops because of a problem."
 ],
 [
  "debug",
  "Find and fix mistakes."
 ],
 [
  "destructor",
  "What runs when a thing goes away. In English++: dds."
 ],
 [
  "enum",
  "A list of choices. In English++: den."
 ],
 [
  "exception",
  "A problem that jumps to a catch. In English++: etw throws it, bch catches it."
 ],
 [
  "field",
  "Something a thing has. In English++: dfd."
 ],
 [
  "float",
  "A number with a point in it. In English++: dec, or flo for a small one."
 ],
 [
  "function",
  "A little machine with a name. In English++: dfn."
 ],
 [
  "generator",
  "A function that hands out one value at a time, only as far as it's asked. In English++: gnr@num and eyd."
 ],
 [
  "global",
  "A box that every function can see. In English++: mgl."
 ],
 [
  "hash",
  "A fingerprint of some text: the same text always gives the same one. In English++: xha."
 ],
 [
  "header",
  "A C++ file that says what's in another file. In English++: xic."
 ],
 [
  "IDE",
  "A program for writing programs — for English++, that's the Studio."
 ],
 [
  "inheritance",
  "A child getting what its parent has. In English++: Dog dcl Animal."
 ],
 [
  "integer",
  "A whole number. In English++: num."
 ],
 [
  "IntelliSense",
  "The Studio guessing what you will type next. Tab takes the guess."
 ],
 [
  "JSON",
  "Text that programs use to pass lists and maps to each other. In English++: tjs and jsn."
 ],
 [
  "kind",
  "What sort of thing a box holds: a number, a decimal, a text, a letter, a yes or no."
 ],
 [
  "lambda",
  "A function kept in a name. In English++: dlm."
 ],
 [
  "library",
  "A bag of functions somebody else wrote, like raylib or Qt. In English++: xlb."
 ],
 [
  "loop",
  "Doing something again and again. In English++: flt, fea, wlt and friends."
 ],
 [
  "map",
  "Finding a value by its key. In English++: map@txt@num."
 ],
 [
  "memory",
  "Where the computer keeps your boxes while it runs."
 ],
 [
  "method",
  "A function inside a class. In English++: dfn, inside a class."
 ],
 [
  "mutex",
  "A lock that lets one thread in at a time."
 ],
 [
  "namespace",
  "A group of names. In English++: dgr."
 ],
 [
  "now",
  "The English++ word that fills a spot with nothing to say, as in now wfv now."
 ],
 [
  "null",
  "Nothing, for a pointer. In English++: nil."
 ],
 [
  "object",
  "One thing made from a class. In English++: rex mak Dog."
 ],
 [
  "operator",
  "A mark that does something, like +. In English++, define your own with dop."
 ],
 [
  "optimizer",
  "A program that makes other programs faster. In the Studio, that is Turbo."
 ],
 [
  "override",
  "A child's own version of a function. In English++: dov."
 ],
 [
  "parameter",
  "A box that a function fills from what it's given. In English++: dpm."
 ],
 [
  "pointer",
  "A box that holds the place of another box. In English++: mpt."
 ],
 [
  "polymorphism",
  "Each kind of thing doing a job its own way. In English++: dvr and dov."
 ],
 [
  "port",
  "A numbered door on a computer that a server listens at. In English++: srv&8080."
 ],
 [
  "private",
  "Can only be used inside the class. In English++: dsc and dhd."
 ],
 [
  "program",
  "A list of things for a computer to do."
 ],
 [
  "recursion",
  "A function that runs itself."
 ],
 [
  "reference",
  "Another name for the same box. In English++: mrf."
 ],
 [
  "regular expression",
  "A pattern for finding text. In English++: tmt, tma and trx."
 ],
 [
  "return",
  "Give an answer and leave the function. In English++: ert."
 ],
 [
  "root",
  "The middle word of every English++ line — what happens. Its first letter is the family, the other two are the job."
 ],
 [
  "run",
  "Make the computer do what a program says. In the Studio: F5."
 ],
 [
  "server",
  "A program that waits for others to connect. In English++: srv."
 ],
 [
  "socket",
  "One end of a connection between programs. In English++: sck."
 ],
 [
  "statement",
  "One line of a program."
 ],
 [
  "string",
  "Text. In English++: txt."
 ],
 [
  "struct",
  "A simple class. In English++: dst."
 ],
 [
  "template",
  "A kind that gets filled in later. In English++: dtp."
 ],
 [
  "thread",
  "A part of a program that runs at the same time. In English++: mtd."
 ],
 [
  "type",
  "The kind of a value. In English++: num, txt, and so on."
 ],
 [
  "variable",
  "A box with a name that holds one thing. In English++: is or mak."
 ],
 [
  "vector",
  "A list that can grow. In English++: vec."
 ]
];

  var field = [
 {
  "name": "a — arithmetic",
  "head": "add asb aml adv amd apw",
  "what": "Changes a thing in place: add, subtract, multiply, divide, remainder, power.",
  "ex": "score add 10"
 },
 {
  "name": "b — block",
  "head": "btr bch bdo bsw bcs bdf",
  "what": "Opens a block that is not a loop or an if: try, catch, do, switch, case, default.",
  "ex": "now btr now"
 },
 {
  "name": "c — collection",
  "head": "cct csm cmx cmn cav chs",
  "what": "Asks about a collection: count, sum, biggest, smallest, average, has.",
  "ex": "out prn csm&scores"
 },
 {
  "name": "d — define",
  "head": "dfn dpm dcl dfd dmk den",
  "what": "Gives a new thing its name: function, parameter, class, field, make, enum.",
  "ex": "add_up dfn num"
 },
 {
  "name": "e — exit",
  "head": "ert ebk enx etw ext",
  "what": "Leaves or ends something: return, break, next, throw, exit.",
  "ex": "add_up ert a+b"
 },
 {
  "name": "f — for",
  "head": "flt fle fgt fge fea",
  "what": "Repeats, counting or walking through a collection.",
  "ex": "n fea scores"
 },
 {
  "name": "g — get",
  "head": "get gln",
  "what": "Asks the person for an answer: get reads one word, gln reads a whole line.",
  "ex": "name get \"What is your name? \""
 },
 {
  "name": "h — hard drive",
  "head": "hwr hap hrd hln hex",
  "what": "Works with files and folders: write, append, read, lines, exists.",
  "ex": "\"a.txt\" hap \"more\""
 },
 {
  "name": "i — if",
  "head": "ieq ine ilt ile igt ige",
  "what": "Runs the moved-in lines when the test passes.",
  "ex": "x igt 3"
 },
 {
  "name": "k — clock",
  "head": "kel kda ktm kms kse kwk",
  "what": "Reads the clock and the calendar: the time, the date, how long something took.",
  "ex": "start is kms"
 },
 {
  "name": "l — list",
  "head": "lrm lin lso lrv lsu lwp",
  "what": "Changes a collection: remove, insert, sort, reverse, shuffle, wipe.",
  "ex": "scores lso now"
 },
 {
  "name": "m — make",
  "head": "mak mkn mgl mpt mrf mnw",
  "what": "Makes a new variable: a box, a constant, a global, a pointer, a reference, a new thing.",
  "ex": "rex mak Dog"
 },
 {
  "name": "n — number",
  "head": "nsq nab nro nra nmx",
  "what": "Works out a number: square root, absolute value, rounded, random, biggest.",
  "ex": "roll is nra&1&6"
 },
 {
  "name": "o — otherwise",
  "head": "oeq one olt ogt oth",
  "what": "Tries again after an if; oth catches all the other times.",
  "ex": "now oth now"
 },
 {
  "name": "p — put",
  "head": "prn put",
  "what": "Writes something out. prn prints and goes to the next line. put prints and stays on the same line.",
  "ex": "out put \"one \""
 },
 {
  "name": "r — run",
  "head": "rcm rwt rjn rdt rsd",
  "what": "Reaches outside your program: run a command, wait a moment, or join a thread.",
  "ex": "now rcm \"echo Hello from Windows\""
 },
 {
  "name": "s — should",
  "head": "seq sge sgt sle slt sne",
  "what": "Checks that should hold: a test that stops the program if it is wrong.",
  "ex": "x sgt 3"
 },
 {
  "name": "t — text",
  "head": "tsz tuc tlc trp tsp ths",
  "what": "Works with text: size, uppercase, lowercase, replace, split, has.",
  "ex": "big is tuc&name"
 },
 {
  "name": "u — until",
  "head": "ueq uge ugt ule ult une",
  "what": "Repeats until a test says yes: the other half of a loop.",
  "ex": "n uge 6"
 },
 {
  "name": "w — while",
  "head": "weq wne wlt wgt wfv",
  "what": "Repeats the moved-in lines while the test passes — or forever.",
  "ex": "lives wgt 0"
 },
 {
  "name": "x — external",
  "head": "xic xlb xim xpp",
  "what": "Reaches C++ and the world outside: include, library, import, C++ here.",
  "ex": "now xlb raylib"
 }
];

  var cheats = [
 {
  "title": "The Three Spots Card",
  "body": "Every line is who, the root, and what. Nothing to say? Write now.",
  "code": "note Who Root What: three words on every line\nx is 6\nnow wfv now\nc is a+b*2\nout prn \"Hi @name\""
 },
 {
  "title": "Making and Changing Card",
  "body": "Boxes, constants, and changing them in place.",
  "code": "x is 6\nx mak num\nv mak vec@num\nLIMIT mkn 100\nx add 1\nx asb 1\nx aml 2\nx adv 2"
 },
 {
  "title": "Printing and Asking Card",
  "body": "prn prints and goes to the next line, put stays on this line, get asks and keeps the answer.",
  "code": "out prn x\nout put x\nname get \"Name? \""
 },
 {
  "title": "Choosing Card",
  "body": "If, otherwise-if, otherwise — the lines moved in are the block.",
  "code": "x ieq 3\n  out prn \"three\"\nx olt 3\n  out prn \"small\"\nnow oth now\n  out prn \"big\""
 },
 {
  "title": "Repeating Card",
  "body": "Count with i (0 to 9), walk each x in v, repeat while x is less than 10, loop forever, break out, or skip to the next turn.",
  "code": "i flt 10\nx fea v\nx wlt 10\nnow wfv now\nnow ebk now\nnow enx now"
 },
 {
  "title": "Lists Card",
  "body": "The moves a list is asked for every day.",
  "code": "v is 1&2&3\nout prn v@0\nv add 4\nv lrm 4\nv lso now\nout prn cct&v"
 },
 {
  "title": "Functions and Classes Card",
  "body": "Your own words and your own kinds of things.",
  "code": "add_up dfn num\n  a dpm num\n  b dpm num\n  add_up ert a+b\ny is add_up&1&2\nDog dcl now\n  age dfd 3\nrex mak Dog\nout prn rex@age"
 }
];

  /* A decimal prints the way C++ prints a double: 6 significant digits, no trailing zeros. */
  function g6(x) {
    if (x === 0) return "0";
    var parts = x.toExponential(5).split("e"), ex = Number(parts[1]);
    var strip = function (s) { return s.indexOf(".") >= 0 ? s.replace(/0+$/, "").replace(/\.$/, "") : s; };
    if (ex < -4 || ex >= 6) return strip(parts[0]) + "e" + (ex < 0 ? "-" : "+") + (Math.abs(ex) < 10 ? "0" : "") + Math.abs(ex);
    return strip(x.toFixed(Math.max(0, 5 - ex)));
  }
  function stars(n) { return new Array(n + 1).join("*"); }

  var projects = [
{ name: "Rocket Countdown", about: "fgt counts down to blast off.",
      vars: [{ key: "rocket", val: 5, min: 1, max: 12 }],
      code: function (v) { return ["note Count down, then blast off!", "rocket is " + v.rocket, "rocket fgt 0", "  out prn rocket", "out prn \"Blast off!\""]; },
      run: function (v) { var o = []; for (var r = v.rocket; r > 0; r--) o.push(String(r)); o.push("Blast off!"); return o; },
      explain: "rocket fgt 0 counts down from rocket while it's greater than 0, so the line under it prints each number on the way." },
{ name: "Times Table", about: "fle counts from 1, and @ fills the answer into the text.",
      vars: [{ key: "table", val: 7, min: 2, max: 12 }, { key: "upto", val: 10, min: 1, max: 12 }],
      code: function (v) { return ["table is " + v.table, "upto is " + v.upto, "i is 1", "i fle upto", "  answer is i*table", "  out prn \"@i times @table is @answer\""]; },
      run: function (v) { var o = []; for (var i = 1; i <= v.upto; i++) o.push(i + " times " + v.table + " is " + i * v.table); return o; },
      explain: "i is 1 makes the count start at 1, and fle keeps going while i is less than or equal to upto." },
{ name: "Hip Hip Hooray", about: "flt repeats a line as often as you say.",
      vars: [{ key: "cheers", val: 3, min: 1, max: 9 }],
      code: function (v) { return ["cheers is " + v.cheers, "i flt cheers", "  out prn \"Hip hip hooray!\"", "out prn \"Cheers given: @cheers\""]; },
      run: function (v) { var o = []; for (var i = 0; i < v.cheers; i++) o.push("Hip hip hooray!"); o.push("Cheers given: " + v.cheers); return o; },
      explain: "i flt cheers runs the line under it cheers times: i is 0, 1, 2 and so on, stopping before cheers." },
{ name: "Odd and Even Adder", about: "Show the evens, and add up the odds.",
      vars: [{ key: "top", val: 10, min: 1, max: 30 }],
      code: function (v) { return ["note Add up the odd numbers, and show the even ones.", "top is " + v.top, "total is 0", "i is 1", "i fle top", "  i%2 ieq 0", "    out prn i", "  now oth now", "    total add i", "out prn \"The odd numbers add up to @total\""]; },
      run: function (v) { var o = [], t = 0; for (var i = 1; i <= v.top; i++) { if (i % 2 === 0) o.push(String(i)); else t += i; } o.push("The odd numbers add up to " + t); return o; },
      explain: "i%2 is the remainder after dividing by 2: 0 for an even number, so ieq 0 picks the evens, and oth adds up the rest." },
{ name: "Coin Collector", about: "add found coins, then ask if there are enough for the sword.",
      vars: [{ key: "coins", val: 2, min: 0, max: 20 }, { key: "found", val: 3, min: 0, max: 20 }, { key: "goal", val: 10, min: 1, max: 30 }],
      code: function (v) { return ["coins is " + v.coins, "found is " + v.found, "goal is " + v.goal, "coins add found", "out prn \"You have @coins coins.\"", "coins ige goal", "  out prn \"You can buy the sword!\"", "now oth now", "  need is goal-coins", "  out prn \"You need @need more.\""]; },
      run: function (v) { var c = v.coins + v.found, o = ["You have " + c + " coins."]; o.push(c >= v.goal ? "You can buy the sword!" : "You need " + (v.goal - c) + " more."); return o; },
      explain: "coins add found changes coins in place. ige asks if coins is greater than or equal to goal; oth handles the other times." },
{ name: "Star Steps", about: "A staircase of stars, one more each row.",
      vars: [{ key: "rows", val: 4, min: 1, max: 9 }],
      code: function (v) { return ["rows is " + v.rows, "line is \"\"", "i flt rows", "  line add \"*\"", "  out prn line"]; },
      run: function (v) { var o = []; for (var i = 1; i <= v.rows; i++) o.push(stars(i)); return o; },
      explain: "line add \"*\" adds a star to the end of the text each time round, so every row is one star longer than the last." },
{ name: "Grade Checker", about: "Otherwise-if lines try each grade in turn.",
      vars: [{ key: "score", val: 85, min: 0, max: 100 }],
      code: function (v) { return ["score is " + v.score, "score ige 90", "  out prn \"Grade: A\"", "score oge 80", "  out prn \"Grade: B\"", "score oge 70", "  out prn \"Grade: C\"", "now oth now", "  out prn \"Keep practicing!\""]; },
      run: function (v) { return [v.score >= 90 ? "Grade: A" : v.score >= 80 ? "Grade: B" : v.score >= 70 ? "Grade: C" : "Keep practicing!"]; },
      explain: "Only the first test that passes runs. oge is otherwise if greater or equal, so an 85 is a B and never reaches the C line." },
{ name: "Day Namer", about: "bsw sorts a day number into its case.",
      vars: [{ key: "day", val: 3, min: 1, max: 7 }],
      code: function (v) { return ["day is " + v.day, "day bsw now", "  now bcs 6&7", "    out prn \"Weekend: time to play!\"", "  now bcs 1", "    out prn \"Monday: a fresh start.\"", "  now bcs 5", "    out prn \"Friday: almost there!\"", "  now bdf now", "    out prn \"A school day.\""]; },
      run: function (v) { return [v.day >= 6 ? "Weekend: time to play!" : v.day === 1 ? "Monday: a fresh start." : v.day === 5 ? "Friday: almost there!" : "A school day."]; },
      explain: "bsw checks day against each bcs case; 6&7 covers both weekend days, and bdf catches every other day." },
{ name: "Fizz Buzz", about: "% finds the threes and fives.",
      vars: [{ key: "upto", val: 15, min: 1, max: 30 }],
      code: function (v) { return ["upto is " + v.upto, "i is 1", "i fle upto", "  i%15 ieq 0", "    out prn \"FizzBuzz\"", "  i%3 oeq 0", "    out prn \"Fizz\"", "  i%5 oeq 0", "    out prn \"Buzz\"", "  now oth now", "    out prn i"]; },
      run: function (v) { var o = []; for (var i = 1; i <= v.upto; i++) o.push(i % 15 === 0 ? "FizzBuzz" : i % 3 === 0 ? "Fizz" : i % 5 === 0 ? "Buzz" : String(i)); return o; },
      explain: "i%15 is checked first, because a number divisible by 15 is divisible by 3 and 5 too." },
{ name: "Score Board", about: "Sort the scores, then show the best and the total.",
      vars: [{ key: "first", val: 12, min: 0, max: 99 }, { key: "second", val: 30, min: 0, max: 99 }, { key: "third", val: 7, min: 0, max: 99 }],
      code: function (v) { return ["first is " + v.first, "second is " + v.second, "third is " + v.third, "scores is first&second&third", "scores lso now", "score fea scores", "  out prn \"Score: @score\"", "best is cmx&scores", "total is csm&scores", "out prn \"Best: @best\"", "out prn \"Total: @total\""]; },
      run: function (v) { var s = [v.first, v.second, v.third].sort(function (a, b) { return a - b; }); var o = s.map(function (x) { return "Score: " + x; }); o.push("Best: " + s[2]); o.push("Total: " + (s[0] + s[1] + s[2])); return o; },
      explain: "lso sorts the list itself, fea walks it in order, and cmx and csm ask for the biggest and the sum." },
    { name: "Twice", about: "A lambda that gives back twice its number.",
      vars: [{ key: "number", val: 21, min: 1, max: 100 }],
      code: function (v) { return ["twice dlm num", "  n dpm num", "  twice ert n*2", "out prn twice&" + v.number]; },
      run: function (v) { return [String(v.number * 2)]; },
      explain: "twice is a lambda: a function kept in a name. twice&21 hands 21 to it and gives back 42." },
{ name: "Greeter", about: "A function that takes a text and a number.",
      vars: [{ key: "hellos", val: 2, min: 1, max: 6 }],
      code: function (v) { return ["hellos is " + v.hellos, "now greet \"Mia\"&hellos", "now greet \"Sam\"&1", "", "greet dfn now", "  who dpm txt", "  times dpm num", "  i flt times", "    out prn \"Hello, @who\""]; },
      run: function (v) { var o = []; for (var i = 0; i < v.hellos; i++) o.push("Hello, Mia"); o.push("Hello, Sam"); return o; },
      explain: "greet gives back nothing, so it runs on a line of its own: now greet, then its two values joined with &." },
{ name: "Stack of Plates", about: "A stack gives back the last plate put on first.",
      vars: [{ key: "plates", val: 3, min: 1, max: 8 }],
      code: function (v) { return ["pile mak stk@num", "plates is " + v.plates, "i is 1", "i fle plates", "  pile add i", "  out prn \"Put plate @i on top.\"", "left is cct&pile", "left wgt 0", "  top is pile@top", "  out prn \"Took plate @top off the top.\"", "  pile lpl now", "  left is cct&pile"]; },
      run: function (v) { var o = [], i; for (i = 1; i <= v.plates; i++) o.push("Put plate " + i + " on top."); for (i = v.plates; i >= 1; i--) o.push("Took plate " + i + " off the top."); return o; },
      explain: "pile@top is the last plate put on, and lpl takes it off. left counts the plates still on the pile, and the loop runs while there are any." },
{ name: "Shop Queue", about: "A queue serves people in the order they arrived.",
      vars: [{ key: "people", val: 4, min: 1, max: 9 }],
      code: function (v) { return ["line mak que@num", "people is " + v.people, "i is 1", "i fle people", "  line add i", "left is cct&line", "left wgt 0", "  next is line@front", "  out prn \"Now serving number @next\"", "  line lpl now", "  left is cct&line", "out prn \"The shop is empty.\""]; },
      run: function (v) { var o = []; for (var i = 1; i <= v.people; i++) o.push("Now serving number " + i); o.push("The shop is empty."); return o; },
      explain: "line@front is the first person in, and lpl serves them. left counts who is still waiting, and the loop runs while anyone is." },
    { name: "Finding by Halves", about: "cbf finds by halves: is it there, and where?",
      vars: [{ key: "find", val: 6, min: 1, max: 10 }],
      code: function (v) { return ["find is " + v.find, "sorted is 2&4&6&8&10", "out prn cbf&sorted&find", "out prn cbf&sorted&7", "out prn cpb&sorted&6"]; },
      run: function (v) { var s = [2, 4, 6, 8, 10]; var has = s.indexOf(v.find) >= 0; return [has ? "yes" : "nay", "nay", "2"]; },
      explain: "cbf looks for a value by halves, so it is fast even in a long list. cpb tells where it sits: 6 is the third item, at position 2." },
{ name: "Doubling Belt", about: "A walk with fea changes every item where it stands.",
      vars: [{ key: "base", val: 4, min: 1, max: 20 }],
      code: function (v) { return ["base is " + v.base, "scores is base&base+1&base+2", "s fea scores", "  s aml 2", "score fea scores", "  out prn score"]; },
      run: function (v) { return [v.base * 2, (v.base + 1) * 2, (v.base + 2) * 2].map(String); },
      explain: "Changing s inside s fea scores changes the item in the list, so every score is doubled where it stands." },
    { name: "Big Scores", about: "cft keeps only the scores a yes-or-no function likes.",
      vars: [{ key: "limit", val: 2, min: 0, max: 10 }],
      code: function (v) { return ["v is 1&5&2&8", "big dlm yno", "  n dpm num", "  big ert n>" + v.limit, "out prn cft&v&big"]; },
      run: function (v) { var big = [1, 5, 2, 8].filter(function (x) { return x > v.limit; }); return ["[" + big.join(", ") + "]"]; },
      explain: "big is a lambda that answers yes when a number is bigger than the limit. cft keeps the ones it likes: with a limit of 2, that's 5 and 8." },
{ name: "Temperature Changer", about: "A decimal keeps the part after the point.",
      vars: [{ key: "celsius", val: 21, min: -20, max: 100 }],
      code: function (v) { return ["celsius is " + v.celsius, "fahrenheit is celsius*1.8+32", "out prn \"@celsius degrees Celsius is @fahrenheit degrees Fahrenheit.\"", "fahrenheit igt 86", "  out prn \"Hot! Drink some water.\"", "fahrenheit ilt 32", "  out prn \"Freezing! Wear a hat.\""]; },
      run: function (v) { var f = v.celsius * 1.8 + 32, o = [v.celsius + " degrees Celsius is " + g6(f) + " degrees Fahrenheit."]; if (f > 86) o.push("Hot! Drink some water."); if (f < 32) o.push("Freezing! Wear a hat."); return o; },
      explain: "1.8 has a point, so the math gives a decimal, and fahrenheit keeps answers like 69.8." },
{ name: "Birthday Map", about: "A map looks ages up by name.",
      vars: [{ key: "bob", val: 9, min: 1, max: 15 }],
      code: function (v) { return ["bob is " + v.bob, "ages mak map@txt@num", "ages@\"bob\" is bob", "ages@\"amy\" is 7", "ages@\"zoe\" is 8", "b is ages@\"bob\"", "out prn \"Bob is @b\"", "chs&ages&\"zoe\" ieq yes", "  z is ages@\"zoe\"", "  out prn \"Zoe is here too, and she is @z\"", "ages@\"bob\" add 1", "b is ages@\"bob\"", "out prn \"After his birthday, Bob is @b\"", "all is 0", "k&v fea ages", "  all add v", "out prn \"All together they are @all\""]; },
      run: function (v) { return ["Bob is " + v.bob, "Zoe is here too, and she is 8", "After his birthday, Bob is " + (v.bob + 1), "All together they are " + (v.bob + 1 + 7 + 8)]; },
      explain: "ages@\"bob\" reaches Bob's age by his name, and ages@\"bob\" add 1 changes the age kept under that name." },
{ name: "Word Echo", about: "Text roots: tuc, tsz, and + to join.",
      vars: [{ key: "echoes", val: 3, min: 1, max: 6 }],
      code: function (v) { return ["word is \"hello\"", "echoes is " + v.echoes, "out prn tuc&word", "size is tsz&word", "out prn \"It has @size letters.\"", "i flt echoes", "  out prn word+\"!\""]; },
      run: function (v) { var o = ["HELLO", "It has 5 letters."]; for (var i = 0; i < v.echoes; i++) o.push("hello!"); return o; },
      explain: "tuc&word gives back HELLO, tsz&word is 5, and + joins the word and the !." },
    { name: "Guess the Number", about: "The book's game: guess the secret number, and the computer says too low or too high.",
      vars: [{ key: "secret", val: 42, min: 1, max: 100 }, { key: "guess1", val: 50, min: 1, max: 100 }, { key: "guess2", val: 25, min: 1, max: 100 }, { key: "guess3", val: 42, min: 1, max: 100 }],
      code: function (v) { return ["secret is " + v.secret, "tries is 0", "guess mak num", "guesses is " + v.guess1 + "&" + v.guess2 + "&" + v.guess3, "g fea guesses", "  guess is g", "  tries add 1", "  guess ilt secret", "    out prn \"Too low\"", "  guess ogt secret", "    out prn \"Too high\"", "  now oth now", "    out prn \"Right, in @tries tries!\"", "    now ebk now"]; },
      run: function (v) { var o = [], tries = 0, gs = [v.guess1, v.guess2, v.guess3]; for (var i = 0; i < gs.length; i++) { tries++; if (gs[i] < v.secret) o.push("Too low"); else if (gs[i] > v.secret) o.push("Too high"); else { o.push("Right, in " + tries + " tries!"); break; } } return o; },
      explain: "The book asks for guesses with get; here the three guesses are boxes, and fea walks them one at a time. ebk stops the walk as soon as a guess is right." },
    { name: "Pet Shop", about: "The book's pet shop: look after the pets for a few days, and they tell you when they're hungry.",
      vars: [{ key: "days", val: 4, min: 1, max: 7 }, { key: "meal", val: 6, min: 1, max: 10 }],
      code: function (v) { return ["note A little pet shop", "days is " + v.days, "meal mgl " + v.meal, "shop mak vec@own@Pet", "d mwn Dog&\"Rex\"", "shop add d", "c mwn Cat&\"Tom\"", "shop add c", "day flt days", "  today is day+1", "  out prn \"Day @today\"", "  p fea shop", "    p wait now", "    now look_after p", "out prn \"The shop is closed.\"", "", "look_after dfn now", "  pet dpm see@own@Pet", "  name is pet@name", "  hunger is pet@hunger", "  hunger ige 6", "    sound is pet@sound", "    out prn \"  @name says @sound, and gets fed.\"", "    pet feed meal", "  now oth now", "    out prn \"  @name is fine, with hunger @hunger.\"", "", "Pet dcl now", "  name dfd txt", "  hunger dfd 0", "  Pet dmk now", "    n dpm txt", "    name is n", "  wait dfn now", "    hunger add 2", "  feed dfn now", "    food dpm num", "    hunger is nmx&hunger-food&0", "  sound dmb txt", "", "Dog dcl Pet", "  Dog dmk now", "    n dpm txt", "    now dbs n", "  sound dov txt", "    sound ert \"Woof\"", "", "Cat dcl Pet", "  Cat dmk now", "    n dpm txt", "    now dbs n", "  sound dov txt", "    sound ert \"Meow\""]; },
      run: function (v) { var o = []; var pets = [{ name: "Rex", sound: "Woof", hunger: 0 }, { name: "Tom", sound: "Meow", hunger: 0 }]; for (var day = 0; day < v.days; day++) { o.push("Day " + (day + 1)); for (var k = 0; k < pets.length; k++) { var p = pets[k]; p.hunger += 2; if (p.hunger >= 6) { o.push("  " + p.name + " says " + p.sound + ", and gets fed."); p.hunger = Math.max(p.hunger - v.meal, 0); } else { o.push("  " + p.name + " is fine, with hunger " + p.hunger + "."); } } } o.push("The shop is closed."); return o; },
      explain: "Each pet's hunger grows by 2 a day. At 6 or more it says its sound and gets fed, and the meal takes the hunger back down. The book writes day fle 3, which also runs four days." },
    { name: "Shopping List", about: "The book's list that remembers: add things, save them to a file, and read them back.",
      vars: [{ key: "count", val: 2, min: 0, max: 3 }, { key: "drop", label: "drop milk (0=no, 1=yes)", val: 1, min: 0, max: 1 }],
      code: function (v) { var lines = ["note A shopping list that remembers.", "LIST_FILE mgl \"shopping.txt\"", "items is load&"]; var all = ["milk", "bread", "eggs"]; for (var i = 0; i < v.count; i++) lines.push("items add \"" + all[i] + "\""); lines.push("now save items", "now show items"); if (v.drop && v.count > 0) lines.push("items lrm \"milk\"", "now save items", "now show items"); lines.push("out prn \"Bye!\"", "LIST_FILE hrm now", "", "load dfn vec@txt", "  hex&LIST_FILE ieq nay", "    load ert vec@txt&", "  load ert hln&LIST_FILE", "", "save dfn now", "  list dpm see@vec@txt", "  text is ctx&list&\"\\n\"", "  LIST_FILE hwr text+\"\\n\"", "", "show dfn now", "  list dpm see@vec@txt", "  cct&list ieq 0", "    out prn \"The list is empty.\"", "    show ert now", "  i flt cct&list", "    number is i+1", "    out prn \"@number. @list@i\""); return lines; },
      run: function (v) { var o = []; var all = ["milk", "bread", "eggs"]; var items = []; for (var i = 0; i < v.count; i++) items.push(all[i]); var show = function () { if (items.length === 0) o.push("The list is empty."); else for (var j = 0; j < items.length; j++) o.push((j + 1) + ". " + items[j]); }; show(); if (v.drop && items.length > 0) { var k = items.indexOf("milk"); if (k >= 0) items.splice(k, 1); show(); } o.push("Bye!"); return o; },
      explain: "The list lives in a file, so it remembers. load reads it back, save writes it, and show prints it numbered. The file itself is only a simulation here — the Studio writes a real one." }
];

  var vt = [
 {
  "line": "out prn \"{w}\"",
  "why": "prn prints the text in quotes, then goes to a new line. C++: std::cout << \"…\" << std::endl;"
 },
 {
  "line": "out prn {v}",
  "why": "prn prints the value inside the name, with no quote marks. C++: std::cout << name << std::endl;"
 },
 {
  "line": "out put \"{w} \"",
  "why": "put prints and stays on the same line, so the next print carries on after it. C++: std::cout << \"…\" << std::flush;"
 },
 {
  "line": "out prn \"{w} @{v}\"",
  "why": "@ inside a text fills in the value of a name you already made. For example, out prn \"Fly @rings\" becomes std::cout << \"Fly \" << rings << std::endl;"
 },
 {
  "line": "out prn {v}&{u}",
  "why": "& gives prn two values, and it prints them with one space between. C++: std::cout << a << \" \" << b << std::endl;"
 },
 {
  "line": "{v} is {n}",
  "why": "is makes a new name and gives it a whole number. For example, magic is 33 becomes int magic = 33;"
 },
 {
  "line": "{v} is {dec}",
  "why": "A number with a point in it is a decimal. For example, size is 12.6 becomes double size = 12.6;"
 },
 {
  "line": "{sv} is \"{w}\"",
  "why": "Words in double quote marks are a text. C++: std::string x = \"…\";"
 },
 {
  "line": "{v} is '{L}'",
  "why": "One letter in single quote marks is a letter. C++: char x = 'K';"
 },
 {
  "line": "{v} is {b}",
  "why": "yes and nay are the two values of a yes-or-no. C++: bool x = true; (nay is false)"
 },
 {
  "line": "{v} mak num",
  "why": "mak num makes an empty whole number that starts at 0. C++: int x{};"
 },
 {
  "line": "{sv} mak txt",
  "why": "mak txt makes an empty text, with no letters yet. C++: std::string x{};"
 },
 {
  "line": "{v} mak dec",
  "why": "mak dec makes an empty decimal that starts at 0. C++: double x{};"
 },
 {
  "line": "{v} mak big",
  "why": "big is a whole number that can go past two billion. C++: long long x{};"
 },
 {
  "line": "{v} mkn {n}",
  "why": "mkn makes a constant: any line that tries to change it will not build. For example, power mkn 24 becomes const int power = 24;"
 },
 {
  "line": "{v} add {n}",
  "why": "add adds the value to what the name already holds. C++: x += n;"
 },
 {
  "line": "{v} asb {d}",
  "why": "asb takes the value away from what the name holds. C++: x -= n;"
 },
 {
  "line": "{v} aml {d}",
  "why": "aml multiplies what the name holds by the value. C++: x *= n;"
 },
 {
  "line": "{v} adv {d}",
  "why": "adv divides what the name holds; a whole number stays whole and drops the rest. C++: x /= n;"
 },
 {
  "line": "{v} amd {d}",
  "why": "amd keeps only the remainder after dividing. C++: x %= n;"
 },
 {
  "line": "{v} is {u}+{n}",
  "why": "The math is one word with no spaces; the C++ puts the spaces in. For example, gems is coins+40 becomes int gems = coins + 40;"
 },
 {
  "line": "{v} is {u}*{d}",
  "why": "* multiplies. In a longer sum, * and / are done before + and -. For example, gold is level*9 becomes int gold = level * 9;"
 },
 {
  "line": "{v} is {u}%{d}",
  "why": "% gives the remainder after dividing, as a value. For example, energy is keys%9 becomes int energy = keys % 9;"
 },
 {
  "line": "{v} is nsq&{n}",
  "why": "nsq gives the square root, and & hands it the number. The answer is a decimal. C++: double x = std::sqrt(n);"
 },
 {
  "line": "{v} is nra&1&{n}",
  "why": "nra gives a random whole number from the first value to the second, both included. C++: epp::RandomNumber(1, n)"
 },
 {
  "line": "{sv} is tuc&{sv}",
  "why": "tuc gives back the text in capital letters; is puts it back into the same name. C++: text = epp::ToUpper(text);"
 },
 {
  "line": "{v} is tsz&{sv}",
  "why": "tsz counts the letters in a text. C++: static_cast<int>(text.size())"
 },
 {
  "line": "{sv} is {sv}+\"{w}\"",
  "why": "+ joins two texts end to end, with no space added. C++: text = text + \"…\";"
 },
 {
  "line": "ok is ths&{sv}&\"{w}\"",
  "why": "ths asks if the text has the other text inside it, and gives yes or nay. C++: text.find(\"…\") != std::string::npos"
 },
 {
  "line": "{sv} is tcu&{sv}&0&{d}",
  "why": "tcu cuts a piece out of a text: from this position, this many letters. C++: text.substr(0, n)"
 },
 {
  "line": "ok is {v}>{n}",
  "why": "A comparison gives back yes or nay, so ok becomes a yes-or-no. C++: bool ok = x > n;"
 },
 {
  "line": "ok is {v}=={n}",
  "why": "== asks if the two sides are equal. C++: bool ok = x == n;"
 },
 {
  "line": "both is {v}>0&&{u}>0",
  "why": "&& gives yes only when both sides are yes. For example, both is keys>0&&luck>0 becomes bool both = keys > 0 && luck > 0;"
 },
 {
  "line": "ok is {v}!={n}",
  "why": "!= asks if the two sides are different. C++: bool ok = x != n;"
 },
 {
  "line": "ok is {v}<={u}",
  "why": "<= asks if the left side is less than or equal to the right. C++: bool ok = x <= y;"
 },
 {
  "line": "{v} ilt {n}",
  "why": "ilt: if the name is less than the value, the lines moved in under it run. C++: if (x < n) {"
 },
 {
  "line": "{v} igt {u}",
  "why": "igt: if the first is greater than the second, the lines under it run. C++: if (x > y) {"
 },
 {
  "line": "{v} ieq {n}",
  "why": "ieq: if the two are equal, the lines under it run. C++: if (x == n) {"
 },
 {
  "line": "{v} olt {n}",
  "why": "olt is otherwise-if-less-than; it only goes straight after an if block. C++: } else if (x < n) {"
 },
 {
  "line": "now oth now",
  "why": "oth runs its lines when none of the tests above it passed. C++: } else {"
 },
 {
  "line": "{v} bsw now",
  "why": "bsw picks one case for the value, from the bcs lines under it. C++: switch (x) {"
 },
 {
  "line": "now bcs {n}",
  "why": "bcs is one case: its lines run when the value matches. C++: case n: {"
 },
 {
  "line": "now bcs {n}&{n2}",
  "why": "& lets one case match two values. For example, now bcs 58&76 becomes case 58: case 76: {"
 },
 {
  "line": "now bdf now",
  "why": "bdf runs when no case matched. C++: default: {"
 },
 {
  "line": "{v} ine {n}",
  "why": "ine: if the two are not equal, the lines under it run. C++: if (x != n) {"
 },
 {
  "line": "i flt {n}",
  "why": "flt counts i from 0 up while it is less than the number, so i flt 5 runs 5 times. C++: for (int i = 0; i < n; ++i) {"
 },
 {
  "line": "{v} fle {n}",
  "why": "fle counts from 0 up to the number and includes it, so fle 3 runs 4 times. C++: for (int x = 0; x <= n; ++x) {"
 },
 {
  "line": "{v} fgt 0",
  "why": "fgt counts the name down by one each turn while it is greater than 0, from what it already holds. C++: for (; x > 0; --x) {"
 },
 {
  "line": "i flt cct&{arr}",
  "why": "cct&list is how many items the list has, so i walks every position. C++: for (int i = 0; i < static_cast<int>(list.size()); ++i) {"
 },
 {
  "line": "now ebk {v}=={n}",
  "why": "ebk with a test leaves the loop when the test is yes. C++: if (x == n) break;"
 },
 {
  "line": "{v} wlt {n}",
  "why": "wlt repeats the lines under it while the name is less than the value. C++: while (x < n) {"
 },
 {
  "line": "{v} wgt 0",
  "why": "wgt repeats while the name is greater than the value. C++: while (x > 0) {"
 },
 {
  "line": "now wfv now",
  "why": "wfv repeats forever, until an ebk inside breaks out. C++: while (true) {"
 },
 {
  "line": "now enx {v}<{n}",
  "why": "enx with a test skips to the next turn of the loop when the test is yes. C++: if (x < n) continue;"
 },
 {
  "line": "{v} uge {n}",
  "why": "uge closes a bdo block: run it again until the name is greater than or equal to the value. C++: } while (!(x >= n));"
 },
 {
  "line": "{arr} is {n}&{n2}&{n3}",
  "why": "& between values makes a list. For example, team is 49&42&59 becomes std::vector<int> team = {49, 42, 59};"
 },
 {
  "line": "{arr} add {n}",
  "why": "add on a list puts the item on the end. C++: list.push_back(n);"
 },
 {
  "line": "out prn {arr}@0",
  "why": "@0 is the first item, because positions start at 0. C++: std::cout << list[0] << std::endl;"
 },
 {
  "line": "{arr}@{d} is {n}",
  "why": "A position in the who spot changes that one item. C++: list[i] = n;"
 },
 {
  "line": "{arr} lrm {n}",
  "why": "lrm takes out every item equal to the value. C++: std::erase(list, n);"
 },
 {
  "line": "{arr} lso now",
  "why": "lso sorts the list itself, smallest first. C++: std::sort(list.begin(), list.end());"
 },
 {
  "line": "{v} fea {arr}",
  "why": "fea walks the list: each turn the name holds the next item. C++: for (auto& x : list) {"
 },
 {
  "line": "{v} is cct&{arr}",
  "why": "cct counts the items in a list. C++: int x = static_cast<int>(list.size());"
 },
 {
  "line": "{v} is csm&{arr}",
  "why": "csm adds up every item in the list. C++: std::accumulate(list.begin(), list.end(), int{})"
 },
 {
  "line": "{v} is cmx&{arr}",
  "why": "cmx gives the biggest item in the list. C++: *std::max_element(list.begin(), list.end())"
 },
 {
  "line": "ok is chs&{arr}&{n}",
  "why": "chs asks if the value is in the collection, and gives yes or nay. C++: bool ok = epp::Has(list, n);"
 },
 {
  "line": "{m} mak map@txt@num",
  "why": "map@txt@num makes an empty map from texts to whole numbers. C++: std::map<std::string, int> m{};"
 },
 {
  "line": "{m}@\"{w}\" is {n}",
  "why": "A key after @ files a value in the map under that key. C++: m[\"…\"] = n;"
 },
 {
  "line": "k&v fea {m}",
  "why": "k&v fea walks a map: each turn k is a key and v is its value, in key order. C++: for (auto& [k, v] : m) {"
 },
 {
  "line": "{arr} mak set@num",
  "why": "set@num makes a set: it keeps each value once, sorted. C++: std::set<int> s{};"
 },
 {
  "line": "{f} dfn num",
  "why": "dfn defines a function; num in the last spot means it gives back a whole number. C++: int f() {"
 },
 {
  "line": "{v} dpm num",
  "why": "dpm, under a dfn, is a value the function takes; it goes into the function's first line. C++: int f(int x)"
 },
 {
  "line": "{f} ert {v}*{d}",
  "why": "ert hands the answer back to whoever called the function. C++: return x * n;"
 },
 {
  "line": "{v} is {f}&{n}",
  "why": "name&value runs the function with that value, and is keeps the answer. C++: int x = f(n);"
 },
 {
  "line": "now {f} {n}",
  "why": "A function that gives back nothing runs on its own line, with now in the who spot. C++: f(n);"
 },
 {
  "line": "{c} dcl now",
  "why": "dcl defines your own kind of thing, a class. C++: class Name {"
 },
 {
  "line": "{v} dfd {n}",
  "why": "dfd, inside a class, is a field: something each one of that kind has, with its starting value. C++: int x = n;"
 },
 {
  "line": "{o} mak {c}",
  "why": "mak with a class name makes one thing of that kind. C++: Name thing{};"
 },
 {
  "line": "out prn {o}@{v}",
  "why": "@ reaches a field inside a thing. C++: std::cout << thing.field << std::endl;"
 },
 {
  "line": "{o} {f} now",
  "why": "A thing's name, then the name of its method, runs the method. C++: thing.method();"
 },
 {
  "line": "{c} dcl {k}",
  "why": "A class name in the last spot makes this a child class of that parent. C++: class Child : public Parent {"
 },
 {
  "line": "{c} dmk now",
  "why": "dmk is what runs when a thing of the kind is made. C++: Name::Name() {"
 },
 {
  "line": "now btr now",
  "why": "btr tries the lines moved in under it; a problem jumps to the bch. C++: try {"
 },
 {
  "line": "e bch now",
  "why": "bch catches the problem, straight after the try; e holds what went wrong. C++: } catch (const std::exception& e) {"
 },
 {
  "line": "now etw \"{w} went wrong\"",
  "why": "etw throws a problem of your own, with your words. C++: throw std::runtime_error(\"…\");"
 },
 {
  "line": "{v} seq {n}",
  "why": "seq checks the two are equal; if not, the program stops and says which line. C++: if (!(x == n)) epp::ShouldFail(…);"
 },
 {
  "line": "{v} sgt 0",
  "why": "sgt checks the first is greater; if not, the program stops. C++: if (!(x > 0)) epp::ShouldFail(…);"
 },
 {
  "line": "{sv} get \"{w}? \"",
  "why": "get prints the question, waits for typing and keeps the answer in the name. C++: std::string text; epp::AskOrStop(\"…? \", text);"
 },
 {
  "line": "\"{sv}.txt\" hwr \"{w}\"",
  "why": "hwr writes a whole file, the file name first and the text last. C++: epp::WriteWholeFile(\"….txt\", \"…\");"
 },
 {
  "line": "\"{sv}.txt\" hap \"{w}\"",
  "why": "hap adds the text to the end of a file. C++: epp::AppendToFile(\"….txt\", \"…\");"
 },
 {
  "line": "{sv} is hrd&\"{sv}.txt\"",
  "why": "hrd reads a whole file into a text. C++: epp::ReadWholeFile(std::string(\"….txt\"))"
 },
 {
  "line": "now rwt {n}0",
  "why": "rwt waits, in milliseconds: 1000 is one second. C++: std::this_thread::sleep_for(std::chrono::milliseconds(n));"
 },
 {
  "line": "t mtd {f}&{n}",
  "why": "mtd starts the function running as a thread, with the value after &. C++: std::thread t(f, n);"
 },
 {
  "line": "t rjn now",
  "why": "rjn waits for the thread to finish. C++: t.join();"
 },
 {
  "line": "p mpt {v}",
  "why": "mpt makes a pointer that holds where the box lives. C++: int* p = &x;"
 },
 {
  "line": "{sv} is tre&\"{w}\"&{d}",
  "why": "tre repeats a text a number of times. C++: epp::Repeated(std::string(\"…\"), n)"
 },
 {
  "line": "{v} is tct&{sv}&\"{w}\"",
  "why": "tct counts how many times the piece is in the text. C++: epp::CountOf(text, std::string(\"…\"))"
 },
 {
  "line": "out prn tfa&\"{} has {}\"&{sv}&{v}",
  "why": "tfa fills each {} in the pattern with the next value. C++: epp::Filled(std::string(\"{} has {}\"), a, b)"
 },
 {
  "line": "ok is cea&{arr}&{f}",
  "why": "cea asks if every item passes the function, and gives yes or nay. C++: epp::EachPasses(list, f)"
 },
 {
  "line": "ok is can&{arr}&{f}",
  "why": "can asks if any item passes the function. C++: epp::AnyPasses(list, f)"
 },
 {
  "line": "{arr} is crg&0&{n}&{d}",
  "why": "crg makes a list by counting from the first value up to, but not including, the second, in steps of the third. C++: epp::Counted(0, n, step)"
 },
 {
  "line": "{v} is crl&{arr}&0&{f}",
  "why": "crl rolls a list up into one value: it starts from the middle value and uses the function on each item. C++: epp::RolledUp(list, 0, f)"
 },
 {
  "line": "{arr} lrw {d}",
  "why": "lrw rotates the list: the first items go round to the end. C++: epp::Rotated(list, n);"
 },
 {
  "line": "{v} msv 0",
  "why": "msv makes a name that keeps its value between calls of the function. C++: static int n = 0;"
 },
 {
  "line": "now bdr now",
  "why": "bdr saves its lines to run when the block around it ends. C++: epp::Later epp_later1([&]() {"
 },
 {
  "line": "{v} is nnd&{u}&{d}",
  "why": "nnd gives the bits that are on in both numbers. C++: (x & n)"
 },
 {
  "line": "{v} is nsl&{u}&{d}",
  "why": "nsl shifts the bits to the left, which doubles the number once for each step. C++: (x << n)"
 },
 {
  "line": "{v} mak hug",
  "why": "hug is a whole number of any size, with no limit. C++: epp::Huge x{};"
 },
 {
  "line": "{v} is xha&{sv}",
  "why": "xha gives the text's SHA-256 fingerprint, as a text of 64 letters and digits. C++: epp::Sha256(text)"
 },
 {
  "line": "{sv} is xbe&{sv}",
  "why": "xbe turns a text into base 64. C++: epp::ToBase64(text)"
 },
 {
  "line": "c add {n}",
  "why": "add on a channel sends the value to the thread reading it. C++: c.push(n);"
 }
];

  var themes = [
    { name: "Print & Talk", t: [0, 1, 2, 3, 4] },
    { name: "Names & Kinds", t: [5, 6, 7, 8, 9] },
    { name: "Making Boxes", t: [10, 11, 12, 13, 14, 107] },
    { name: "Changing in Place", t: [15, 16, 17, 18, 19] },
    { name: "Math in One Word", t: [20, 21, 22, 23, 24, 105, 106] },
    { name: "Text", t: [25, 26, 27, 28, 29, 95, 96, 97] },
    { name: "Yes, Nay & Tests", t: [30, 31, 32, 33, 34] },
    { name: "If & Otherwise", t: [35, 36, 37, 38, 39] },
    { name: "Switch", t: [40, 41, 42, 43, 44] },
    { name: "Counting Loops", t: [45, 46, 47, 48, 49] },
    { name: "While & Until", t: [50, 51, 52, 53, 54] },
    { name: "Lists", t: [55, 56, 57, 58, 59] },
    { name: "Changing Lists", t: [60, 61, 56, 59, 58, 102, 100] },
    { name: "Asking a List", t: [62, 63, 64, 65, 57, 98, 99, 101] },
    { name: "Maps & Sets", t: [66, 67, 68, 69, 65] },
    { name: "Functions", t: [70, 71, 72, 73, 74, 103, 104] },
    { name: "Your Own Kinds", t: [75, 76, 77, 78, 79] },
    { name: "Children & Makers", t: [80, 81, 76, 77, 79] },
    { name: "Problems & Checks", t: [82, 83, 84, 85, 86] },
    { name: "Files, Clock & Threads", t: [87, 88, 89, 90, 91, 92, 93, 94, 108, 109, 110] }
  ];
  // English++ banks: no name that's also an English++ word (note, box, push, spin …).
  var FUNCS = ["cheer", "heal", "jump", "dance", "sing", "build", "dash", "shine", "spin", "lift", "launch", "glide", "wave", "hover", "mend", "craft", "boost", "greet", "explore", "charge", "roar", "wiggle", "swim", "bounce", "juggle", "wobble"];
  var TEXTS = ["name", "hero", "title", "word", "song", "city", "team", "pet", "ship", "book", "label", "tag", "poem", "story", "quest", "badge", "motto", "riddle", "charm", "wish"];
  var THINGS = ["gem", "hero", "bot", "pet", "ship", "star", "cube", "orb", "egg", "kite"];
  var KINDS = ["Player", "Robot", "Dragon", "Wizard", "Knight", "Rocket", "Castle", "Potion", "Shield", "Garden"];
  var BASES = ["Comet", "Falcon", "Turtle", "Beacon", "Puzzle", "Sailor", "Keeper", "Pirate", "Monster", "Unicorn"];
  var COLORS = ["red", "blue", "green", "gold", "purple", "white", "black", "pink", "orange", "cyan"];
  function pick(bank, r) { return bank[Math.floor(r() * bank.length)]; }

  /* The extras the English++ Library shows (js/epp-extras.js): the whole frozen Chart for the
     Root Finder (generated from ENGLISHPP_CHART.md), the full lesson for each chapter, and the
     mastery path. Lessons use the Book's own programs and the Studio's own messages, word for word. */
  var chart = {"rules":["A line is exactly three words: who, the root, and what. x is 6. Text in quotes is one word.","There are no control marks. Never { } ( ) , : ; [ ], and no . except inside a number like 2.5.","The lines under a block, indented, are its body. Going back out closes it.","Inside a word, @ reaches in and & gives values. rex@speed is a field, scores@0 a position, geo@area something in a group, and vec@num a kind. add&1&2 calls add with 1 and 2, and 1&2&3 is a list. A call's values run to the end of its word.","now fills a spot when there is nothing to say: now ebk now.","A word is three letters. The first says its family and the next two say which one: i is if and gt is greater than, so igt is if greater than. A pair of letters means one thing, everywhere: wgt is while greater than, lrm removes from a list and hrm from the hard drive.","is is the one short word: x is 6 makes x, and changes it after that.","Definitions can be in any order. The compiler writes the forward declarations and the order C++ needs.","Every line becomes straight C++, one for one. The C++ View shows it. A line that starts with note is a note."],"families":[{"letter":"a","name":"arithmetic","does":"changes a thing in place"},{"letter":"b","name":"block","does":"opens a block that is not a loop or an if"},{"letter":"c","name":"collection","does":"asks about a collection"},{"letter":"d","name":"define","does":"gives a new thing its name"},{"letter":"e","name":"exit","does":"leaves or ends something"},{"letter":"f","name":"for","does":"repeats, counting or walking through"},{"letter":"g","name":"get","does":"reads something in"},{"letter":"h","name":"hard drive","does":"works with files and folders"},{"letter":"i","name":"if","does":"runs the lines under it when the test passes"},{"letter":"k","name":"clock","does":"tells the date and the time"},{"letter":"l","name":"list","does":"changes a collection"},{"letter":"m","name":"make","does":"makes a new variable"},{"letter":"n","name":"number","does":"works out a number"},{"letter":"o","name":"otherwise","does":"tries again after an if"},{"letter":"p","name":"put","does":"writes something out"},{"letter":"r","name":"run","does":"runs threads and other programs"},{"letter":"s","name":"should","does":"checks something, and stops if it is wrong"},{"letter":"t","name":"text","does":"works with text"},{"letter":"u","name":"until","does":"ends a do block when the test passes"},{"letter":"w","name":"while","does":"repeats the lines under it while the test passes"},{"letter":"x","name":"external","does":"reaches C++ and the world outside the program"}],"pairs":[{"pair":"eq","says":"equal","cpp":"=="},{"pair":"ne","says":"not equal","cpp":"!="},{"pair":"lt","says":"less than","cpp":"<"},{"pair":"le","says":"less or equal","cpp":"<="},{"pair":"gt","says":"greater than","cpp":">"},{"pair":"ge","says":"greater or equal","cpp":">="}],"roots":[{"root":"add","fam":"a","says":"add","first":"a thing","third":"a value","ex":"score add 10","cpp":"x += v;   a list: v.push_back(x);","block":false},{"root":"asb","fam":"a","says":"subtract","first":"a thing","third":"a value","ex":"lives asb 1","cpp":"x -= v;","block":false},{"root":"aml","fam":"a","says":"multiply","first":"a thing","third":"a value","ex":"cost aml 2","cpp":"x *= v;","block":false},{"root":"adv","fam":"a","says":"divide","first":"a thing","third":"a value","ex":"cost adv 2","cpp":"x /= v;","block":false},{"root":"amd","fam":"a","says":"remainder","first":"a thing","third":"a value","ex":"n amd 10","cpp":"x %= v;","block":false},{"root":"apw","fam":"a","says":"power","first":"a thing","third":"a value","ex":"x apw 2","cpp":"x = std::pow(x, v);","block":false},{"root":"and","fam":"a","says":"bit and","first":"a thing","third":"a value","ex":"flags and 6","cpp":"x &= v;","block":false},{"root":"aor","fam":"a","says":"bit or","first":"a thing","third":"a value","ex":"flags aor 1","cpp":"x |= v;","block":false},{"root":"axr","fam":"a","says":"bit xor","first":"a thing","third":"a value","ex":"flags axr 3","cpp":"x ^= v;","block":false},{"root":"asl","fam":"a","says":"shift left","first":"a thing","third":"a value","ex":"bits asl 2","cpp":"x <<= v;","block":false},{"root":"asr","fam":"a","says":"shift right","first":"a thing","third":"a value","ex":"bits asr 1","cpp":"x >>= v;","block":false},{"root":"ant","fam":"a","says":"bit not","first":"a thing","third":"a value","ex":"bits ant mask","cpp":"x = ~v;","block":false},{"root":"btr","fam":"b","says":"try","first":"now","third":"now","ex":"now btr now","cpp":"try {","block":true},{"root":"bch","fam":"b","says":"catch","first":"a name, or now","third":"now, or a kind","ex":"e bch now","cpp":"} catch (const std::exception& e) {","block":true},{"root":"bdo","fam":"b","says":"do","first":"now","third":"now","ex":"now bdo now","cpp":"do {","block":true},{"root":"bsw","fam":"b","says":"switch","first":"a value","third":"now","ex":"day bsw now","cpp":"switch (x) {","block":true},{"root":"bcs","fam":"b","says":"case","first":"now","third":"a value, or values with &","ex":"now bcs 1","cpp":"case 1: {","block":true},{"root":"bdf","fam":"b","says":"default","first":"now","third":"now","ex":"now bdf now","cpp":"default: {","block":true},{"root":"blk","fam":"b","says":"lock","first":"a mutex","third":"now","ex":"guard blk now","cpp":"{ std::lock_guard<std::mutex> held(m);","block":true},{"root":"bbl","fam":"b","says":"scope","first":"now","third":"now","ex":"now bbl now","cpp":"{","block":true},{"root":"bdr","fam":"b","says":"when this block is over","first":"now","third":"now","ex":"now bdr now","cpp":"runs its lines when the block around it ends","block":true},{"root":"bts","fam":"b","says":"test","first":"now","third":"a text","ex":"now bts \"adding\"","cpp":"a test the program runs when asked","block":true},{"root":"dfn","fam":"d","says":"function","first":"its name","third":"the kind it gives back, or now","ex":"add_up dfn num","cpp":"int add(...) {","block":true},{"root":"dcx","fam":"d","says":"function for compile time","first":"its name","third":"the kind it gives back, or now","ex":"square dcx num","cpp":"constexpr int f(...) {","block":true},{"root":"dpm","fam":"d","says":"parameter","first":"its name","third":"its kind, or a starting value","ex":"a dpm num","cpp":"int a","block":false},{"root":"dcl","fam":"d","says":"class","first":"its name","third":"now, or its parents with &","ex":"Dog dcl Animal","cpp":"class Dog : public Animal {","block":true},{"root":"dst","fam":"d","says":"struct","first":"its name","third":"now, or its parents with &","ex":"Point dst now","cpp":"struct Point {","block":true},{"root":"dun","fam":"d","says":"union","first":"its name","third":"now","ex":"U dun now","cpp":"union U {","block":true},{"root":"den","fam":"d","says":"enum","first":"its name","third":"its choices with &","ex":"Mood den happy&sad","cpp":"enum class Mood { happy, sad };","block":false},{"root":"dgr","fam":"d","says":"group","first":"its name","third":"now","ex":"geo dgr now","cpp":"namespace geo {","block":true},{"root":"dlm","fam":"d","says":"lambda","first":"its name","third":"the kind it gives back, or now","ex":"twice dlm num","cpp":"auto f = [&](...) -> int {","block":true},{"root":"dlv","fam":"d","says":"lambda with its own copies","first":"its name","third":"the kind it gives back, or now","ex":"tick dlv num","cpp":"auto f = [=](...) mutable -> int {","block":true},{"root":"dtp","fam":"d","says":"type","first":"its name","third":"now","ex":"T dtp now","cpp":"template <typename T>","block":false},{"root":"dal","fam":"d","says":"alias","first":"its name","third":"a kind","ex":"Row dal vec@num","cpp":"using Grid = std::vector<int>;","block":false},{"root":"dfd","fam":"d","says":"field","first":"its name","third":"its kind, or a starting value","ex":"age dfd 3","cpp":"int age = 3;","block":false},{"root":"dbb","fam":"d","says":"field of a few bits","first":"its name","third":"how many bits","ex":"ready dbb 1","cpp":"unsigned int ready : 1 = 0;","block":false},{"root":"dsc","fam":"d","says":"secret field","first":"its name","third":"its kind, or a starting value","ex":"pin dsc num","cpp":"private: int pin{}; public:","block":false},{"root":"dfm","fam":"d","says":"family field","first":"its name","third":"its kind, or a starting value","ex":"x dfm num","cpp":"protected: int x{}; public:","block":false},{"root":"dsh","fam":"d","says":"shared","first":"its name","third":"its kind, or a starting value","ex":"count dsh 0","cpp":"static inline int count = 0;","block":false},{"root":"dmk","fam":"d","says":"make","first":"the class's name","third":"now","ex":"Dog dmk now","cpp":"Dog(...) {","block":true},{"root":"dbs","fam":"d","says":"base","first":"a parent, or now","third":"what it is made with, with &","ex":"now dbs given","cpp":": Animal(given)","block":false},{"root":"dds","fam":"d","says":"when destroyed","first":"the class's name","third":"now","ex":"Dog dds now","cpp":"~Dog() {","block":true},{"root":"dvr","fam":"d","says":"virtual","first":"its name","third":"the kind it gives back, or now","ex":"speak dvr txt","cpp":"virtual int f(...) {","block":true},{"root":"dmb","fam":"d","says":"must be redone","first":"its name","third":"the kind it gives back, or now","ex":"area dmb dec","cpp":"virtual int f(...) = 0;","block":false},{"root":"dov","fam":"d","says":"override","first":"its name","third":"the kind it gives back, or now","ex":"speak dov txt","cpp":"int f(...) override {","block":true},{"root":"dsf","fam":"d","says":"shared function","first":"its name","third":"the kind it gives back, or now","ex":"make dsf num","cpp":"static int f(...) {","block":true},{"root":"dhd","fam":"d","says":"hidden function","first":"its name","third":"the kind it gives back, or now","ex":"think dhd now","cpp":"private: int f(...) {","block":true},{"root":"dfy","fam":"d","says":"family function","first":"its name","third":"the kind it gives back, or now","ex":"grow dfy now","cpp":"protected: int f(...) {","block":true},{"root":"dkn","fam":"d","says":"constant","first":"its name","third":"the kind it gives back, or now","ex":"area dkn dec","cpp":"int f(...) const {","block":true},{"root":"dop","fam":"d","says":"operator","first":"the mark: + - * / == < >","third":"the kind it gives back","ex":"+ dop Spot","cpp":"Spot operator+(...) {","block":true},{"root":"ert","fam":"e","says":"return","first":"the function's name","third":"a value, or now","ex":"add_up ert a+b","cpp":"return v;","block":false},{"root":"ebk","fam":"e","says":"break","first":"now, or a loop's name","third":"now, or a test","ex":"now ebk now","cpp":"break;","block":false},{"root":"enx","fam":"e","says":"next","first":"now, or a loop's name","third":"now, or a test","ex":"i enx x<0","cpp":"continue;","block":false},{"root":"etw","fam":"e","says":"throw","first":"now","third":"a text or a thing, or now","ex":"now etw \"bad\"","cpp":"throw std::runtime_error(\"bad\");","block":false},{"root":"edl","fam":"e","says":"delete","first":"now","third":"a pointer","ex":"now edl p","cpp":"delete p; p = nullptr;","block":false},{"root":"ext","fam":"e","says":"exit","first":"now","third":"a whole number","ex":"now ext 0","cpp":"std::exit(0);","block":false},{"root":"eyd","fam":"e","says":"yield","first":"the function's name","third":"a value","ex":"evens eyd i*2","cpp":"co_yield v;","block":false},{"root":"flt","fam":"f","says":"less than","first":"a counter","third":"a value","ex":"i flt 10","cpp":"for (int i = 0; i < n; ++i) {","block":true},{"root":"fle","fam":"f","says":"less or equal","first":"a counter","third":"a value","ex":"i fle 10","cpp":"for (int i = 0; i <= n; ++i) {","block":true},{"root":"fgt","fam":"f","says":"greater than","first":"a counter you made","third":"a value","ex":"i fgt 0","cpp":"for (; i > n; --i) {","block":true},{"root":"fge","fam":"f","says":"greater or equal","first":"a counter you made","third":"a value","ex":"i fge 0","cpp":"for (; i >= n; --i) {","block":true},{"root":"fne","fam":"f","says":"not equal","first":"a counter","third":"a value","ex":"i fne 10","cpp":"for (int i = 0; i != n; ++i) {","block":true},{"root":"fea","fam":"f","says":"each","first":"a name, or names with &","third":"a collection","ex":"n fea scores","cpp":"for (auto& x : items) {","block":true},{"root":"fpr","fam":"f","says":"parallel","first":"a name","third":"a collection","ex":"n fpr scores","cpp":"std::for_each(std::execution::par, ...) {","block":true},{"root":"get","fam":"g","says":"get","first":"a thing","third":"inp, a file, or a question","ex":"age get \"Age? \"","cpp":"epp::AskOrStop(\"Age? \", x);   (a new name is first made as std::string x;)","block":false},{"root":"gln","fam":"g","says":"lines","first":"a text","third":"inp, a file, or a question","ex":"line gln inp","cpp":"epp::AskOrStop(\"\", x);   (reads the whole line, spaces and all)","block":false},{"root":"hwr","fam":"h","says":"write","first":"a file name","third":"a text","ex":"\"a.txt\" hwr \"hello\"","cpp":"writes the whole file","block":false},{"root":"hap","fam":"h","says":"append","first":"a file name","third":"a text","ex":"\"a.txt\" hap \"more\"","cpp":"adds to the end of the file","block":false},{"root":"hrm","fam":"h","says":"remove","first":"a file name","third":"now","ex":"\"a.txt\" hrm now","cpp":"std::filesystem::remove_all(f);","block":false},{"root":"hmk","fam":"h","says":"make","first":"a folder name","third":"now","ex":"\"out\" hmk now","cpp":"std::filesystem::create_directories(d);","block":false},{"root":"hcp","fam":"h","says":"copy","first":"a file name","third":"a file name","ex":"\"a\" hcp \"b\"","cpp":"std::filesystem::copy_file(a, b, std::filesystem::copy_options::overwrite_existing);","block":false},{"root":"hmv","fam":"h","says":"move","first":"a file name","third":"a file name","ex":"\"a\" hmv \"b\"","cpp":"std::filesystem::rename(a, b);","block":false},{"root":"hby","fam":"h","says":"write bytes","first":"a file name","third":"a list of bytes","ex":"\"a.bin\" hby bytes","cpp":"writes the bytes to the file","block":false},{"root":"ieq","fam":"i","says":"equal","first":"a value","third":"a value","ex":"x ieq 3","cpp":"if (x == y) {","block":true},{"root":"ine","fam":"i","says":"not equal","first":"a value","third":"a value","ex":"x ine 3","cpp":"if (x != y) {","block":true},{"root":"ilt","fam":"i","says":"less than","first":"a value","third":"a value","ex":"x ilt 3","cpp":"if (x < y) {","block":true},{"root":"ile","fam":"i","says":"less or equal","first":"a value","third":"a value","ex":"x ile 3","cpp":"if (x <= y) {","block":true},{"root":"igt","fam":"i","says":"greater than","first":"a value","third":"a value","ex":"x igt 3","cpp":"if (x > y) {","block":true},{"root":"ige","fam":"i","says":"greater or equal","first":"a value","third":"a value","ex":"x ige 3","cpp":"if (x >= y) {","block":true},{"root":"lrm","fam":"l","says":"remove","first":"a collection","third":"a value","ex":"scores lrm 7","cpp":"std::erase(v, x);","block":false},{"root":"ldx","fam":"l","says":"remove position","first":"a collection","third":"a position","ex":"scores ldx 0","cpp":"v.erase(v.begin() + i);","block":false},{"root":"lin","fam":"l","says":"insert","first":"a collection","third":"a position & a value","ex":"scores lin 0&9","cpp":"v.insert(v.begin() + i, x);","block":false},{"root":"lpl","fam":"l","says":"pop last","first":"a collection","third":"now","ex":"scores lpl now","cpp":"v.pop_back();","block":false},{"root":"lpf","fam":"l","says":"pop first","first":"a collection","third":"now","ex":"line lpf now","cpp":"v.pop_front();","block":false},{"root":"lso","fam":"l","says":"sort","first":"a collection","third":"now, or a function","ex":"scores lso now","cpp":"std::sort(v.begin(), v.end());","block":false},{"root":"lrv","fam":"l","says":"reversed","first":"a collection","third":"now","ex":"scores lrv now","cpp":"std::reverse(v.begin(), v.end());","block":false},{"root":"lsu","fam":"l","says":"shuffle","first":"a collection","third":"now","ex":"cards lsu now","cpp":"std::shuffle(...);","block":false},{"root":"lwp","fam":"l","says":"wipe","first":"a collection","third":"now","ex":"scores lwp now","cpp":"v.clear();","block":false},{"root":"lfl","fam":"l","says":"fill","first":"a collection","third":"a value","ex":"grid lfl 0","cpp":"std::fill(v.begin(), v.end(), x);","block":false},{"root":"luq","fam":"l","says":"unique","first":"a collection","third":"now","ex":"names luq now","cpp":"sorts it and removes repeats","block":false},{"root":"lrs","fam":"l","says":"resize","first":"a collection","third":"a whole number","ex":"scores lrs 10","cpp":"v.resize(n);","block":false},{"root":"lss","fam":"l","says":"sort, keeping ties in order","first":"a collection","third":"now, or a function","ex":"people lss by_age","cpp":"std::stable_sort(v.begin(), v.end(), by_age);","block":false},{"root":"lrw","fam":"l","says":"rotated","first":"a collection","third":"how many places","ex":"cards lrw 1","cpp":"the first n go to the end","block":false},{"root":"mak","fam":"m","says":"make","first":"a name","third":"a kind, or a kind & what it is made with","ex":"scores mak vec@num","cpp":"std::vector<int> v{};","block":false},{"root":"mkn","fam":"m","says":"constant","first":"a name","third":"a value","ex":"LIMIT mkn 100","cpp":"const int x = 6;","block":false},{"root":"mgl","fam":"m","says":"global","first":"a name","third":"a value","ex":"score mgl 0","cpp":"int x = 0;   outside every function","block":false},{"root":"mpt","fam":"m","says":"pointer","first":"a name","third":"a thing","ex":"p mpt x","cpp":"int* p = &x;","block":false},{"root":"mrf","fam":"m","says":"reference","first":"a name","third":"a thing","ex":"r mrf x","cpp":"int& r = x;","block":false},{"root":"mlo","fam":"m","says":"look-only reference","first":"a name","third":"a thing","ex":"r mlo x","cpp":"const int& r = x;","block":false},{"root":"mnw","fam":"m","says":"new","first":"a name","third":"a kind, or a kind & what it is made with","ex":"p mnw Dog","cpp":"Dog* p = new Dog();","block":false},{"root":"mwn","fam":"m","says":"owned","first":"a name","third":"a kind, or a kind & what it is made with","ex":"d mwn Dog","cpp":"auto d = std::make_unique<Dog>();","block":false},{"root":"msh","fam":"m","says":"shared","first":"a name","third":"a kind, or a kind & what it is made with","ex":"d msh Dog","cpp":"auto d = std::make_shared<Dog>();","block":false},{"root":"mtd","fam":"m","says":"thread","first":"a name","third":"a function, or a function & its values","ex":"t mtd work&5","cpp":"std::thread t(work, 5);","block":false},{"root":"msy","fam":"m","says":"async","first":"a name","third":"a function, or a function & its values","ex":"t msy work&5","cpp":"auto t = std::async(...);","block":false},{"root":"mfi","fam":"m","says":"file in","first":"a name","third":"a file name","ex":"f mfi \"a.txt\"","cpp":"std::ifstream f(\"a.txt\");","block":false},{"root":"mfo","fam":"m","says":"file out","first":"a name","third":"a file name","ex":"f mfo \"a.txt\"","cpp":"std::ofstream f(\"a.txt\");","block":false},{"root":"mmv","fam":"m","says":"move","first":"a name","third":"a thing","ex":"y mmv x","cpp":"auto y = std::move(x);","block":false},{"root":"msv","fam":"m","says":"kept between calls","first":"a name","third":"a value","ex":"calls msv 0","cpp":"static int x = 0;","block":false},{"root":"mtl","fam":"m","says":"one for each thread","first":"a name","third":"a value","ex":"seen mtl 0","cpp":"thread_local int x = 0;   outside every function","block":false},{"root":"oeq","fam":"o","says":"equal","first":"a value","third":"a value","ex":"x oeq 3","cpp":"} else if (x == y) {","block":true},{"root":"one","fam":"o","says":"not equal","first":"a value","third":"a value","ex":"x one 3","cpp":"} else if (x != y) {","block":true},{"root":"olt","fam":"o","says":"less than","first":"a value","third":"a value","ex":"x olt 3","cpp":"} else if (x < y) {","block":true},{"root":"ole","fam":"o","says":"less or equal","first":"a value","third":"a value","ex":"x ole 3","cpp":"} else if (x <= y) {","block":true},{"root":"ogt","fam":"o","says":"greater than","first":"a value","third":"a value","ex":"x ogt 3","cpp":"} else if (x > y) {","block":true},{"root":"oge","fam":"o","says":"greater or equal","first":"a value","third":"a value","ex":"x oge 3","cpp":"} else if (x >= y) {","block":true},{"root":"oth","fam":"o","says":"the others","first":"now","third":"now","ex":"now oth now","cpp":"} else {","block":true},{"root":"prn","fam":"p","says":"print a line","first":"out, err, or a file","third":"a value","ex":"out prn \"Hello\"","cpp":"std::cout << x << std::endl;","block":false},{"root":"put","fam":"p","says":"put","first":"out, err, or a file","third":"a value","ex":"out put \"Hi \"","cpp":"std::cout << x << std::flush;","block":false},{"root":"rjn","fam":"r","says":"join","first":"a thread","third":"now","ex":"t rjn now","cpp":"t.join();","block":false},{"root":"rdt","fam":"r","says":"detach","first":"a thread","third":"now","ex":"t rdt now","cpp":"t.detach();","block":false},{"root":"rwt","fam":"r","says":"wait","first":"now","third":"milliseconds","ex":"now rwt 100","cpp":"std::this_thread::sleep_for(...);","block":false},{"root":"rcm","fam":"r","says":"command","first":"now","third":"a text","ex":"now rcm \"dir\"","cpp":"epp::RunCommand(c);","block":false},{"root":"rsd","fam":"r","says":"seed","first":"now","third":"a whole number","ex":"now rsd 7","cpp":"epp::SeedRandom(7);","block":false},{"root":"seq","fam":"s","says":"equal","first":"a value","third":"a value","ex":"x seq 3","cpp":"stops unless x == y","block":false},{"root":"sne","fam":"s","says":"not equal","first":"a value","third":"a value","ex":"x sne 3","cpp":"stops unless x != y","block":false},{"root":"slt","fam":"s","says":"less than","first":"a value","third":"a value","ex":"x slt 3","cpp":"stops unless x < y","block":false},{"root":"sle","fam":"s","says":"less or equal","first":"a value","third":"a value","ex":"x sle 3","cpp":"stops unless x <= y","block":false},{"root":"sgt","fam":"s","says":"greater than","first":"a value","third":"a value","ex":"x sgt 3","cpp":"stops unless x > y","block":false},{"root":"sge","fam":"s","says":"greater or equal","first":"a value","third":"a value","ex":"x sge 3","cpp":"stops unless x >= y","block":false},{"root":"ueq","fam":"u","says":"equal","first":"a value","third":"a value","ex":"x ueq 3","cpp":"} while (!(x == y));","block":false},{"root":"une","fam":"u","says":"not equal","first":"a value","third":"a value","ex":"x une 3","cpp":"} while (!(x != y));","block":false},{"root":"ult","fam":"u","says":"less than","first":"a value","third":"a value","ex":"x ult 3","cpp":"} while (!(x < y));","block":false},{"root":"ule","fam":"u","says":"less or equal","first":"a value","third":"a value","ex":"x ule 3","cpp":"} while (!(x <= y));","block":false},{"root":"ugt","fam":"u","says":"greater than","first":"a value","third":"a value","ex":"x ugt 3","cpp":"} while (!(x > y));","block":false},{"root":"uge","fam":"u","says":"greater or equal","first":"a value","third":"a value","ex":"x uge 3","cpp":"} while (!(x >= y));","block":false},{"root":"weq","fam":"w","says":"equal","first":"a value","third":"a value","ex":"x weq 3","cpp":"while (x == y) {","block":true},{"root":"wne","fam":"w","says":"not equal","first":"a value","third":"a value","ex":"x wne 3","cpp":"while (x != y) {","block":true},{"root":"wlt","fam":"w","says":"less than","first":"a value","third":"a value","ex":"x wlt 3","cpp":"while (x < y) {","block":true},{"root":"wle","fam":"w","says":"less or equal","first":"a value","third":"a value","ex":"x wle 3","cpp":"while (x <= y) {","block":true},{"root":"wgt","fam":"w","says":"greater than","first":"a value","third":"a value","ex":"x wgt 3","cpp":"while (x > y) {","block":true},{"root":"wge","fam":"w","says":"greater or equal","first":"a value","third":"a value","ex":"x wge 3","cpp":"while (x >= y) {","block":true},{"root":"wfv","fam":"w","says":"forever","first":"now","third":"now","ex":"now wfv now","cpp":"while (true) {","block":true},{"root":"wln","fam":"w","says":"lines","first":"a text","third":"inp or a file","ex":"line wln f","cpp":"while (std::getline(f, line)) {","block":true},{"root":"xic","fam":"x","says":"include","first":"now","third":"a header, in quotes","ex":"now xic \"raylib.h\"","cpp":"#include \"raylib.h\"","block":false},{"root":"xlb","fam":"x","says":"library","first":"now","third":"a library's name","ex":"now xlb raylib","cpp":"uses and links a library","block":false},{"root":"xim","fam":"x","says":"import","first":"now","third":"an English++ file, in quotes","ex":"now xim \"tools.epp\"","cpp":"brings in the file's definitions","block":false},{"root":"xus","fam":"x","says":"using","first":"now","third":"a namespace","ex":"now xus std","cpp":"using namespace std;","block":false},{"root":"xpp","fam":"x","says":"C++ here","first":"now","third":"C++, in quotes","ex":"now xpp \"int a = 1;\"","cpp":"that line of C++, right here","block":false},{"root":"xgl","fam":"x","says":"global","first":"now","third":"C++, in quotes","ex":"now xgl \"int a = 1;\"","cpp":"that line of C++, outside every function","block":false}],"values":[{"word":"cct","fam":"c","says":"count","ex":"cct&scores","cpp":"static_cast<int>({0}.size())"},{"word":"csm","fam":"c","says":"sum","ex":"csm&scores","cpp":"std::accumulate({0}.begin(), {0}.end(), {E0}{})"},{"word":"cpd","fam":"c","says":"product","ex":"cpd&scores","cpp":"std::accumulate({0}.begin(), {0}.end(), static_cast<{E0}>(1), std::multiplies<{E0}>())"},{"word":"cmx","fam":"c","says":"the biggest","ex":"cmx&scores","cpp":"*std::max_element({0}.begin(), {0}.end())"},{"word":"cmn","fam":"c","says":"the smallest","ex":"cmn&scores","cpp":"*std::min_element({0}.begin(), {0}.end())"},{"word":"cav","fam":"c","says":"average","ex":"cav&scores","cpp":"epp::Average({0})"},{"word":"cme","fam":"c","says":"median","ex":"cme&scores","cpp":"epp::Median({0})"},{"word":"cde","fam":"c","says":"standard deviation","ex":"cde&scores","cpp":"epp::StandardDeviation({0})"},{"word":"cps","fam":"c","says":"position of","ex":"cps&scores&7","cpp":"epp::IndexOf({0}, {1})"},{"word":"chs","fam":"c","says":"has","ex":"chs&scores&7","cpp":"epp::Has({0}, {1})"},{"word":"chm","fam":"c","says":"how many of","ex":"chm&scores&7","cpp":"static_cast<int>(std::count({0}.begin(), {0}.end(), {1}))"},{"word":"cfr","fam":"c","says":"the first","ex":"cfr&scores","cpp":"{0}.front()"},{"word":"cla","fam":"c","says":"the last","ex":"cla&scores","cpp":"{0}.back()"},{"word":"cky","fam":"c","says":"the keys of","ex":"cky&ages","cpp":"epp::KeysOf({0})"},{"word":"cvl","fam":"c","says":"the values of","ex":"cvl&ages","cpp":"epp::ValuesOf({0})"},{"word":"cso","fam":"c","says":"sort","ex":"cso&scores","cpp":"epp::SortedCopy({0})"},{"word":"crv","fam":"c","says":"reversed","ex":"crv&scores","cpp":"epp::Reversed({0})"},{"word":"cft","fam":"c","says":"filtered by a function","ex":"cft&scores&big","cpp":"epp::KeepIf({0}, {1})"},{"word":"cmp","fam":"c","says":"each one through a function","ex":"cmp&scores&twice","cpp":"epp::Transformed({0}, {1})"},{"word":"ctx","fam":"c","says":"joined into a text","ex":"ctx&names&\", \"","cpp":"epp::Join({0}, {1})"},{"word":"cra","fam":"c","says":"random","ex":"cra&cards","cpp":"epp::RandomItem({0})"},{"word":"cea","fam":"c","says":"each","ex":"cea&scores&big","cpp":"epp::EachPasses({0}, {1})"},{"word":"can","fam":"c","says":"any passes","ex":"can&scores&big","cpp":"epp::AnyPasses({0}, {1})"},{"word":"cnn","fam":"c","says":"none passes","ex":"cnn&scores&big","cpp":"epp::NonePasses({0}, {1})"},{"word":"crl","fam":"c","says":"rolled up by a function","ex":"crl&scores&0&plus","cpp":"epp::RolledUp({0}, {1}, {2})"},{"word":"czp","fam":"c","says":"zipped","ex":"czp&names&ages","cpp":"epp::Zipped({0}, {1})"},{"word":"cnu","fam":"c","says":"numbered","ex":"cnu&names","cpp":"epp::Numbered({0})"},{"word":"cun","fam":"c","says":"union","ex":"cun&a&b","cpp":"epp::InEither({0}, {1})"},{"word":"cbt","fam":"c","says":"in both","ex":"cbt&a&b","cpp":"epp::InBoth({0}, {1})"},{"word":"cot","fam":"c","says":"only in the first","ex":"cot&a&b","cpp":"epp::OnlyInFirst({0}, {1})"},{"word":"ccu","fam":"c","says":"part of","ex":"ccu&scores&1&2","cpp":"epp::PartOf({0}, {1}, {2})"},{"word":"cbf","fam":"c","says":"found by halves","ex":"cbf&sorted&7","cpp":"std::binary_search({0}.begin(), {0}.end(), {1})"},{"word":"cpb","fam":"c","says":"position by halves","ex":"cpb&sorted&7","cpp":"static_cast<int>(std::lower_bound({0}.begin(), {0}.end(), {1}) - {0}.begin())"},{"word":"cgr","fam":"c","says":"group","ex":"cgr&words&first_letter","cpp":"epp::GroupedBy<{R}>({0}, {1})"},{"word":"cjn","fam":"c","says":"join","ex":"cjn&lists","cpp":"epp::JoinedUp({0})"},{"word":"crg","fam":"c","says":"counted","ex":"crg&0&10&2","cpp":"epp::Counted({0}, {1}, {2})"},{"word":"hrd","fam":"h","says":"read the whole file","ex":"hrd&\"a.txt\"","cpp":"epp::ReadWholeFile({0})"},{"word":"hln","fam":"h","says":"lines","ex":"hln&\"a.txt\"","cpp":"epp::ReadLines({0})"},{"word":"hex","fam":"h","says":"exists","ex":"hex&\"a.txt\"","cpp":"std::filesystem::exists({0})"},{"word":"hsz","fam":"h","says":"size","ex":"hsz&\"a.txt\"","cpp":"static_cast<long long>(std::filesystem::file_size({0}))"},{"word":"hls","fam":"h","says":"the files in the folder","ex":"hls&\".\"","cpp":"epp::ListFolder({0})"},{"word":"hrb","fam":"h","says":"read bytes","ex":"hrb&\"a.bin\"","cpp":"epp::ReadBytes({0})"},{"word":"iff","fam":"i","says":"if, as a value","ex":"iff&a>b&a&b","cpp":"({0} ? {1} : {2})"},{"word":"kel","fam":"k","says":"elapsed seconds","ex":"kel","cpp":"epp::SecondsSinceStart()"},{"word":"kms","fam":"k","says":"milliseconds since the start","ex":"kms","cpp":"epp::MillisecondsSinceStart()"},{"word":"kda","fam":"k","says":"today's date","ex":"kda","cpp":"epp::DateTodayText()"},{"word":"ktm","fam":"k","says":"the time now","ex":"ktm","cpp":"epp::TimeNowText()"},{"word":"kyr","fam":"k","says":"the year","ex":"kyr","cpp":"epp::CurrentYear()"},{"word":"kmo","fam":"k","says":"the month","ex":"kmo","cpp":"epp::CurrentMonth()"},{"word":"kdy","fam":"k","says":"the day of the month","ex":"kdy","cpp":"epp::CurrentDayOfMonth()"},{"word":"khr","fam":"k","says":"the hour","ex":"khr","cpp":"epp::CurrentHour()"},{"word":"kmi","fam":"k","says":"the minute","ex":"kmi","cpp":"epp::CurrentMinute()"},{"word":"kse","fam":"k","says":"the second","ex":"kse","cpp":"epp::CurrentSecond()"},{"word":"kwk","fam":"k","says":"the day of the week","ex":"kwk","cpp":"epp::DayOfWeekText()"},{"word":"kns","fam":"k","says":"nanoseconds since the start","ex":"kns","cpp":"epp::NanosecondsSinceStart()"},{"word":"kfa","fam":"k","says":"filled in","ex":"kfa&\"%Y-%m-%d\"","cpp":"epp::TimeFilled({0})"},{"word":"nab","fam":"n","says":"absolute value","ex":"nab&x","cpp":"std::abs({0})"},{"word":"nsq","fam":"n","says":"square root","ex":"nsq&16","cpp":"std::sqrt({0})"},{"word":"ncr","fam":"n","says":"cube root","ex":"ncr&27","cpp":"std::cbrt({0})"},{"word":"nro","fam":"n","says":"rounded","ex":"nro&2.5","cpp":"std::round({0})"},{"word":"ndn","fam":"n","says":"round down","ex":"ndn&2.5","cpp":"std::floor({0})"},{"word":"nup","fam":"n","says":"round up","ex":"nup&2.5","cpp":"std::ceil({0})"},{"word":"nwh","fam":"n","says":"whole part","ex":"nwh&2.5","cpp":"std::trunc({0})"},{"word":"npw","fam":"n","says":"power","ex":"npw&2&10","cpp":"std::pow({0}, {1})"},{"word":"nmx","fam":"n","says":"the biggest","ex":"nmx&a&b","cpp":"std::max<{R}>({0}, {1})"},{"word":"nmn","fam":"n","says":"the smallest","ex":"nmn&a&b","cpp":"std::min<{R}>({0}, {1})"},{"word":"nkb","fam":"n","says":"kept between","ex":"nkb&x&0&10","cpp":"std::clamp<{R}>({0}, {1}, {2})"},{"word":"nsn","fam":"n","says":"sine","ex":"nsn&x","cpp":"std::sin({0})"},{"word":"nco","fam":"n","says":"cosine","ex":"nco&x","cpp":"std::cos({0})"},{"word":"ntn","fam":"n","says":"tangent","ex":"ntn&x","cpp":"std::tan({0})"},{"word":"nas","fam":"n","says":"arc sine","ex":"nas&x","cpp":"std::asin({0})"},{"word":"nac","fam":"n","says":"arc cosine","ex":"nac&x","cpp":"std::acos({0})"},{"word":"nat","fam":"n","says":"arc tangent","ex":"nat&x","cpp":"std::atan({0})"},{"word":"nlg","fam":"n","says":"natural log","ex":"nlg&x","cpp":"std::log({0})"},{"word":"nlx","fam":"n","says":"log base ten","ex":"nlx&100","cpp":"std::log10({0})"},{"word":"nep","fam":"n","says":"e to the power","ex":"nep&1","cpp":"std::exp({0})"},{"word":"nhy","fam":"n","says":"hypotenuse","ex":"nhy&3&4","cpp":"std::hypot({0}, {1})"},{"word":"ngd","fam":"n","says":"greatest common divisor","ex":"ngd&12&18","cpp":"std::gcd({0}, {1})"},{"word":"nmu","fam":"n","says":"least common multiple","ex":"nmu&4&6","cpp":"std::lcm({0}, {1})"},{"word":"nra","fam":"n","says":"random","ex":"nra&1&6","cpp":"epp::RandomNumber({0}, {1})"},{"word":"nrz","fam":"n","says":"random decimal","ex":"nrz&0&1","cpp":"epp::RandomDecimal({0}, {1})"},{"word":"nfc","fam":"n","says":"factorial","ex":"nfc&5","cpp":"epp::Factorial({0})"},{"word":"npe","fam":"n","says":"is prime","ex":"npe&7","cpp":"epp::IsPrime({0})"},{"word":"npi","fam":"n","says":"pi","ex":"npi","cpp":"std::numbers::pi"},{"word":"nhi","fam":"n","says":"highest whole number","ex":"nhi","cpp":"std::numeric_limits<int>::max()"},{"word":"nlw","fam":"n","says":"lowest whole number","ex":"nlw","cpp":"std::numeric_limits<int>::lowest()"},{"word":"nnd","fam":"n","says":"bit and","ex":"nnd&a&b","cpp":"({0} & {1})"},{"word":"nor","fam":"n","says":"bit or","ex":"nor&a&b","cpp":"({0} | {1})"},{"word":"nxr","fam":"n","says":"bit xor","ex":"nxr&a&b","cpp":"({0} ^ {1})"},{"word":"nsl","fam":"n","says":"shift left","ex":"nsl&a&2","cpp":"({0} << {1})"},{"word":"nsr","fam":"n","says":"shift right","ex":"nsr&a&2","cpp":"({0} >> {1})"},{"word":"nnt","fam":"n","says":"bit not","ex":"nnt&a","cpp":"(~({0}))"},{"word":"nsz","fam":"n","says":"size","ex":"nsz&x","cpp":"static_cast<int>(sizeof({0}))"},{"word":"tsz","fam":"t","says":"size","ex":"tsz&name","cpp":"static_cast<int>({0}.size())"},{"word":"tuc","fam":"t","says":"uppercase","ex":"tuc&name","cpp":"epp::ToUpper({0})"},{"word":"tlc","fam":"t","says":"lowercase","ex":"tlc&name","cpp":"epp::ToLower({0})"},{"word":"tti","fam":"t","says":"trimmed","ex":"tti&name","cpp":"epp::Trim({0})"},{"word":"trv","fam":"t","says":"reversed","ex":"trv&name","cpp":"epp::Reversed({0})"},{"word":"tps","fam":"t","says":"position of","ex":"tps&name&\"a\"","cpp":"epp::FindPosition({0}, {1})"},{"word":"trp","fam":"t","says":"replaced","ex":"trp&s&\"a\"&\"b\"","cpp":"epp::ReplaceAll({0}, {1}, {2})"},{"word":"tcu","fam":"t","says":"part of","ex":"tcu&s&0&3","cpp":"{0}.substr({1}, {2})"},{"word":"tsp","fam":"t","says":"split","ex":"tsp&s&\",\"","cpp":"epp::Split({0}, {1})"},{"word":"twd","fam":"t","says":"words","ex":"twd&s","cpp":"epp::SplitWords({0})"},{"word":"tln","fam":"t","says":"lines","ex":"tln&s","cpp":"epp::SplitLines({0})"},{"word":"ths","fam":"t","says":"has","ex":"ths&s&\"a\"","cpp":"({0}.find({1}) != std::string::npos)"},{"word":"tbg","fam":"t","says":"begins with","ex":"tbg&s&\"a\"","cpp":"{0}.starts_with({1})"},{"word":"ted","fam":"t","says":"ends with","ex":"ted&s&\"a\"","cpp":"{0}.ends_with({1})"},{"word":"tnm","fam":"t","says":"the number in","ex":"tnm&\"42\"","cpp":"std::stoi({0})"},{"word":"tdc","fam":"t","says":"the decimal in","ex":"tdc&\"2.5\"","cpp":"std::stod({0})"},{"word":"tfx","fam":"t","says":"with decimal places","ex":"tfx&x&2","cpp":"epp::WithDecimalPlaces({0}, {1})"},{"word":"tpa","fam":"t","says":"padded","ex":"tpa&s&10","cpp":"epp::PaddedTo({0}, {1})"},{"word":"ttc","fam":"t","says":"title case","ex":"ttc&s","cpp":"epp::TitleCase({0})"},{"word":"tmt","fam":"t","says":"matches pattern","ex":"tmt&s&\"a+\"","cpp":"epp::MatchesPattern({0}, {1})"},{"word":"tma","fam":"t","says":"all matches","ex":"tma&s&\"a+\"","cpp":"epp::PatternMatches({0}, {1})"},{"word":"trx","fam":"t","says":"pattern replaced","ex":"trx&s&\"a+\"&\"b\"","cpp":"epp::ReplacePattern({0}, {1}, {2})"},{"word":"tre","fam":"t","says":"repeated","ex":"tre&\"ab\"&3","cpp":"epp::Repeated({0}, {1})"},{"word":"tct","fam":"t","says":"count","ex":"tct&s&\"a\"","cpp":"epp::CountOf({0}, {1})"},{"word":"tdg","fam":"t","says":"is a digit","ex":"tdg&c","cpp":"epp::LetterIsDigit({0})"},{"word":"tlr","fam":"t","says":"is a letter","ex":"tlr&c","cpp":"epp::LetterIsLetter({0})"},{"word":"tws","fam":"t","says":"is white space","ex":"tws&c","cpp":"epp::LetterIsSpace({0})"},{"word":"tfa","fam":"t","says":"filled in","ex":"tfa&\"{} of {}\"&1&2","cpp":"epp::Filled({0})"},{"word":"ttp","fam":"t","says":"type","ex":"ttp&x","cpp":"std::string(\"num\")   (the kind's name, worked out when it compiles)"},{"word":"tjs","fam":"t","says":"read as JSON","ex":"tjs&text","cpp":"epp::Json::Parse({0})"},{"word":"xag","fam":"x","says":"words given to the program","ex":"xag","cpp":"epp::ProgramArguments()"},{"word":"xev","fam":"x","says":"an environment value","ex":"xev&\"PATH\"","cpp":"epp::EnvironmentValue({0})"},{"word":"xcm","fam":"x","says":"command","ex":"xcm&\"dir\"","cpp":"epp::CommandOutput({0})"},{"word":"xcd","fam":"x","says":"a command's exit code","ex":"xcd&\"dir\"","cpp":"epp::CommandExitCode({0})"},{"word":"xwb","fam":"x","says":"a web page's text","ex":"xwb&\"http://example.com\"","cpp":"epp::WebPageText({0})"},{"word":"xpo","fam":"x","says":"a web page's answer to a text","ex":"xpo&\"http://example.com\"&\"hello\"","cpp":"epp::WebPost({0}, {1})"},{"word":"xha","fam":"x","says":"SHA-256 hash","ex":"xha&\"abc\"","cpp":"epp::Sha256({0})"},{"word":"xbe","fam":"x","says":"as base 64","ex":"xbe&\"abc\"","cpp":"epp::ToBase64({0})"},{"word":"xbd","fam":"x","says":"from base 64","ex":"xbd&\"YWJj\"","cpp":"epp::FromBase64({0})"}],"kinds":[{"kind":"num","what":"a whole number","cpp":"int"},{"kind":"big","what":"a big whole number","cpp":"long long"},{"kind":"sml","what":"a small whole number","cpp":"short"},{"kind":"pos","what":"a positive whole number","cpp":"unsigned int"},{"kind":"byt","what":"a byte","cpp":"unsigned char"},{"kind":"pbg","what":"a big positive whole number","cpp":"unsigned long long"},{"kind":"hug","what":"a whole number of any size","cpp":"epp::Huge"},{"kind":"dec","what":"a decimal","cpp":"double"},{"kind":"flo","what":"a small decimal","cpp":"float"},{"kind":"cpx","what":"a complex number","cpp":"std::complex<double>"},{"kind":"txt","what":"a text","cpp":"std::string"},{"kind":"ltr","what":"a letter","cpp":"char"},{"kind":"yno","what":"a yes or no","cpp":"bool"},{"kind":"any","what":"any kind: C++ works it out","cpp":"auto"},{"kind":"vec","what":"a vector","cpp":"std::vector"},{"kind":"lst","what":"a linked list","cpp":"std::list"},{"kind":"dqu","what":"a deque","cpp":"std::deque"},{"kind":"arr","what":"an array: arr@num@5","cpp":"std::array"},{"kind":"stk","what":"a stack","cpp":"std::stack"},{"kind":"que","what":"a queue","cpp":"std::queue"},{"kind":"hep","what":"a priority queue","cpp":"std::priority_queue"},{"kind":"mhp","what":"a priority queue with the smallest on top","cpp":"epp::LowHeap"},{"kind":"map","what":"a map: map@txt@num","cpp":"std::map"},{"kind":"hsh","what":"a hash map","cpp":"std::unordered_map"},{"kind":"set","what":"a set","cpp":"std::set"},{"kind":"bag","what":"a hash set","cpp":"std::unordered_set"},{"kind":"par","what":"a pair","cpp":"std::pair"},{"kind":"tup","what":"a tuple","cpp":"std::tuple"},{"kind":"opt","what":"a maybe-value","cpp":"std::optional"},{"kind":"alt","what":"one of several kinds","cpp":"std::variant"},{"kind":"own","what":"an owned pointer","cpp":"std::unique_ptr"},{"kind":"shr","what":"a shared pointer","cpp":"std::shared_ptr"},{"kind":"ptr","what":"a pointer","cpp":"*"},{"kind":"ref","what":"a reference","cpp":"&"},{"kind":"see","what":"a look-only reference","cpp":"const &"},{"kind":"tkn","what":"a thing handed over to keep","cpp":"&&"},{"kind":"fun","what":"a function: fun@num@txt gives a num and takes a txt","cpp":"std::function"},{"kind":"mtx","what":"a mutex","cpp":"std::mutex"},{"kind":"atm","what":"an atomic","cpp":"std::atomic"},{"kind":"thd","what":"a thread","cpp":"std::thread"},{"kind":"fut","what":"an async result","cpp":"std::future"},{"kind":"gnr","what":"values worked out one at a time","cpp":"epp::Generator"},{"kind":"chn","what":"a channel between threads","cpp":"epp::Channel"},{"kind":"cnd","what":"a condition threads wait on","cpp":"std::condition_variable_any"},{"kind":"ifs","what":"a file to read","cpp":"std::ifstream"},{"kind":"ofs","what":"a file to write","cpp":"std::ofstream"},{"kind":"jsn","what":"a JSON value","cpp":"epp::Json"},{"kind":"sck","what":"a network connection","cpp":"epp::Socket"},{"kind":"srv","what":"a network server","cpp":"epp::Server"}],"special":[{"word":"now","what":"fills a spot when there is nothing to say","cpp":""},{"word":"nil","what":"nothing: a pointer to nothing, or a maybe-value with no value","cpp":"nullptr"},{"word":"yes","what":"true","cpp":"true"},{"word":"nay","what":"false","cpp":"false"},{"word":"out","what":"the screen","cpp":"std::cout"},{"word":"err","what":"the screen, for problems","cpp":"std::cerr"},{"word":"inp","what":"the keyboard","cpp":"std::cin"},{"word":"slf","what":"the thing this method is working on","cpp":"this"}],"is":"x is 6 becomes int x = 6;, and after that x = 6;"};
  var lessons = [
 {
  "num": 2,
  "title": "Hello!",
  "idea": "A program is a to-do list the computer works through from the top down. In English++ each item on that list is one line of exactly three words. Learn that shape and you can read any line in the language.",
  "sections": [
   {
    "h": "A whole program in three words",
    "text": [
     "This single line is a complete program.",
     "out is the screen, prn means print a line, and the text in quotes is what shows up.",
     "Quoted text counts as one word, however many spaces sit inside it."
    ],
    "code": "out prn \"Hello, V!\"",
    "out": "Hello, V!"
   },
   {
    "h": "Who, what happens, what with",
    "text": [
     "Each line fills three spots: the thing it is about, the action, and the value it uses.",
     "Here three lines run in order: x starts at 6, gets 1 more, then gets printed."
    ],
    "code": "x is 6\nx add 1\nout prn x",
    "out": "7"
   },
   {
    "h": "The middle word is a root",
    "text": [
     "The action word in the middle is called a root, and most roots are three letters.",
     "The first letter names a family and the last two pick one member, so igt is i for if plus gt for greater than.",
     "The idea comes from Hebrew, where words grow from three-letter roots."
    ]
   },
   {
    "h": "Every line becomes C++",
    "text": [
     "When you run a program, each English++ line turns into a line of real C++.",
     "x is 6 becomes int x = 6; and out prn x becomes a std::cout line.",
     "You never type brackets, semicolons or commas, and the Studio can show you the C++ side by side if you want to see it."
    ]
   }
  ],
  "lines": [
   {
    "line": "out prn \"Hello, V!\"",
    "say": "Show Hello, V! on the screen as its own line."
   },
   {
    "line": "x is 6",
    "say": "Make a name x that holds the number 6."
   },
   {
    "line": "x add 1",
    "say": "Put 1 more into x."
   },
   {
    "line": "out prn x",
    "say": "Show whatever x holds right now."
   },
   {
    "line": "x igt 3",
    "say": "Only if x is bigger than 3, do the lines tucked under this one."
   }
  ],
  "mistakes": [],
  "practice": [
   {
    "q": "Read this line aloud: out prn \"I can read this!\" What appears on the screen?",
    "answer": "It says: print a line on the screen, and the line is the quoted text. So the screen shows I can read this!"
   },
   {
    "q": "Which word in x add 1 is the root, and what does it do?",
    "answer": "add, the middle word. It puts the value on the right into the name on the left."
   },
   {
    "q": "Write a program that sets x to 6, adds 1, and prints it.",
    "answer": "Three lines, three small jobs, run top to bottom.",
    "answer_code": "x is 6\nx add 1\nout prn x",
    "answer_out": "7"
   }
  ],
  "recap": [
   "A program is a list of steps run from top to bottom.",
   "Every line has exactly three words: who, root, what.",
   "Quoted text is one word, spaces and all.",
   "The root's first letter tells you its family, like i for if.",
   "Every line you write becomes real C++."
  ]
 },
 {
  "num": 3,
  "title": "Your First Program",
  "idea": "This chapter takes you from an empty Studio to a running program in about a minute. You make a project, press F5, and read the result in the Output panel. You also learn notes, saving, and how to build an .exe you can hand to a friend.",
  "sections": [
   {
    "h": "The program the Studio writes for you",
    "text": [
     "Open the Studio, choose New Project, pick Console App, keep the Form on English++, give it a name and press Create.",
     "The Studio fills main.epp with this starter. The first line is a note for people; the second prints a greeting."
    ],
    "code": "note Hello V: your first English++ program. Press Run (F5).\nout prn \"Hello, V!\""
   },
   {
    "h": "Run it with F5",
    "text": [
     "Press F5 or the Run button. The Output panel at the bottom shows Hello, V!",
     "Behind the scenes your lines became C++, and that C++ became a program your computer can run."
    ]
   },
   {
    "h": "More lines, in order",
    "text": [
     "You can add as many lines as you want. They run one after another, top first."
    ],
    "code": "out prn \"One\"\nout prn \"Two\"\nout prn \"Three\"",
    "out": "One\nTwo\nThree"
   },
   {
    "h": "Notes are for people",
    "text": [
     "Start a line with note and the computer passes over it.",
     "Notes can run as long as you like, because they are not instructions. Ctrl+/ flips a line into a note and back, which is a quick way to switch a line off."
    ],
    "code": "note This program counts to two.\nout prn 1\nnote Now the second one.\nout prn 2",
    "out": "1\n2"
   },
   {
    "h": "Save, and build an .exe",
    "text": [
     "Ctrl+S saves, and the Studio also saves every time you run.",
     "Ctrl+Shift+B builds an .exe into the project's bin folder. Share the whole bin folder and your friend can run it without the Studio."
    ]
   }
  ],
  "lines": [
   {
    "line": "out prn \"Hello, V!\"",
    "say": "Print the greeting as one line in the Output panel."
   },
   {
    "line": "out prn \"One\"",
    "say": "Print the word One."
   },
   {
    "line": "out prn 1",
    "say": "Print the number 1."
   },
   {
    "line": "out prn 2",
    "say": "Print the number 2, after whatever came before it."
   }
  ],
  "mistakes": [],
  "practice": [
   {
    "q": "Change the greeting so it says hello to you, then press F5. What happens?",
    "answer": "Swap the text inside the quotes, for example \"Hello, Sam!\". After F5 the Output panel shows your new text."
   },
   {
    "q": "Reorder the three lines of the One, Two, Three program and run it. What changes?",
    "answer": "The output follows the new order, because lines always run from the top down.",
    "answer_code": "out prn \"Three\"\nout prn \"Two\"\nout prn \"One\""
   },
   {
    "q": "How do you stop a line from running without deleting it?",
    "answer": "Make it a note. Press Ctrl+/ on the line, or type note at its start. Press Ctrl+/ again to bring it back."
   }
  ],
  "watch_out": [
   "When you share an .exe, send the whole bin folder, not just the one file, so everything it needs goes along."
  ],
  "recap": [
   "Make a project: New Project, Console App, English++, Create.",
   "F5 runs your program; results appear in the Output panel.",
   "Lines run in order from the top.",
   "note lines are skipped; Ctrl+/ toggles them.",
   "Ctrl+S saves; Ctrl+Shift+B builds an .exe in bin."
  ]
 },
 {
  "num": 4,
  "title": "The Three Words",
  "idea": "Every line has three spots, and this chapter shows what may sit in each one. You learn the filler word now, how indenting makes a block, and the two marks @ and & that work inside a word. With these you can read the shape of any English++ line.",
  "sections": [
   {
    "h": "One word means no spaces",
    "text": [
     "Spaces are what split a line into its three words.",
     "So math is written tight, with no spaces: a+b is a single word, and c is a+b stays three words."
    ],
    "code": "a is 2\nb is 3\nc is a+b\nout prn c",
    "out": "5"
   },
   {
    "h": "now fills an empty spot",
    "text": [
     "When a spot has nothing to say, write now there.",
     "wfv means loop forever, so it needs no who and no what. The loop below adds 1 each time and stops when n reaches 3."
    ],
    "code": "n is 0\nnow wfv now\n  n add 1\n  now ebk n==3\nout prn n",
    "out": "3"
   },
   {
    "h": "Indenting makes a block",
    "text": [
     "Some roots open a block. The lines pushed in under them belong to them.",
     "The first line that comes back out is no longer in the block, so done prints either way."
    ],
    "code": "x is 6\nx igt 3\n  out prn \"big\"\n  out prn \"wow\"\nout prn \"done\"",
    "out": "big\nwow\ndone"
   },
   {
    "h": "@ reaches in, & hands values over",
    "text": [
     "Read @ as of or at: scores@0 is the item at position 0.",
     "Read & as with or and: 90&72&85 is three values, and nsq&16 runs the square root with 16."
    ],
    "code": "scores is 90&72&85\nout prn scores@0\nout prn nsq&16",
    "out": "90\n4"
   }
  ],
  "lines": [
   {
    "line": "c is a+b",
    "say": "c becomes a plus b; the math is one word because it has no spaces."
   },
   {
    "line": "now wfv now",
    "say": "Repeat the lines under this one forever; both outer spots are empty, so they say now."
   },
   {
    "line": "now ebk n==3",
    "say": "Leave the loop once n equals 3."
   },
   {
    "line": "x igt 3",
    "say": "If x is greater than 3, run the indented lines below."
   },
   {
    "line": "scores is 90&72&85",
    "say": "scores holds three values: 90, 72 and 85."
   },
   {
    "line": "out prn scores@0",
    "say": "Print the item at position 0 of scores."
   },
   {
    "line": "out prn nsq&16",
    "say": "Print the square root of 16."
   }
  ],
  "mistakes": [
   {
    "code": "x is 6 7",
    "says": "Line 1: This line has 4 words. Every line has exactly 3: who, the root, and what. Text with spaces goes in quotes, and & joins values into one word: add&1&2.",
    "fix": "Keep only one value in the last spot, such as x is 6.",
    "fix_code": "x is 6\nout prn x",
    "fix_out": "6"
   },
   {
    "code": "out prn",
    "says": "Line 1: This line has 2 words. Every line has exactly 3: who, the root, and what. If there is nothing to say in a spot, fill it with now, like now ebk now.",
    "fix": "Give prn something to print in the third spot, for example out prn \"hi\"."
   },
   {
    "code": "x is 6;",
    "says": "Line 1: English++ has no semicolons. A line ends where it ends.",
    "fix": "Delete the semicolon; the end of the line is the end of the step."
   },
   {
    "code": "out prn(x)",
    "says": "Line 1: English++ has no round brackets. Make a step for the part inside: t is a+b, then x is t*c. To call something, use &: add&1&2.",
    "fix": "Drop the brackets and put x in its own spot with a space: out prn x."
   }
  ],
  "practice": [
   {
    "q": "Make a name pets holding 3, add 2 to it, and print it. It should show 5.",
    "answer": "One line to make it, one to add, one to print.",
    "answer_code": "pets is 3\npets add 2\nout prn pets",
    "answer_out": "5"
   },
   {
    "q": "How many words does c is a + b have, and how do you fix it?",
    "answer": "Five, because the spaces around + split it up. Write the math tight: c is a+b."
   },
   {
    "q": "In the block program, why does done print even though it sits after the if?",
    "answer": "It is not indented, so it is outside the block and runs no matter what the test said."
   },
   {
    "q": "What does scores@0 mean, and what does nsq&16 mean?",
    "answer": "scores@0 is the first item in scores (position 0). nsq&16 hands 16 to the square root, giving 4."
   }
  ],
  "watch_out": [
   "Spaces around math marks break a line into too many words. Keep a+b together."
  ],
  "recap": [
   "Name the three spots: who, root, what.",
   "Write math and lists without spaces so they stay one word.",
   "Fill an empty spot with now.",
   "Use two-space indents to put lines inside a block.",
   "Use @ to reach in and & to pass values."
  ]
 },
 {
  "num": 5,
  "title": "How to Read a Root",
  "idea": "A root's first letter names its family and its last two letters name the job. A job pair keeps its meaning in every family, so you can often read a root you have never met. This short chapter turns a long word list into a small set of patterns.",
  "sections": [
   {
    "h": "First letter: the family",
    "text": [
     "There are 21 families, one per letter, with no j, q, v, y or z.",
     "a changes a thing in place, i runs lines if a test passes, l changes a list, t works with text, w repeats while a test holds, and so on. add is in the a family, which is why it changes a number."
    ]
   },
   {
    "h": "Last two letters: the job",
    "text": [
     "A pair means one thing wherever it shows up: so is sort, rv is reversed, rm is remove, mx is the biggest.",
     "So lso sorts a list in place, and cso hands back a sorted copy. The Studio's own tests hold every root to this rule.",
     "Only about a third of roots share a pair with another root; for the rest, the letters are a memory hint."
    ]
   },
   {
    "h": "Six pairs that compare",
    "text": [
     "eq, ne, lt, le, gt and ge mean equal, not equal, less, less-or-equal, greater, greater-or-equal.",
     "Put them after i (if), o (otherwise if), w (while), u (until), s (should) or f (for) and you get dozens of words at once: igt, ogt, wgt, ugt, sgt, fgt."
    ]
   },
   {
    "h": "The one short exception",
    "text": [
     "is has two letters instead of three. It is used so often that it was kept short.",
     "Words for the first and last spots follow the same family idea too: nsq&16 is a number job (square root), tsz&name is a text job (size).",
     "A word that is not in the Chart at all is a name you made, or a C++ function from somewhere else."
    ]
   },
   {
    "h": "A few roots go a long way",
    "text": [
     "The Book counted the roots in the Studio's 24 example programs: 4 roots cover half the lines, 11 cover three in four, 38 cover nine in ten.",
     "Learn a handful well and look the rest up when you need them. The site's Root Finder can decode any root letter by letter."
    ]
   }
  ],
  "lines": [
   {
    "line": "x igt 3",
    "say": "i + gt: if x is greater than 3, run the block below."
   },
   {
    "line": "x ilt 3",
    "say": "i + lt: if x is less than 3."
   },
   {
    "line": "n wge 1",
    "say": "w + ge: keep repeating while n is at least 1."
   },
   {
    "line": "x seq 3",
    "say": "s + eq: x should equal 3, and the program stops if it doesn't."
   },
   {
    "line": "scores lso now",
    "say": "l + so: sort the list scores in place."
   },
   {
    "line": "v lrv now",
    "say": "l + rv: turn the list v back to front."
   },
   {
    "line": "\"a.txt\" hrm now",
    "say": "h + rm: remove the file a.txt from the drive."
   }
  ],
  "mistakes": [],
  "practice": [
   {
    "q": "Decode these before peeking: ilt, wge, seq, lrv.",
    "answer": "ilt is if less than. wge is while greater than or equal. seq is should equal. lrv is list: reversed."
   },
   {
    "q": "You know so means sort. What is the difference between lso and cso?",
    "answer": "l roots change the list itself, so lso sorts it in place. c roots ask a question and leave the list alone, so cso gives a sorted copy.",
    "answer_code": "v is 3&1&2\nout prn cso&v\nout prn crv&v\nout prn v\nnames is \"Ada\"&\"Bob\"&\"Cy\"\nout prn ctx&names&\", \"",
    "answer_out": "[1, 2, 3]\n[2, 1, 3]\n[3, 1, 2]\nAda, Bob, Cy"
   },
   {
    "q": "Read ole and ult.",
    "answer": "ole is o + le: otherwise, if less than or equal. ult is u + lt: until less than."
   },
   {
    "q": "Which root breaks the three-letter pattern, and why?",
    "answer": "is. It appears in almost every program, so it was given only two letters."
   }
  ],
  "recap": [
   "Read a root's first letter as its family.",
   "Read its last two letters as the job, which keeps its meaning across families.",
   "Recognise the six compare pairs: eq ne lt le gt ge.",
   "Combine those pairs with i, o, w, u, s and f.",
   "Remember is as the one two-letter root."
  ]
 },
 {
  "num": 6,
  "title": "Names and Values",
  "idea": "Programs need to remember things, like a score or a player's name. This chapter shows how to give a value a name, change it, start a box empty, convert between kinds, and seal a value so it can never change.",
  "sections": [
   {
    "h": "is makes a labelled box",
    "text": [
     "Picture a box: the label is the name and the contents are the value.",
     "is creates the box and fills it. A bare word means the box; a word in quotes means just those letters."
    ],
    "code": "score is 7\nout prn score\nout prn \"score\"",
    "out": "7\nscore"
   },
   {
    "h": "Changing what is inside",
    "text": [
     "The first is creates the box. Every later is swaps the contents, and the old value is gone.",
     "You can also build a new value from an existing box, like pears is apples+2."
    ],
    "code": "x is 6\nout prn x\nx is 7\nout prn x",
    "out": "6\n7"
   },
   {
    "h": "Five everyday kinds",
    "text": [
     "Whole numbers (num), decimals (dec), text in double quotes (txt), one letter in single quotes (ltr), and yes-or-no (yno).",
     "You never name the kind with is: the value shows it. Note that no is spelled nay, to keep three letters."
    ],
    "code": "age is 7\nprice is 2.5\nname is \"Ada\"\nfirst is 'A'\nready is yes\nout prn age\nout prn price\nout prn name\nout prn first\nout prn ready",
    "out": "7\n2.5\nAda\nA\nyes"
   },
   {
    "h": "A box keeps its kind",
    "text": [
     "Once a box holds a whole number, it cannot later take text or a decimal; the Studio stops you instead of silently dropping the .5 the way C++ would.",
     "If a decimal is coming, start the box as a decimal."
    ],
    "code": "x is 6.0\nx is 2.5\nout prn x",
    "out": "2.5"
   },
   {
    "h": "mak starts a box empty",
    "text": [
     "mak creates a box of a chosen kind with no value yet.",
     "It always starts clean: 0, empty text, or nay. It never holds leftover junk from memory."
    ],
    "code": "score mak num\nname mak txt\nready mak yno\nout prn score\nout prn \"[@name]\"\nout prn ready",
    "out": "0\n[]\nnay"
   },
   {
    "h": "Turning one kind into another",
    "text": [
     "Write the kind you want, then &, then the value.",
     "num&2.9 chops off the decimal part and gives 2; it does not round."
    ],
    "code": "out prn num&2.9\nout prn dec&3\nout prn txt&42\nout prn ltr&65\nout prn yno&0\nout prn big&5\nout prn flo&0.5",
    "out": "2\n3\n42\nA\nnay\n5\n0.5"
   },
   {
    "h": "mkn seals a value",
    "text": [
     "mkn creates a constant, a box that can never be changed.",
     "Capital letters are a common habit for constants so they stand out, but they are optional."
    ],
    "code": "DAYS mkn 7\nout prn DAYS",
    "out": "7"
   }
  ],
  "lines": [
   {
    "line": "score is 7",
    "say": "Make a box named score holding 7, or put 7 in it if it exists."
   },
   {
    "line": "pet is \"Rex\"",
    "say": "pet holds the text Rex."
   },
   {
    "line": "score mak num",
    "say": "Make an empty whole-number box called score; it starts at 0."
   },
   {
    "line": "name mak txt",
    "say": "Make an empty text box called name."
   },
   {
    "line": "DAYS mkn 7",
    "say": "Make DAYS a constant 7 that can never change."
   },
   {
    "line": "y is num&2.9",
    "say": "y gets 2.9 as a whole number, which is 2."
   },
   {
    "line": "stars mak big",
    "say": "Make stars a big whole number, for values past about 2 billion."
   }
  ],
  "mistakes": [
   {
    "code": "x is 6\nx is \"six\"",
    "says": "Line 2: x is a whole number, so it can't take a text. To read a number out of text use tnm&s.",
    "fix": "Keep x a number (x is 6) or use a different text box for the word."
   },
   {
    "code": "x is 6\nx is 2.5",
    "says": "Line 2: x is a whole number, so 2.5 would lose what is after its point. Make x a decimal from the start, or say so: num&x.",
    "fix": "Start x as a decimal with x is 6.0, then 2.5 fits.",
    "fix_code": "x is 6.0\nx is 2.5\nout prn x",
    "fix_out": "2.5"
   },
   {
    "code": "yes is 6",
    "says": "Line 1: yes is a word the language keeps for itself. Pick another name.",
    "fix": "Choose a name that is not one of the eight special words, such as votes is 6."
   },
   {
    "code": "class is 6",
    "says": "Line 1: class is a word C++ keeps for itself, and English++ is C++ underneath. Pick another name.",
    "fix": "Pick a name C++ has not reserved, such as group is 6."
   },
   {
    "code": "DAYS mkn 7\nDAYS is 8",
    "says": "Line 2: DAYS is a constant, so it can't change.",
    "fix": "Leave the constant alone, or use is instead of mkn if the value really needs to change."
   }
  ],
  "practice": [
   {
    "q": "Put 12 in cookies and seal 3 into FRIENDS. Share the cookies out and print how many each friend gets.",
    "answer": "Divide one box by the other into a new box, then print it.",
    "answer_code": "cookies is 12\nFRIENDS mkn 3\neach is cookies/FRIENDS\nout prn each",
    "answer_out": "4"
   },
   {
    "q": "What does out prn num&2.9 print, and why not 3?",
    "answer": "It prints 2. Turning a decimal into a whole number cuts off everything after the point; it does not round."
   },
   {
    "q": "Which of these are good names: lives_left, 2player, player2, Score?",
    "answer": "lives_left, player2 and Score are fine. 2player is not, because a name has to start with a letter. Score and score count as two different names."
   },
   {
    "q": "Make a box from another one: apples is 3, pears is two more than apples, then print pears.",
    "answer": "Use the box's value in the math on the right.",
    "answer_code": "apples is 3\npears is apples+2\nout prn pears",
    "answer_out": "5"
   }
  ],
  "watch_out": [
   "A whole-number box cannot hold a decimal later. If you will need decimals, start with something like 6.0."
  ],
  "recap": [
   "Name a value with is and change it with another is.",
   "Recognise num, dec, txt, ltr and yno from the value itself.",
   "Start an empty box of a chosen kind with mak.",
   "Convert kinds with kind&value, like num&2.9.",
   "Seal a value with mkn so it never changes.",
   "Avoid the eight special words and C++ keywords as names."
  ]
 },
 {
  "num": 7,
  "title": "Printing",
  "idea": "Printing is how your program talks back. This chapter covers staying on one line or moving to the next, dropping values into text with @, printing several values at once, special marks inside text, the problem channel err, and lining output up in columns.",
  "sections": [
   {
    "h": "prn moves on, put stays",
    "text": [
     "prn prints and then starts a fresh line. put prints and leaves the cursor where it is.",
     "Use a few puts to build up one line, then finish it with prn."
    ],
    "code": "out put \"one \"\nout put \"two \"\nout prn \"three\"\nout prn \"four\"",
    "out": "one two three\nfour"
   },
   {
    "h": "Values inside text with @",
    "text": [
     "Write @ and a name inside quoted text, and the value appears in that spot.",
     "It can reach inside things as well, like @scores@0. A whole list prints in square brackets."
    ],
    "code": "scores is 90&72\nout prn \"The first score is @scores@0.\"\nout prn \"All of them: @scores\"",
    "out": "The first score is 90.\nAll of them: [90, 72]"
   },
   {
    "h": "An actual @ sign",
    "text": [
     "Because @ fills in values, a real @ is written twice."
    ],
    "code": "out prn \"Mail me @@ home.\"",
    "out": "Mail me @ home."
   },
   {
    "h": "Several values with &",
    "text": [
     "Chain values with & and prn puts a single space between each one."
    ],
    "code": "name is \"Ada\"\nage is 36\nout prn name&age\nout prn name&age&\"years\"",
    "out": "Ada 36\nAda 36 years"
   },
   {
    "h": "Backslash marks",
    "text": [
     "Inside text, a backslash comes before a few special marks: \\\" for a quote, \\n for a new line, \\t for a tab, and \\\\ for one backslash."
    ],
    "code": "out prn \"She said \\\"hello\\\".\"\nout prn \"line one\\nline two\"\nout prn \"a\\tb\"\nout prn \"C:\\\\games\"",
    "out": "She said \"hello\".\nline one\nline two\na\tb\nC:\\games"
   },
   {
    "h": "err for problems",
    "text": [
     "err also reaches the screen, but it is meant for problem messages.",
     "In the Studio both show in the Output panel; when someone runs your .exe from a command line, they can keep problems apart from answers."
    ],
    "code": "err prn \"That file is missing.\"",
    "out": "That file is missing."
   },
   {
    "h": "Tidy columns",
    "text": [
     "tfx shows a decimal with exactly the number of places you ask for.",
     "tpa pads text with spaces out to a set width. The square brackets here just make the padding visible."
    ],
    "code": "price is 2.5\nout prn tfx&price&2\nname is tpa&\"Ada\"&6\nout prn \"[@name]\"",
    "out": "2.50\n[Ada   ]"
   }
  ],
  "lines": [
   {
    "line": "out prn x",
    "say": "Print x, then go to the next line."
   },
   {
    "line": "out put \"one \"",
    "say": "Print one and a space, and stay on the same line."
   },
   {
    "line": "err prn \"That file is missing.\"",
    "say": "Print a problem message on the problem channel."
   },
   {
    "line": "out prn name&age",
    "say": "Print name and age with a space between them."
   },
   {
    "line": "out prn \"@name is @age years old.\"",
    "say": "Print the sentence with name's and age's values filled in."
   },
   {
    "line": "out prn tfx&price&2",
    "say": "Print price with two places after the point."
   }
  ],
  "mistakes": [],
  "practice": [
   {
    "q": "Put your favourite food in a box called food, then print one sentence saying you like it a lot, using @.",
    "answer": "Fill the text in with @food.",
    "answer_code": "food is \"pizza\"\nout prn \"I like @food a lot.\"",
    "answer_out": "I like pizza a lot."
   },
   {
    "q": "How would you print the text 50% @ home? Which mark needs doubling?",
    "answer": "Only the @ needs doubling: out prn \"50% @@ home\"."
   },
   {
    "q": "What is the difference between out prn a&b and out prn \"@a@b\"?",
    "answer": "The & version puts a space between the two values. The text version places them exactly where the @ marks are, with no space added."
   }
  ],
  "watch_out": [
   "put does not add a space or a new line for you. End the text with a space if the next piece should not touch it."
  ],
  "recap": [
   "Print with prn to end a line, or put to stay on it.",
   "Fill values into text with @name, and print @ itself as @@.",
   "Print several values at once with &.",
   "Use \\n, \\t, \\\" and \\\\ inside text.",
   "Send problem messages with err prn.",
   "Line up output with tfx and tpa."
  ]
 },
 {
  "num": 8,
  "title": "Math",
  "idea": "This chapter puts the computer to work on numbers. The a family changes a number where it sits, math marks work inside a single word, and the n family hands back answers like square roots, rounding and random dice rolls.",
  "sections": [
   {
    "h": "a roots change a number in place",
    "text": [
     "add, asb, aml and adv add, subtract, multiply and divide, and leave the answer in the same box.",
     "Watch x move from 10 to 15, 12, 24 and finally 6."
    ],
    "code": "x is 10\nx add 5\nout prn x\nx asb 3\nout prn x\nx aml 2\nout prn x\nx adv 4\nout prn x",
    "out": "15\n12\n24\n6"
   },
   {
    "h": "Math marks inside one word",
    "text": [
     "+ - * / % can sit in the third spot as long as there are no spaces.",
     "Multiply and divide go before add and subtract, so 1+2*3 is 7."
    ],
    "code": "a is 2\nb is 3\ntotal is a+b\nout prn total\nout prn a*b\nout prn 10-a",
    "out": "5\n6\n8"
   },
   {
    "h": "No brackets: take a step",
    "text": [
     "To add before multiplying, give the first part its own line and name.",
     "Each step's name also tells a reader what that part means."
    ],
    "code": "sum is 1+2\narea is sum*4\nout prn area",
    "out": "12"
   },
   {
    "h": "Whole numbers versus decimals",
    "text": [
     "Dividing two whole numbers throws away the leftover, so 7/2 is 3.",
     "Make either side a decimal to get 3.5, or use % to get the leftover on its own."
    ],
    "code": "out prn 7/2\nout prn 7.0/2\nout prn 7%2",
    "out": "3\n3.5\n1"
   },
   {
    "h": "n words give answers",
    "text": [
     "n words do not change any box; they work something out and give it back.",
     "Write the word, then &, then what it needs. Rounding has four flavours: nearest, down, up, and just the whole part."
    ],
    "code": "out prn nro&2.5\nout prn ndn&2.9\nout prn nup&2.1\nout prn nwh&-2.9",
    "out": "3\n2\n3\n-2"
   },
   {
    "h": "Keeping a number in bounds",
    "text": [
     "nkb clamps a number between a low and a high limit, which is handy for keeping a player on the screen."
    ],
    "code": "out prn nkb&5&0&10\nout prn nkb&50&0&10\nout prn nkb&-2&0&10",
    "out": "5\n10\n0"
   },
   {
    "h": "Repeatable random numbers",
    "text": [
     "nra rolls a whole number between two limits, nrz does the same with decimals.",
     "Setting the seed with rsd makes the same rolls come out every run, which helps testing. seq stops the program if the two values differ."
    ],
    "code": "now rsd 7\nfirst is nra&1&100\nnow rsd 7\nsecond is nra&1&100\nfirst seq second\nout prn \"They match!\"",
    "out": "They match!"
   }
  ],
  "lines": [
   {
    "line": "x add 5",
    "say": "Add 5 to x and keep the result in x."
   },
   {
    "line": "x amd 5",
    "say": "Replace x with what is left after dividing it by 5."
   },
   {
    "line": "y apw 10",
    "say": "Raise y to the power of 10."
   },
   {
    "line": "total is a+b",
    "say": "total holds a plus b."
   },
   {
    "line": "die is nra&1&6",
    "say": "die gets a random whole number from 1 to 6."
   },
   {
    "line": "now rsd 7",
    "say": "Start the random numbers from seed 7 so they repeat each run."
   },
   {
    "line": "x and 3",
    "say": "Keep only the bits that are on in both x and 3."
   },
   {
    "line": "x asl 2",
    "say": "Push the bits of x two places left, which multiplies by 4."
   }
  ],
  "mistakes": [
   {
    "code": "area is (1+2)*4",
    "says": "Line 1: English++ has no round brackets. Make a step for the part inside: t is a+b, then x is t*c. To call something, use &: add&1&2.",
    "fix": "Split it into two named steps: sum is 1+2, then area is sum*4.",
    "fix_code": "sum is 1+2\narea is sum*4\nout prn area",
    "fix_out": "12"
   },
   {
    "code": "x is 7\ny is x/0",
    "says": "Line 2: I can't divide by zero. Use a number that isn't zero.",
    "fix": "Divide by a number that is not zero, or check the divider first with an if."
   }
  ],
  "practice": [
   {
    "q": "Eight pizza slices, three friends. Print how many whole slices each gets, then how many are left.",
    "answer": "/ gives the whole share and % gives the leftover.",
    "answer_code": "slices is 8\nfriends is 3\nout prn slices/friends\nout prn slices%friends",
    "answer_out": "2\n2"
   },
   {
    "q": "Why does out prn 7/2 print 3 and not 3.5?",
    "answer": "Both numbers are whole, so the answer is whole and the leftover is dropped. Write 7.0/2 to get 3.5."
   },
   {
    "q": "Work out (4+6)*3 in English++ without brackets.",
    "answer": "Do the add as its own named step, then multiply.",
    "answer_code": "part is 4+6\nanswer is part*3\nout prn answer",
    "answer_out": "30"
   },
   {
    "q": "What do nmx&3&8 and nmn&3&8 give?",
    "answer": "nmx gives the bigger value, 8. nmn gives the smaller, 3."
   }
  ],
  "watch_out": [
   "A box that turns out to hold zero can still stop the program when you divide by it, because the Studio can only catch a zero it can see in the line."
  ],
  "recap": [
   "Change a number in place with add, asb, aml, adv, amd and apw.",
   "Write math in one word with + - * / % and no spaces.",
   "Replace brackets with a named step.",
   "Use a decimal when you need the part after the point.",
   "Get answers from n words: nsq, nro, nkb, nra and friends.",
   "Fix random numbers with now rsd for testing."
  ]
 },
 {
  "num": 9,
  "title": "Text",
  "idea": "Words, sentences and single letters are all text, and the t family has a word for most things you will want to do with them. This chapter is a toolbox: join text, turn numbers into text and back, reach single letters, change case, search, split, and match patterns. Dip back in whenever you need a tool.",
  "sections": [
   {
    "h": "Joining with +",
    "text": [
     "+ glues texts together. The space in the middle is its own quoted piece, so the whole join stays one word."
    ],
    "code": "first is \"Ada\"\nlast is \"Lovelace\"\nwhole is first+\" \"+last\nout prn whole",
    "out": "Ada Lovelace"
   },
   {
    "h": "Numbers must become text first",
    "text": [
     "Text only joins with text. txt&n turns a number into text so it can be joined.",
     "Going the other way, tnm pulls a whole number out of text and tdc pulls a decimal."
    ],
    "code": "n is 42\nline is \"n is \"+txt&n\nout prn line",
    "out": "n is 42"
   },
   {
    "h": "Size and single letters",
    "text": [
     "tsz counts the letters. @ with a position reaches one letter, and counting starts at 0."
    ],
    "code": "word is \"Hello\"\nout prn tsz&word\nout prn word@0\nout prn word@4",
    "out": "5\nH\no"
   },
   {
    "h": "New looks, same box",
    "text": [
     "Upper case, lower case, title case, trimming, reversing and padding all hand back a fresh text.",
     "The text in the original box stays exactly as it was."
    ],
    "code": "t is \"Hi there\"\nout prn tuc&t\nout prn tlc&t\nout prn ttc&\"hi there\"\nout prn tti&\"  hi  \"\nout prn trv&\"abc\"\npad is tpa&\"hi\"&5\nout prn \"[@pad]\"",
    "out": "HI THERE\nhi there\nHi There\nhi\ncba\n[hi   ]"
   },
   {
    "h": "Searching inside text",
    "text": [
     "ths, tbg and ted answer yes or nay: does it contain, start with, or end with this piece?",
     "tps gives the position of the first match, or -1 when there is none, since -1 can never be a real position."
    ],
    "code": "t is \"Hello\"\nout prn ths&t&\"lo\"\nout prn tbg&t&\"He\"\nout prn ted&t&\"x\"\nout prn tps&t&\"l\"\nout prn tps&t&\"z\"",
    "out": "yes\nyes\nnay\n2\n-1"
   },
   {
    "h": "Cutting text up",
    "text": [
     "tcu takes a piece by start and length, trp swaps one piece for another, and twd, tsp and tln break text into a list of words, parts or lines."
    ],
    "code": "t is \"Hello World\"\nout prn tcu&t&0&5\nout prn trp&t&\"World\"&\"You\"\nout prn twd&t\nout prn tsp&\"a,b,c\"&\",\"\nout prn tln&\"one\\ntwo\"",
    "out": "Hello\nHello You\n[Hello, World]\n[a, b, c]\n[one, two]"
   },
   {
    "h": "Patterns",
    "text": [
     "A pattern, also known as a regular expression, describes a shape of text rather than exact letters. [0-9]+ means one or more digits.",
     "tmt asks whether a match exists, tma lists every match, trx replaces each match. ^ and $ pin the pattern to the start and end."
    ],
    "code": "out prn tmt&\"a2\"&\"[0-9]+\"\nout prn tmt&\"ab\"&\"[0-9]+\"\nout prn tmt&\"a2\"&\"^[0-9]+$\"\nt is \"I have 2 cats and 10 fish\"\nout prn tma&t&\"[0-9]+\"\nout prn trx&t&\"[0-9]+\"&\"some\"",
    "out": "yes\nnay\nnay\n[2, 10]\nI have some cats and some fish"
   }
  ],
  "lines": [
   {
    "line": "whole is first+\" \"+last",
    "say": "whole is first, a space, and last joined into one text."
   },
   {
    "line": "line is \"n is \"+txt&n",
    "say": "Join the text with n after turning n into text."
   },
   {
    "line": "back is tnm&\"7\"",
    "say": "back gets the whole number 7 read out of the text \"7\"."
   },
   {
    "line": "out prn tsz&word",
    "say": "Print how many letters word has."
   },
   {
    "line": "out prn word@0",
    "say": "Print the first letter of word."
   },
   {
    "line": "out prn tuc&t",
    "say": "Print t in capital letters, leaving t itself unchanged."
   },
   {
    "line": "out prn tps&t&\"l\"",
    "say": "Print where the first l in t is, or -1 if there isn't one."
   }
  ],
  "mistakes": [
   {
    "code": "line is \"n is \"+1",
    "says": "Line 1: I can't add text and a whole number. Turn the number into text first: \"a\"+txt&x.",
    "fix": "Wrap the number with txt& before joining: \"n is \"+txt&1.",
    "fix_code": "n is 42\nline is \"n is \"+txt&n\nout prn line",
    "fix_out": "n is 42"
   }
  ],
  "practice": [
   {
    "q": "Store your name, print it in capitals, then print how many letters it has.",
    "answer": "tuc gives the capital version and tsz counts the letters.",
    "answer_code": "name is \"Ada\"\nout prn tuc&name\nout prn tsz&name",
    "answer_out": "ADA\n3"
   },
   {
    "q": "What does tps&\"Hello\"&\"z\" give, and why that value?",
    "answer": "-1. There is no z, and -1 is used because it can never be a real position."
   },
   {
    "q": "Read the number out of the text \"7\" and print one more than it.",
    "answer": "tnm turns the text into a whole number you can do math with.",
    "answer_code": "back is tnm&\"7\"\nout prn back+1\nhalf is tdc&\"2.5\"\nout prn half*2\nout prn tfx&3.14159&2",
    "answer_out": "8\n5\n3.14"
   },
   {
    "q": "Why does tmt&\"a2\"&\"^[0-9]+$\" say nay when tmt&\"a2\"&\"[0-9]+\" says yes?",
    "answer": "The ^ and $ demand digits from the very start to the very end. a2 starts with a letter, so the whole text does not fit that shape."
   }
  ],
  "watch_out": [
   "The first letter is at position 0, so the last letter of a 5-letter word is at 4."
  ],
  "recap": [
   "Join texts with + and convert numbers with txt& first.",
   "Read numbers out of text with tnm and tdc.",
   "Count letters with tsz and reach one with @position.",
   "Change looks with tuc, tlc, ttc, tti, trv and tpa.",
   "Search with ths, tbg, ted and tps; cut with tcu, trp, twd, tsp and tln.",
   "Match shapes with tmt, tma and trx."
  ]
 },
 {
  "num": 10,
  "title": "Yes, No and Tests",
  "idea": "A computer can only choose once it has a question with a yes-or-no answer. This chapter builds those questions, called tests, from comparisons, joins them with and, or and not, and shows that the answer is an ordinary value you can store and print.",
  "sections": [
   {
    "h": "Comparisons give yes or nay",
    "text": [
     "== != < <= > >= each compare two values and produce yes or nay.",
     "That answer is a value like any other: keep it in a box or print it straight away."
    ],
    "code": "age is 7\nold_enough is age>=6\nout prn old_enough\nout prn age==8",
    "out": "yes\nnay"
   },
   {
    "h": "Comparing text",
    "text": [
     "Texts compare too, and < means earlier in the alphabet.",
     "Capitals matter, so \"ada\" and \"Ada\" are not equal. Compare tlc&name if capitals should not count."
    ],
    "code": "name is \"Ada\"\nout prn name==\"Ada\"\nout prn name!=\"Bob\"\nout prn \"apple\"<\"pear\"",
    "out": "yes\nyes\nyes"
   },
   {
    "h": "And, or, not",
    "text": [
     "&& needs both sides to pass, || needs at least one, and ! turns a yes into nay and back.",
     "The bar for || is on the key above Enter, typed with Shift."
    ],
    "code": "age is 7\ntall is yes\nout prn age>5&&tall\nout prn age>9||tall\nout prn !tall",
    "out": "yes\nyes\nnay"
   },
   {
    "h": "yes and nay as values",
    "text": [
     "A yes-or-no box works anywhere a test does.",
     "yno& turns a number into a yes or no: 0 becomes nay, anything else becomes yes."
    ],
    "code": "door_open is nay\nout prn door_open\nout prn !door_open\nout prn yno&5\nout prn yno&0",
    "out": "nay\nyes\nyes\nnay"
   }
  ],
  "lines": [
   {
    "line": "old_enough is age>=6",
    "say": "old_enough holds yes if age is 6 or more, otherwise nay."
   },
   {
    "line": "out prn age==8",
    "say": "Print whether age equals 8."
   },
   {
    "line": "out prn age>5&&tall",
    "say": "Print yes only if age is over 5 and tall is yes."
   },
   {
    "line": "out prn age>9||tall",
    "say": "Print yes if age is over 9 or tall is yes."
   },
   {
    "line": "out prn !tall",
    "say": "Print the opposite of tall."
   },
   {
    "line": "door_open is nay",
    "say": "door_open holds no."
   }
  ],
  "mistakes": [
   {
    "code": "x is 3\nok is 1<x<5",
    "says": "Line 2: Compare one pair at a time. a<b<c doesn't do what it looks like: write a<b&&b<c.",
    "fix": "Split it into two comparisons joined with &&: 1<x&&x<5.",
    "fix_code": "x is 3\nok is 1<x&&x<5\nout prn ok",
    "fix_out": "yes"
   }
  ],
  "practice": [
   {
    "q": "Put 6 in x and print whether x is even. Hint: an even number divided by 2 leaves nothing over.",
    "answer": "Test the remainder: x%2==0.",
    "answer_code": "x is 6\nout prn x%2==0",
    "answer_out": "yes"
   },
   {
    "q": "What does out prn \"ada\"==\"Ada\" print, and how could you make it yes?",
    "answer": "nay, because capitals count. Compare lowercase versions, such as tlc&name==\"ada\"."
   },
   {
    "q": "With age 7 and tall nay, what do age>5&&tall and age>5||tall give?",
    "answer": "The && version is nay because tall fails. The || version is yes because age>5 passes."
   }
  ],
  "watch_out": [
   "A test uses two equals signs, ==. To change what a box holds, use is, not a single =.",
   "Never chain three things like 1<x<5. Compare one pair at a time and join with &&."
  ],
  "recap": [
   "Compare values with == != < <= > >=.",
   "Compare texts alphabetically, remembering capitals count.",
   "Combine tests with &&, || and !.",
   "Store a test's answer in a box and print it.",
   "Turn numbers into yes or no with yno&."
  ]
 },
 {
  "num": 11,
  "title": "If and Otherwise",
  "idea": "Here your programs start making decisions. i roots run a block only when a test passes, o roots ask another question when the first one fails, oth covers everything left, and bsw picks a block by matching one value against several cases.",
  "sections": [
   {
    "h": "If",
    "text": [
     "A root starting with i means if. The indented lines under it run only when its test passes; otherwise they are skipped.",
     "Lines back at the left edge run whatever happened."
    ],
    "code": "x is 6\nx igt 3\n  out prn \"big\"\nout prn \"done\"",
    "out": "big\ndone"
   },
   {
    "h": "When the test fails",
    "text": [
     "Change x to 2 and the test no longer passes, so only done prints."
    ],
    "code": "x is 2\nx igt 3\n  out prn \"big\"\nout prn \"done\"",
    "out": "done"
   },
   {
    "h": "Otherwise",
    "text": [
     "now oth now catches every case the if did not. It sits right after the if block at the same indent."
    ],
    "code": "x is 2\nx igt 3\n  out prn \"big\"\nnow oth now\n  out prn \"small\"",
    "out": "small"
   },
   {
    "h": "Otherwise, if",
    "text": [
     "o roots ask a fresh question only when everything above failed. You can stack as many as you need.",
     "Tests are tried from the top and the first one to pass wins, so exactly one block runs."
    ],
    "code": "x is 4\nx ilt 2\n  out prn \"small\"\nx olt 5\n  out prn \"medium\"\nnow oth now\n  out prn \"large\"",
    "out": "medium"
   },
   {
    "h": "Blocks inside blocks",
    "text": [
     "An if can sit inside another if, indented one more step.",
     "The indent tells you which oth belongs to which if."
    ],
    "code": "sunny is yes\nwarm is nay\nsunny ieq yes\n  warm ieq yes\n    out prn \"Go swimming!\"\n  now oth now\n    out prn \"Bring a coat.\"\nnow oth now\n  out prn \"Stay in and code.\"",
    "out": "Bring a coat."
   },
   {
    "h": "One value or another with iff",
    "text": [
     "iff&test&a&b gives a when the test passes and b when it does not, all inside one word."
    ],
    "code": "x is 6\nsize is iff&x>3&\"big\"&\"small\"\nout prn size",
    "out": "big"
   },
   {
    "h": "Matching cases with bsw",
    "text": [
     "bsw picks a value to check, each bcs lists values that match, and bdf handles the rest.",
     "Each case finishes on its own, so the C++ trap of forgetting break and falling into the next case cannot happen."
    ],
    "code": "day is 6\nday bsw now\n  now bcs 6&7\n    out prn \"the weekend\"\n  now bcs 1\n    out prn \"Monday\"\n  now bdf now\n    out prn \"a work day\"",
    "out": "the weekend"
   }
  ],
  "lines": [
   {
    "line": "x igt 3",
    "say": "If x is greater than 3, run the block below."
   },
   {
    "line": "x ieq 3",
    "say": "If x equals 3, run the block below."
   },
   {
    "line": "x olt 5",
    "say": "Otherwise, if x is less than 5, run this block instead."
   },
   {
    "line": "now oth now",
    "say": "Otherwise, for every remaining case, run this block."
   },
   {
    "line": "x%2 ieq 0",
    "say": "If x divided by 2 leaves nothing over, run the block."
   },
   {
    "line": "size is iff&x>3&\"big\"&\"small\"",
    "say": "size is big when x is over 3, small when it isn't."
   },
   {
    "line": "day bsw now",
    "say": "Pick a case block by the value of day."
   },
   {
    "line": "now bcs 6&7",
    "say": "This case runs when the value is 6 or 7."
   },
   {
    "line": "now bdf now",
    "say": "This case runs for any value no other case matched."
   }
  ],
  "mistakes": [
   {
    "code": "x is 4\nout prn x\nnow oth now\n  out prn \"large\"",
    "says": "Line 3: oth means otherwise, so it needs an if right above it, at the same indent.",
    "fix": "Put an if block directly above the oth line, at the same indent, such as x igt 5 with its own indented line."
   }
  ],
  "practice": [
   {
    "q": "score holds 85. Print A for 90 and up, B for 80 and up, and Try again for anything else.",
    "answer": "Start with the highest bar, then step down with an otherwise-if, and finish with oth.",
    "answer_code": "score is 85\nscore ige 90\n  out prn \"A\"\nscore oge 80\n  out prn \"B\"\nnow oth now\n  out prn \"Try again\"",
    "answer_out": "B"
   },
   {
    "q": "Why should x ilt 5 come before x olt 10 and not after?",
    "answer": "The first test that passes wins. If the 10 test went first, every number under 5 would be caught by it and the 5 test could never run."
   },
   {
    "q": "Put 6 in x and Ada in name. Print both if x is over 3 and the name is Ada, then print even if x is even.",
    "answer": "A whole test can go in the first spot with ieq yes.",
    "answer_code": "x is 6\nname is \"Ada\"\nx>3&&name==\"Ada\" ieq yes\n  out prn \"both\"\nx%2 ieq 0\n  out prn \"even\"",
    "answer_out": "both\neven"
   }
  ],
  "watch_out": [
   "Order matters in an if chain: put the narrowest test first, because a wider test above it would swallow its cases."
  ],
  "recap": [
   "Run a block only when a test passes with the i roots.",
   "Ask a follow-up question with the o roots.",
   "Catch everything else with now oth now.",
   "Nest ifs by indenting further.",
   "Choose a value in one word with iff.",
   "Match one value against cases with bsw, bcs and bdf."
  ]
 },
 {
  "num": 12,
  "title": "Loops",
  "idea": "A loop repeats lines so you do not have to write them again. This chapter covers counting loops, while loops, forever loops you break out of, skipping a turn, leaving an outer loop by name, walking through a list, and do-until loops that always run once.",
  "sections": [
   {
    "h": "Counting with flt",
    "text": [
     "flt creates the counter for you, starting at 0 and going up by 1 until the test fails.",
     "So i flt 3 runs three times, with i as 0, 1 and 2. fle includes the last number, and fne stops on reaching it."
    ],
    "code": "i flt 3\n  out prn i",
    "out": "0\n1\n2"
   },
   {
    "h": "Start elsewhere, or count down",
    "text": [
     "Make the counter yourself first if it should start somewhere other than 0.",
     "fgt and fge count down, so they always need a counter you made, to know where to begin."
    ],
    "code": "count is 3\ncount fgt 0\n  out prn count\nout prn \"Blast off!\"\nd is 2\nd fge 0\n  out prn d",
    "out": "3\n2\n1\nBlast off!\n2\n1\n0"
   },
   {
    "h": "While a test passes",
    "text": [
     "w roots repeat as long as their test holds, which suits jobs where you do not know the count ahead of time.",
     "Here n doubles until it is no longer under 100, ending at 128."
    ],
    "code": "n is 1\nn wlt 100\n  n aml 2\nout prn n",
    "out": "128"
   },
   {
    "h": "Forever, then break out",
    "text": [
     "now wfv now never stops on its own; ebk leaves it.",
     "ebk can carry its own test in the third spot, so the check and the exit fit on one line."
    ],
    "code": "n is 0\nnow wfv now\n  n add 1\n  now ebk n==3\nout prn n",
    "out": "3"
   },
   {
    "h": "Skip a turn with enx",
    "text": [
     "enx jumps straight to the loop's next turn, skipping the rest of the block.",
     "Here 1 is skipped and the loop is left at 3, so only 0 and 2 print."
    ],
    "code": "i flt 5\n  i enx i==1\n  now ebk i==3\n  out prn i",
    "out": "0\n2"
   },
   {
    "h": "Leave an outer loop by name",
    "text": [
     "Put a loop's counter name in the first spot of ebk or enx to act on that loop.",
     "a ebk now leaves the a loop, and everything inside it, in one step. C++ would need an extra flag for this."
    ],
    "code": "a flt 3\n  b flt 3\n    a*b ieq 2\n      a ebk now\n    out prn a*10+b\nout prn \"done\"",
    "out": "0\n1\n2\n10\n11\ndone"
   },
   {
    "h": "Walk through with fea, or do-until",
    "text": [
     "fea hands you each item of a list, or each letter of a text, in order.",
     "now bdo now runs its block first and checks afterwards; a u line at the same indent says when to stop. It always runs at least once."
    ],
    "code": "n is 0\nnow bdo now\n  n add 2\nn uge 6\nout prn n",
    "out": "6"
   }
  ],
  "lines": [
   {
    "line": "i flt 3",
    "say": "Count i from 0 while it is less than 3."
   },
   {
    "line": "count fgt 0",
    "say": "Count count down while it is greater than 0."
   },
   {
    "line": "n wlt 100",
    "say": "Repeat the block while n is less than 100."
   },
   {
    "line": "now ebk n==3",
    "say": "Break out of the loop once n equals 3."
   },
   {
    "line": "i enx i==1",
    "say": "Skip to i's next turn when i is 1."
   },
   {
    "line": "a ebk now",
    "say": "Leave the loop counting with a, even from a loop inside it."
   },
   {
    "line": "s fea scores",
    "say": "Run the block once for each item s in scores."
   },
   {
    "line": "now bdo now",
    "say": "Run this block first, then check the until line below."
   },
   {
    "line": "n uge 6",
    "say": "End the do block once n is 6 or more."
   }
  ],
  "mistakes": [
   {
    "code": "now bdo now\n  out prn 1",
    "says": "Line 1: A do block ends with until, at the same indent: x ueq 3.",
    "fix": "Add a u line straight after the block, lined up with now bdo now, that says when to stop.",
    "fix_code": "n is 0\nnow bdo now\n  n add 2\nn uge 6\nout prn n",
    "fix_out": "6"
   }
  ],
  "practice": [
   {
    "q": "Print the 5 times table from 5 to 50, starting i at 1 and using fle.",
    "answer": "Count 1 to 10 and print each times 5.",
    "answer_code": "i is 1\ni fle 10\n  out prn i*5",
    "answer_out": "5\n10\n15\n20\n25\n30\n35\n40\n45\n50"
   },
   {
    "q": "Put one counting loop inside another to print a triangle of stars, 1 star on the first row up to 4 on the last.",
    "answer": "The inner counter starts at 0, so star fle row runs one more time than the row number.",
    "answer_code": "row flt 4\n  star fle row\n    out put \"*\"\n  out prn \"\"",
    "answer_out": "*\n**\n***\n****"
   },
   {
    "q": "Walk through the scores 90, 72 and 85 and print each one.",
    "answer": "fea gives each item in turn, first to last.",
    "answer_code": "scores is 90&72&85\ns fea scores\n  out prn s",
    "answer_out": "90\n72\n85"
   },
   {
    "q": "Which loop fits: asking a question and then checking the answer?",
    "answer": "A do-until loop (now bdo now with a u line), because the question has to be asked before there is anything to test."
   }
  ],
  "watch_out": [
   "A while loop must change something its test looks at, or it never ends. If a program seems stuck, Shift+F5 stops it."
  ],
  "recap": [
   "Count with flt, fle and fne; count down with fgt and fge.",
   "Repeat while a test holds with the w roots.",
   "Loop forever with wfv and leave with ebk.",
   "Skip a turn with enx, and name a counter to act on an outer loop.",
   "Walk a list or text with fea.",
   "Run once first with bdo and a u line."
  ]
 },
 {
  "num": 13,
  "title": "More Ways With Text",
  "idea": "Seven more t words answer questions about text without changing it. You can repeat a piece, count a piece, test single letters, fill a pattern with values, and ask what kind a value is. Together they make tidy output easy.",
  "sections": [
   {
    "h": "Repeat and count",
    "text": [
     "tre takes a text and a number, and hands back that text over and over. tct looks inside a text and tells you how often a smaller piece turns up."
    ],
    "code": "out prn tre&\"ha\"&3\nsong is \"la la la\"\nout prn tct&song&\"la\"",
    "out": "hahaha\n3"
   },
   {
    "h": "Sorting out letters",
    "text": [
     "fea visits each letter of the text in turn. Three tests decide which counter grows: tlr for letters, tdg for digits, tws for spaces.",
     "Room 12 has four letters, two digits and one space."
    ],
    "code": "s is \"Room 12\"\nletters is 0\ndigits is 0\nspaces is 0\nc fea s\n  tlr&c ieq yes\n    letters add 1\n  tdg&c ieq yes\n    digits add 1\n  tws&c ieq yes\n    spaces add 1\nout prn letters\nout prn digits\nout prn spaces",
    "out": "4\n2\n1"
   },
   {
    "h": "Holes in a pattern",
    "text": [
     "tfa reads a pattern and puts the next value into each {} it finds. A hole can carry a shape too: .2f keeps two places after the point, and >5 or <5 gives the value five spaces, pushed right or left."
    ],
    "code": "name is \"Ada\"\nscore is 9\nout prn tfa&\"{} has {} points\"&name&score\nout prn tfa&\"{:.2f}\"&3.14159\nout prn tfa&\"[{:>5}]\"&42\nout prn tfa&\"[{:<5}]\"&42",
    "out": "Ada has 9 points\n3.14\n[   42]\n[42   ]"
   },
   {
    "h": "Asking the kind",
    "text": [
     "ttp answers with the name of a value's kind, as text. A number gives num and a text gives txt."
    ],
    "code": "x is 5\ny is \"hi\"\nout prn ttp&x\nout prn ttp&y",
    "out": "num\ntxt"
   }
  ],
  "lines": [
   {
    "line": "out prn tre&\"ha\"&3",
    "say": "Print ha three times in a row."
   },
   {
    "line": "out prn tct&song&\"la\"",
    "say": "Print how often la appears inside song."
   },
   {
    "line": "c fea s",
    "say": "Take each letter of s, one by one, and call it c."
   },
   {
    "line": "tdg&c ieq yes",
    "say": "If c is a digit, run the lines moved in below."
   },
   {
    "line": "letters add 1",
    "say": "Make the letters counter one bigger."
   },
   {
    "line": "out prn tfa&\"{:.2f}\"&3.14159",
    "say": "Print the number with just two places after the point."
   },
   {
    "line": "out prn ttp&x",
    "say": "Print the name of the kind x holds."
   }
  ],
  "mistakes": [],
  "practice": [
   {
    "q": "Make a row of 20 dashes with tre. After that, show a name with an age on one line through tfa.",
    "answer": "tre builds the dash row. tfa puts Ada and 10 into the two holes of the pattern.",
    "answer_code": "out prn tre&\"-\"&20\nout prn tfa&\"{} is {}\"&\"Ada\"&10",
    "answer_out": "--------------------\nAda is 10"
   },
   {
    "q": "How many times does the piece an show up in banana? Use tct.",
    "answer": "tct counts the matches: b-an-an-a holds two of them.",
    "answer_code": "out prn tct&\"banana\"&\"an\"",
    "answer_out": "2"
   },
   {
    "q": "Print the word hi five times using one line.",
    "answer": "tre with 5 repeats the text five times.",
    "answer_code": "out prn tre&\"hi\"&5",
    "answer_out": "hihihihihi"
   }
  ],
  "watch_out": [
   "A hole with room for 5 is the trick for neat columns: each value takes the same width."
  ],
  "recap": [
   "Repeat a text any number of times with tre.",
   "Count how often a piece appears in a text with tct.",
   "Test one letter with tlr, tdg or tws.",
   "Fill a pattern's {} holes with tfa, and shape them with .2f, >5 or <5.",
   "Find out a value's kind with ttp."
  ]
 },
 {
  "num": 14,
  "title": "Talking With Your Program",
  "idea": "Until now a program only talked. This chapter lets it ask the person at the keyboard and use the answer. get reads one word or number, gln reads a whole line, and wln keeps reading line after line.",
  "sections": [
   {
    "h": "Ask a question",
    "text": [
     "The text after get is shown as the question. The program then waits, and whatever is typed lands in name.",
     "In the Studio you type the answer into the box at the bottom of the Output panel and press Enter."
    ],
    "code": "name get \"What is your name? \"\nout prn \"Hello, @name!\"",
    "out": "What is your name? Ada\nHello, Ada!"
   },
   {
    "h": "Ask for a number",
    "text": [
     "Making age with mak num first tells get to expect a number. Then age can be used in sums straight away."
    ],
    "code": "age mak num\nage get \"How old are you? \"\nnext is age+1\nout prn \"Next year you will be @next.\"",
    "out": "How old are you? 9\nNext year you will be 10."
   },
   {
    "h": "Wrong answers get a second chance",
    "text": [
     "If someone types a word where a number belongs, the program does not break. It simply asks the same question again until it gets a number."
    ],
    "code": "age mak num\nage get \"How old are you? \"\nout prn \"You are @age.\"",
    "out": "How old are you? nine\nPlease type a number.\nHow old are you? 9\nYou are 9."
   },
   {
    "h": "A whole line",
    "text": [
     "get stops at the first space. gln keeps everything up to Enter, spaces included."
    ],
    "code": "story gln \"Tell me something: \"\nout prn \"You said: @story\"",
    "out": "Tell me something: I like cats a lot\nYou said: I like cats a lot"
   },
   {
    "h": "No question at all",
    "text": [
     "inp in the last spot means read from the keyboard without showing any question."
    ],
    "code": "out prn \"Type two numbers.\"\na mak num\nb mak num\na get inp\nb get inp\nout prn a+b",
    "out": "Type two numbers.\n3\n4\n7"
   },
   {
    "h": "Putting it together",
    "text": [
     "One program asks for a name and an age, then picks the right reply with an if and an otherwise."
    ],
    "code": "name get \"What is your name? \"\nage mak num\nage get \"How old are you? \"\nage ilt 13\n  out prn \"Hi, @name! You're still a kid.\"\nnow oth now\n  years is age-13\n  out prn \"Hi, @name! You stopped being a kid @years years ago.\"",
    "out": "What is your name? Ada\nHow old are you? 36\nHi, Ada! You stopped being a kid 23 years ago."
   }
  ],
  "lines": [
   {
    "line": "name get \"What is your name? \"",
    "say": "Show the question, wait, and keep the typed word in name."
   },
   {
    "line": "age mak num",
    "say": "Make an empty number box called age, so get knows to want a number."
   },
   {
    "line": "ready mak yno",
    "say": "Make a yes-or-no box, so get only accepts yes or no."
   },
   {
    "line": "story gln \"Tell me something: \"",
    "say": "Ask, then keep the whole typed line in story."
   },
   {
    "line": "a get inp",
    "say": "Read a value from the keyboard with no question shown."
   },
   {
    "line": "line wln inp",
    "say": "Keep reading lines from the keyboard, one per trip, into line."
   }
  ],
  "mistakes": [],
  "practice": [
   {
    "q": "Ask for two numbers and print what they add up to.",
    "answer": "Make both boxes as numbers first, ask for each, then print a+b.",
    "answer_code": "a mak num\nb mak num\na get \"First number? \"\nb get \"Second number? \"\nout prn a+b",
    "answer_out": "First number? 3\nSecond number? 4\n7"
   },
   {
    "q": "Ask for one word and print it backward.",
    "answer": "get keeps the word, and trv turns it around.",
    "answer_code": "word get \"Give me a word: \"\nout prn trv&word",
    "answer_out": "Give me a word: stressed\ndesserts"
   },
   {
    "q": "Why would a program that reads lines with wln never end in the Studio?",
    "answer": "The keyboard never runs dry there, so wln always has another line to wait for. Stop it with Shift+F5."
   }
  ],
  "watch_out": [
   "Leave a space at the end of a question, so the typed answer doesn't run into it.",
   "get takes only up to the first space. Use gln when the answer may hold spaces."
  ],
  "recap": [
   "Ask a question and keep the answer with get.",
   "Get a number or a yes/no by making the box with its kind first.",
   "Read a whole line, spaces and all, with gln.",
   "Read without a question using inp.",
   "Read line after line with wln."
  ]
 },
 {
  "num": 15,
  "title": "Watching Your Program Run",
  "idea": "A bug is a program that runs fine but gives the wrong answer. The Studio can pause a running program on any line and show what every name holds. Pausing, looking and stepping is how you track a bug down instead of guessing.",
  "sections": [
   {
    "h": "A quiet bug",
    "text": [
     "The goal is 1+2+3+4+5, which is 15. The program prints 10, and the Studio shows no error at all. Something in the logic is off."
    ],
    "code": "total is 0\ni flt 5\n  total add i\nout prn total",
    "out": "10"
   },
   {
    "h": "Pause it and look",
    "text": [
     "Put the cursor on the total add i line and press F9: a red dot, a breakpoint, appears. F6 starts the program and pauses on that line before it runs.",
     "The Debug panel lists every name with its current value. Here i is 0, but the sum was meant to start at 1."
    ]
   },
   {
    "h": "Step and find it",
    "text": [
     "F10 runs a single line and pauses again; a value that just changed shows in bold. Stepping shows i going 0, 1, 2, 3, 4 and never reaching 5.",
     "Adding i+1 instead of i fixes it, and the answer becomes 15."
    ],
    "code": "total is 0\ni flt 5\n  total add i+1\nout prn total",
    "out": "15"
   },
   {
    "h": "The other keys",
    "text": [
     "F11 steps into a function a line uses, and Shift+F11 finishes that function. F5 carries on to the next red dot, and Shift+F5 stops everything.",
     "Ctrl+F5 skips the build and lets Reader run the lines directly. It is slow, but fine for small programs. Reader can't open windows or use C++ or libraries."
    ]
   },
   {
    "h": "A loop that stops one short",
    "text": [
     "This one should count 5 down to 1, but it ends at 2. Watch n with F6 and F10 and you will see why."
    ],
    "code": "n is 5\nn wgt 1\n  out prn n\n  n asb 1",
    "out": "5\n4\n3\n2"
   }
  ],
  "lines": [
   {
    "line": "total add i",
    "say": "Add the value of i to total."
   },
   {
    "line": "i flt 5",
    "say": "Count i from 0 while it is less than 5."
   },
   {
    "line": "total add i+1",
    "say": "Add one more than i to total."
   },
   {
    "line": "n wgt 1",
    "say": "Keep looping while n is greater than 1."
   },
   {
    "line": "n wge 1",
    "say": "Keep looping while n is 1 or more."
   },
   {
    "line": "n asb 1",
    "say": "Take 1 away from n."
   }
  ],
  "mistakes": [],
  "practice": [
   {
    "q": "The countdown above prints 5, 4, 3, 2 but never 1. Step through it and fix it.",
    "answer": "Stepping shows n reach 1, and then wgt asks if 1 is greater than 1, which it isn't, so the loop ends. wge lets 1 through.",
    "answer_code": "n is 5\nn wge 1\n  out prn n\n  n asb 1",
    "answer_out": "5\n4\n3\n2\n1"
   },
   {
    "q": "Which key would you press to start a program and pause it on its very first line, without placing a red dot?",
    "answer": "Press F10 while nothing is running. It starts the program and pauses on the first line."
   },
   {
    "q": "Fix this loop so it adds 1 to 3 and prints 6: total is 0, then i flt 3 with total add i, then out prn total.",
    "answer": "flt counts 0, 1, 2. Adding i+1 gives 1, 2, 3, and those add up to 6.",
    "answer_code": "total is 0\ni flt 3\n  total add i+1\nout prn total",
    "answer_out": "6"
   }
  ],
  "watch_out": [
   "Reader, used by Ctrl+F5 and F6, can't open a window or use C++ or a library. Press F5 for those programs.",
   "If a program stops by itself while you are watching, for example on a divide by zero, all the boxes are still there to inspect."
  ],
  "recap": [
   "Set and clear a breakpoint with F9.",
   "Start a watched run with F6 and read every value in the Debug panel.",
   "Step one line at a time with F10, and into functions with F11.",
   "Carry on with F5, or stop with Shift+F5.",
   "Run small programs right away with Ctrl+F5, using Reader."
  ]
 },
 {
  "num": 16,
  "title": "Project: Guess the Number",
  "idea": "This project builds a complete guessing game from parts you already know: random numbers, boxes, tests, a loop and get. You grow it one small step at a time and run it after every step, the way working programmers do.",
  "sections": [
   {
    "h": "Pick a secret",
    "text": [
     "nra&1&100 gives a random whole number from 1 to 100. Printing it is just a check that the step works; run it a few times and it changes."
    ],
    "code": "secret is nra&1&100\nout prn secret"
   },
   {
    "h": "Take one guess",
    "text": [
     "guess is made as a number box first, so get asks for a number."
    ],
    "code": "secret is nra&1&100\nguess mak num\nguess get \"Your guess? \"\nout prn \"You said @guess.\"",
    "out": "Your guess? 50\nYou said 50."
   },
   {
    "h": "Low, high or right",
    "text": [
     "Three outcomes need an if, an otherwise-if and an otherwise. The secret is fixed at 42 while testing, so every run behaves the same."
    ],
    "code": "secret is 42\nguess mak num\nguess get \"Your guess? \"\nguess ilt secret\n  out prn \"Too low\"\nguess ogt secret\n  out prn \"Too high\"\nnow oth now\n  out prn \"Right!\"",
    "out": "Your guess? 50\nToo high"
   },
   {
    "h": "Keep asking",
    "text": [
     "now wfv now loops with no end of its own. now ebk now jumps out once the guess is right.",
     "The guess box is made once, above the loop; only the asking and testing repeat."
    ],
    "code": "secret is 42\nguess mak num\nnow wfv now\n  guess get \"Your guess? \"\n  guess ilt secret\n    out prn \"Too low\"\n  guess ogt secret\n    out prn \"Too high\"\n  now oth now\n    out prn \"Right!\"\n    now ebk now",
    "out": "Your guess? 50\nToo high\nYour guess? 25\nToo low\nYour guess? 42\nRight!"
   },
   {
    "h": "Count the tries",
    "text": [
     "A tries box starts at 0 and grows by 1 on each pass. The winning message shows the count."
    ],
    "code": "secret is 42\ntries is 0\nguess mak num\nnow wfv now\n  guess get \"Your guess? \"\n  tries add 1\n  guess ilt secret\n    out prn \"Too low\"\n  guess ogt secret\n    out prn \"Too high\"\n  now oth now\n    out prn \"Right, in @tries tries!\"\n    now ebk now",
    "out": "Your guess? 50\nToo high\nYour guess? 25\nToo low\nYour guess? 42\nRight, in 3 tries!"
   },
   {
    "h": "The finished game",
    "text": [
     "The random secret comes back. now rsd 3 fixes the seed so test runs repeat; remove it to play for real.",
     "Fifteen lines, every one three words apart from the note line. A typed word instead of a number is handled by get for free."
    ],
    "code": "note The guessing game\nnow rsd 3\nsecret is nra&1&100\ntries is 0\nguess mak num\nnow wfv now\n  guess get \"Your guess? \"\n  tries add 1\n  guess ilt secret\n    out prn \"Too low\"\n  guess ogt secret\n    out prn \"Too high\"\n  now oth now\n    out prn \"Right, in @tries tries!\"\n    now ebk now"
   }
  ],
  "lines": [
   {
    "line": "secret is nra&1&100",
    "say": "secret holds a random number between 1 and 100."
   },
   {
    "line": "guess mak num",
    "say": "Make guess as an empty number box."
   },
   {
    "line": "guess ilt secret",
    "say": "If the guess is below the secret, run the lines moved in."
   },
   {
    "line": "guess ogt secret",
    "say": "Otherwise, if the guess is above the secret, run these lines."
   },
   {
    "line": "now wfv now",
    "say": "Repeat the moved-in lines forever, until something leaves."
   },
   {
    "line": "now ebk now",
    "say": "Leave the loop right now."
   },
   {
    "line": "tries add 1",
    "say": "Count one more try."
   },
   {
    "line": "now rsd 3",
    "say": "Seed the random numbers, so every run picks the same ones."
   }
  ],
  "mistakes": [],
  "practice": [
   {
    "q": "Tell the player Getting warm! when the guess is within 5 of the secret.",
    "answer": "nab&guess-secret is how far off the guess is. Test for 0 first (a win), then for 5 or less.",
    "answer_code": "secret is 42\nguess mak num\nnow wfv now\n  guess get \"Your guess? \"\n  away is nab&guess-secret\n  away ieq 0\n    out prn \"Right!\"\n    now ebk now\n  away ile 5\n    out prn \"Getting warm!\"\n  guess ilt secret\n    out prn \"Too low\"\n  now oth now\n    out prn \"Too high\"",
    "answer_out": "Your guess? 50\nToo high\nYour guess? 44\nGetting warm!\nToo high\nYour guess? 42\nRight!"
   },
   {
    "q": "Give the player only 7 tries, and reveal the secret if they run out.",
    "answer": "A wlt loop stops after 7 passes. A won box remembers whether the player got it, so the line after the loop can pick the right message.",
    "answer_code": "secret is 42\nwon is nay\nguess mak num\ntries is 0\ntries wlt 7\n  tries add 1\n  guess get \"Your guess? \"\n  guess ieq secret\n    won is yes\n    now ebk now\nwon ieq yes\n  out prn \"Right, in @tries tries!\"\nnow oth now\n  out prn \"Out of tries! It was @secret.\"",
    "answer_out": "Your guess? 1\nYour guess? 2\nYour guess? 3\nYour guess? 4\nYour guess? 5\nYour guess? 6\nYour guess? 7\nOut of tries! It was 42."
   },
   {
    "q": "After a game, ask if they want another, and keep going until they say no.",
    "answer": "Put the game in its own function, then call it inside a forever loop that leaves when the answer is no.",
    "answer_code": "now wfv now\n  now play_game now\n  again get \"Play again? \"\n  now ebk again==\"no\"\nout prn \"Thanks for playing!\"\n\nplay_game dfn now\n  secret is 2\n  guess mak num\n  now wfv now\n    guess get \"Your guess? \"\n    now ebk guess==secret\n  out prn \"Right!\"",
    "answer_out": "Your guess? 2\nRight!\nPlay again? yes\nYour guess? 1\nYour guess? 2\nRight!\nPlay again? no\nThanks for playing!"
   }
  ],
  "watch_out": [
   "When a step misbehaves, set a red dot with F9 and watch it with F6."
  ],
  "recap": [
   "Plan a program as a chain of small, runnable steps.",
   "Pick random numbers with nra, and make them repeatable with rsd.",
   "Choose among three outcomes with ilt, ogt and oth.",
   "Loop until done with wfv and ebk.",
   "Count with a box that grows by 1 each pass."
  ]
 },
 {
  "num": 17,
  "title": "Lists",
  "idea": "A list keeps many values in one name, in order. You can reach any of them by its position, count them, grow and shrink the list, and walk through it. The kind is vec, after C++'s vector.",
  "sections": [
   {
    "h": "Make a list and reach in",
    "text": [
     "Joining values with & makes a list. @ followed by a position reads one item, and putting scores@1 in the first spot changes that item.",
     "Positions start at 0, so in a list of three the last one is at 2."
    ],
    "code": "scores is 90&72&85\nout prn scores@0\nout prn scores@2\nscores@1 is 75\nout prn scores",
    "out": "90\n85\n[90, 75, 85]"
   },
   {
    "h": "A position that isn't there",
    "text": [
     "Asking for position 9 in a three-item list stops the program on that line with a plain message. C++ would quietly read junk memory instead, which is a much worse bug."
    ],
    "code": "scores is 90&72&85\nout prn scores@0\nout prn scores@9",
    "out": "90\n\nThe program stopped on line 3:\n    out prn scores@9\nIt used a position that is not in the collection or text."
   },
   {
    "h": "How many?",
    "text": [
     "cct&scores gives the size. One less than the size is the last position."
    ],
    "code": "scores is 90&72&85\nout prn cct&scores\nlast is cct&scores\nlast asb 1\nout prn scores@last",
    "out": "3\n85"
   },
   {
    "h": "Start empty, then add",
    "text": [
     "mak with vec@num makes an empty list of numbers; vec@txt makes one of texts. add puts a value on the end."
    ],
    "code": "scores mak vec@num\nnames mak vec@txt\nout prn scores\nout prn names\nscores add 90\nscores add 72\nnames add \"Ada\"\nout prn scores\nout prn names",
    "out": "[]\n[]\n[90, 72]\n[Ada]"
   },
   {
    "h": "Changing a list",
    "text": [
     "The l family edits the list in place: lin inserts at a position, lrm removes every copy of a value, ldx removes a position, and lpl pops the last item."
    ],
    "code": "v is 5&3&9\nv add 4\nout prn v\nv lin 0&8\nout prn v\nv lrm 3\nout prn v\nv ldx 0\nout prn v\nv lpl now\nout prn v",
    "out": "[5, 3, 9, 4]\n[8, 5, 3, 9, 4]\n[8, 5, 9, 4]\n[5, 9, 4]\n[5, 9]"
   },
   {
    "h": "Walk and change",
    "text": [
     "fea hands you each item itself, not a copy, so changing s changes the list."
    ],
    "code": "scores is 1&2&3\ns fea scores\n  s aml 10\nout prn scores",
    "out": "[10, 20, 30]"
   },
   {
    "h": "A grid",
    "text": [
     "A list can hold lists. Two @ steps reach a row and then a place in it."
    ],
    "code": "grid mak vec@vec@num\ngrid add 1&2\ngrid add 3&4\nout prn grid\nout prn grid@1@0\ngrid@1@0 is 9\nout prn grid",
    "out": "[[1, 2], [3, 4]]\n3\n[[1, 2], [9, 4]]"
   }
  ],
  "lines": [
   {
    "line": "scores is 90&72&85",
    "say": "Make scores, a list of 90, 72 and 85."
   },
   {
    "line": "scores@1 is 75",
    "say": "Change the item at position 1 to 75."
   },
   {
    "line": "last is cct&scores",
    "say": "last holds how many items scores has."
   },
   {
    "line": "scores mak vec@num",
    "say": "Make scores as an empty list of numbers."
   },
   {
    "line": "v lin 0&8",
    "say": "Insert 8 into v at position 0."
   },
   {
    "line": "v ldx 0",
    "say": "Remove whatever is at position 0 of v."
   },
   {
    "line": "v lso now",
    "say": "Sort v from smallest to biggest."
   },
   {
    "line": "name fea names",
    "say": "Take each item of names in turn, calling it name."
   },
   {
    "line": "grid mak vec@vec@num",
    "say": "Make grid, a list of lists of numbers."
   }
  ],
  "mistakes": [
   {
    "code": "scores is 1&2&3\ns fea scores\n  scores add 4",
    "says": "Line 3: You can't change scores while fea is walking through it: C++ would read memory that is gone. Walk through a copy: copy is scores.",
    "fix": "Walk through a copy of the list, and change the real list inside the loop.",
    "fix_code": "scores is 1&2&3\ncopy is scores\ns fea copy\n  scores add 4\nout prn scores",
    "fix_out": "[1, 2, 3, 4, 4, 4]"
   }
  ],
  "practice": [
   {
    "q": "Make a list of five numbers, sort it, and print the smallest and the biggest.",
    "answer": "After lso the smallest sits first and the biggest last, so cfr and cla pick them out.",
    "answer_code": "v is 5&2&9&1&7\nv lso now\nout prn cfr&v\nout prn cla&v",
    "answer_out": "1\n9"
   },
   {
    "q": "Start an empty list of texts, add three friends, then greet each one with fea.",
    "answer": "mak vec@txt makes the empty list, add fills it, and fea visits each name.",
    "answer_code": "friends mak vec@txt\nfriends add \"Ada\"\nfriends add \"Bob\"\nfriends add \"Cy\"\nf fea friends\n  out prn \"Hello, @f!\"",
    "answer_out": "Hello, Ada!\nHello, Bob!\nHello, Cy!"
   },
   {
    "q": "In the list 4, 8, 15, which position holds 15? Print it.",
    "answer": "Counting from 0, 15 is at position 2.",
    "answer_code": "v is 4&8&15\nout prn v@2",
    "answer_out": "15"
   }
  ],
  "watch_out": [
   "The last position is one less than the size.",
   "@ binds tightly: scores@i+1 is the item at i, plus 1. Make next is i+1 first, then use scores@next.",
   "You can't add to or remove from a list while fea is walking it."
  ],
  "recap": [
   "Make a list with & or start an empty one with mak vec@num.",
   "Read and change items by position with @, counting from 0.",
   "Find the size with cct.",
   "Edit a list with add and the l family: lin, lrm, ldx, lpl, lso, lrv, luq, lsu, lfl, lrs, lwp.",
   "Walk through a list with fea, or by position with flt.",
   "Build a grid as a list of lists."
  ]
 },
 {
  "num": 18,
  "title": "Asking a List",
  "idea": "The c family asks a list questions and hands back an answer, while the list stays exactly as it was. You can total it, find its biggest or smallest, its average, search it, or get a sorted copy to print.",
  "sections": [
   {
    "h": "Totals and extremes",
    "text": [
     "For 2, 4 and 6: three items, a sum of 12, a product of 48, a biggest of 6 and a smallest of 2."
    ],
    "code": "v is 2&4&6\nout prn cct&v\nout prn csm&v\nout prn cpd&v\nout prn cmx&v\nout prn cmn&v",
    "out": "3\n12\n48\n6\n2"
   },
   {
    "h": "What's typical",
    "text": [
     "cav adds up and divides by the count. cme sorts and picks the middle one. cde measures how spread out the values are."
    ],
    "code": "v is 2&4&9\nout prn cav&v\nout prn cme&v\nw is 2&4&6\nout prn cde&w",
    "out": "5\n4\n1.63299"
   },
   {
    "h": "Searching",
    "text": [
     "chs answers yes or nay. chm counts matches. cps gives the first matching position, or -1 when there's none. cfr and cla read the two ends."
    ],
    "code": "v is 5&9&2&9\nout prn chs&v&9\nout prn chs&v&7\nout prn chm&v&9\nout prn cps&v&9\nout prn cps&v&7\nout prn cfr&v\nout prn cla&v",
    "out": "yes\nnay\n2\n1\n-1\n5\n9"
   },
   {
    "h": "A random pick",
    "text": [
     "cra hands back one item chosen at random, so each run may print a different snack."
    ],
    "code": "snacks is \"apple\"&\"plum\"&\"pear\"\nout prn cra&snacks"
   },
   {
    "h": "Changed copies",
    "text": [
     "cso and crv give back a new sorted or reversed list; v itself still prints in its old order. ctx glues the items into one text with the separator you give between them."
    ],
    "code": "v is 3&1&2\nout prn cso&v\nout prn crv&v\nout prn v\nnames is \"Ada\"&\"Bob\"&\"Cy\"\nout prn ctx&names&\", \"",
    "out": "[1, 2, 3]\n[2, 1, 3]\n[3, 1, 2]\nAda, Bob, Cy"
   }
  ],
  "lines": [
   {
    "line": "out prn csm&v",
    "say": "Print all the items of v added together."
   },
   {
    "line": "out prn cmx&v",
    "say": "Print the biggest item in v."
   },
   {
    "line": "out prn cav&v",
    "say": "Print the average of v."
   },
   {
    "line": "out prn chs&v&9",
    "say": "Print yes if v holds a 9, otherwise nay."
   },
   {
    "line": "out prn cps&v&9",
    "say": "Print the position of the first 9, or -1."
   },
   {
    "line": "out prn cso&v",
    "say": "Print a sorted copy of v, leaving v alone."
   },
   {
    "line": "out prn ctx&names&\", \"",
    "say": "Print the names joined into one text with a comma and space between."
   }
  ],
  "mistakes": [],
  "practice": [
   {
    "q": "Store the scores 70, 85, 90 and 60, then print the average, the best and the worst.",
    "answer": "cav, cmx and cmn answer the three questions in one line each.",
    "answer_code": "scores is 70&85&90&60\nout prn cav&scores\nout prn cmx&scores\nout prn cmn&scores",
    "answer_out": "76.25\n90\n60"
   },
   {
    "q": "Does the list 3, 7, 7, 1 contain a 7, and how many times?",
    "answer": "chs says whether it is there; chm says how often.",
    "answer_code": "v is 3&7&7&1\nout prn chs&v&7\nout prn chm&v&7",
    "answer_out": "yes\n2"
   },
   {
    "q": "Print a sorted copy of 4, 2, 8 and then the list itself, to show it didn't change.",
    "answer": "cso builds a new list; v keeps its order.",
    "answer_code": "v is 4&2&8\nout prn cso&v\nout prn v",
    "answer_out": "[2, 4, 8]\n[4, 2, 8]"
   }
  ],
  "watch_out": [
   "ctx and tsp undo each other: tsp breaks a text into a list, ctx puts a list back into one text."
  ],
  "recap": [
   "Count, total and multiply a list with cct, csm and cpd.",
   "Find the biggest and smallest with cmx and cmn.",
   "Get the average, median and spread with cav, cme and cde.",
   "Search with chs, chm and cps, and read the ends with cfr and cla.",
   "Get a sorted or reversed copy with cso and crv, and join items into text with ctx."
  ]
 },
 {
  "num": 19,
  "title": "Maps",
  "idea": "A map looks things up by a key instead of a position, the way a dictionary looks up a word to find its meaning. You choose the kinds of key and value, store and read with @, and walk through every pair in key order.",
  "sections": [
   {
    "h": "Make a map",
    "text": [
     "map@txt@num says the keys are texts and the values are numbers. @ with a key stores a value or reads it back.",
     "A map prints its pairs in curly marks, sorted by key."
    ],
    "code": "ages mak map@txt@num\nages@\"Ada\" is 36\nages@\"Bob\" is 41\nout prn ages\nout prn ages@\"Ada\"",
    "out": "{Ada: 36, Bob: 41}\n36"
   },
   {
    "h": "Check before you read",
    "text": [
     "chs asks whether a key is in the map, and gives yes or nay."
    ],
    "code": "ages mak map@txt@num\nages@\"Ada\" is 36\nout prn chs&ages&\"Ada\"\nout prn chs&ages&\"Zed\"",
    "out": "yes\nnay"
   },
   {
    "h": "A missing key appears",
    "text": [
     "Reading a key that isn't there quietly adds it with the value 0. No warning is shown, so ask with chs first when that matters."
    ],
    "code": "ages mak map@txt@num\nout prn ages@\"Zed\"\nout prn ages",
    "out": "0\n{Zed: 0}"
   },
   {
    "h": "Counting words",
    "text": [
     "That silent 0 is useful. Each word of the text adds 1 under its own key, and the map ends up holding a count for every word."
    ],
    "code": "counts mak map@txt@num\ntext is \"the cat and the dog and the fish\"\nword fea twd&text\n  counts@word add 1\nout prn counts",
    "out": "{and: 2, cat: 1, dog: 1, fish: 1, the: 3}"
   },
   {
    "h": "Taking keys out",
    "text": [
     "lrm removes one key, cct tells you how many keys are left, and lwp empties the map."
    ],
    "code": "ages is map&\"Ada\"&36\nages add \"Bob\"&41\nages lrm \"Ada\"\nout prn ages\nout prn cct&ages\nages lwp now\nout prn ages",
    "out": "{Bob: 41}\n1\n{}"
   },
   {
    "h": "Walking a map",
    "text": [
     "fea with two names joined by & hands you each key and its value. They come out in key order, so Ada comes before Bob."
    ],
    "code": "ages mak map@txt@num\nages@\"Bob\" is 41\nages@\"Ada\" is 36\nname&age fea ages\n  out prn \"@name is @age\"",
    "out": "Ada is 36\nBob is 41"
   },
   {
    "h": "A hash map",
    "text": [
     "hsh works the same way and is often faster on big maps, but its keys come in no set order. Stick with map unless speed becomes a problem."
    ],
    "code": "ages mak hsh@txt@num\nages@\"Ada\" is 36\nout prn ages@\"Ada\"\nout prn chs&ages&\"Ada\"",
    "out": "36\nyes"
   }
  ],
  "lines": [
   {
    "line": "ages mak map@txt@num",
    "say": "Make ages, an empty map from texts to numbers."
   },
   {
    "line": "ages@\"Ada\" is 36",
    "say": "Store 36 under the key Ada."
   },
   {
    "line": "out prn ages@\"Ada\"",
    "say": "Print the value kept under Ada."
   },
   {
    "line": "out prn chs&ages&\"Zed\"",
    "say": "Print yes if Zed is a key, otherwise nay."
   },
   {
    "line": "counts@word add 1",
    "say": "Add 1 to the count kept under this word."
   },
   {
    "line": "ages lrm \"Ada\"",
    "say": "Take the key Ada out of the map."
   },
   {
    "line": "name&age fea ages",
    "say": "Take each key and value in turn, as name and age."
   },
   {
    "line": "out prn cky&ages",
    "say": "Print a list of all the keys."
   }
  ],
  "mistakes": [],
  "practice": [
   {
    "q": "Make a map of three foods and their prices, then print a line for each, like apple costs 2.",
    "answer": "Store each price under its food name, then walk the map with two names. The lines come out in alphabetical order.",
    "answer_code": "prices mak map@txt@num\nprices@\"apple\" is 2\nprices@\"plum\" is 3\nprices@\"pear\" is 4\nfood&cost fea prices\n  out prn \"@food costs @cost\"",
    "answer_out": "apple costs 2\npear costs 4\nplum costs 3"
   },
   {
    "q": "Make a map with Ada 36 and Bob 41, then print just the list of keys and the list of values.",
    "answer": "cky collects the keys and cvl collects the values, both in key order.",
    "answer_code": "ages mak map@txt@num\nages@\"Ada\" is 36\nages@\"Bob\" is 41\nout prn cky&ages\nout prn cvl&ages",
    "answer_out": "[Ada, Bob]\n[36, 41]"
   },
   {
    "q": "Count the letters in the word noon with a map from letters to numbers.",
    "answer": "Each letter adds 1 under its own key, starting from the silent 0.",
    "answer_code": "counts mak map@ltr@num\nc fea \"noon\"\n  counts@c add 1\nout prn counts",
    "answer_out": "{n: 2, o: 2}"
   }
  ],
  "watch_out": [
   "Reading a missing key adds it with 0, without a warning. Check with chs when that matters."
  ],
  "recap": [
   "Make a map with mak map@key@value, or start one with map& and add.",
   "Store and read values by key with @.",
   "Ask whether a key exists with chs before reading it.",
   "Remove keys with lrm, count them with cct, and wipe them with lwp.",
   "Walk every key and value with k&v fea, in key order.",
   "Use hsh when a big map needs to be faster and order doesn't matter."
  ]
 },
 {
  "num": 20,
  "title": "Other Collections",
  "idea": "Lists and maps cover most jobs, but some jobs fit a special collection better. This chapter tours them: sets for keeping things once, stacks and queues for deciding who goes next, heaps for the biggest first, and small holders like pairs, tuples and maybes.",
  "sections": [
   {
    "h": "A set keeps each thing once",
    "text": [
     "Adding cat a second time changes nothing; a set holds each value only once, in order. chs on a set is the quickest way to ask whether you've seen something.",
     "bag is the same idea with no order, and usually faster when big."
    ],
    "code": "seen mak set@txt\nseen add \"cat\"\nseen add \"dog\"\nseen add \"cat\"\nout prn seen\nout prn cct&seen\nout prn chs&seen&\"dog\"\nseen lrm \"cat\"\nout prn seen",
    "out": "{cat, dog}\n2\nyes\n{dog}"
   },
   {
    "h": "A stack: last in, first out",
    "text": [
     "Like a pile of plates, you add on top and take from the top. @top peeks at the top item and lpl removes it."
    ],
    "code": "plates mak stk@num\nplates add 1\nplates add 2\nplates add 3\nout prn plates@top\nplates lpl now\nout prn plates@top\nout prn cct&plates",
    "out": "3\n2\n2"
   },
   {
    "h": "A queue: first in, first out",
    "text": [
     "Like a line at a shop, new arrivals join the back and the front leaves first. @front peeks at the front item."
    ],
    "code": "line mak que@txt\nline add \"Ada\"\nline add \"Bob\"\nout prn line@front\nline lpl now\nout prn line@front",
    "out": "Ada\nBob"
   },
   {
    "h": "A heap: biggest first",
    "text": [
     "However the items went in, @top always shows the biggest one. Good for jobs ranked by importance."
    ],
    "code": "jobs mak hep@num\njobs add 3\njobs add 9\njobs add 5\nout prn jobs@top\njobs lpl now\nout prn jobs@top",
    "out": "9\n5"
   },
   {
    "h": "Quick at both ends",
    "text": [
     "A dqu can add or remove at the front as cheaply as at the back. lpf pops the first item, and @ still reaches any position.",
     "A lst is also quick at both ends, but you have to walk through it; @ can't jump to a position."
    ],
    "code": "line mak dqu@num\nline add 2\nline add 3\nline lin 0&1\nout prn line\nline lpf now\nout prn line\nout prn line@0",
    "out": "[1, 2, 3]\n[2, 3]\n2"
   },
   {
    "h": "A pair",
    "text": [
     "par holds exactly two things, reached with @first and @second. par& builds one in a single line."
    ],
    "code": "spot is par&3&4\nout prn spot\nout prn spot@first\nout prn spot@second\nnamed mak par@txt@num\nnamed@first is \"Ada\"\nnamed@second is 36\nout prn named",
    "out": "(3, 4)\n3\n4\n(Ada, 36)"
   },
   {
    "h": "Maybe a value",
    "text": [
     "An opt holds either a value or nothing, written nil. @value_or&0 reads the value, or 0 when it's empty."
    ],
    "code": "found mak opt@num\nfound ieq nil\n  out prn \"nothing yet\"\nout prn found@value_or&0\nfound is 7\nfound ine nil\n  out prn found@value",
    "out": "nothing yet\n0\n7"
   }
  ],
  "lines": [
   {
    "line": "seen mak set@txt",
    "say": "Make seen, an empty set of texts."
   },
   {
    "line": "plates mak stk@num",
    "say": "Make plates, an empty stack of numbers."
   },
   {
    "line": "out prn plates@top",
    "say": "Print the item on top of the stack."
   },
   {
    "line": "line mak que@txt",
    "say": "Make line, an empty queue of texts."
   },
   {
    "line": "jobs mak hep@num",
    "say": "Make jobs, a heap that always shows its biggest number."
   },
   {
    "line": "days mak arr@num@7",
    "say": "Make days, an array of exactly 7 numbers, all 0."
   },
   {
    "line": "spot is par&3&4",
    "say": "Make spot, a pair holding 3 and 4."
   },
   {
    "line": "person is tup&\"Ada\"&36&yes",
    "say": "Make person, a tuple of a text, a number and a yes."
   },
   {
    "line": "found mak opt@num",
    "say": "Make found, a maybe-number that starts empty."
   },
   {
    "line": "thing mak alt@num@txt",
    "say": "Make thing, which can hold either a number or a text."
   }
  ],
  "mistakes": [
   {
    "code": "plates mak stk@num\nplates add 1\nout prn plates",
    "says": "Line 3: A stack or a queue can only be read from one end. Print its top: s@top.",
    "fix": "A stack only shows one end, so print the top item with @top instead of the whole stack.",
    "fix_code": "plates mak stk@num\nplates add 1\nout prn plates@top",
    "fix_out": "1"
   }
  ],
  "practice": [
   {
    "q": "Find how many different letters are in banana, using a set.",
    "answer": "Each letter goes into the set, and repeats are dropped, so b, a and n are left.",
    "answer_code": "letters mak set@ltr\nc fea \"banana\"\n  letters add c\nout prn cct&letters",
    "answer_out": "3"
   },
   {
    "q": "Add 5 to a bag twice and print its size.",
    "answer": "A bag keeps each value once, so the size is 1.",
    "answer_code": "seen mak bag@num\nseen add 5\nseen add 5\nout prn cct&seen",
    "answer_out": "1"
   },
   {
    "q": "Put Ada, Bob and Cy in a queue, then print who is at the front after one person leaves.",
    "answer": "Ada joined first, so she leaves first, and Bob is at the front.",
    "answer_code": "line mak que@txt\nline add \"Ada\"\nline add \"Bob\"\nline add \"Cy\"\nline lpl now\nout prn line@front",
    "answer_out": "Bob"
   }
  ],
  "watch_out": [
   "A stack or queue can't be printed whole; you only see the next item.",
   "For an alt called thing, thing@txt reads its text. If thing holds a number at that moment, the program stops and says so."
  ],
  "recap": [
   "Keep things once with a set or a bag.",
   "Use a stack for last in, first out, and a queue for first in, first out.",
   "Get the biggest first from a heap.",
   "Add at both ends with dqu or lst, and pop the front with lpf.",
   "Hold a fixed size with arr, two things with par, several with tup.",
   "Hold a value that may be missing with opt, or one of several kinds with alt."
  ]
 },
 {
  "num": 21,
  "title": "Functions",
  "idea": "A function is your own named machine: values go in, work happens, and maybe an answer comes out. dfn names it, dpm lists what it takes, and ert hands back the answer. Functions can sit anywhere in the file, even below the lines that use them.",
  "sections": [
   {
    "h": "Your first function",
    "text": [
     "add_up promises a number with dfn num, takes a and b with dpm, and returns their sum with ert.",
     "It is written after the line that uses it. Order doesn't matter in English++, so no prototype is needed."
    ],
    "code": "out prn add_up&1&2\n\nadd_up dfn num\n  a dpm num\n  b dpm num\n  add_up ert a+b",
    "out": "3"
   },
   {
    "h": "A function that just does a job",
    "text": [
     "hello says now instead of a kind, so it gives nothing back. It runs on its own line: now in the first spot, its name in the middle, its value last."
    ],
    "code": "now hello \"Ada\"\nnow hello \"Bob\"\n\nhello dfn now\n  who dpm txt\n  out prn \"Hello, @who!\"",
    "out": "Hello, Ada!\nHello, Bob!"
   },
   {
    "h": "Leaving early",
    "text": [
     "ert jumps out at once. In a function that returns nothing, the line is check_age ert now, starting with the function's own name."
    ],
    "code": "now check_age 5\nnow check_age 20\n\ncheck_age dfn now\n  age dpm num\n  age ilt 13\n    out prn \"Too young.\"\n    check_age ert now\n  out prn \"Welcome!\"",
    "out": "Too young.\nWelcome!"
   },
   {
    "h": "A default value",
    "text": [
     "Give dpm a value instead of a kind and that value is used whenever the caller leaves it out."
    ],
    "code": "now hello \"Ada\"\nnow hello \"Bob\"&\"Hi\"\n\nhello dfn now\n  who dpm txt\n  word dpm \"Hello\"\n  out prn \"@word @who\"",
    "out": "Hello Ada\nHi Bob"
   },
   {
    "h": "A copy or the real box",
    "text": [
     "A plain parameter is a copy, so try_copy can't change x. ref@ hands over the real box, so try_ref can."
    ],
    "code": "x is 1\nnow try_copy x\nout prn x\nnow try_ref x\nout prn x\n\ntry_copy dfn now\n  n dpm num\n  n add 1\n\ntry_ref dfn now\n  n dpm ref@num\n  n add 1",
    "out": "1\n2"
   },
   {
    "h": "Two answers back",
    "text": [
     "tup@num@num promises two numbers. The caller opens them into q and r in one line."
    ],
    "code": "q&r is divide&17&5\nout prn \"@q, with @r left over\"\n\ndivide dfn tup@num@num\n  a dpm num\n  b dpm num\n  whole is a/b\n  rest is a%b\n  divide ert whole&rest",
    "out": "3, with 2 left over"
   },
   {
    "h": "A function that calls itself",
    "text": [
     "factorial calls itself with a smaller number each time, and stops at 1. Every recursive function needs a way out like that."
    ],
    "code": "out prn factorial&5\n\nfactorial dfn num\n  n dpm num\n  n ile 1\n    factorial ert 1\n  smaller is factorial&n-1\n  factorial ert n*smaller",
    "out": "120"
   }
  ],
  "lines": [
   {
    "line": "add_up dfn num",
    "say": "Define add_up, a function that gives back a number."
   },
   {
    "line": "a dpm num",
    "say": "It takes a number, called a."
   },
   {
    "line": "add_up ert a+b",
    "say": "add_up gives back a+b and leaves."
   },
   {
    "line": "out prn add_up&1&2",
    "say": "Run add_up with 1 and 2, and print its answer."
   },
   {
    "line": "check_age ert now",
    "say": "Leave check_age right here, giving nothing back."
   },
   {
    "line": "word dpm \"Hello\"",
    "say": "It takes a text called word, which is Hello if none is given."
   },
   {
    "line": "n dpm ref@num",
    "say": "It takes the caller's real number box, not a copy."
   },
   {
    "line": "score mgl 0",
    "say": "Make score, a box every function can see, starting at 0."
   },
   {
    "line": "also mrf x",
    "say": "Make also a second name for the box x."
   }
  ],
  "mistakes": [
   {
    "code": "out prn add_up&1\n\nadd_up dfn num\n  a dpm num\n  b dpm num\n  add_up ert a+b",
    "says": "Line 1: add_up takes 2 values, but it was given 1.",
    "fix": "Give add_up both of the values it asks for.",
    "fix_code": "out prn add_up&1&2\n\nadd_up dfn num\n  a dpm num\n  b dpm num\n  add_up ert a+b",
    "fix_out": "3"
   },
   {
    "code": "out prn add_up&1&\"two\"\n\nadd_up dfn num\n  a dpm num\n  b dpm num\n  add_up ert a+b",
    "says": "Line 1: add_up wants a whole number for b, but \"two\" is a text.",
    "fix": "Hand add_up a number for b, not a text.",
    "fix_code": "out prn add_up&1&2\n\nadd_up dfn num\n  a dpm num\n  b dpm num\n  add_up ert a+b",
    "fix_out": "3"
   },
   {
    "code": "out prn six&\n\nsix dfn num\n  x is 6",
    "says": "Line 3: six promises to give back a whole number, but it never does. Add a line: six ert ...",
    "fix": "Add a line that returns the value, such as six ert x."
   },
   {
    "code": "add dfn num\n  a dpm num\n  add ert a",
    "says": "Line 1: add is a root, so it can't be a function's name: lines would read it as the root. Pick another name.",
    "fix": "Pick a name that isn't a root, such as add_one or plus."
   },
   {
    "code": "now make_it now\nout prn secret\n\nmake_it dfn now\n  secret is 5",
    "says": "Line 2: I don't know secret yet. Make it first, like secret is 0.",
    "fix": "Make secret in the main program, or have make_it give the value back with ert."
   },
   {
    "code": "x is 1\nout prn get_x&\n\nget_x dfn num\n  get_x ert x",
    "says": "Line 5: x belongs to the main program, so get_x can't see it. Hand it in with dpm, or make it with mgl.",
    "fix": "Hand x in as a parameter with dpm, or make it with mgl at the top level."
   },
   {
    "code": "scores is 1&2&3\nnow wipe_it scores\n\nwipe_it dfn now\n  v dpm see@vec@num\n  v lwp now",
    "says": "Line 6: v is only a look at the real thing (see@), so it can't change. To change it, take it with ref@.",
    "fix": "Take the list with ref@ instead of see@ when the function needs to change it.",
    "fix_code": "scores is 1&2&3\nnow wipe_it scores\nout prn scores\n\nwipe_it dfn now\n  v dpm ref@vec@num\n  v lwp now"
   }
  ],
  "practice": [
   {
    "q": "Write twice, which takes a number and gives back double it, then print twice&21.",
    "answer": "One parameter, and ert hands back n*2.",
    "answer_code": "out prn twice&21\n\ntwice dfn num\n  n dpm num\n  twice ert n*2",
    "answer_out": "42"
   },
   {
    "q": "Write biggest, which returns the largest number in a list without using cmx.",
    "answer": "Start with the first item as the best so far, walk the list, and replace it whenever something bigger turns up.",
    "answer_code": "v is 3&9&4\nout prn biggest&v\n\nbiggest dfn num\n  list dpm see@vec@num\n  best is list@0\n  x fea list\n    x igt best\n      best is x\n  biggest ert best",
    "answer_out": "9"
   },
   {
    "q": "Write area, which takes a width and a height and gives back width times height. Print area&3&4.",
    "answer": "Two parameters and one ert line.",
    "answer_code": "out prn area&3&4\n\narea dfn num\n  w dpm num\n  h dpm num\n  area ert w*h",
    "answer_out": "12"
   }
  ],
  "watch_out": [
   "One word holds one function call. Do nested calls in two steps, each with its own name.",
   "Boxes made inside a function vanish when it ends, and a function can't see the main program's boxes unless they are handed in or made with mgl.",
   "Keep globals rare: when any function may change a box, it is hard to tell which one did."
  ],
  "recap": [
   "Define a function with dfn, its inputs with dpm, and its answer with ert.",
   "Call a function inside a line with name&value&value, or alone with now name value.",
   "Leave early with ert, and give parameters default values.",
   "Pass a copy, the real box (ref@), or a look-only view (see@).",
   "Share a box with mgl, and give a box a second name with mrf or mlo.",
   "Return several answers with tup@, and let a function call itself."
  ]
 },
 {
  "num": 22,
  "title": "Functions in a Name",
  "idea": "A function can live in a name, just like a number does, and be handed to other functions. dlm makes such a function, often called a lambda, and it can see the boxes around it. With cft, cmp and lso you can filter, transform and sort a whole list in a few readable lines.",
  "sections": [
   {
    "h": "A function in a name",
    "text": [
     "dlm is written like dfn: dpm lines for inputs, an ert line for the answer. twice is then used like any other function."
    ],
    "code": "twice dlm num\n  n dpm num\n  twice ert n*2\nout prn twice&21",
    "out": "42"
   },
   {
    "h": "It sees the boxes around it",
    "text": [
     "plus_bonus reads bonus, which was made outside it. A dfn function couldn't do that; a dlm function can."
    ],
    "code": "bonus is 100\nplus_bonus dlm num\n  n dpm num\n  plus_bonus ert n+bonus\nout prn plus_bonus&5",
    "out": "105"
   },
   {
    "h": "Keep only some",
    "text": [
     "big answers yes or nay for each number. cft keeps the ones big says yes to, and builds a new list."
    ],
    "code": "v is 1&5&2&8\nbig dlm yno\n  n dpm num\n  big ert n>2\nout prn cft&v&big",
    "out": "[5, 8]"
   },
   {
    "h": "Change every item",
    "text": [
     "cmp sends each item through square and collects the results in a new list."
    ],
    "code": "v is 1&2&3\nsquare dlm num\n  n dpm num\n  square ert n*n\nout prn cmp&v&square",
    "out": "[1, 4, 9]"
   },
   {
    "h": "Sort your own way",
    "text": [
     "lso can take a function that compares two items. bigger_first says a goes first when it is larger, so the list ends up biggest to smallest."
    ],
    "code": "v is 3&1&2\nbigger_first dlm yno\n  a dpm num\n  b dpm num\n  bigger_first ert a>b\nv lso bigger_first\nout prn v",
    "out": "[3, 2, 1]"
   },
   {
    "h": "The kind of a function",
    "text": [
     "fun@num@txt means a function that gives back a number and takes a text. A box of that kind can hold sizer, and a parameter of that kind lets run_twice take a function as input."
    ],
    "code": "say_size mak fun@num@txt\nsizer dlm num\n  s dpm txt\n  sizer ert tsz&s\nsay_size is sizer\nout prn say_size&\"hello\"\nout prn run_twice&sizer\n\nrun_twice dfn num\n  f dpm fun@num@txt\n  a is f&\"one\"\n  b is f&\"three\"\n  run_twice ert a+b",
    "out": "5\n8"
   }
  ],
  "lines": [
   {
    "line": "twice dlm num",
    "say": "Define twice, a function in a name that gives back a number."
   },
   {
    "line": "twice ert n*2",
    "say": "twice gives back n times 2."
   },
   {
    "line": "big dlm yno",
    "say": "Define big, a function that answers yes or nay."
   },
   {
    "line": "out prn cft&v&big",
    "say": "Print the items of v that big says yes to."
   },
   {
    "line": "out prn cmp&v&square",
    "say": "Print a new list with every item of v put through square."
   },
   {
    "line": "v lso bigger_first",
    "say": "Sort v, using bigger_first to decide which goes first."
   },
   {
    "line": "say_size mak fun@num@txt",
    "say": "Make say_size, a box that can hold a function from text to number."
   },
   {
    "line": "f dpm fun@num@txt",
    "say": "The function takes another function, called f, as a parameter."
   }
  ],
  "mistakes": [],
  "practice": [
   {
    "q": "From a list of words, keep only the ones with more than 3 letters and print them.",
    "answer": "longer measures each word with tsz and says yes when it is over 3. cft keeps those.",
    "answer_code": "words is \"cat\"&\"horse\"&\"dog\"&\"zebra\"\nlonger dlm yno\n  w dpm txt\n  size is tsz&w\n  longer ert size>3\nout prn cft&words&longer",
    "answer_out": "[horse, zebra]"
   },
   {
    "q": "Add 10 to every number in 1, 2, 3 using cmp and a lambda.",
    "answer": "plus_ten gives back n+10, and cmp runs it on each item.",
    "answer_code": "v is 1&2&3\nplus_ten dlm num\n  n dpm num\n  plus_ten ert n+10\nout prn cmp&v&plus_ten",
    "answer_out": "[11, 12, 13]"
   },
   {
    "q": "Keep only the even numbers from 1 to 6.",
    "answer": "even says yes when n%2 is 0, and cft keeps those numbers.",
    "answer_code": "v is 1&2&3&4&5&6\neven dlm yno\n  n dpm num\n  even ert n%2==0\nout prn cft&v&even",
    "answer_out": "[2, 4, 6]"
   }
  ],
  "watch_out": [
   "One word holds one function call, so nest calls in separate lines."
  ],
  "recap": [
   "Make a function in a name with dlm.",
   "Let a lambda read the boxes around it.",
   "Filter a list with cft and transform it with cmp.",
   "Sort with your own rule using lso and a compare function.",
   "Write a function's kind with fun@, and pass functions as parameters."
  ]
 },
 {
  "num": 23,
  "title": "Lists and Functions Together",
  "idea": "A function kept in a name can be handed to a list, and the list uses it to answer bigger questions. You can test every item, roll a whole list into one value, walk two lists side by side, and cut, count, group and search lists in a line each.",
  "sections": [
   {
    "h": "Does every item pass?",
    "text": [
     "passed is a small yes-or-nay test: is the number over 80? cea asks whether all scores pass it, can asks whether at least one does, and cnn asks whether none do.",
     "Only 85 and 92 pass, so the answers are nay, yes, nay."
    ],
    "code": "scores is 70&85&92\npassed dlm yno\n  n dpm num\n  passed ert n>80\nout prn cea&scores&passed\nout prn can&scores&passed\nout prn cnn&scores&passed",
    "out": "nay\nyes\nnay"
   },
   {
    "h": "Rolling a list into one value",
    "text": [
     "crl takes a list, a starting value, and a two-value function. It folds each item in, one after another.",
     "Starting at 1 and multiplying by 2, 3 and 4 leaves 24."
    ],
    "code": "v is 2&3&4\ntimes dlm num\n  a dpm num\n  b dpm num\n  times ert a*b\nout prn crl&v&1&times",
    "out": "24"
   },
   {
    "h": "Two lists side by side",
    "text": [
     "czp pairs the first name with the first age, then the second with the second. The loop gets both at once through n&a.",
     "cnu hands you a counter with each item, starting at 0."
    ],
    "code": "names is \"Ada\"&\"Bo\"\nages is 10&12\nn&a fea czp&names&ages\n  out prn \"@n is @a\"\nk&n fea cnu&names\n  out prn \"@k: @n\"",
    "out": "Ada is 10\nBo is 12\n0: Ada\n1: Bo"
   },
   {
    "h": "Comparing two lists",
    "text": [
     "cun keeps everything from both lists once, cbt keeps only what they share, and cot keeps what the first has that the second lacks."
    ],
    "code": "a is 1&2&3\nb is 2&3&4\nout prn cun&a&b\nout prn cbt&a&b\nout prn cot&a&b",
    "out": "[1, 2, 3, 4]\n[2, 3]\n[1]"
   },
   {
    "h": "Cutting and counting",
    "text": [
     "ccu&v&1&2 starts at position 1 and takes two items. Leave the count off and you get everything from that spot on.",
     "crg builds a list by counting up to, but not including, the end. A third value sets the step."
    ],
    "code": "v is 5&6&7&8&9\nout prn ccu&v&1&2\nout prn ccu&v&3\nout prn crg&0&5\nout prn crg&0&10&2",
    "out": "[6, 7]\n[8, 9]\n[0, 1, 2, 3, 4]\n[0, 2, 4, 6, 8]"
   },
   {
    "h": "Searching a sorted list by halves",
    "text": [
     "cbf says yes or nay: is the value in the list? cpb gives its position. Both jump to the middle and throw away half each time, so they are quick on long lists.",
     "They only work on a list that is already in order."
    ],
    "code": "sorted is 2&4&6&8&10\nout prn cbf&sorted&6\nout prn cbf&sorted&7\nout prn cpb&sorted&6",
    "out": "yes\nnay\n2"
   },
   {
    "h": "A heap with the smallest on top",
    "text": [
     "mhp makes a heap where the smallest item is always on top, handy for picking the next job.",
     "After 1 is popped, 3 rises to the top."
    ],
    "code": "jobs mak mhp@num\njobs add 5\njobs add 1\njobs add 3\nout prn jobs@top&\njobs lpl now\nout prn jobs@top&",
    "out": "1\n3"
   }
  ],
  "lines": [
   {
    "line": "out prn cea&scores&passed",
    "say": "Print whether every score passes the passed test."
   },
   {
    "line": "out prn can&scores&passed",
    "say": "Print whether at least one score passes."
   },
   {
    "line": "out prn crl&v&1&times",
    "say": "Start at 1 and fold every item of v in with times, then print the result."
   },
   {
    "line": "n&a fea czp&names&ages",
    "say": "Loop over names and ages together, one pair at a time."
   },
   {
    "line": "k&n fea cnu&names",
    "say": "Loop over names with a counter k that starts at 0."
   },
   {
    "line": "out prn ccu&v&1&2",
    "say": "Print two items of v, starting at position 1."
   },
   {
    "line": "out prn cbf&sorted&6",
    "say": "Print whether 6 is in the sorted list."
   },
   {
    "line": "jobs mak mhp@num",
    "say": "Make a heap of numbers that keeps the smallest on top."
   }
  ],
  "mistakes": [],
  "practice": [
   {
    "q": "Make a list of numbers. Add them all up with crl, starting from 0, then check with cea that every one is above 0.",
    "answer": "plus folds the numbers in two at a time, and above is the yes-or-nay test handed to cea.",
    "answer_code": "v is 3&4&5\nplus dlm num\n  a dpm num\n  b dpm num\n  plus ert a+b\nout prn crl&v&0&plus\nabove dlm yno\n  n dpm num\n  above ert n>0\nout prn cea&v&above",
    "answer_out": "12\nyes"
   },
   {
    "q": "Use crg to make the even numbers from 0 up to 8, then print the first three with ccu.",
    "answer": "crg&0&10&2 counts 0, 2, 4, 6, 8. ccu then cuts from position 0 and keeps three.",
    "answer_code": "v is crg&0&10&2\nout prn ccu&v&0&3",
    "answer_out": "[0, 2, 4]"
   },
   {
    "q": "Two teams list who is coming. Print who is on both lists.",
    "answer": "cbt keeps only the items both lists share.",
    "answer_code": "a is 1&2&3\nb is 2&3&4\nout prn cbt&a&b",
    "answer_out": "[2, 3]"
   }
  ],
  "watch_out": [
   "cbf and cpb assume the list is already sorted. On an unsorted list they quietly give wrong answers, so sort first."
  ],
  "recap": [
   "Ask whether all, any or none of a list passes a test.",
   "Fold a list into one value with crl.",
   "Walk two lists together with czp, or number items with cnu.",
   "Find the union, the overlap or the difference of two lists.",
   "Cut part of a list, count out a new one, and search a sorted list by halves.",
   "Keep the smallest item on top with mhp."
  ]
 },
 {
  "num": 24,
  "title": "More About Functions",
  "idea": "Functions get a few new tricks here. One can take as many values as you hand it, keep a name alive between calls, work on its own copies, be worked out while the program builds, hand out values one at a time, or schedule cleanup for when a block ends.",
  "sections": [
   {
    "h": "As many values as you like",
    "text": [
     "When the last parameter is a list, every leftover value lands in it. add_all sums whatever it gets, four values or one."
    ],
    "code": "out prn add_all&1&2&3&4\nout prn add_all&5\n\nadd_all dfn num\n  xs dpm vec@num\n  add_all ert csm&xs",
    "out": "10\n5"
   },
   {
    "h": "A name that survives the call",
    "text": [
     "msv makes a name that is set up once, on the first call, and keeps its value afterwards. Each call to tick bumps the same n."
    ],
    "code": "out prn tick&\nout prn tick&\nout prn tick&\n\ntick dfn num\n  n msv 0\n  n add 1\n  tick ert n",
    "out": "1\n2\n3"
   },
   {
    "h": "Working on copies",
    "text": [
     "dlv takes copies of the outside names at the moment it is made. copy keeps raising its own x, while the real x stays at 1.",
     "dlm, by contrast, works on the outside names themselves."
    ],
    "code": "x is 1\ncopy dlv num\n  x add 1\n  copy ert x\nout prn copy&\nout prn copy&\nout prn x",
    "out": "2\n3\n1"
   },
   {
    "h": "Worked out at build time",
    "text": [
     "dcx marks a function C++ can finish while it compiles, so the answer is already there when the program starts."
    ],
    "code": "out prn square&5\n\nsquare dcx num\n  n dpm num\n  square ert n*n",
    "out": "25"
   },
   {
    "h": "One value at a time",
    "text": [
     "A generator has the kind gnr@num and hands out values with eyd, pausing until the loop asks for the next.",
     "The forever loop inside evens is fine: it only moves when fea wants another value, and ebk stops the asking after 6."
    ],
    "code": "n fea evens&\n  out prn n\n  n igt 4\n    now ebk now\n\nevens dfn gnr@num\n  i is 0\n  now wfv now\n    evens eyd i\n    i add 2",
    "out": "0\n2\n4\n6"
   },
   {
    "h": "Cleanup that runs last",
    "text": [
     "Lines under bdr wait until the surrounding block finishes, however it finishes. That lets you write the cleanup right beside the setup."
    ],
    "code": "now bdr now\n  out prn \"this comes last\"\nout prn \"this comes first\"",
    "out": "this comes first\nthis comes last"
   }
  ],
  "lines": [
   {
    "line": "xs dpm vec@num",
    "say": "A last parameter that collects every leftover value into a list."
   },
   {
    "line": "n msv 0",
    "say": "Make n once, start it at 0, and keep it between calls."
   },
   {
    "line": "copy dlv num",
    "say": "Make a function in a name that works on its own copies and gives back a number."
   },
   {
    "line": "square dcx num",
    "say": "Make a function C++ can work out while building the program."
   },
   {
    "line": "evens dfn gnr@num",
    "say": "Make a function that hands out numbers one at a time."
   },
   {
    "line": "evens eyd i",
    "say": "Hand over i, then wait for the next request."
   },
   {
    "line": "now bdr now",
    "say": "Run the lines below when the surrounding block ends."
   }
  ],
  "mistakes": [],
  "practice": [
   {
    "q": "Write a function that uses msv to count how often it has been called, and call it three times.",
    "answer": "n is set to 0 only on the first call, then each call adds 1 and returns it.",
    "answer_code": "out prn calls&\nout prn calls&\nout prn calls&\n\ncalls dfn num\n  n msv 0\n  n add 1\n  calls ert n",
    "answer_out": "1\n2\n3"
   },
   {
    "q": "Write a function that takes any number of values and gives back how many it got.",
    "answer": "The leftover values arrive as one list, and cct counts them.",
    "answer_code": "out prn how_many&4&8&15\nout prn how_many&7\n\nhow_many dfn num\n  xs dpm vec@num\n  how_many ert cct&xs",
    "answer_out": "3\n1"
   },
   {
    "q": "Change copy so it uses dlm instead of dlv. What does the last line print now?",
    "answer": "dlm works on the real x, so the outside x has changed too. It prints 2, then 2.",
    "answer_code": "x is 1\nbump dlm num\n  x add 1\n  bump ert x\nout prn bump&\nout prn x",
    "answer_out": "2\n2"
   }
  ],
  "watch_out": [
   "With several bdr blocks, they run in reverse: the one written last runs first."
  ],
  "recap": [
   "Take any number of values through a list as the last parameter.",
   "Keep a value between calls with msv.",
   "Choose dlv for copies or dlm for the real names.",
   "Mark a function with dcx so it is worked out at build time.",
   "Hand out values one at a time with a gnr function and eyd.",
   "Put cleanup under bdr so it runs when the block ends."
  ]
 },
 {
  "num": 25,
  "title": "Checks and Tests",
  "idea": "Instead of running a program and eyeballing the result, you can make it check itself. Should lines stop the program the moment something you were sure of turns out false, and named tests check one thing each when you ask for them.",
  "sections": [
   {
    "h": "Saying what should be true",
    "text": [
     "seq means should equal, and sgt means should be greater than. When both hold, nothing happens and the program carries on."
    ],
    "code": "x is 3\nx seq 3\nx sgt 2\nout prn \"All the checks passed.\"",
    "out": "All the checks passed."
   },
   {
    "h": "When a check fails",
    "text": [
     "Here x is 3 but the line claims 4. The program stops on that line and shows both values, so the last print never runs."
    ],
    "code": "x is 3\nx seq 4\nout prn \"not reached\"",
    "out": "Line 2: x seq 4 is not right: the first is 3, and the second is 4."
   },
   {
    "h": "The whole should family",
    "text": [
     "The six should roots mirror the comparisons you already know: sne, slt, sle, sgt, sge and seq."
    ],
    "code": "a is 2\na sne 3\na slt 3\na sle 2\na sge 2\nout prn \"Fine.\"",
    "out": "Fine."
   },
   {
    "h": "A named test",
    "text": [
     "bts opens a test block with a name. Pressing F5 skips tests and just runs the program, which prints 3.",
     "Build > Run Tests runs the tests instead and reports each one."
    ],
    "code": "out prn add_up&1&2\n\nnow bts \"adding small numbers\"\n  a is add_up&1&2\n  a seq 3\n\nadd_up dfn num\n  a dpm num\n  b dpm num\n  add_up ert a+b",
    "out": "3"
   },
   {
    "h": "A test that fails",
    "text": [
     "The first test claims 2+2 is 5. Run Tests marks it FAILED, quotes line 3 with both values, and still runs the next test, ending with 1 of 2 tests passed."
    ],
    "code": "now bts \"this one is wrong\"\n  x is 2+2\n  x seq 5\n\nnow bts \"this one is right\"\n  x is 2+2\n  x seq 4"
   }
  ],
  "lines": [
   {
    "line": "x seq 3",
    "say": "Check that x equals 3, and stop if it doesn't."
   },
   {
    "line": "x sgt 2",
    "say": "Check that x is greater than 2."
   },
   {
    "line": "a sne 3",
    "say": "Check that a is not 3."
   },
   {
    "line": "a sle 2",
    "say": "Check that a is 2 or less."
   },
   {
    "line": "now bts \"adding small numbers\"",
    "say": "Start a test called adding small numbers."
   }
  ],
  "mistakes": [],
  "practice": [
   {
    "q": "Write is_even, which says yes for an even number, plus two tests: one for 4 and one for 7. Then choose Run Tests.",
    "answer": "Each test calls is_even and checks the answer with seq. Run Tests should report both as passed.",
    "answer_code": "now bts \"4 is even\"\n  r is is_even&4\n  r seq yes\n\nnow bts \"7 is not even\"\n  r is is_even&7\n  r seq nay\n\nis_even dfn yno\n  n dpm num\n  is_even ert n%2==0"
   },
   {
    "q": "Make y hold 10, then check that it is at least 5 and below 20 before printing it.",
    "answer": "sge and slt both hold, so the print runs.",
    "answer_code": "y is 10\ny sge 5\ny slt 20\nout prn y",
    "answer_out": "10"
   },
   {
    "q": "What happens if you change the 20 in that program to 8?",
    "answer": "The slt check fails. The program stops on that line, shows 10 and 8, and never prints y."
   }
  ],
  "watch_out": [
   "A good habit: when you find a bug, first write a test that catches it, then fix it. The test passing proves the fix, and it keeps the bug from coming back."
  ],
  "recap": [
   "State what should be true with seq, sne, slt, sle, sgt and sge.",
   "Read a failed check: it names the line and both values.",
   "Write named tests with now bts.",
   "Run them with Build > Run Tests, while F5 still runs the program."
  ]
 },
 {
  "num": 26,
  "title": "Your Own Kinds of Things",
  "idea": "A class is your own plan for a kind of thing, such as a Dog or a Bank account. The plan lists the data every one carries and the actions it can take, and you can build as many from it as you need. This is how bigger programs keep related data and actions together.",
  "sections": [
   {
    "h": "A plan and one thing made from it",
    "text": [
     "Dog dcl now starts the plan. dfd lines give it fields, and a dfn inside it is a method, something a dog can do.",
     "Printing rex shows every field for free, which C++ would make you write yourself."
    ],
    "code": "rex mak Dog\nrex@name is \"Rex\"\nrex bark now\nout prn rex\n\nDog dcl now\n  name dfd txt\n  age dfd 3\n  bark dfn now\n    out prn \"@name says woof!\"",
    "out": "Rex says woof!\nDog(name: Rex, age: 3)"
   },
   {
    "h": "Methods that use the fields",
    "text": [
     "Inside the class, a method can use the fields by their plain names. grow takes a value and adds it to age, and dog_years gives back age times 7."
    ],
    "code": "rex mak Dog\nout prn rex@dog_years\nrex grow 2\nout prn rex@dog_years\n\nDog dcl now\n  age dfd 3\n  grow dfn now\n    more dpm num\n    age add more\n  dog_years dfn num\n    dog_years ert age*7",
    "out": "21\n35"
   },
   {
    "h": "Setting up at birth",
    "text": [
     "dmk runs on its own whenever a Dog is made, so values handed in with & go straight into the fields. y has a starting value of 1, so it can be left out."
    ],
    "code": "a mak Dog&\"Rex\"\nb mak Dog&\"Tom\"&5\nout prn a\nout prn b\n\nDog dcl now\n  name dfd txt\n  age dfd 1\n  Dog dmk now\n    n dpm txt\n    y dpm 1\n    name is n\n    age is y",
    "out": "Dog(name: Rex, age: 1)\nDog(name: Tom, age: 5)"
   },
   {
    "h": "slf for this very thing",
    "text": [
     "When a parameter and a field share a name, slf@x means the field and plain x means the parameter."
    ],
    "code": "s mak Spot&3\nout prn s@x\n\nSpot dcl now\n  x dfd 0\n  Spot dmk now\n    x dpm num\n    slf@x is x",
    "out": "3"
   },
   {
    "h": "Keeping a field secret",
    "text": [
     "dsc makes money a secret: only Bank's own methods can touch it, and it never shows when the account is printed.",
     "The only way in is pay_in, which refuses amounts that aren't above 0."
    ],
    "code": "acct mak Bank\nacct pay_in 50\nout prn acct@balance\nout prn acct\n\nBank dcl now\n  owner dfd \"Ada\"\n  money dsc 0\n  pay_in dfn now\n    n dpm num\n    n igt 0\n      money add n\n  balance dfn num\n    balance ert money",
    "out": "50\nBank(owner: Ada)"
   },
   {
    "h": "Shared by the whole class",
    "text": [
     "dsh makes one field for the class as a whole, here counting dogs as they are made. dsf makes a class-level function.",
     "Both are reached through the class name, and the lone & runs report with no values."
    ],
    "code": "a mak Dog\nb mak Dog\nout prn Dog@made\nout prn Dog@report&\n\nDog dcl now\n  made dsh 0\n  Dog dmk now\n    made add 1\n  report dsf txt\n    report ert \"Dogs so far: \"+txt&made",
    "out": "2\nDogs so far: 2"
   },
   {
    "h": "Cleanup when a thing goes away",
    "text": [
     "dds is the opposite of dmk: it runs by itself when the thing disappears, which happens when its block ends. So off prints before done."
    ],
    "code": "now bbl now\n  t mak Torch\n  out prn \"using it\"\nout prn \"done\"\n\nTorch dcl now\n  Torch dmk now\n    out prn \"on\"\n  Torch dds now\n    out prn \"off\"",
    "out": "on\nusing it\noff\ndone"
   }
  ],
  "lines": [
   {
    "line": "Dog dcl now",
    "say": "Start the plan for a class called Dog."
   },
   {
    "line": "age dfd 3",
    "say": "Give each dog a field called age that begins at 3."
   },
   {
    "line": "rex mak Dog",
    "say": "Make a new Dog called rex."
   },
   {
    "line": "rex@name is \"Rex\"",
    "say": "Set the name field of rex to Rex."
   },
   {
    "line": "Dog dmk now",
    "say": "Say what happens each time a Dog is made."
   },
   {
    "line": "money dsc 0",
    "say": "Give the class a secret field that starts at 0."
   },
   {
    "line": "area dkn num",
    "say": "Make a method that gives back a number and promises to change no field."
   },
   {
    "line": "made dsh 0",
    "say": "Make one field shared by every thing of the class."
   }
  ],
  "mistakes": [
   {
    "code": "acct mak Bank\nacct@money is 1000000\n\nBank dcl now\n  money dsc 0",
    "says": "Line 2: money is a secret in Bank, so it can only be used inside it.",
    "fix": "Leave the secret alone from outside and change it through the class's own method, such as pay_in.",
    "fix_code": "acct mak Bank\nacct pay_in 70\nout prn acct@balance\n\nBank dcl now\n  money dsc 0\n  pay_in dfn now\n    n dpm num\n    n igt 0\n      money add n\n  balance dfn num\n    balance ert money"
   },
   {
    "code": "Box dcl now\n  w dfd 2\n  grow dkn now\n    w add 1",
    "says": "Line 4: grow is a constant function (dkn), so it can't change w.",
    "fix": "A method that changes a field can't be dkn; make grow a plain dfn and keep dkn for methods that only read.",
    "fix_code": "b mak Box\nb grow now\nout prn b@w\n\nBox dcl now\n  w dfd 2\n  grow dfn now\n    w add 1",
    "fix_out": "3"
   }
  ],
  "practice": [
   {
    "q": "Make a Player class with a name and a score starting at 0, and a win method that adds 10. Make one, win twice, and print it.",
    "answer": "Each win adds 10 to that player's own score, so it ends at 20.",
    "answer_code": "p mak Player\np@name is \"Ada\"\np win now\np win now\nout prn p\n\nPlayer dcl now\n  name dfd txt\n  score dfd 0\n  win dfn now\n    score add 10",
    "answer_out": "Player(name: Ada, score: 20)"
   },
   {
    "q": "Make two dogs from a plan with one age field. Are they equal? What happens after you change one dog's age?",
    "answer": "== compares every field. Same ages give yes; after the change it gives nay.",
    "answer_code": "a mak Dog\nb mak Dog\nout prn a==b\nb@age is 9\nout prn a==b\n\nDog dcl now\n  age dfd 3",
    "answer_out": "yes\nnay"
   },
   {
    "q": "Give a Box with width 2 and height 3 a method that reports its area without changing anything.",
    "answer": "dkn marks area as read-only, and it gives back 2 times 3.",
    "answer_code": "b mak Box\nout prn b@area\n\nBox dcl now\n  w dfd 2\n  h dfd 3\n  area dkn num\n    area ert w*h",
    "answer_out": "6"
   }
  ],
  "watch_out": [
   "Trying to set a secret field from outside the class is refused by the Studio. Go through one of the class's own methods instead."
  ],
  "recap": [
   "Write a class with dcl, fields with dfd and methods with dfn.",
   "Make things with mak, reach in with @, and call methods by name.",
   "Set things up with dmk and clean up with dds.",
   "Use slf, secret fields and hidden methods to keep a class tidy and safe.",
   "Share a field or function across the whole class with dsh and dsf.",
   "Compare two things of the same kind with ==."
  ]
 },
 {
  "num": 27,
  "title": "Children",
  "idea": "A child class starts with everything its parent has and then adds its own parts, so shared code is written once. Children can also redo a parent's function their own way, which lets one list hold different kinds of things that each answer in their own voice.",
  "sections": [
   {
    "h": "Naming the parent",
    "text": [
     "The third word of dcl names the parent: Dog dcl Animal. d gets name and eat from Animal, plus its own tricks and bark.",
     "The parent can sit below the child in the file; English++ orders them for C++."
    ],
    "code": "d mak Dog\nd@name is \"Rex\"\nd eat now\nd bark now\nout prn d\n\nAnimal dcl now\n  name dfd \"?\"\n  eat dfn now\n    out prn \"@name is eating.\"\n\nDog dcl Animal\n  tricks dfd 2\n  bark dfn now\n    out prn \"@name says woof!\"",
    "out": "Rex is eating.\nRex says woof!\nDog(name: Rex, tricks: 2)"
   },
   {
    "h": "Fields for the family",
    "text": [
     "A plain secret is hidden even from children. dfm makes a field the class and its children can use, and dfy does the same for a function.",
     "Dog's report runs rest, which raises energy from 5 to 6."
    ],
    "code": "d mak Dog\nout prn d@report\n\nAnimal dcl now\n  energy dfm 5\n  rest dfy now\n    energy add 1\n\nDog dcl Animal\n  report dfn num\n    now rest now\n    report ert energy",
    "out": "6"
   },
   {
    "h": "Building the parent part first",
    "text": [
     "When the parent's dmk needs values, the child's dmk hands them up with dbs, as its first line. The parent part is always made before the child part."
    ],
    "code": "d mak Dog&\"Rex\"\nout prn d\n\nAnimal dcl now\n  name dfd txt\n  Animal dmk now\n    n dpm txt\n    name is n\n    out prn \"An animal is made.\"\n\nDog dcl Animal\n  tricks dfd 0\n  Dog dmk now\n    given dpm txt\n    now dbs given\n    out prn \"A dog is made.\"",
    "out": "An animal is made.\nA dog is made.\nDog(name: Rex, tricks: 0)"
   },
   {
    "h": "Two parents",
    "text": [
     "A class can have two parents joined with &. With two, name the one dbs is talking to: Animal dbs given."
    ],
    "code": "d mak Dog&\"Rex\"\nout prn d@name\nout prn d@hugs\n\nAnimal dcl now\n  name dfd txt\n  Animal dmk now\n    n dpm txt\n    name is n\n\nFriend dcl now\n  hugs dfd 3\n\nDog dcl Animal&Friend\n  Dog dmk now\n    given dpm txt\n    Animal dbs given",
    "out": "Rex\n3"
   },
   {
    "h": "Redoing a function",
    "text": [
     "dvr lets children redo a function, and dov is the child's own version. An Animal says ..., a Dog says Woof."
    ],
    "code": "a mak Animal\nd mak Dog\nout prn a@sound\nout prn d@sound\n\nAnimal dcl now\n  sound dvr txt\n    sound ert \"...\"\n\nDog dcl Animal\n  sound dov txt\n    sound ert \"Woof\"",
    "out": "...\nWoof"
   },
   {
    "h": "A function every child must supply",
    "text": [
     "dmb has no body: each child has to provide its own. Circle does, so a Circle can be made and asked for its area."
    ],
    "code": "c mak Circle\nout prn c@area\n\nShape dcl now\n  area dmb dec\n\nCircle dcl Shape\n  r dfd 2.0\n  area dov dec\n    area ert npi*r*r",
    "out": "12.5664"
   },
   {
    "h": "Mixed animals in one list",
    "text": [
     "A list of own pointers to Animal can hold both dogs and cats, made with mwn. The loop just asks for a sound and each one gives its own.",
     "This idea is called polymorphism."
    ],
    "code": "pets mak vec@own@Animal\nd mwn Dog\npets add d\nc mwn Cat\npets add c\np fea pets\n  out prn p@sound\n\nAnimal dcl now\n  sound dmb txt\n\nDog dcl Animal\n  sound dov txt\n    sound ert \"Woof\"\n\nCat dcl Animal\n  sound dov txt\n    sound ert \"Meow\"",
    "out": "Woof\nMeow"
   }
  ],
  "lines": [
   {
    "line": "Dog dcl Animal",
    "say": "Make a class Dog whose parent is Animal."
   },
   {
    "line": "Dog dcl Animal&Friend",
    "say": "Make a class Dog with two parents, Animal and Friend."
   },
   {
    "line": "now dbs given",
    "say": "Build the parent part first, handing it given."
   },
   {
    "line": "energy dfm 5",
    "say": "Give the class a field its children can use too, starting at 5."
   },
   {
    "line": "rest dfy now",
    "say": "Make a function only the class and its children can run."
   },
   {
    "line": "sound dvr txt",
    "say": "Make a function that gives back text and that children may redo."
   },
   {
    "line": "sound dov txt",
    "say": "Redo the parent's sound function for this class."
   },
   {
    "line": "area dmb dec",
    "say": "Promise an area function that every child must supply."
   }
  ],
  "mistakes": [
   {
    "code": "s mak Shape\n\nShape dcl now\n  area dmb dec",
    "says": "Line 1: Shape can't be made by itself, because area still has to be redone (dmb). Make a child that redoes it.",
    "fix_code": "c mak Circle\nout prn c@area\n\nShape dcl now\n  area dmb dec\n\nCircle dcl Shape\n  r dfd 2.0\n  area dov dec\n    area ert npi*r*r",
    "fix_out": "12.5664",
    "fix": "Make a child that redoes area with dov, and make that child instead of Shape."
   }
  ],
  "practice": [
   {
    "q": "Make a Shape class with an area every child must supply. Give it a Square child with a side and a Circle child with a radius, put one of each in a list of own Shapes, and print each area.",
    "answer": "Each child redoes area its own way, so the loop prints the square's area and then the circle's.",
    "answer_code": "shapes mak vec@own@Shape\ns mwn Square&2.0\nshapes add s\nc mwn Circle&1.0\nshapes add c\nx fea shapes\n  out prn x@area\n\nShape dcl now\n  area dmb dec\n\nSquare dcl Shape\n  side dfd 1.0\n  Square dmk now\n    given dpm dec\n    side is given\n  area dov dec\n    area ert side*side\n\nCircle dcl Shape\n  r dfd 1.0\n  Circle dmk now\n    given dpm dec\n    r is given\n  area dov dec\n    area ert npi*r*r",
    "answer_out": "4\n3.14159"
   },
   {
    "q": "Add a Cat that says Meow next to a Dog that says Woof, and loop over both.",
    "answer": "The list holds own pointers to Animal; each pet answers with its own sound.",
    "answer_code": "pets mak vec@own@Animal\nd mwn Dog\npets add d\nc mwn Cat\npets add c\np fea pets\n  out prn p@sound\n\nAnimal dcl now\n  sound dmb txt\n\nDog dcl Animal\n  sound dov txt\n    sound ert \"Woof\"\n\nCat dcl Animal\n  sound dov txt\n    sound ert \"Meow\"",
    "answer_out": "Woof\nMeow"
   },
   {
    "q": "Why can't you make an Animal by itself when its sound is written with dmb?",
    "answer": "dmb leaves sound without a body, so an Animal on its own would be missing a part. Only a child that redoes sound can be made."
   }
  ],
  "watch_out": [
   "If the parent's dmk takes values, the child must hand them over with dbs; the parent part is always built before the child's own lines run."
  ],
  "recap": [
   "Make a child class by naming a parent as the third word of dcl.",
   "Share fields and functions with children using dfm and dfy.",
   "Hand values to the parent's maker with dbs.",
   "Let children redo a function with dvr and dov, or require it with dmb.",
   "Hold different children in one list and let each answer its own way."
  ]
 },
 {
  "num": 28,
  "title": "More Kinds of Your Own",
  "idea": "Besides classes, English++ has a few smaller ways to make your own kinds. Choices, simple structs, your own math marks, short names for long kinds, and unions each fit a special job, and each one makes the program say more clearly what it means.",
  "sections": [
   {
    "h": "A fixed set of choices",
    "text": [
     "den lists the only values a Mood can have. A choice prints by its name, can be compared, and works neatly with bsw, one case per choice.",
     "A typo in a choice is caught by the Studio, unlike a typo in plain text."
    ],
    "code": "Mood den happy&sad&sleepy\nm is Mood@happy\nout prn m\nm ieq Mood@happy\n  out prn \"Smile!\"\nm is Mood@sleepy\nm bsw now\n  now bcs happy\n    out prn \"Yay\"\n  now bcs sad\n    out prn \"Oh no\"\n  now bcs sleepy\n    out prn \"Zzz\"",
    "out": "happy\nSmile!\nZzz"
   },
   {
    "h": "Simple structs",
    "text": [
     "dst makes a struct, which behaves like a class but signals a simple bundle of fields. Its values can be handed in order when it is made."
    ],
    "code": "a is Spot&1&2\nout prn a\nout prn a@y\n\nSpot dst now\n  x dfd 0\n  y dfd 0",
    "out": "Spot(x: 1, y: 2)\n2"
   },
   {
    "h": "Teaching + to your kind",
    "text": [
     "dop sets what a math mark does for your kind. Here + builds a new Spot from the two x values and the two y values.",
     "o is taken with see@Spot, so it is only looked at, never changed."
    ],
    "code": "a is Spot&1&2\nb is Spot&3&4\nc is a+b\nout prn c\n\nSpot dst now\n  x dfd 0\n  y dfd 0\n  + dop Spot\n    o dpm see@Spot\n    r is Spot&x+o@x&y+o@y\n    + ert r",
    "out": "Spot(x: 4, y: 6)"
   },
   {
    "h": "Making a list sortable",
    "text": [
     "Once < is defined for Card, lso knows how to put a list of cards in order by rank."
    ],
    "code": "v mak vec@Card\nv add Card&7\nv add Card&2\nv lso now\nout prn v\n\nCard dst now\n  rank dfd 0\n  < dop yno\n    o dpm see@Card\n    < ert rank<o@rank",
    "out": "[Card(rank: 2), Card(rank: 7)]"
   },
   {
    "h": "Shorter names for kinds",
    "text": [
     "dal gives an existing kind a second, shorter name. Row and Grid are still vectors, just easier to read."
    ],
    "code": "Row dal vec@num\nGrid dal vec@Row\ng mak Grid\ng add 1&2\nout prn g",
    "out": "[[1, 2]]"
   },
   {
    "h": "Unions",
    "text": [
     "dun makes a union: its fields share one piece of memory, so only one holds a value at a time. You'll rarely need it, and it doesn't print by itself."
    ],
    "code": "b mak Both\nb@whole is 65\nout prn b@whole\n\nBoth dun now\n  whole dfd num\n  part dfd dec",
    "out": "65"
   }
  ],
  "lines": [
   {
    "line": "Mood den happy&sad&sleepy",
    "say": "Make a kind called Mood whose only values are happy, sad and sleepy."
   },
   {
    "line": "m is Mood@happy",
    "say": "Set m to the happy choice of Mood."
   },
   {
    "line": "now bcs happy",
    "say": "Inside a bsw, run the lines below when the value is happy."
   },
   {
    "line": "Spot dst now",
    "say": "Start a simple struct called Spot."
   },
   {
    "line": "+ dop Spot",
    "say": "Say what + does to Spots; it gives back a Spot."
   },
   {
    "line": "o dpm see@Spot",
    "say": "Take the other Spot just to look at it."
   },
   {
    "line": "Row dal vec@num",
    "say": "Let Row be a shorter name for a vector of numbers."
   },
   {
    "line": "Both dun now",
    "say": "Start a union called Both whose fields share memory."
   }
  ],
  "mistakes": [
   {
    "code": "Mood den happy&sad\nm is Mood@hapy",
    "says": "Line 2: Mood has no choice called hapy. Its choices: happy, sad. Did you mean happy?",
    "fix": "Spell the choice exactly as it appears in the den line: Mood@happy."
   }
  ],
  "practice": [
   {
    "q": "Make a Color choice with red, green and blue. Store one in a name and use bsw to print a different word for each.",
    "answer": "With green stored, only the green case runs.",
    "answer_code": "Color den red&green&blue\nc is Color@green\nc bsw now\n  now bcs red\n    out prn \"Stop\"\n  now bcs green\n    out prn \"Go\"\n  now bcs blue\n    out prn \"Sky\"",
    "answer_out": "Go"
   },
   {
    "q": "Make a Spot struct with x and y, build one from 1 and 2 in a single line, and print it and its y.",
    "answer": "The values go in order, so x is 1 and y is 2.",
    "answer_code": "a is Spot&1&2\nout prn a\nout prn a@y\n\nSpot dst now\n  x dfd 0\n  y dfd 0",
    "answer_out": "Spot(x: 1, y: 2)\n2"
   },
   {
    "q": "Why use a den choice instead of the text \"happy\"?",
    "answer": "A misspelled text is still valid text, so the mistake slips through. A misspelled choice is refused by the Studio straight away, and it even suggests the right spelling."
   }
  ],
  "recap": [
   "Define a fixed set of choices with den and switch on them with bsw.",
   "Bundle simple fields with dst and build one with its values in order.",
   "Give your own kind math marks like + and < with dop.",
   "Shorten a long kind name with dal.",
   "Know what a union is, and why it rarely appears."
  ]
 },
 {
  "num": 29,
  "title": "Any Kind",
  "idea": "Some jobs are the same whatever kind of value they handle, like picking the bigger of two. Instead of writing one version per kind, you write it once with a stand-in kind, and English++ fills in the real kind each time it is used.",
  "sections": [
   {
    "h": "One function, many kinds",
    "text": [
     "T dtp now, written just above biggest, says T is a kind to be decided later. Called with numbers, decimals or texts, biggest works on each.",
     "For texts, bigger means later in alphabetical order, so pear wins."
    ],
    "code": "out prn biggest&3&9\nout prn biggest&2.5&1.5\nout prn biggest&\"apple\"&\"pear\"\n\nT dtp now\nbiggest dfn T\n  x dpm T\n  y dpm T\n  x igt y\n    biggest ert x\n  biggest ert y",
    "out": "9\n2.5\npear"
   },
   {
    "h": "A struct for any kind",
    "text": [
     "The same stand-in works for structs and classes. Box@num fills T in with num, and Box@txt with txt.",
     "That's exactly how vec@num works: a container with its kind filled in."
    ],
    "code": "n mak Box@num\nn@item is 7\nout prn n@item\ns mak Box@txt\ns@item is \"hello\"\nout prn s@item\n\nT dtp now\nBox dst now\n  item dfd T",
    "out": "7\nhello"
   },
   {
    "h": "any: one parameter of any kind",
    "text": [
     "Writing any as the kind of a parameter is the quick route when only one value needs to be flexible. show_twice prints whatever it is handed, twice."
    ],
    "code": "now show_twice 5\nnow show_twice \"hi\"\n\nshow_twice dfn now\n  x dpm any\n  out prn x\n  out prn x",
    "out": "5\n5\nhi\nhi"
   }
  ],
  "lines": [
   {
    "line": "T dtp now",
    "say": "Make T a kind that gets filled in later."
   },
   {
    "line": "biggest dfn T",
    "say": "Make a function called biggest that gives back a T."
   },
   {
    "line": "x dpm T",
    "say": "Take x, whose kind is whatever T turns out to be."
   },
   {
    "line": "n mak Box@num",
    "say": "Make n, a Box whose T is num."
   },
   {
    "line": "x dpm any",
    "say": "Take x, which can be a value of any kind."
   }
  ],
  "mistakes": [],
  "practice": [
   {
    "q": "Write a function that accepts one value, whatever its kind, and prints \"It is:\" in front of it. Call it with 5 and with \"five\".",
    "answer": "x dpm any accepts both, and the @x fill-in puts the value into the text.",
    "answer_code": "now tell 5\nnow tell \"five\"\n\ntell dfn now\n  x dpm any\n  out prn \"It is: @x\"",
    "answer_out": "It is: 5\nIt is: five"
   },
   {
    "q": "Use Box with a txt to hold a greeting, then print it.",
    "answer": "Box@txt fills T in as txt, so item holds text.",
    "answer_code": "s mak Box@txt\ns@item is \"hi there\"\nout prn s@item\n\nT dtp now\nBox dst now\n  item dfd T"
   },
   {
    "q": "When would you pick any instead of dtp?",
    "answer": "any is the quick choice for one parameter of any kind. dtp gives the kind a name, so several parameters, the result, or a whole class can share it."
   }
  ],
  "watch_out": [
   "Where C++ templates can bury you in pages of errors, the Studio reports a problem with a stand-in kind in one sentence."
  ],
  "recap": [
   "Write one function for many kinds with a dtp stand-in.",
   "Fill in a struct's kind with @, as in Box@num.",
   "Take a single value of any kind with dpm any.",
   "See vec@num as the same idea: a container with its kind filled in."
  ]
 },
 {
  "num": 30,
  "title": "Pointers",
  "idea": "A pointer holds the location of another box, so you can reach and change that box through it. Pointers are a classic source of C++ crashes; English++ keeps them safer by stopping with a clear message on a nil pointer and by offering owners that clean up by themselves.",
  "sections": [
   {
    "h": "Pointing at a box",
    "text": [
     "mpt makes p hold the place of x. A * before the pointer's name means the box it points at.",
     "Writing 7 through *p changes x, even though x itself was never named."
    ],
    "code": "x is 5\np mpt x\nout prn *p\n*p is 7\nout prn x",
    "out": "5\n7"
   },
   {
    "h": "Fields through a pointer",
    "text": [
     "To reach a field through a pointer, @ is all you need. C++ would want -> here; English++ works it out for you."
    ],
    "code": "rex mak Dog\np mpt rex\np@age is 5\nout prn rex@age\n\nDog dst now\n  age dfd 3",
    "out": "5"
   },
   {
    "h": "Pointing at nothing",
    "text": [
     "nil means nothing. A fresh ptr@num starts as nil, so you can test it before you use it."
    ],
    "code": "q mak ptr@num\nq ieq nil\n  out prn \"q points at nothing\"\nx is 5\nq mpt x\nq ine nil\n  out prn *q",
    "out": "q points at nothing\n5"
   },
   {
    "h": "One owner that cleans up",
    "text": [
     "mwn makes a thing with a single owner. When the owner's block ends, the thing is cleaned up on its own, so dds prints before the last line."
    ],
    "code": "now bbl now\n  t mwn Torch\n  t@name is \"big\"\n  out prn t@name\nout prn \"the block is over\"\n\nTorch dcl now\n  name dfd txt\n  Torch dds now\n    out prn \"cleaned up\"",
    "out": "big\ncleaned up\nthe block is over"
   },
   {
    "h": "Handing ownership over",
    "text": [
     "An owned thing can only have one owner, so mmv moves it. After the move, the old name holds nil."
    ],
    "code": "a mwn Torch\na@name is \"big\"\nb mmv a\nout prn b@name\na ieq nil\n  out prn \"a holds nothing now\"\n\nTorch dcl now\n  name dfd txt",
    "out": "big\na holds nothing now"
   },
   {
    "h": "Shared owners",
    "text": [
     "msh makes a thing several names can own together. use_count shows how many owners there are, and the thing goes away when the last one does."
    ],
    "code": "a msh Torch\nout prn a@use_count\nb is a\nout prn a@use_count\nb@name is \"shared\"\nout prn a@name\n\nTorch dcl now\n  name dfd txt",
    "out": "1\n2\nshared"
   },
   {
    "h": "By hand, only when needed",
    "text": [
     "mnw makes a thing nobody owns, and edl removes it. Keep these for C++ libraries that ask for them.",
     "After edl the pointer is reset to nil, which blocks any accidental second use."
    ],
    "code": "p mnw Torch\np@name is \"hand made\"\nout prn p@name\nnow edl p\np ieq nil\n  out prn \"p is nil now\"\n\nTorch dcl now\n  name dfd txt",
    "out": "hand made\np is nil now"
   }
  ],
  "lines": [
   {
    "line": "p mpt x",
    "say": "Make p a pointer to x."
   },
   {
    "line": "*p is 7",
    "say": "Put 7 in the box p points at."
   },
   {
    "line": "q mak ptr@num",
    "say": "Make q, a pointer to a number, starting at nil."
   },
   {
    "line": "q ieq nil",
    "say": "If q points at nothing, run the lines below."
   },
   {
    "line": "t mwn Torch",
    "say": "Make a Torch that t alone owns."
   },
   {
    "line": "b mmv a",
    "say": "Move what a holds into b, leaving a empty."
   },
   {
    "line": "a msh Torch",
    "say": "Make a Torch that can have many owners."
   },
   {
    "line": "p mnw Torch",
    "say": "Make a Torch by hand that nobody owns."
   }
  ],
  "mistakes": [],
  "practice": [
   {
    "q": "Start with x holding 5 and p pointing at it. Raise x by 1 using only p, then print x.",
    "answer": "*p add 1 changes the box p points at, which is x.",
    "answer_code": "x is 5\np mpt x\n*p add 1\nout prn x",
    "answer_out": "6"
   },
   {
    "q": "Point p at a, print through it, then point it at b and print again.",
    "answer": "A pointer can be moved to point at a different box later.",
    "answer_code": "a is 1\nb is 2\np mpt a\nout prn *p\np mpt b\nout prn *p",
    "answer_out": "1\n2"
   },
   {
    "q": "Hand a shared Torch to a function. How many owners are there inside the function, and after it returns?",
    "answer": "While the function runs, its parameter is one more owner, so it counts 2. Once it returns, the count is back to 1.",
    "answer_code": "a msh Torch\na@name is \"big\"\nnow show_it a\nout prn a@use_count\n\nshow_it dfn now\n  t dpm shr@Torch\n  out prn t@name\n  out prn t@use_count\n\nTorch dcl now\n  name dfd txt",
    "answer_out": "big\n2\n1"
   },
   {
    "q": "What happens if you print *q while q is still nil?",
    "answer": "The program stops and names the line, explaining that it tried to use something that isn't there. In C++ this usually crashes with no explanation.",
    "answer_code": "q mak ptr@num\nout prn \"before\"\nout prn *q",
    "answer_out": "before\n\nThe program stopped on line 3:\n    out prn *q\nIt tried to use something that is not there: a pointer to nothing, or a position far outside a collection."
   }
  ],
  "watch_out": [
   "Forgetting edl after mnw leaks that memory until the program ends. Prefer mwn or msh, which clean up by themselves."
  ],
  "recap": [
   "Make a pointer with mpt and reach its target with *.",
   "Reach fields through a pointer with @.",
   "Test for nil before using a pointer that might be empty.",
   "Choose mwn for one owner, msh for many, and move with mmv.",
   "Use mnw and edl only when a library needs them."
  ]
 },
 {
  "num": 31,
  "title": "More Tricks for Your Classes",
  "idea": "Your own classes can behave like the kinds built into the language: reached by position with @, called like a function with &, or added to with add. A few more tools let you check what a pointer really points at, pack tiny fields into a few bits, and say how a thing is moved.",
  "sections": [
   {
    "h": "Reached by position",
    "text": [
     "An operator named at lets a Row be reached with @, just like a list. It gives back a reference, so r@1 is 4 writes into the Row."
    ],
    "code": "r mak Row\nr@1 is 4\nout prn r@1\n\nRow dcl now\n  v dfd arr@num@4\n  at dop ref@num\n    i dpm num\n    at ert v@i",
    "out": "4"
   },
   {
    "h": "Called like a function",
    "text": [
     "An operator named call lets a thing be run with &. This Adder remembers 5 and adds it to whatever it receives."
    ],
    "code": "a mak Adder&5\nout prn a&3\n\nAdder dst now\n  k dfd 0\n  call dop num\n    n dpm num\n    call ert n+k",
    "out": "8"
   },
   {
    "h": "Adding to your own kind",
    "text": [
     "Defining += with dop is what makes add work on a Dot. It returns slf, the Dot itself, after adding."
    ],
    "code": "d mak Dot\nd add 3\nd add 4\nout prn d@x\n\nDot dst now\n  x dfd 0\n  += dop ref@Dot\n    o dpm num\n    x add o\n    += ert slf",
    "out": "7"
   },
   {
    "h": "What is it really?",
    "text": [
     "ptr@Dog&p checks whether an Animal pointer actually points at a Dog. You get a Dog pointer back, or nil if it is some other Animal.",
     "The things were made by hand with mnw, so edl removes them at the end."
    ],
    "code": "pet mnw Dog\nother mnw Animal\np mak ptr@Animal\np is pet\ndog is ptr@Dog&p\nout prn dog@speak&\nnone is ptr@Dog&other\nout prn none==nil\nnow edl pet\nnow edl other\n\nAnimal dcl now\n  speak dvr txt\n    speak ert \"?\"\n\nDog dcl Animal\n  speak dov txt\n    speak ert \"woof\"",
    "out": "woof\nyes"
   },
   {
    "h": "Fields of a few bits",
    "text": [
     "dbb sets how many bits a field takes. One bit holds 0 or 1, and three bits hold up to 7, which saves room across many small things."
    ],
    "code": "f mak Flags\nf@ok is 1\nf@level is 5\nout prn f@ok\nout prn f@level\n\nFlags dst now\n  ok dbb 1\n  level dbb 3",
    "out": "1\n5"
   },
   {
    "h": "Saying how to be moved",
    "text": [
     "A dmk that takes a tkn@Kept parameter says how a Kept is moved. mmv uses it, and the +1 shows that the moving maker really ran."
    ],
    "code": "k mak Kept\nw mmv k\nout prn w@x\n\nKept dcl now\n  x dfd 0\n  Kept dmk now\n    x is 1\n  Kept dmk now\n    o dpm tkn@Kept\n    x is o@x+1",
    "out": "2"
   }
  ],
  "lines": [
   {
    "line": "at dop ref@num",
    "say": "Let this class be reached by position, giving back a reference to a number."
   },
   {
    "line": "call dop num",
    "say": "Let a thing of this class be called with &, giving back a number."
   },
   {
    "line": "+= dop ref@Dot",
    "say": "Say what += does to a Dot, so add works on it."
   },
   {
    "line": "dog is ptr@Dog&p",
    "say": "Set dog to p as a Dog pointer, or nil if p isn't pointing at a Dog."
   },
   {
    "line": "ok dbb 1",
    "say": "Give the struct a field that uses just one bit."
   },
   {
    "line": "o dpm tkn@Kept",
    "say": "Take o, a Kept handed over to be kept."
   }
  ],
  "mistakes": [],
  "practice": [
   {
    "q": "Make a class that holds a number, with a call operator that multiplies its input by that number.",
    "answer": "Times keeps 3, so calling it with 5 gives 15.",
    "answer_code": "t mak Times&3\nout prn t&5\n\nTimes dst now\n  k dfd 0\n  call dop num\n    n dpm num\n    call ert n*k",
    "answer_out": "15"
   },
   {
    "q": "Make two Adders, one keeping 5 and one keeping 10, and call each with 3.",
    "answer": "Each Adder adds its own k, so you get 8 and 13.",
    "answer_code": "add5 mak Adder&5\nadd10 mak Adder&10\nout prn add5&3\nout prn add10&3\n\nAdder dst now\n  k dfd 0\n  call dop num\n    n dpm num\n    call ert n+k",
    "answer_out": "8\n13"
   },
   {
    "q": "What does ptr@Dog&p give when p points at an Animal that isn't a Dog?",
    "answer": "nil. That is why the Book's program can print yes for none==nil."
   }
  ],
  "recap": [
   "Let your class be reached by position with an at operator.",
   "Make a thing callable with a call operator.",
   "Teach += to your kind so add works on it.",
   "Check what a pointer really points at with ptr@Kind&p.",
   "Pack small fields with dbb and say how a class moves with tkn."
  ]
 },
 {
  "num": 32,
  "title": "Project: A Pet Shop",
  "idea": "This project pulls classes, children and mixed lists into one small program: a pet shop where every pet grows hungry and each kind makes its own sound. It's built one step at a time, so you can see how each new piece slots in without rewriting the rest.",
  "sections": [
   {
    "h": "Step 1: a single pet",
    "text": [
     "Begin with one Pet class holding a name and a hunger level. Its maker stores the name, and hunger starts at 0."
    ],
    "code": "p mak Pet&\"Rex\"\nout prn p\n\nPet dcl now\n  name dfd txt\n  hunger dfd 0\n  Pet dmk now\n    n dpm txt\n    name is n",
    "out": "Pet(name: Rex, hunger: 0)"
   },
   {
    "h": "Step 2: wait and feed",
    "text": [
     "wait raises hunger by 2, and feed lowers it by the food given. nmx picks the larger of the result and 0, so hunger can never drop below zero."
    ],
    "code": "p mak Pet&\"Rex\"\np wait now\np wait now\nout prn p@hunger\np feed 5\nout prn p@hunger\n\nPet dcl now\n  name dfd txt\n  hunger dfd 0\n  Pet dmk now\n    n dpm txt\n    name is n\n  wait dfn now\n    hunger add 2\n  feed dfn now\n    food dpm num\n    hunger is nmx&hunger-food&0",
    "out": "4\n0"
   },
   {
    "h": "Step 3: dogs and cats",
    "text": [
     "Pet now insists every child supply a sound, using dmb. Dog and Cat each redo it with dov, and their makers pass the name up with dbs."
    ],
    "code": "d mak Dog&\"Rex\"\nc mak Cat&\"Tom\"\nout prn d@sound\nout prn c@sound\nout prn c@name\n\nPet dcl now\n  name dfd txt\n  Pet dmk now\n    n dpm txt\n    name is n\n  sound dmb txt\n\nDog dcl Pet\n  Dog dmk now\n    n dpm txt\n    now dbs n\n  sound dov txt\n    sound ert \"Woof\"\n\nCat dcl Pet\n  Cat dmk now\n    n dpm txt\n    now dbs n\n  sound dov txt\n    sound ert \"Meow\"",
    "out": "Woof\nMeow\nTom"
   },
   {
    "h": "Step 4: a shop of mixed pets",
    "text": [
     "The shop is a list of own@Pet, filled with mwn, so dogs and cats can sit side by side. The loop asks each one for its name and sound."
    ],
    "code": "shop mak vec@own@Pet\nd mwn Dog&\"Rex\"\nshop add d\nc mwn Cat&\"Tom\"\nshop add c\np fea shop\n  name is p@name\n  sound is p@sound\n  out prn \"@name says @sound\"\n\nPet dcl now\n  name dfd txt\n  Pet dmk now\n    n dpm txt\n    name is n\n  sound dmb txt\n\nDog dcl Pet\n  Dog dmk now\n    n dpm txt\n    now dbs n\n  sound dov txt\n    sound ert \"Woof\"\n\nCat dcl Pet\n  Cat dmk now\n    n dpm txt\n    now dbs n\n  sound dov txt\n    sound ert \"Meow\"",
    "out": "Rex says Woof\nTom says Meow"
   },
   {
    "h": "Step 5: the whole shop",
    "text": [
     "Each day every pet waits, and look_after checks it. A pet whose hunger has reached 6 makes its sound and gets fed; the others just report their hunger.",
     "A new kind of pet needs only a new class and one more add: the daily loop stays the same."
    ],
    "code": "note A little pet shop\nshop mak vec@own@Pet\nd mwn Dog&\"Rex\"\nshop add d\nc mwn Cat&\"Tom\"\nshop add c\nday fle 3\n  today is day+1\n  out prn \"Day @today\"\n  p fea shop\n    p wait now\n    now look_after p\nout prn \"The shop is closed.\"\n\nlook_after dfn now\n  pet dpm see@own@Pet\n  name is pet@name\n  hunger is pet@hunger\n  hunger ige 6\n    sound is pet@sound\n    out prn \"  @name says @sound, and gets fed.\"\n    pet feed 6\n  now oth now\n    out prn \"  @name is fine, with hunger @hunger.\"\n\nPet dcl now\n  name dfd txt\n  hunger dfd 0\n  Pet dmk now\n    n dpm txt\n    name is n\n  wait dfn now\n    hunger add 2\n  feed dfn now\n    food dpm num\n    hunger is nmx&hunger-food&0\n  sound dmb txt\n\nDog dcl Pet\n  Dog dmk now\n    n dpm txt\n    now dbs n\n  sound dov txt\n    sound ert \"Woof\"\n\nCat dcl Pet\n  Cat dmk now\n    n dpm txt\n    now dbs n\n  sound dov txt\n    sound ert \"Meow\"",
    "out": "Day 1\n  Rex is fine, with hunger 2.\n  Tom is fine, with hunger 2.\nDay 2\n  Rex is fine, with hunger 4.\n  Tom is fine, with hunger 4.\nDay 3\n  Rex says Woof, and gets fed.\n  Tom says Meow, and gets fed.\nDay 4\n  Rex is fine, with hunger 2.\n  Tom is fine, with hunger 2.\nThe shop is closed."
   }
  ],
  "lines": [
   {
    "line": "p mak Pet&\"Rex\"",
    "say": "Make p, a Pet named Rex."
   },
   {
    "line": "hunger add 2",
    "say": "Inside wait, raise this pet's hunger by 2."
   },
   {
    "line": "Dog dcl Pet",
    "say": "Make a Dog class whose parent is Pet."
   },
   {
    "line": "hunger is nmx&hunger-food&0",
    "say": "Set hunger to hunger minus food, but never less than 0."
   },
   {
    "line": "sound dmb txt",
    "say": "Require every child to supply its own sound, which gives back text."
   },
   {
    "line": "shop mak vec@own@Pet",
    "say": "Make shop, a list of owned pets of any kind."
   },
   {
    "line": "d mwn Dog&\"Rex\"",
    "say": "Make an owned Dog named Rex."
   },
   {
    "line": "pet dpm see@own@Pet",
    "say": "Take pet, an owned Pet, just to look at."
   }
  ],
  "mistakes": [],
  "practice": [
   {
    "q": "Add a Bird with its own sound, and make dogs get hungrier faster: let Pet's wait be redone, and have Dog's version add 3.",
    "answer": "wait becomes dvr in Pet and Dog redoes it with dov. After one wait, Rex is at 3 and Kiwi at 2.",
    "answer_code": "shop mak vec@own@Pet\nd mwn Dog&\"Rex\"\nshop add d\nb mwn Bird&\"Kiwi\"\nshop add b\np fea shop\n  p wait now\n  name is p@name\n  sound is p@sound\n  hunger is p@hunger\n  out prn \"@name says @sound, with hunger @hunger\"\n\nPet dcl now\n  name dfd txt\n  hunger dfd 0\n  Pet dmk now\n    n dpm txt\n    name is n\n  wait dvr now\n    hunger add 2\n  sound dmb txt\n\nDog dcl Pet\n  Dog dmk now\n    n dpm txt\n    now dbs n\n  wait dov now\n    hunger add 3\n  sound dov txt\n    sound ert \"Woof\"\n\nBird dcl Pet\n  Bird dmk now\n    n dpm txt\n    now dbs n\n  sound dov txt\n    sound ert \"Tweet\"",
    "answer_out": "Rex says Woof, with hunger 3\nKiwi says Tweet, with hunger 2"
   },
   {
    "q": "Make Rex wait three times, then feed him 10. What is his hunger after each step?",
    "answer": "Three waits bring hunger to 6. Feeding 10 would go below zero, so nmx holds it at 0.",
    "answer_code": "p mak Pet&\"Rex\"\np wait now\np wait now\np wait now\nout prn p@hunger\np feed 10\nout prn p@hunger\n\nPet dcl now\n  name dfd txt\n  hunger dfd 0\n  Pet dmk now\n    n dpm txt\n    name is n\n  wait dfn now\n    hunger add 2\n  feed dfn now\n    food dpm num\n    hunger is nmx&hunger-food&0",
    "answer_out": "6\n0"
   },
   {
    "q": "Why does the shop hold own@Pet instead of plain Pets?",
    "answer": "Dogs and cats are different kinds, and each needs its own memory to keep its own sound. Owned pointers made with mwn give each pet that, and clean up when the shop goes away."
   }
  ],
  "recap": [
   "Build a class step by step, testing each step before the next.",
   "Keep a value in range with nmx.",
   "Require children to supply a function with dmb and redo it with dov.",
   "Hold different kinds in a vec@own list and loop over them.",
   "Add a new kind without touching the loop that uses it."
  ]
 },
 {
  "num": 33,
  "title": "When Things Go Wrong",
  "idea": "Programs meet trouble: a missing file, a word where a number should be. This chapter shows what happens when a program stops, and how btr, bch and etw let you catch trouble and keep going.",
  "sections": [
   {
    "h": "A program that stops",
    "text": [
     "Position 5 is not in a list of three. The program halts and names the exact English++ line that failed, in your own words, not the C++ ones."
    ],
    "code": "v is 1&2&3\ni is 5\nout prn v@i",
    "out": "The program stopped on line 3:\n    out prn v@i\nIt used a position that is not in the collection or text."
   },
   {
    "h": "Dividing by zero",
    "text": [
     "n holds 0, so 10/n can't be worked out. Again the program stops and points at line 2."
    ],
    "code": "n is 0\nout prn 10/n",
    "out": "The program stopped on line 2:\n    out prn 10/n\nIt divided a whole number by zero."
   },
   {
    "h": "Try, then catch",
    "text": [
     "Everything indented under now btr now is tried. When tnm can't turn the text into a number, the rest of that block is skipped and the lines under e bch now run instead.",
     "That is why two never prints, but three does: after the catch, the program carries on."
    ],
    "code": "now btr now\n  out prn \"one\"\n  n is tnm&\"not a number\"\n  out prn \"two\"\ne bch now\n  out prn \"That was not a number.\"\nout prn \"three\"",
    "out": "one\nThat was not a number.\nthree"
   },
   {
    "h": "Reading the problem",
    "text": [
     "Put the caught name inside a text with @e and you see the message the problem carries."
    ],
    "code": "now btr now\n  v is 1&2\n  out prn tnm&\"oops\"\ne bch now\n  out prn \"caught: @e\"",
    "out": "caught: invalid stoi argument"
   },
   {
    "h": "Throwing your own problem",
    "text": [
     "set_age refuses an age below zero with now etw. The nearest catch, back in the main part, picks it up, so not reached never prints."
    ],
    "code": "now btr now\n  now set_age -3\n  out prn \"not reached\"\ne bch now\n  out prn \"caught: @e\"\n\nset_age dfn now\n  age dpm num\n  age ilt 0\n    now etw \"An age can't be below zero.\"\n  out prn \"Age set.\"",
    "out": "caught: An age can't be below zero."
   },
   {
    "h": "Catching one kind",
    "text": [
     "A problem can be a thing you defined, here a Late with a mins field. e bch Late catches only that kind, and e@mins reads its field."
    ],
    "code": "now btr now\n  now etw Late&5\ne bch Late\n  out prn \"Late by @e@mins minutes\"\n\nLate dst now\n  mins dfd 0",
    "out": "Late by 5 minutes"
   },
   {
    "h": "Ending on purpose",
    "text": [
     "now ext 0 ends the whole program on the spot and hands 0 back to whatever started it. The last line never runs."
    ],
    "code": "out prn \"Bye.\"\nnow ext 0\nout prn \"not reached\"",
    "out": "Bye."
   }
  ],
  "lines": [
   {
    "line": "now btr now",
    "say": "Try the indented lines under this one."
   },
   {
    "line": "e bch now",
    "say": "If any of them went wrong, catch the problem and call it e."
   },
   {
    "line": "e bch Late",
    "say": "Catch only a problem of the kind Late."
   },
   {
    "line": "now etw \"bad\"",
    "say": "Throw a new problem that carries the text bad."
   },
   {
    "line": "now etw now",
    "say": "Inside a catch, hand the same problem on to the next catch out."
   },
   {
    "line": "now ext 0",
    "say": "Stop the program right here and give back 0."
   },
   {
    "line": "main ert 0",
    "say": "Finish the top level of the program, giving back 0."
   }
  ],
  "practice": [
   {
    "q": "tnm can't read \"abc\" as a number. Catch that and print a friendly message asking for digits only.",
    "answer": "Put the risky tnm line under now btr now. The catch prints the message, and the print of n inside the try is skipped.",
    "answer_code": "now btr now\n  n is tnm&\"abc\"\n  out prn n\ne bch now\n  out prn \"Please use only digits.\"",
    "answer_out": "Please use only digits."
   },
   {
    "q": "In the try-and-catch program, why does two never print?",
    "answer": "The line before it threw a problem. As soon as that happens, the rest of the try block is skipped and the program jumps to the catch."
   },
   {
    "q": "You have two catches: x bch Late and then now bch now. A plain text problem is thrown. Which one runs?",
    "answer": "The second. A text problem isn't a Late, so the first catch doesn't fit, and now bch now catches anything."
   },
   {
    "q": "What does a program do when a problem is thrown and nothing catches it?",
    "answer": "It stops, and shows the line where the problem was thrown along with what the problem says."
   }
  ],
  "recap": [
   "Tell a mistake the Studio catches while you type from a problem that only shows up while the program runs.",
   "Wrap risky lines in now btr now and handle trouble in e bch now.",
   "Read what went wrong with \"@e\" inside a text.",
   "Throw your own problem with now etw, and pass one on with now etw now.",
   "Catch only one kind of problem by naming it in bch.",
   "End the program yourself with now ext 0."
  ],
  "mistakes": []
 },
 {
  "num": 34,
  "title": "Bits and Huge Numbers",
  "idea": "Every number is stored as bits, little on-off switches. This chapter gives you words that work on those bits, tells you how big things are, and adds two new kinds: hug for whole numbers of any length and cpx for complex numbers.",
  "sections": [
   {
    "h": "Bit words that give a value",
    "text": [
     "6 is 110 in bits and 3 is 011. nnd keeps the bits on in both, nor keeps those on in either, nxr those on in only one. nnt flips every bit, and nsl and nsr slide the bits left or right."
    ],
    "code": "a is 6\nb is 3\nout prn nnd&a&b\nout prn nor&a&b\nout prn nxr&a&b\nout prn nnt&a\nout prn nsl&a&2\nout prn nsr&a&1",
    "out": "2\n7\n5\n-7\n24\n3"
   },
   {
    "h": "How big is it?",
    "text": [
     "nsz counts the bytes a thing uses: 4 for a num, 8 for a big. nlw is the smallest number a num can hold. pbg never goes below zero, so it can reach far higher."
    ],
    "code": "x is 5\ny mak big\nout prn nsz&x\nout prn nsz&y\nout prn nlw\nhuge mak pbg\nhuge is 18446744073709551615\nout prn huge",
    "out": "4\n8\n-2147483648\n18446744073709551615"
   },
   {
    "h": "Numbers with no top",
    "text": [
     "A hug keeps growing as far as memory lets it. Multiplying 2 up to 25 gives a 26-digit answer that a big could never hold."
    ],
    "code": "x mak hug\nx is 1\ni is 2\ni wle 25\n  x aml i\n  i add 1\nout prn x",
    "out": "15511210043330985984000000"
   },
   {
    "h": "Making and powering a hug",
    "text": [
     "hug& turns a long text of digits into a huge number. apw raises it to a power, here 2 to the 100th."
    ],
    "code": "x is hug&\"123456789012345678901234567890\"\nx add 1\nout prn x\ny is hug&2\ny apw 100\nout prn y",
    "out": "123456789012345678901234567891\n1267650600228229401496703205376"
   },
   {
    "h": "Complex numbers",
    "text": [
     "A cpx has a real part and an imaginary part. Adding two of them adds each part, and @real& and @imag& read the parts back."
    ],
    "code": "p mak cpx&1.0&2.0\nq mak cpx&3.0&4.0\nr is p+q\nout prn r@real&\nout prn r@imag&",
    "out": "4\n6"
   }
  ],
  "lines": [
   {
    "line": "out prn nnd&a&b",
    "say": "Print the bits that are on in both a and b."
   },
   {
    "line": "out prn nxr&a&b",
    "say": "Print the bits that are on in exactly one of a and b."
   },
   {
    "line": "out prn nsl&a&2",
    "say": "Print a with every bit moved up two places."
   },
   {
    "line": "out prn nsz&x",
    "say": "Print how many bytes x takes up."
   },
   {
    "line": "huge mak pbg",
    "say": "Make huge, a whole number that can't go below zero."
   },
   {
    "line": "x mak hug",
    "say": "Make x, a whole number with no size limit."
   },
   {
    "line": "y apw 100",
    "say": "Raise y to the power of 100, in place."
   },
   {
    "line": "p mak cpx&1.0&2.0",
    "say": "Make p, a complex number with parts 1 and 2."
   }
  ],
  "practice": [
   {
    "q": "Work out 2 to the power of 200 with a hug, then count its digits by turning it into text.",
    "answer": "Make the hug, raise it with apw, turn it into text with txt, and tsz counts the characters.",
    "answer_code": "x is hug&2\nx apw 200\ns is txt&x\nout prn tsz&s",
    "answer_out": "61"
   },
   {
    "q": "Shifting a number left by one place: what does that do to its value?",
    "answer": "It doubles it. Each bit moves up one place, which is the same as multiplying by 2."
   },
   {
    "q": "Why can't you use a num to hold 25 multiplied all the way down to 1?",
    "answer": "A num tops out around 2 billion, and that answer has 26 digits. A hug has no limit, so it holds the whole thing."
   }
  ],
  "watch_out": [
   "Moving bits right by one halves a number and throws away any remainder."
  ],
  "recap": [
   "Combine bits with nnd, nor and nxr, and flip them with nnt.",
   "Slide bits with nsl and nsr.",
   "Ask how many bytes a thing uses with nsz.",
   "Use pbg for big numbers that are never negative.",
   "Use hug for whole numbers of any size.",
   "Add and read complex numbers with cpx."
  ],
  "mistakes": []
 },
 {
  "num": 35,
  "title": "Files",
  "idea": "When a program ends, its names and values vanish. Files on the hard drive let you keep things for next time. The h family writes, reads, checks, copies and removes files and folders.",
  "sections": [
   {
    "h": "Write a file, read it back",
    "text": [
     "hwr puts the text into notes.txt, replacing anything there. hrd reads the whole file as one text, and hrm deletes it again."
    ],
    "code": "\"notes.txt\" hwr \"Remember the milk.\\n\"\nout prn hrd&\"notes.txt\"\n\"notes.txt\" hrm now",
    "out": "Remember the milk."
   },
   {
    "h": "Adding to a file",
    "text": [
     "hap adds to the end instead of replacing. hln reads the file back as a list, one item per line."
    ],
    "code": "name is \"notes.txt\"\nname hwr \"one\\n\"\nname hap \"two\\n\"\nout prn hln&name\nname hrm now",
    "out": "[one, two]"
   },
   {
    "h": "Checking a file",
    "text": [
     "hex answers yes or nay: is the file there? hsz gives its size in bytes, and hello is 5 of them."
    ],
    "code": "name is \"notes.txt\"\nout prn hex&name\nname hwr \"hello\"\nout prn hex&name\nout prn hsz&name\nname hrm now\nout prn hex&name",
    "out": "nay\nyes\n5\nnay"
   },
   {
    "h": "When the file is missing",
    "text": [
     "Reading a file that doesn't exist is a problem. Under btr, the catch prints a message instead of the program stopping."
    ],
    "code": "now btr now\n  out prn hrd&\"missing.txt\"\ne bch now\n  out prn \"I can't read that file.\"",
    "out": "I can't read that file."
   },
   {
    "h": "Folders",
    "text": [
     "hmk makes a folder, hcp copies a file, hmv moves or renames one, and hls lists a folder. hrm on the folder deletes it with everything inside."
    ],
    "code": "\"box\" hmk now\n\"box/a.txt\" hwr \"hi\"\n\"box/a.txt\" hcp \"box/b.txt\"\n\"box/b.txt\" hmv \"box/c.txt\"\nout prn hls&\"box\"\n\"box\" hrm now\nout prn hex&\"box\"",
    "out": "[a.txt, c.txt]\nnay"
   },
   {
    "h": "Writing piece by piece",
    "text": [
     "mfo opens a file for writing. prn writes a line to it and put writes without ending the line, so gam and ma join into gamma. Closing it by hand lets the program read it straight away."
    ],
    "code": "f mfo \"notes.txt\"\nf prn \"alpha\"\nf prn \"beta\"\nf put \"gam\"\nf prn \"ma\"\nf close now\nout prn hln&\"notes.txt\"\n\"notes.txt\" hrm now",
    "out": "[alpha, beta, gamma]"
   },
   {
    "h": "Reading piece by piece",
    "text": [
     "mfi opens a file for reading. gln takes a whole line, get takes one number at a time, and wln walks through the lines that are left."
    ],
    "code": "\"notes.txt\" hwr \"first line\\n7 8\\nlast line\\n\"\nf mfi \"notes.txt\"\ntop gln f\nout prn top\na mak num\nb mak num\na get f\nb get f\nout prn a+b\nrest gln f\nline wln f\n  out prn line\nf close now\n\"notes.txt\" hrm now",
    "out": "first line\n15\nlast line"
   }
  ],
  "lines": [
   {
    "line": "\"notes.txt\" hwr \"Remember the milk.\\n\"",
    "say": "Write this text into notes.txt, replacing what was there."
   },
   {
    "line": "name hap \"two\\n\"",
    "say": "Add this text to the end of the file called name."
   },
   {
    "line": "out prn hln&name",
    "say": "Print the file's lines as a list."
   },
   {
    "line": "out prn hex&name",
    "say": "Print whether the file exists."
   },
   {
    "line": "\"box\" hmk now",
    "say": "Make a folder called box."
   },
   {
    "line": "\"notes.txt\" hrm now",
    "say": "Delete notes.txt from the hard drive."
   },
   {
    "line": "f mfo \"notes.txt\"",
    "say": "Make f, a file opened for writing, called notes.txt."
   },
   {
    "line": "line wln f",
    "say": "While f still has lines, read the next one into line."
   }
  ],
  "practice": [
   {
    "q": "Keep a run counter in count.txt: read the number if the file exists, add 1, save it, and print it.",
    "answer": "Start at 0, and only read the file when hex says it is there. tnm turns the saved text into a number and txt turns it back before writing. The first run prints 1; each later run prints one more.",
    "answer_code": "name is \"count.txt\"\nn is 0\nhex&name ieq yes\n  text is hrd&name\n  n is tnm&text\nn add 1\nname hwr txt&n\nout prn n",
    "answer_out": "1"
   },
   {
    "q": "You call hwr twice on the same file, with \"a\" and then \"b\". What is in the file?",
    "answer": "Only b. hwr replaces the whole file each time; use hap to add to it instead."
   },
   {
    "q": "Why does the folder program delete box at the end, and what should you be careful of?",
    "answer": "It tidies up after itself. hrm on a folder removes everything inside it for good, with no recycle bin, so point it only at what you mean."
   }
  ],
  "watch_out": [
   "hwr and hap write exactly the text you give them and never add a line end on their own, so put the \\n in yourself.",
   "Deleting a folder with hrm also deletes all of its files, and they don't go to the recycle bin."
  ],
  "recap": [
   "Write, add to and read whole files with hwr, hap, hrd and hln.",
   "Check a file with hex and hsz, and delete it with hrm.",
   "Make, copy, move and list with hmk, hcp, hmv and hls.",
   "Write a file bit by bit with mfo, prn and put.",
   "Read a file bit by bit with mfi, gln, get and wln."
  ],
  "mistakes": []
 },
 {
  "num": 36,
  "title": "Project: A Shopping List That Remembers",
  "idea": "This project builds a shopping list you can add to and take from, which is still there the next time you run it. It brings together lists, a menu loop, small functions and files.",
  "sections": [
   {
    "h": "A list and a menu",
    "text": [
     "A loop that never ends on its own keeps asking what to do. Each answer gets its own if, and quit breaks out with ebk. The output shows one sample run."
    ],
    "code": "items mak vec@txt\nnow wfv now\n  what get \"add, list or quit? \"\n  what ieq \"quit\"\n    now ebk now\n  what ieq \"add\"\n    thing get \"What to add? \"\n    items add thing\n  what ieq \"list\"\n    out prn items\nout prn \"Bye!\"",
    "out": "add, list or quit? add\nWhat to add? milk\nadd, list or quit? list\n[milk]\nadd, list or quit? quit\nBye!"
   },
   {
    "h": "Taking things off",
    "text": [
     "Before removing a thing, chs checks the list has it. If not, the program says so instead of pretending."
    ],
    "code": "items is \"milk\"&\"eggs\"\nwhat get \"add, drop, list or quit? \"\nwhat ieq \"drop\"\n  thing get \"What to drop? \"\n  has is chs&items&thing\n  has ieq yes\n    items lrm thing\n    out prn \"Gone.\"\n  now oth now\n    out prn \"That's not on the list.\"\nout prn items",
    "out": "add, drop, list or quit? drop\nWhat to drop? eggs\nGone.\n[milk]"
   },
   {
    "h": "Saving",
    "text": [
     "ctx joins the list into one text with a line end between items, and hwr writes it to shopping.txt."
    ],
    "code": "items is \"milk\"&\"eggs\"\nnow save items\nout prn hrd&\"shopping.txt\"\n\"shopping.txt\" hrm now\n\nsave dfn now\n  list dpm see@vec@txt\n  \"shopping.txt\" hwr ctx&list&\"\\n\"",
    "out": "milk\neggs"
   },
   {
    "h": "Loading",
    "text": [
     "load gives back a list of texts. On the very first run there is no file, so hex is checked first and an empty list comes back."
    ],
    "code": "\"shopping.txt\" hwr \"milk\\neggs\\n\"\nitems is load&\nout prn items\n\"shopping.txt\" hrm now\nout prn load&\n\nload dfn vec@txt\n  hex&\"shopping.txt\" ieq nay\n    load ert vec@txt&\n  load ert hln&\"shopping.txt\"",
    "out": "[milk, eggs]\n[]"
   }
  ],
  "lines": [
   {
    "line": "items mak vec@txt",
    "say": "Make items, an empty list of texts."
   },
   {
    "line": "now wfv now",
    "say": "Loop for ever, until something breaks out."
   },
   {
    "line": "has is chs&items&thing",
    "say": "has is whether thing is on the list."
   },
   {
    "line": "items lrm thing",
    "say": "Take thing off the list."
   },
   {
    "line": "list dpm see@vec@txt",
    "say": "The function takes list, a look at a list of texts."
   },
   {
    "line": "load dfn vec@txt",
    "say": "Define load, which gives back a list of texts."
   },
   {
    "line": "LIST_FILE mgl \"shopping.txt\"",
    "say": "Make LIST_FILE, a name the whole program can see."
   }
  ],
  "practice": [
   {
    "q": "Add a clear choice to the menu that empties the whole list.",
    "answer": "lwp wipes every item at once. The sample run answers clear, so the list prints empty.",
    "answer_code": "items is \"pear\"&\"apple\"\nwhat get \"add, clear, list or quit? \"\nwhat ieq \"clear\"\n  items lwp now\nout prn items",
    "answer_out": "add, clear, list or quit? clear\n[]"
   },
   {
    "q": "Show the list in sorted order without changing the order that gets saved.",
    "answer": "Make a sorted copy with sorted is cso&items and pass the copy to your printing function. items keeps its own order, so the saved file is unchanged."
   },
   {
    "q": "In the finished program, when does the list get saved?",
    "answer": "Every time it changes: right after an add and right after a drop. It is loaded once, when the program starts."
   },
   {
    "q": "Why does load check hex before reading the file?",
    "answer": "On the first run the file doesn't exist yet, and reading a missing file is a problem. Checking first lets load hand back an empty list instead."
   }
  ],
  "watch_out": [
   "get reads one word only, so ice cream arrives as just ice. Use gln for the thing, and for the menu answer too, because get leaves the rest of the line waiting."
  ],
  "recap": [
   "Build a menu with a loop that runs until ebk.",
   "Check a list with chs before removing with lrm.",
   "Pass a list to a function to look at with see@.",
   "Save a list with ctx and hwr, and load it with hln.",
   "Keep the main part short and put the details in functions."
  ],
  "mistakes": []
 },
 {
  "num": 37,
  "title": "The Clock",
  "idea": "The k family reads the clock and the calendar, and rwt makes your program pause. With them you can greet people by the time of day, time how long a job takes, and slow things down enough to watch.",
  "sections": [
   {
    "h": "The date and the time",
    "text": [
     "Each of these words stands alone, with no values after it. What they print depends on the moment you run the program, so there is no fixed output here."
    ],
    "code": "out prn kda\nout prn ktm\nout prn kwk\nout prn kyr\nout prn kmo\nout prn kdy\nout prn khr\nout prn kmi\nout prn kse"
   },
   {
    "h": "Doing math with the clock",
    "text": [
     "The year and the hour are ordinary numbers. Subtracting gives an age, and comparing the hour with 12 picks a greeting."
    ],
    "code": "born is 2015\nage is kyr-born\nage sgt 0\nhour is khr\nhour ilt 12\n  out prn \"Good morning!\"\nnow oth now\n  out prn \"Good day!\""
   },
   {
    "h": "Waiting and measuring",
    "text": [
     "kms is the milliseconds since the program began. After waiting 50 milliseconds with rwt, at least 40 have passed. kel gives the same idea in seconds, as a decimal."
    ],
    "code": "start is kms\nnow rwt 50\ntook is kms-start\ntook sge 40\nout prn \"That took a moment.\"\nout prn kel>0",
    "out": "That took a moment.\nyes"
   },
   {
    "h": "Timing a loop",
    "text": [
     "Read kms before and after a million turns, and the difference is how long the loop took. The number you see will vary from run to run."
    ],
    "code": "start is kms\ntotal is 0\ni flt 1000000\n  total add 1\ntook is kms-start\nout prn \"I counted to @total in @took milliseconds.\""
   },
   {
    "h": "A countdown",
    "text": [
     "Each turn prints a number, then pauses a tenth of a second. You see 3, 2, 1, then Go!"
    ],
    "code": "n is 3\nn fgt 0\n  out prn n\n  now rwt 100\nout prn \"Go!\"",
    "out": "3\n2\n1\nGo!"
   }
  ],
  "lines": [
   {
    "line": "out prn kda",
    "say": "Print today's date."
   },
   {
    "line": "out prn ktm",
    "say": "Print the time right now."
   },
   {
    "line": "hour is khr",
    "say": "hour is the current hour, from 0 to 23."
   },
   {
    "line": "start is kms",
    "say": "start is the milliseconds since the program began."
   },
   {
    "line": "took is kms-start",
    "say": "took is how many milliseconds have passed since start."
   },
   {
    "line": "now rwt 100",
    "say": "Pause for 100 milliseconds."
   }
  ],
  "practice": [
   {
    "q": "Pick one of three greetings for the morning, the afternoon or the evening, using the hour.",
    "answer": "Read khr into hour. Below 12 is morning, otherwise below 18 is afternoon, and anything else is evening. What it prints depends on when you run it.",
    "answer_code": "hour is khr\nhour ilt 12\n  out prn \"Good morning!\"\nhour olt 18\n  out prn \"Good afternoon!\"\nnow oth now\n  out prn \"Good evening!\""
   },
   {
    "q": "How would you work out how old someone born in 2015 is this year?",
    "answer": "kyr is a plain number, so subtract: age is kyr-born, with born set to 2015."
   },
   {
    "q": "How long does now rwt 1000 wait?",
    "answer": "One second. rwt counts in milliseconds, and there are 1000 in a second."
   }
  ],
  "watch_out": [
   "Clock words give a different answer each time you run, so a program that prints them has no fixed output to compare."
  ],
  "recap": [
   "Read the date and time with kda and ktm.",
   "Read single parts like kyr, kmo, khr and kmi as plain numbers.",
   "Time a job with kms before and after.",
   "Read elapsed seconds with kel.",
   "Pause with now rwt and a number of milliseconds."
  ],
  "mistakes": []
 },
 {
  "num": 38,
  "title": "At the Same Time",
  "idea": "Your computer has several cores that can work at the same moment. Threads let parts of your program run side by side, and atomics, locks, futures and fpr keep that work safe and simple.",
  "sections": [
   {
    "h": "Starting a thread",
    "text": [
     "mtd starts count_to running beside the main part. rjn waits until it has finished, so All done comes last."
    ],
    "code": "t mtd count_to&3\nt rjn now\nout prn \"All done.\"\n\ncount_to dfn now\n  n dpm num\n  i flt n\n    out prn i",
    "out": "0\n1\n2\nAll done."
   },
   {
    "h": "Letting a thread go",
    "text": [
     "rdt detaches the thread, so nothing waits for it. The pause gives it time to print before the program ends."
    ],
    "code": "t mtd say_hi&\"there\"\nt rdt now\nnow rwt 300\nout prn \"bye\"\n\nsay_hi dfn now\n  who dpm txt\n  out prn \"hi @who\"",
    "out": "hi there\nbye"
   },
   {
    "h": "A number two threads can share",
    "text": [
     "Both threads add to the same total. Because it is an atm, no add can be lost, and the total is 2000 every time. @load reads its value."
    ],
    "code": "total mak atm@num\nt1 mtd count_up&total\nt2 mtd count_up&total\nt1 rjn now\nt2 rjn now\nout prn total@load\n\ncount_up dfn now\n  c dpm ref@atm@num\n  i flt 1000\n    c add 1",
    "out": "2000"
   },
   {
    "h": "Taking turns with a lock",
    "text": [
     "The mutex guard is like a single key. Inside m blk now only one thread at a time can add to the list, and the key returns by itself when the block ends."
    ],
    "code": "names mak vec@txt\nguard mak mtx\nt1 mtd add_name&names&guard&\"Ada\"\nt2 mtd add_name&names&guard&\"Bob\"\nt1 rjn now\nt2 rjn now\nout prn cct&names\n\nadd_name dfn now\n  list dpm ref@vec@txt\n  m dpm ref@mtx\n  who dpm txt\n  m blk now\n    list add who",
    "out": "2"
   },
   {
    "h": "An answer later",
    "text": [
     "msy runs slow_add on the side and hands back a future right away. The program prints something else first, then @get waits for the answer, 3."
    ],
    "code": "answer msy slow_add&1&2\nout prn \"I can do other things now.\"\nout prn answer@get\n\nslow_add dfn num\n  a dpm num\n  b dpm num\n  now rwt 20\n  slow_add ert a+b",
    "out": "I can do other things now.\n3"
   },
   {
    "h": "Every core at once",
    "text": [
     "fpr walks a list like fea but splits the turns across all cores. The turns share sum, so sum is an atm."
    ],
    "code": "v is 1&2&3&4\nsum mak atm@num\nn fpr v\n  sum add n\nout prn sum@load",
    "out": "10"
   },
   {
    "h": "Each turn changes its own item",
    "text": [
     "Here each turn only changes its own number, so nothing is shared and nothing needs protecting."
    ],
    "code": "v is 1&2&3&4\nn fpr v\n  n aml 10\nout prn v",
    "out": "[10, 20, 30, 40]"
   }
  ],
  "lines": [
   {
    "line": "t mtd count_to&3",
    "say": "Make t, a thread that runs count_to with 3."
   },
   {
    "line": "t rjn now",
    "say": "Wait here until t has finished."
   },
   {
    "line": "t rdt now",
    "say": "Let t carry on by itself, without waiting for it."
   },
   {
    "line": "total mak atm@num",
    "say": "Make total, a whole number threads can change safely."
   },
   {
    "line": "guard mak mtx",
    "say": "Make guard, a lock only one thread can hold at a time."
   },
   {
    "line": "m blk now",
    "say": "Hold the lock m while the indented lines run."
   },
   {
    "line": "answer msy slow_add&1&2",
    "say": "Start slow_add on the side with 1 and 2, and keep a promise of its answer."
   },
   {
    "line": "n fpr v",
    "say": "For each n in v, spread across every core."
   }
  ],
  "practice": [
   {
    "q": "Use fpr to square every number in a list of the numbers 1 to 10, then print the list.",
    "answer": "Each turn changes only its own n, so nothing is shared and no lock is needed.",
    "answer_code": "v is 1&2&3&4&5&6&7&8&9&10\nn fpr v\n  n is n*n\nout prn v",
    "answer_out": "[1, 4, 9, 16, 25, 36, 49, 64, 81, 100]"
   },
   {
    "q": "Two threads each add 1 to a plain num a thousand times. Why might the total come out below 2000?",
    "answer": "Both can read the same value at once, and then one of the adds is lost. Making it an atm@num stops that."
   },
   {
    "q": "What must happen to every thread you start with mtd?",
    "answer": "Either rjn, to wait for it, or rdt, to let it run free. Skip both and the program stops once the thread's name goes away."
   },
   {
    "q": "When would you reach for msy instead of mtd?",
    "answer": "When you want an answer back. A thread gives nothing back, but msy gives a future, and @get hands you the answer."
   }
  ],
  "watch_out": [
   "Each thread you start needs an rjn or an rdt. Leave both out and the program halts when the thread's name goes out of reach, just as C++ would.",
   "Turns of fpr run in no set order and can overlap, so anything they share must be an atm or sit behind a mtx."
  ],
  "recap": [
   "Start a thread with mtd and wait for it with rjn, or let it go with rdt.",
   "Share one number safely with atm.",
   "Guard bigger shared things with a mtx and blk.",
   "Get an answer later with msy and @get.",
   "Spread a loop over every core with fpr."
  ],
  "mistakes": []
 },
 {
  "num": 39,
  "title": "Threads That Talk",
  "idea": "Sharing things between threads invites trouble, so it is often better for threads to hand things to each other. This chapter covers channels for passing values, conditions for waiting until something is true, and names that every thread keeps its own copy of.",
  "sections": [
   {
    "h": "A channel",
    "text": [
     "feed sends 1 to 5 down the channel and then closes it. The main part takes values with fea until the channel is closed and empty, so the total is 15. No lock is needed."
    ],
    "code": "c mak chn@num\nt mtd feed&c\ntotal is 0\nn fea c\n  total add n\nt rjn now\nout prn total\n\nfeed dfn now\n  c dpm ref@chn@num\n  i flt 5\n    c add i+1\n  c close now",
    "out": "15"
   },
   {
    "h": "Waiting until something is true",
    "text": [
     "The main part holds the lock and waits on the condition cv until check says yes. The go thread sets ready, then wakes one waiting thread with notify_one."
    ],
    "code": "ready is nay\ng mak mtx\ncv mak cnd\ngo dlm now\n  g blk now\n    ready is yes\n  cv notify_one now\nw mtd go\ncheck dlm yno\n  check ert ready\ng blk now\n  cv wait g&check\nw rjn now\nout prn ready",
    "out": "yes"
   },
   {
    "h": "Two senders, one channel",
    "text": [
     "Two threads feed the same channel. The main part waits for both with rjn and only then closes the channel and adds up what came through."
    ],
    "code": "c mak chn@num\na mtd feed&c&1\nb mtd feed&c&10\na rjn now\nb rjn now\nc close now\ntotal is 0\nn fea c\n  total add n\nout prn total\n\nfeed dfn now\n  c dpm ref@chn@num\n  k dpm num\n  i flt 3\n    c add k",
    "out": "33"
   }
  ],
  "lines": [
   {
    "line": "c mak chn@num",
    "say": "Make c, a channel that carries whole numbers."
   },
   {
    "line": "c add 5",
    "say": "Send 5 down the channel."
   },
   {
    "line": "x is c@get&",
    "say": "Wait for a value to arrive, and take it into x."
   },
   {
    "line": "t mtd feed&c",
    "say": "Make t, a thread that runs feed with the channel."
   },
   {
    "line": "n fea c",
    "say": "Take each value from c until it is closed and empty."
   },
   {
    "line": "cv mak cnd",
    "say": "Make cv, a condition a thread can sleep on."
   },
   {
    "line": "seen mtl 0",
    "say": "Make seen at the top level, with a separate copy for each thread."
   }
  ],
  "practice": [
   {
    "q": "Start two threads that each send three numbers down the same channel, and add them all up in the main part.",
    "answer": "Wait for both threads with rjn first, then close the channel, then read it. With no size limit set, a sender is never held up. 1 three times plus 10 three times is 33.",
    "answer_code": "c mak chn@num\na mtd feed&c&1\nb mtd feed&c&10\na rjn now\nb rjn now\nc close now\ntotal is 0\nn fea c\n  total add n\nout prn total\n\nfeed dfn now\n  c dpm ref@chn@num\n  k dpm num\n  i flt 3\n    c add k",
    "answer_out": "33"
   },
   {
    "q": "What happens if nobody ever closes a channel that the main part walks with fea?",
    "answer": "The walk keeps waiting for more values and never ends. Closing it tells the reader nothing else is coming."
   },
   {
    "q": "What does chn@num&2 change?",
    "answer": "The channel holds at most 2 values. When it is full, a sender waits for room, so a fast thread can't get far ahead of a slow one."
   },
   {
    "q": "A thread adds 5 to an mtl name that starts at 0. The main part then prints it. What does it see?",
    "answer": "Its own copy, which the thread didn't touch. Each thread has a separate copy of an mtl name."
   }
  ],
  "recap": [
   "Pass values between threads with a chn channel.",
   "Send with add, take with @get& or fea, and finish with close.",
   "Limit a channel's size so a fast thread waits for a slow one.",
   "Sleep on a cnd until another thread wakes you.",
   "Give every thread its own copy of a name with mtl."
  ],
  "mistakes": []
 },
 {
  "num": 40,
  "title": "Groups and Other Files",
  "idea": "As a program grows, names start to clash and files get long. Groups keep related names together under one name, and xim lets you split a program across files without writing anything twice.",
  "sections": [
   {
    "h": "Groups",
    "text": [
     "geo and cash each have their own area. Reaching in with @ says which one you mean, so they never get mixed up."
    ],
    "code": "out prn geo@area&3\nout prn cash@area&3\n\ngeo dgr now\n  area dfn num\n    side dpm num\n    area ert side*side\n\ncash dgr now\n  area dfn txt\n    code dpm num\n    area ert \"region @code\"",
    "out": "9\nregion 3"
   },
   {
    "h": "What a group can hold",
    "text": [
     "A group can hold choices, classes and functions. zoo@Bear is a class inside zoo, and zoo@Mood@calm is one of its choices."
    ],
    "code": "b mak zoo@Bear\nout prn b@name\nm is zoo@Mood@calm\nout prn m\nout prn zoo@open_at&8\n\nzoo dgr now\n  Mood den calm&wild\n  Bear dcl now\n    name dfd \"Ted\"\n  open_at dfn txt\n    hour dpm num\n    open_at ert \"Open at @hour\"",
    "out": "Ted\ncalm\nOpen at 8"
   },
   {
    "h": "A file of tools",
    "text": [
     "This file has no main part, only definitions: a function and a structure that other programs can use."
    ],
    "code": "note Things that many programs can use.\ntwice dfn num\n  n dpm num\n  twice ert n*2\n\nPet dst now\n  name dfd \"?\""
   },
   {
    "h": "Bringing it in",
    "text": [
     "xim reads tools.epp, and its definitions work as if they were written here. You never write a header or say anything twice."
    ],
    "code": "now xim \"tools.epp\"\nout prn twice&21\np mak Pet\nout prn p",
    "out": "42\nPet(name: ?)"
   }
  ],
  "lines": [
   {
    "line": "geo dgr now",
    "say": "Define a group named geo."
   },
   {
    "line": "out prn geo@area&3",
    "say": "Print what area, inside geo, gives back for 3."
   },
   {
    "line": "b mak zoo@Bear",
    "say": "Make b, a Bear from the zoo group."
   },
   {
    "line": "m is zoo@Mood@calm",
    "say": "m is the choice calm, from Mood inside zoo."
   },
   {
    "line": "now xim \"tools.epp\"",
    "say": "Bring in the definitions from tools.epp."
   }
  ],
  "practice": [
   {
    "q": "Make a group called shout with a function that hands back a text in capitals, and print what it gives for \"hello\".",
    "answer": "Define shout with dgr, put a function inside it that returns tuc&s, and call it as shout@say&\"hello\". The Book's answer prints HELLO."
   },
   {
    "q": "Two groups both have a function called area. How does a line choose which one runs?",
    "answer": "By naming the group first: geo@area&3 or cash@area&3."
   },
   {
    "q": "What happens if two files both bring in tools.epp?",
    "answer": "It only counts once, so its definitions are not made twice."
   },
   {
    "q": "Where do most people put xim lines?",
    "answer": "Near the top, after the notes that say what the program is for and before the main part. Definitions can go anywhere, so this is a habit, not a rule."
   }
  ],
  "recap": [
   "Group related names with dgr.",
   "Reach into a group with @, like geo@area&3.",
   "Keep classes and choices in a group too.",
   "Split a program into files and bring one in with xim.",
   "Write each thing once, with no header files."
  ],
  "mistakes": []
 },
 {
  "num": 41,
  "title": "The World Outside",
  "idea": "A program can reach past itself: run Windows commands, read the words it was started with and the computer's settings, and fetch web pages. The x and r families do this.",
  "sections": [
   {
    "h": "Running a command",
    "text": [
     "rcm runs a command just as if you had typed it at the Windows command prompt. Its output goes to the screen."
    ],
    "code": "now rcm \"echo Hello from Windows\"",
    "out": "Hello from Windows"
   },
   {
    "h": "Keeping what a command says",
    "text": [
     "xcm hands back what the command printed, as a text you can use. xcd hands back the number it ended with, here 3."
    ],
    "code": "said is xcm&\"echo hello\"\nout prn tuc&said\nout prn xcd&\"exit 3\"",
    "out": "HELLO\n3"
   },
   {
    "h": "Words given to your program",
    "text": [
     "xag is the list of extra words typed after the program's name. From the Studio there are none, so the count is 0."
    ],
    "code": "out prn cct&xag\nw fea xag\n  out prn w",
    "out": "0"
   },
   {
    "h": "Environment values",
    "text": [
     "xev reads a Windows setting by name. A name that isn't set gives an empty text, which prints as an empty line."
    ],
    "code": "out prn xev&\"SURELY_NOT_SET\"\nwhere is xev&\"USERPROFILE\"\nsize is tsz&where\nout prn size>0",
    "out": "\nyes"
   },
   {
    "h": "Fetching a web page",
    "text": [
     "xwb gets a page's text using curl, which comes with Windows 10 and 11. The if keeps it switched off so the program runs without the internet; set online to yes to try it."
    ],
    "code": "online is nay\nonline ieq yes\n  page is xwb&\"http://example.com\"\n  out prn tsz&page\nout prn \"Done.\"",
    "out": "Done."
   }
  ],
  "lines": [
   {
    "line": "now rcm \"echo Hello from Windows\"",
    "say": "Run this command, as if typed at the command prompt."
   },
   {
    "line": "said is xcm&\"echo hello\"",
    "say": "said is the text that the command printed."
   },
   {
    "line": "out prn xcd&\"exit 3\"",
    "say": "Print the number the command ended with."
   },
   {
    "line": "w fea xag",
    "say": "For each word the program was started with:"
   },
   {
    "line": "where is xev&\"USERPROFILE\"",
    "say": "where is the value of the USERPROFILE setting."
   },
   {
    "line": "page is xwb&\"http://example.com\"",
    "say": "page is the text of that web page."
   }
  ],
  "practice": [
   {
    "q": "Ask Windows for the time with xcm&\"echo %TIME%\" and print just the hour part, the first two characters.",
    "answer": "Keep what the command prints in t, then cut out the first two letters with tcu starting at 0. What it prints depends on the time.",
    "answer_code": "t is xcm&\"echo %TIME%\"\nout prn tcu&t&0&2"
   },
   {
    "q": "Which word would you use to find out whether a command worked?",
    "answer": "xcd. It gives the number the command ended with, and 0 means all went well."
   },
   {
    "q": "Why is it risky to build a command from text a stranger typed?",
    "answer": "A command can do anything you can do by hand, including deleting files, so a stranger's text could make it do harm."
   }
  ],
  "watch_out": [
   "Commands can do anything you could do yourself, deleting files included. Never run one built from something a stranger typed."
  ],
  "recap": [
   "Run a Windows command with rcm.",
   "Keep a command's output with xcm and its ending number with xcd.",
   "Read the words your program was started with from xag.",
   "Read computer settings with xev.",
   "Fetch a web page's text with xwb."
  ],
  "mistakes": []
 },
 {
  "num": 42,
  "title": "Bytes, Codes and Other Computers",
  "idea": "More ways to reach outside: files of raw bytes, very fine timing, dates in your own pattern, fingerprints and base 64, JSON, and connections between programs.",
  "sections": [
   {
    "h": "Files of bytes",
    "text": [
     "A byt holds 0 to 255. hby writes a list of them to a file and hrb reads them back, so the second byte is 200 again."
    ],
    "code": "bytes mak vec@byt\nbytes add byt&1\nbytes add byt&200\n\"bytes.bin\" hby bytes\nback is hrb&\"bytes.bin\"\nout prn cct&back\nout prn num&back@1\n\"bytes.bin\" hrm now",
    "out": "2\n200"
   },
   {
    "h": "Nanoseconds and date patterns",
    "text": [
     "kns counts in billionths of a second, so the later reading is never smaller. kfa fills in a pattern; %Y is a four-letter year."
    ],
    "code": "start is kns\ntotal is 0\ni flt 1000\n  total add i\nstop is kns\nout prn stop>=start\nyear is kfa&\"%Y\"\nout prn tsz&year",
    "out": "yes\n4"
   },
   {
    "h": "Fingerprints and base 64",
    "text": [
     "xha gives the SHA-256 fingerprint of abc, which always comes out the same. xbe turns hello into base 64 and xbd turns it back."
    ],
    "code": "out prn xha&\"abc\"\ncode is xbe&\"hello\"\nout prn code\nout prn xbd&code",
    "out": "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad\naGVsbG8=\nhello"
   },
   {
    "h": "JSON",
    "text": [
     "tjs reads JSON text into a jsn you can reach into by name or position. @text& and num& read values out, and a line with is changes or adds one."
    ],
    "code": "j is tjs&\"{\\\"name\\\": \\\"Ada\\\", \\\"pets\\\": [\\\"Rex\\\", \\\"Tom\\\"]}\"\nout prn j@\"name\"@text&\np is j@\"pets\"\nout prn p@size&\nout prn p@0@text&\nj@\"age\" is 36\nout prn num&j@\"age\"\nn mak jsn\nn add 1\nn add \"two\"\nout prn n",
    "out": "Ada\n2\nRex\n36\n[1,\"two\"]"
   },
   {
    "h": "A server and a socket",
    "text": [
     "One program plays both sides. The server asks for any free port, a thread connects to it at 127.0.0.1, and each end sends a line and reads the other's."
    ],
    "code": "door mak srv&0\np is door@port&\nt mtd client&p\nc is door@next&\nout prn c@line&\nc send \"hi yourself\\n\"\nc close now\nt rjn now\n\nclient dfn now\n  p dpm num\n  c mak sck&\"127.0.0.1\"&p\n  c send \"hello there\\n\"\n  out prn c@line&",
    "out": "hello there\nhi yourself"
   },
   {
    "h": "Posting to a web page",
    "text": [
     "xpo sends text and gives back the reply. Nothing is listening at this address, so the problem lands in the catch."
    ],
    "code": "now btr now\n  answer is xpo&\"http://127.0.0.1:1/form\"&\"name=Ada\"\n  out prn answer\ne bch now\n  out prn \"nobody answered\"",
    "out": "nobody answered"
   }
  ],
  "lines": [
   {
    "line": "bytes mak vec@byt",
    "say": "Make bytes, a list of bytes."
   },
   {
    "line": "\"bytes.bin\" hby bytes",
    "say": "Write the list of bytes into bytes.bin."
   },
   {
    "line": "start is kns",
    "say": "start is the clock reading in nanoseconds."
   },
   {
    "line": "year is kfa&\"%Y\"",
    "say": "year is the current year, filled into the pattern."
   },
   {
    "line": "out prn xha&\"abc\"",
    "say": "Print the SHA-256 fingerprint of abc."
   },
   {
    "line": "code is xbe&\"hello\"",
    "say": "code is hello turned into base 64."
   },
   {
    "line": "n mak jsn",
    "say": "Make n, an empty JSON value."
   },
   {
    "line": "door mak srv&0",
    "say": "Make door, a server on any free port."
   },
   {
    "line": "c is door@next&",
    "say": "Wait for someone to connect, and call that connection c."
   }
  ],
  "practice": [
   {
    "q": "Print the fingerprints of \"cat\" and \"cats\" and compare them.",
    "answer": "They look nothing alike. One extra letter gives a completely different fingerprint, which is what a hash is for.",
    "answer_code": "out prn xha&\"cat\"\nout prn xha&\"cats\"",
    "answer_out": "77af778b51abd4a3c51c5ddd97204a9c3ae614ebccb75a606c3b6865aed6744e\nd936608baaacc6b762c14b0c356026fba3b84e77d5b22e86f2fc29d3da09c675"
   },
   {
    "q": "You need to turn a text into something safe to send, and get it back later. Hash or base 64?",
    "answer": "Base 64. A hash can't be turned back into the text; xbd undoes xbe."
   },
   {
    "q": "What does 127.0.0.1 mean, and how would a server listen on the network as well?",
    "answer": "It always means this computer. Writing srv&8080&\"0.0.0.0\" makes the server listen on the network too."
   },
   {
    "q": "What happens if tjs is given JSON text with a mistake in it?",
    "answer": "It throws a problem you can catch with btr and bch, and the message says which line is wrong."
   }
  ],
  "recap": [
   "Write and read raw bytes with hby and hrb.",
   "Time tiny jobs with kns and fill in dates with kfa.",
   "Fingerprint text with xha, and encode and decode with xbe and xbd.",
   "Read and build JSON with tjs and jsn.",
   "Connect programs with srv and sck, and post to a web page with xpo."
  ],
  "mistakes": []
 },
 {
  "num": 43,
  "title": "Any C++, Any Library",
  "idea": "Under the hood every English++ program is C++, so C++ headers and libraries are within reach with the same three-word lines. This chapter shows how to call C++ functions, drop in a raw line of C++ when you need one, and switch on a library like raylib.",
  "sections": [
   {
    "h": "Call C++ by its own names",
    "text": [
     "xic pulls in a C++ header. After that, @ walks into C++ names the way :: and dots do in C++, and a word that is not a root sits in the middle spot as a function to call.",
     "Values for a call go after &, and a lone & means call it with nothing."
    ],
    "code": "now xic \"<vector>\"\nv mak std@vector@int\nv push_back 3\nv push_back 4\nout prn v@size&\nn is std@stoi&\"12\"\nout prn n+1",
    "out": "2\n13"
   },
   {
    "h": "A raw line of C++",
    "text": [
     "xgl places a C++ line outside every function, where globals live. xpp places a C++ line right where it stands in your program.",
     "You will seldom need them, but they mean nothing in C++ is ever out of reach."
    ],
    "code": "now xgl \"int fromCpp = 5;\"\nnow xpp \"fromCpp = fromCpp * 2;\"\nnow xpp \"std::cout << fromCpp << std::endl;\"",
    "out": "10"
   },
   {
    "h": "Skip the std:: part",
    "text": [
     "xus is the English++ form of using namespace. With it on, the C++ lines you write can leave off std::."
    ],
    "code": "now xic \"<vector>\"\nnow xus std\nnow xpp \"vector<int> v = {7, 8};\"\nnow xpp \"cout << v.back() << endl;\"",
    "out": "8"
   },
   {
    "h": "Switch on a library",
    "text": [
     "xlb turns on one of the Studio's libraries and tells it what to link. From then on, raylib's functions are called by their own names.",
     "This whole program is a game loop: move the ball, bounce it off the walls, draw it, sixty times a second."
    ],
    "code": "now xlb raylib\nnow InitWindow 800&450&\"Bouncing ball\"\nnow SetTargetFPS 60\nx is 400.0\ndx is 4.0\nWindowShouldClose& weq nay\n  x add dx\n  x ilt 20\n    dx is 4.0\n  x ogt 780\n    dx is -4.0\n  now BeginDrawing now\n  now ClearBackground RAYWHITE\n  now DrawCircle x&225&20&RED\n  now EndDrawing now\nnow CloseWindow now"
   },
   {
    "h": "A library's classes",
    "text": [
     "Classes from a header behave like the ones you write. mak makes one, the middle word runs a function, and @ reads a field or reaches into a namespace like shop.",
     "This needs the shop.h header from the Book sitting next to the program."
    ],
    "code": "now xic \"shop.h\"\nb mak Bag\nb fill 5\nout prn b@total&\nb@open is 9\nout prn b@open\nc mak Bag&10\nout prn c@total&\nt mak shop@Till\nt ring 4\nout prn t@money\nout prn shop@tax&50\nbags mak vec@Bag\nbags add b\nbags add c\nx fea bags\n  out prn x@total&\nnow show_it c\n\nshow_it dfn now\n  g dpm Bag\n  out prn g@total&",
    "out": "5\n9\n10\n4\n5\n5\n10\n10"
   },
   {
    "h": "Your class as a child of theirs",
    "text": [
     "dcl can name a library class as the parent. A C++ function marked const at its end is redone with dkn; any other is redone with dov."
    ],
    "code": "now xgl \"class Bag { public: virtual int weight() const { return 1; } virtual ~Bag() = default; int open = 1; };\"\ns mak Sack\nout prn s@weight&\nout prn s@open\n\nSack dcl Bag\n  weight dkn num\n    weight ert 5",
    "out": "5\n1"
   }
  ],
  "lines": [
   {
    "line": "now xic \"<vector>\"",
    "say": "Bring in the C++ vector header."
   },
   {
    "line": "now xus std",
    "say": "Let the C++ lines that follow leave off std::."
   },
   {
    "line": "now xpp \"int a = 1;\"",
    "say": "Put this exact C++ line here in the program."
   },
   {
    "line": "now xgl \"int a = 1;\"",
    "say": "Put this exact C++ line outside every function."
   },
   {
    "line": "now xlb raylib",
    "say": "Switch on the raylib library and link it."
   },
   {
    "line": "n is std@stoi&\"12\"",
    "say": "n holds what C++'s stoi gives back for the text 12."
   },
   {
    "line": "b mak Bag",
    "say": "Make b, a Bag from the library's header."
   },
   {
    "line": "Sack dcl Bag",
    "say": "Define Sack as a child of the library's Bag class."
   },
   {
    "line": "weight dkn num",
    "say": "Redo weight, a const function that gives back a whole number."
   }
  ],
  "mistakes": [],
  "practice": [
   {
    "q": "Make the bouncing ball move up and down as well as side to side.",
    "answer": "Add a y and a dy, move y by dy each frame, flip dy at the top and bottom walls, and draw the circle at x and y.",
    "answer_code": "now xlb raylib\nnow InitWindow 800&450&\"Bouncing ball\"\nnow SetTargetFPS 60\nx is 400.0\ny is 225.0\ndx is 4.0\ndy is 3.0\nWindowShouldClose& weq nay\n  x add dx\n  y add dy\n  x ilt 20\n    dx is 4.0\n  x ogt 780\n    dx is -4.0\n  y ilt 20\n    dy is 3.0\n  y ogt 430\n    dy is -3.0\n  now BeginDrawing now\n  now ClearBackground RAYWHITE\n  now DrawCircle x&y&20&RED\n  now EndDrawing now\nnow CloseWindow now"
   },
   {
    "q": "Which word puts a line of C++ outside every function, and which puts one right where it stands?",
    "answer": "xgl goes outside every function, where globals live. xpp goes right on the spot."
   },
   {
    "q": "A library function happens to share its name with a root, like put. How do you call it?",
    "answer": "Write that call as a line of C++ with xpp, so English++ doesn't read it as the root."
   },
   {
    "q": "You want to build a value and pass it to a library function. Can you do both on one line?",
    "answer": "No. Make the value first with is on its own line, then hand that name to the function on the next line."
   }
  ],
  "watch_out": [
   "English++ can't look inside a library, so mistakes there come back as C++'s own error message, on the right line.",
   "If printing a library's thing fails in C++, print its fields one by one instead.",
   "A kind nested inside a class, like sf@Event@Closed, is best made with is or with a line of C++."
  ],
  "recap": [
   "Bring in a C++ header with xic and call its functions by name.",
   "Drop in a raw C++ line with xpp, or outside every function with xgl.",
   "Leave off std:: in your C++ lines with xus.",
   "Switch on raylib or another Studio library with xlb.",
   "Make and use a library's classes, and make your own child of one."
  ]
 },
 {
  "num": 44,
  "title": "Project: Catch the Stars",
  "idea": "This project builds a real window game with raylib: gold stars drop from the top and you slide a paddle with the arrow keys to catch them. It grows one step at a time, from an empty window to a full game with a score.",
  "sections": [
   {
    "h": "The smallest game",
    "text": [
     "Every game repeats three jobs about sixty times a second: read the keys, move things, draw things.",
     "This one only opens a black window and waits for you to close it. Screen positions start at the top left, so y grows as you go down."
    ],
    "code": "now xlb raylib\nnow InitWindow 800&600&\"Catch the stars\"\nnow SetTargetFPS 60\nWindowShouldClose& weq nay\n  now BeginDrawing now\n  now ClearBackground BLACK\n  now EndDrawing now\nnow CloseWindow now"
   },
   {
    "h": "A paddle you can steer",
    "text": [
     "The player is a class with an x field and two functions. move checks the arrow keys and shifts x; draw paints a sky-blue bar near the bottom."
    ],
    "code": "now xlb raylib\nnow InitWindow 800&600&\"Catch the stars\"\nnow SetTargetFPS 60\nplayer mak Player\nWindowShouldClose& weq nay\n  player move now\n  now BeginDrawing now\n  now ClearBackground BLACK\n  player draw now\n  now EndDrawing now\nnow CloseWindow now\n\nPlayer dcl now\n  x dfd 400.0\n  move dfn now\n    left is IsKeyDown&KEY_LEFT\n    left ieq yes\n      x asb 6\n    right is IsKeyDown&KEY_RIGHT\n    right ieq yes\n      x add 6\n  draw dfn now\n    now DrawRectangle x-40&560&80&16&SKYBLUE"
   },
   {
    "h": "One falling star",
    "text": [
     "A star knows its x, its y and its speed. reset drops it somewhere random above the window, fall moves it down and sends it back when it passes the bottom, and draw paints it gold."
    ],
    "code": "now xlb raylib\nnow InitWindow 800&600&\"Catch the stars\"\nnow SetTargetFPS 60\ns mak Star\ns reset now\nWindowShouldClose& weq nay\n  s fall now\n  now BeginDrawing now\n  now ClearBackground BLACK\n  s draw now\n  now EndDrawing now\nnow CloseWindow now\n\nStar dcl now\n  x dfd 0.0\n  y dfd 0.0\n  speed dfd 2.0\n  reset dfn now\n    x is nra&10&790\n    y is nra&-300&0\n    speed is 1+nrz&1&4\n  fall dfn now\n    y add speed\n    y igt 600\n      now reset now\n  draw dfn now\n    now DrawCircle x&y&6&GOLD"
   },
   {
    "h": "A sky full of stars",
    "text": [
     "A list of Stars holds eight of them. fea walks the list once to move them all and once more to draw them all."
    ],
    "code": "now xlb raylib\nnow InitWindow 800&600&\"Catch the stars\"\nnow SetTargetFPS 60\nstars mak vec@Star\ni flt 8\n  s mak Star\n  s reset now\n  stars add s\nWindowShouldClose& weq nay\n  s fea stars\n    s fall now\n  now BeginDrawing now\n  now ClearBackground BLACK\n  s fea stars\n    s draw now\n  now EndDrawing now\nnow CloseWindow now\n\nStar dcl now\n  x dfd 0.0\n  y dfd 0.0\n  speed dfd 2.0\n  reset dfn now\n    x is nra&10&790\n    y is nra&-300&0\n    speed is 1+nrz&1&4\n  fall dfn now\n    y add speed\n    y igt 600\n      now reset now\n  draw dfn now\n    now DrawCircle x&y&6&GOLD"
   },
   {
    "h": "The whole game",
    "text": [
     "caught_by asks if a star is low enough and within 50 of the paddle. nab gives the distance without caring about the side.",
     "Each catch adds a point and sends the star back up. Read the main loop out loud and it describes the game."
    ],
    "code": "note Catch the stars\nnote A small game with classes and a window: move with the left and right arrows.\nnow xlb raylib\nnow InitWindow 800&600&\"Catch the stars\"\nnow SetTargetFPS 60\nplayer mak Player\nstars mak vec@Star\ni flt 8\n  s mak Star\n  s reset now\n  stars add s\nscore is 0\nWindowShouldClose& weq nay\n  player move now\n  s fea stars\n    s fall now\n    hit is s@caught_by&player@x\n    hit ieq yes\n      score add 1\n      s reset now\n  now BeginDrawing now\n  now ClearBackground BLACK\n  player draw now\n  s fea stars\n    s draw now\n  now DrawText \"Score: @score\"&10&10&24&WHITE\n  now EndDrawing now\nnow CloseWindow now\n\nPlayer dcl now\n  x dfd 400.0\n  move dfn now\n    left is IsKeyDown&KEY_LEFT\n    left ieq yes\n      x asb 6\n    right is IsKeyDown&KEY_RIGHT\n    right ieq yes\n      x add 6\n  draw dfn now\n    now DrawRectangle x-40&560&80&16&SKYBLUE\n\nStar dcl now\n  x dfd 0.0\n  y dfd 0.0\n  speed dfd 2.0\n  reset dfn now\n    x is nra&10&790\n    y is nra&-300&0\n    speed is 1+nrz&1&4\n  fall dfn now\n    y add speed\n    y igt 600\n      now reset now\n  caught_by dfn yno\n    px dpm dec\n    near is nab&x-px\n    caught_by ert y>550&&near<50\n  draw dfn now\n    now DrawCircle x&y&6&GOLD"
   }
  ],
  "lines": [
   {
    "line": "now xlb raylib",
    "say": "Switch on raylib for the window and drawing."
   },
   {
    "line": "WindowShouldClose& weq nay",
    "say": "Keep looping while the window is still open."
   },
   {
    "line": "left is IsKeyDown&KEY_LEFT",
    "say": "left holds whether the left arrow key is held down."
   },
   {
    "line": "x asb 6",
    "say": "Move the paddle 6 to the left."
   },
   {
    "line": "x is nra&10&790",
    "say": "Pick a random x from 10 to 790."
   },
   {
    "line": "y igt 600",
    "say": "If the star has dropped past the bottom, run the lines under this."
   },
   {
    "line": "s fea stars",
    "say": "For each star s in the list of stars."
   },
   {
    "line": "Player dcl now",
    "say": "Define the Player class."
   },
   {
    "line": "x dfd 400.0",
    "say": "Give the class an x field that starts at 400.0."
   },
   {
    "line": "caught_by ert y>550&&near<50",
    "say": "Give back yes when the star is low and close to the paddle."
   }
  ],
  "mistakes": [],
  "practice": [
   {
    "q": "Stop the paddle from sliding out of the window.",
    "answer": "As the last line of move, clamp x with nkb so it stays between 40 and 760."
   },
   {
    "q": "Make the game get harder as your score climbs.",
    "answer": "Hand the score into fall, and add a little extra speed worked out from it, such as score/10."
   },
   {
    "q": "Add red stars that cost you a point when caught. Here is the Book's game with all three changes.",
    "answer": "Give Star a bad field. Every third star is bad, it draws in red, and catching it takes a point away instead of adding one.",
    "answer_code": "now xlb raylib\nnow InitWindow 800&600&\"Catch the stars\"\nnow SetTargetFPS 60\nplayer mak Player\nstars mak vec@Star\ni flt 9\n  s mak Star\n  s@bad is i%3==0\n  s reset now\n  stars add s\nscore is 0\nWindowShouldClose& weq nay\n  player move now\n  s fea stars\n    s fall score\n    hit is s@caught_by&player@x\n    hit ieq yes\n      s@bad ieq yes\n        score asb 1\n      now oth now\n        score add 1\n      s reset now\n  now BeginDrawing now\n  now ClearBackground BLACK\n  player draw now\n  s fea stars\n    s draw now\n  now DrawText \"Score: @score\"&10&10&24&WHITE\n  now EndDrawing now\nnow CloseWindow now\n\nPlayer dcl now\n  x dfd 400.0\n  move dfn now\n    left is IsKeyDown&KEY_LEFT\n    left ieq yes\n      x asb 6\n    right is IsKeyDown&KEY_RIGHT\n    right ieq yes\n      x add 6\n    x is nkb&x&40&760\n  draw dfn now\n    now DrawRectangle x-40&560&80&16&SKYBLUE\n\nStar dcl now\n  x dfd 0.0\n  y dfd 0.0\n  speed dfd 2.0\n  bad dfd nay\n  reset dfn now\n    x is nra&10&790\n    y is nra&-300&0\n    speed is 1+nrz&1&4\n  fall dfn now\n    score dpm num\n    extra is score/10\n    y add speed+extra\n    y igt 600\n      now reset now\n  caught_by dfn yno\n    px dpm dec\n    near is nab&x-px\n    caught_by ert y>550&&near<50\n  draw dfn now\n    bad ieq yes\n      now DrawCircle x&y&6&RED\n    now oth now\n      now DrawCircle x&y&6&GOLD"
   },
   {
    "q": "What three jobs does every pass of a game loop do?",
    "answer": "Read the keys, move everything, then draw everything."
   }
  ],
  "watch_out": [
   "To start a game from nothing in the Studio, make a new project and choose raylib App rather than Console App."
  ],
  "recap": [
   "Open a raylib window and run a sixty-frames-a-second loop.",
   "Steer a class-based paddle with the arrow keys.",
   "Drop random stars and recycle them when they fall off the screen.",
   "Keep many objects in a list and move and draw them with fea.",
   "Detect catches with a yes-or-no function and keep a score on screen."
  ]
 },
 {
  "num": 45,
  "title": "The Studio's Tools",
  "idea": "A guided tour of English++ Studio: where each panel lives, the keys that save you time, and the helpers that find, build and debug your programs. Pick up one new tool per session rather than all at once.",
  "sections": [
   {
    "h": "Where things are",
    "text": [
     "Your code sits in the middle. Output, Problems and the C++ View sit along the bottom; Project, Outline, Libraries, Reference and Music sit on the left; Debug is on the right.",
     "Ctrl+B hides the left side and Ctrl+J the bottom. If the layout gets messy, View > Reset Layout puts it back."
    ]
   },
   {
    "h": "Typing and moving around",
    "text": [
     "Tab takes a suggestion, Ctrl+/ turns a line into a note and back, and Shift+Alt+F tidies the file.",
     "F12 jumps to where a name is made, F2 renames it everywhere, and Ctrl+P opens a file from a few letters of its name. Ctrl+Shift+P searches every command if you forget a key."
    ]
   },
   {
    "h": "Long programs",
    "text": [
     "Guides run down each block, the lines that open your current blocks stay pinned at the top, a minimap sits on the right, and arrows let you fold a block away.",
     "Folding only hides lines. The program runs the same."
    ]
   },
   {
    "h": "Running and stopping",
    "text": [
     "F5 runs, Ctrl+F5 runs with Reader so there is no build, and Shift+F5 stops. Ctrl+Shift+B makes an .exe, and the Build menu holds Run Tests and the Turbo switch.",
     "F9 puts a red dot on a line, F6 runs to the first dot, and F10 steps one line. When a program asks a question, type the answer in the box under Output."
    ]
   },
   {
    "h": "When something is wrong",
    "text": [
     "Mistakes get a red underline as you type. Hover it for what is wrong and how to fix it, or open the Problems panel and double-click one to jump there.",
     "The status bar counts problems and, after a run, shows how long it took."
    ]
   },
   {
    "h": "Code it can write for you",
    "text": [
     "Ctrl+Alt+G opens a set of ready-made small programs you can tweak, run or insert. Ctrl+Shift+G opens the Chat, which takes plain-word requests.",
     "The Chat checks every line it suggests, works without internet, and adds nothing until you click it in. It follows rules, so if it misunderstands, ask more simply."
    ]
   },
   {
    "h": "Keeping your work safe and your own",
    "text": [
     "A spare copy of unsaved work is kept every 15 seconds, and a save writes the new file in full before replacing the old one.",
     "View > Theme changes colors, Ctrl+= and Ctrl+- change text size, and F1 opens the Book."
    ]
   }
  ],
  "lines": [
   {
    "line": "out prn \"Hello!\"",
    "say": "Print Hello! — press F5 to run it."
   },
   {
    "line": "name get \"Name? \"",
    "say": "Ask a question; you answer in the box under the Output panel."
   },
   {
    "line": "now bts \"adding\"",
    "say": "A test block named adding, which Build > Run Tests runs."
   },
   {
    "line": "now xlb raylib",
    "say": "Use a library listed in the Libraries panel."
   }
  ],
  "mistakes": [],
  "practice": [
   {
    "q": "You want to run a program at once, with no build step. Which key?",
    "answer": "Ctrl+F5, which runs it with Reader."
   },
   {
    "q": "Your project has many files and you remember only part of one name. How do you open it fast?",
    "answer": "Press Ctrl+P, type a few of its letters in order, and press Enter."
   },
   {
    "q": "You want the program to pause on line 12 so you can see what each name holds. What do you press?",
    "answer": "Put the cursor on line 12 and press F9 for a red dot, then F6 to run up to it. F10 then steps one line at a time."
   },
   {
    "q": "You forgot the key for some command. What is the one key to remember?",
    "answer": "Ctrl+Shift+P opens the Command Palette, which lists every command along with its key."
   }
  ],
  "watch_out": [
   "The Chat is a rule-follower, not a person. When the Book has no answer, it says so rather than guessing."
  ],
  "recap": [
   "Find every panel and hide or reset them.",
   "Use shortcuts to type, tidy, jump and rename.",
   "Fold and navigate long programs.",
   "Run, stop, build, test and step through a program.",
   "Read mistakes from the underline, the Problems panel and the status bar."
  ]
 },
 {
  "num": 46,
  "title": "When the Studio Says Something",
  "idea": "The Studio flags mistakes in plain words and points at the exact line. This chapter walks through the messages you will meet most, grouped by kind, so you can read one and know the fix straight away.",
  "sections": [
   {
    "h": "Read the message first",
    "text": [
     "Each message names the line and says what to do. The commonest one is about the shape: a line must be exactly three words.",
     "Marks from C++ habits, like commas, brackets and dots, get a message that tells you the English++ way."
    ]
   },
   {
    "h": "Red lines and yellow lines",
    "text": [
     "Red means a mistake: the program will not run until you fix it. Yellow is a note: it runs, but the line may not mean what it looks like."
    ]
   },
   {
    "h": "A position plus one",
    "text": [
     "v@j+1 reads as the value at v@j with 1 added, not the next spot in the list. Nothing beats itself plus one, so this never prints bigger."
    ],
    "code": "v is 3&1&2\nj is 0\nv@j igt v@j+1\n  out prn \"bigger\"\nout prn \"done\"",
    "out": "done"
   },
   {
    "h": "Make a step first",
    "text": [
     "To compare with the next spot, work out the position on its own line, then use that name after @."
    ],
    "code": "v is 3&1&2\nj is 0\nq is j+1\nv@j igt v@q\n  out prn \"bigger\"\nout prn \"done\"",
    "out": "bigger\ndone"
   },
   {
    "h": "A counting loop that never runs",
    "text": [
     "When the name already exists, flt carries on from its value. After the while loop, i already holds 3, so there is nothing for the flt loop to count. Set i back to 0 above it to start over."
    ],
    "code": "i is 0\ni wlt 3\n  i add 1\ni flt 3\n  out prn i\nout prn \"done\"",
    "out": "done"
   },
   {
    "h": "Stops while running",
    "text": [
     "Some trouble only shows up as the program runs: a position past the end, dividing by zero, a pointer holding nil. The program stops and shows the line.",
     "When you can't tell what's happening, add out prn lines to see what a box holds."
    ]
   }
  ],
  "lines": [
   {
    "line": "x is a+b",
    "say": "Math stays one word, with no spaces inside it."
   },
   {
    "line": "x is 1&2",
    "say": "& joins values into one word."
   },
   {
    "line": "x is 6.0",
    "say": "Start x as a decimal so it can hold halves later."
   },
   {
    "line": "q is j+1",
    "say": "Work out the next position as its own step."
   },
   {
    "line": "copy is v",
    "say": "Make a copy of the list to walk through safely."
   },
   {
    "line": "f ert a",
    "say": "f gives back a; ert always starts with the function's own name."
   },
   {
    "line": "e bch now",
    "say": "Catch what the try block above threw."
   },
   {
    "line": "i is 0",
    "say": "Reset i so the next counting loop starts from zero."
   }
  ],
  "mistakes": [
   {
    "code": "x is 1 2",
    "says": "Line 1: This line has 4 words. Every line has exactly 3: who, the root, and what. Text with spaces goes in quotes, and & joins values into one word: add&1&2.",
    "fix": "Join the two values into one word with &, or put them in quotes if you meant text.",
    "fix_code": "x is 1&2"
   },
   {
    "code": "out prn",
    "says": "Line 1: This line has 2 words. Every line has exactly 3: who, the root, and what. If there is nothing to say in a spot, fill it with now, like now ebk now.",
    "fix": "Fill the empty third spot: say what to print, or use now if nothing belongs there.",
    "fix_code": "out prn \"hi\"",
    "fix_out": "hi"
   },
   {
    "code": "x is a + b",
    "says": "Line 1: This line has 5 words. Every line has exactly 3: who, the root, and what. Write math with no spaces: x is a+b.",
    "fix": "Take the spaces out of the math so it stays one word.",
    "fix_code": "a is 1\nb is 2\nx is a+b\nout prn x",
    "fix_out": "3"
   },
   {
    "code": "x is 1,2",
    "says": "Line 1: English++ has no commas. Use & between values: add&1&2.",
    "fix": "Swap the comma for &.",
    "fix_code": "x is 1&2"
   },
   {
    "code": "x is v[0]",
    "says": "Line 1: English++ has no square brackets. Use @ for a position: scores@0.",
    "fix": "Use @ with the position in place of square brackets.",
    "fix_code": "v is 4&5\nx is v@0\nout prn x",
    "fix_out": "4"
   },
   {
    "code": "x is rex.age",
    "says": "Line 1: English++ has no dots, except inside a number like 2.5. Use @ to reach inside something: rex@speed. A file name goes in quotes.",
    "fix": "Reach the field with @, as in rex@age, not with a dot."
   },
   {
    "code": "x igt {",
    "says": "Line 1: English++ has no curly brackets. The lines under a block, indented, are its body.",
    "fix": "Delete the curly bracket and indent the body lines under the if.",
    "fix_code": "x is 1\nx igt 0\n  out prn x",
    "fix_out": "1"
   },
   {
    "code": "x is y",
    "says": "Line 1: I don't know y yet. Make it first, like y is 0.",
    "fix": "Make y on an earlier line before you read it.",
    "fix_code": "y is 0\nx is y\nout prn x",
    "fix_out": "0"
   },
   {
    "code": "count is 1\nout prn coutn",
    "says": "Line 2: I don't know coutn yet. Make it first, like coutn is 0. Did you mean count?",
    "fix": "Fix the spelling so it matches the name you made: count.",
    "fix_code": "count is 1\nout prn count",
    "fix_out": "1"
   },
   {
    "code": "x is 1\nx prt 1",
    "says": "Line 2: I don't know prt. The middle word is a root, like igt or prn, or the name of a function. Did you mean prn (print a line) or put? Words starting with p are about put: it writes something out.",
    "fix": "Pick a real root for the middle spot; to print x, write out prn x.",
    "fix_code": "x is 1\nout prn x",
    "fix_out": "1"
   },
   {
    "code": "x mak nmu",
    "says": "Line 1: I don't know the kind nmu. Did you mean num? Kinds look like num, dec, txt, ltr, yno, vec@num, map@txt@num, or a class's name.",
    "fix": "Correct the kind's spelling to num.",
    "fix_code": "x mak num\nout prn x",
    "fix_out": "0"
   },
   {
    "code": "now is 1",
    "says": "Line 1: now is a word the language keeps for itself. Pick another name.",
    "fix": "now is kept by the language, so give your box a different name.",
    "fix_code": "n is 1\nout prn n",
    "fix_out": "1"
   },
   {
    "code": "class is 1",
    "says": "Line 1: class is a word C++ keeps for itself, and English++ is C++ underneath. Pick another name.",
    "fix": "class is a C++ keyword, so choose another name such as group.",
    "fix_code": "group is 1\nout prn group",
    "fix_out": "1"
   },
   {
    "code": "x is 1\nx igt 0\nout prn x",
    "says": "Line 2: Nothing is inside this igt. Indent the lines that belong to it.",
    "fix": "Indent the line that should run when the test passes.",
    "fix_code": "x is 1\nx igt 0\n  out prn x",
    "fix_out": "1"
   },
   {
    "code": "x is 1\n  y is 2",
    "says": "Line 2: This line is indented, but no block is open. Only the lines under an if, a loop, a function or a class are indented.",
    "fix": "Bring the line back to the left edge, or open a block above it.",
    "fix_code": "x is 1\ny is 2\nout prn y",
    "fix_out": "2"
   },
   {
    "code": "x is 1\nx igt 0\n    y is 2\n  z is 3",
    "says": "Line 4: This line doesn't line up with the lines above it. Use the same spaces as the other lines of the block.",
    "fix": "Give every line of a block the same indent, two spaces here.",
    "fix_code": "x is 1\nx igt 0\n  y is 2\n  z is 3\n  out prn z",
    "fix_out": "3"
   },
   {
    "code": "D dcl now\n  out prn 1",
    "says": "Line 2: A class holds fields and functions. Put this line inside a function: prn can't be here.",
    "fix": "Wrap the running line in a function inside the class."
   },
   {
    "code": "x is 1\nx is \"a\"",
    "says": "Line 2: x is a whole number, so it can't take a text. To read a number out of text use tnm&s.",
    "fix": "Keep x a number, or make a new box for the text.",
    "fix_code": "x is 1\ny is \"a\"\nout prn y",
    "fix_out": "a"
   },
   {
    "code": "x is 6\nx add 0.5",
    "says": "Line 2: x is a whole number, so 0.5 would lose what is after its point. Make x a decimal from the start.",
    "fix": "Start x as a decimal, x is 6.0, so it can hold 6.5.",
    "fix_code": "x is 6.0\nx add 0.5\nout prn x",
    "fix_out": "6.5"
   },
   {
    "code": "x is \"a\"+1",
    "says": "Line 1: I can't add text and a whole number. Turn the number into text first: \"a\"+txt&x.",
    "fix": "Turn the number into text with txt& before joining."
   },
   {
    "code": "x is 1\nx ieq \"a\"\n  out prn x",
    "says": "Line 2: I can't compare a whole number with a text. To turn a number into text use txt&x, and to read a number out of text use tnm&s.",
    "fix": "Compare like with like: turn one side into the other's kind first."
   },
   {
    "code": "f dfn num\n  a dpm num\n  f ert a\nout prn f&1&2",
    "says": "Line 4: f takes 1 value, but it was given 2.",
    "fix": "Pass f exactly one value, because it has one dpm.",
    "fix_code": "f dfn num\n  a dpm num\n  f ert a\nout prn f&1",
    "fix_out": "1"
   },
   {
    "code": "f dfn num\n  a dpm num\n  f ert a\nout prn f&\"x\"",
    "says": "Line 4: f wants a whole number for a, but \"x\" is a text.",
    "fix": "Hand f a whole number, since a is a num.",
    "fix_code": "f dfn num\n  a dpm num\n  f ert a\nout prn f&5",
    "fix_out": "5"
   },
   {
    "code": "f dfn num\n  out prn 1",
    "says": "Line 1: f promises to give back a whole number, but it never does. Add a line: f ert ...",
    "fix": "Add an ert line so f gives back the number it promised."
   },
   {
    "code": "f dfn num\n  f ert \"a\"",
    "says": "Line 2: f promises to give back a whole number, but \"a\" is a text.",
    "fix": "Give back a number to match num, or change the promised kind to txt."
   },
   {
    "code": "f dfn now\n  f ert 1",
    "says": "Line 2: f gives back nothing. To give something back, say what kind on its first line.",
    "fix": "Change now on the dfn line to the kind you want back, like num."
   },
   {
    "code": "f dfn num\n  g ert 1",
    "says": "Line 2: ert starts with the name of the function it leaves. This one is f: f ert ...",
    "fix": "Start the ert line with f, the function it is leaving."
   },
   {
    "code": "x is 1\nf dfn num\n  f ert x",
    "says": "Line 3: x belongs to the main program, so f can't see it. Hand it in with dpm, or make it with mgl.",
    "fix": "Pass x in through a dpm, or make it with mgl so f can see it."
   },
   {
    "code": "f dfn now\n  g dfn now\n    out prn 1",
    "says": "Line 2: A function can't be made inside another function. Make it at the top level, or use dlm for a function kept in a name.",
    "fix": "Move g out to the top level, or keep it in a name with dlm."
   },
   {
    "code": "D dcl now\n  age dfd 1\nd mak D\nout prn d@agee",
    "says": "Line 4: D has no agee. Did you mean age? It has: age.",
    "fix": "Spell the field the way the class made it: age."
   },
   {
    "code": "D dcl now\n  p dsc 1\nd mak D\nout prn d@p",
    "says": "Line 4: p is a secret in D, so it can only be used inside it.",
    "fix": "p is secret; add a function inside D that does the job you need."
   },
   {
    "code": "now oth now\n  out prn 1",
    "says": "Line 1: oth means otherwise, so it needs an if right above it, at the same indent.",
    "fix": "Put an if right above oth, at the same indent.",
    "fix_code": "x is 1\nx igt 5\n  out prn \"big\"\nnow oth now\n  out prn \"small\"",
    "fix_out": "small"
   },
   {
    "code": "now btr now\n  out prn 1\nout prn 2",
    "says": "Line 1: A try block needs a catch right after it: e bch now.",
    "fix": "Add a catch line, e bch now, straight after the try block."
   },
   {
    "code": "now ebk now",
    "says": "Line 1: ebk leaves a loop, but no loop is around this line.",
    "fix": "Only use ebk inside a loop."
   },
   {
    "code": "f dfn ref@num\n  x is 1\n  f ert x",
    "says": "Line 3: x dies when f ends, so a reference to it would point at nothing. Give back a copy instead.",
    "fix": "Promise a plain num and give back a copy, not a reference."
   },
   {
    "code": "v is 1&2\nn fea v\n  v add n",
    "says": "Line 3: You can't change v while fea is walking through it: C++ would read memory that is gone. Walk through a copy: copy is v.",
    "fix": "Walk through a copy of the list and add to the original.",
    "fix_code": "v is 1&2\ncopy is v\nn fea copy\n  v add n\nout prn cct&v",
    "fix_out": "4"
   },
   {
    "code": "a is 1\nb is a<2<3",
    "says": "Line 2: Compare one pair at a time. a<b<c doesn't do what it looks like: write a<b&&b<c.",
    "fix": "Compare one pair at a time and join them with &&."
   }
  ],
  "practice": [
   {
    "q": "The second loop here never prints. Change one thing so it prints 0, 1 and 2.",
    "answer": "Put i is 0 just above the flt line, so counting starts again from zero.",
    "answer_code": "i is 0\ni wlt 3\n  i add 1\ni is 0\ni flt 3\n  out prn i\nout prn \"done\"",
    "answer_out": "0\n1\n2\ndone"
   },
   {
    "q": "x is a + b gets a message. What is wrong, and what is the fix?",
    "answer": "The spaces split the math into five words. Write it as one word: x is a+b."
   },
   {
    "q": "A box made with x is 6 cannot take 0.5. How should it start?",
    "answer": "Start it as a decimal, so the half is kept.",
    "answer_code": "x is 6.0\nx add 0.5\nout prn x",
    "answer_out": "6.5"
   },
   {
    "q": "Is a yellow line something you must fix before running?",
    "answer": "No. It runs, but read the note, because the line probably does not do what it looks like."
   }
  ],
  "watch_out": [
   "Adding 1 to a value you found, like best is v@j+1, is fine; the note only shows when a line can't mean what it looks like.",
   "Changing a list while fea walks through it is stopped by the Studio, because in C++ it can crash."
  ],
  "recap": [
   "Read a Studio message and go straight to the line it names.",
   "Fix line-shape problems: too many words, too few, spaces in math.",
   "Swap C++ marks for @ and & and indentation.",
   "Fix name, kind and function messages.",
   "Tell a red mistake from a yellow note, and debug runtime stops with out prn."
  ]
 },
 {
  "num": 47,
  "title": "Turbo: How Your Programs Get Fast",
  "idea": "Turbo is the part of the Studio that speeds a program up without changing what it does. It is on from the start. This chapter shows what it does, why three-word lines make that possible, and which habits help it.",
  "sections": [
   {
    "h": "The same job, sooner",
    "text": [
     "fib calls itself twice per step, so a plain build repeats the same work again and again. Turbo notices fib depends only on its own values and remembers each answer.",
     "On the Book's test computer this took 0.007 seconds with Turbo on and 1.3 seconds with it off. That is one machine and a best case, not a promise for every program."
    ],
    "code": "out prn fib&42\n\nfib dfn num\n  n dpm num\n  n ilt 2\n    fib ert n\n  a is fib&n-1\n  b is fib&n-2\n  fib ert a+b",
    "out": "267914296"
   },
   {
    "h": "Shared across cores",
    "text": [
     "Each start in this hunt is its own small job, so Turbo slices the loop across the chip's cores. Each core keeps its own best, and the best of those wins; on a tie, the earlier start wins, just as on one core.",
     "The Book reports this hunt, timed with 3 million starts on its test computer, going from about C++ speed to more than 5 times as fast. Your machine will differ."
    ],
    "code": "best is 0\nat is 0\ni is 1\ni wlt 30000\n  n mak big\n  n is i\n  steps is 0\n  n wne 1\n    half is n%2\n    half ieq 0\n      n adv 2\n    now oth now\n      n aml 3\n      n add 1\n    steps add 1\n  steps igt best\n    best is steps\n    at is i\n  i add 1\nout prn \"Start at @at for @best steps.\"",
    "out": "Start at 26623 for 307 steps."
   },
   {
    "h": "Two compilers and some algebra",
    "text": [
     "Inside Turbo sits the Revolutionizer. A first compiler turns your program into whole numbers, math rewrites those numbers, a second compiler turns them into C++, and Visual C++ builds it.",
     "A rewritten line is only kept if it turns back into exactly the same text; otherwise the line stays as written."
    ]
   },
   {
    "h": "Count up to the size",
    "text": [
     "When a loop runs i from 0 up to the list's count, Turbo can prove v@i is always there and drop the check."
    ],
    "code": "v is 10&20&30\ntotal is 0\ni flt cct&v\n  total add v@i\nout prn total",
    "out": "60"
   },
   {
    "h": "Test a position before using it",
    "text": [
     "A position from elsewhere could be anything, so its check stays. Test it against 0 and the count first, and Turbo can prove the check is not needed."
    ],
    "code": "v is 10&20&30\nn is 1\nn ige 0\n  n ilt cct&v\n    out prn v@n",
    "out": "20"
   },
   {
    "h": "How far to trust it",
    "text": [
     "Turbo only removes a check it can prove never fails. The Book lists its own testing as of November 2026: 458 programs compared with Turbo on and off, and a separate checker that re-proved 83,155 of 83,799 removed checks, found none wrong, and could not follow the other 644.",
     "Bugs have been found and fixed, and more may exist. If something looks off, rerun with Turbo switched off and compare."
    ]
   }
  ],
  "lines": [
   {
    "line": "i flt cct&v",
    "say": "Count i up to the size of v, so every v@i is provably there."
   },
   {
    "line": "total add v@i",
    "say": "Add the item at position i to the total."
   },
   {
    "line": "n ilt cct&v",
    "say": "Check that n is inside the list before reading v@n."
   },
   {
    "line": "n dpm num",
    "say": "fib takes n, a whole number, and nothing else."
   },
   {
    "line": "fib ert a+b",
    "say": "fib gives back the sum of its two smaller answers."
   },
   {
    "line": "steps igt best",
    "say": "If this start took more steps than the best so far."
   },
   {
    "line": "x fea v",
    "say": "Walk through v with no position to check."
   }
  ],
  "mistakes": [],
  "practice": [
   {
    "q": "Swap 42 for 30 in the fib program and run it with Turbo switched off. Does it still crawl? Why?",
    "answer": "No, 30 finishes fast without Turbo too. Every step up multiplies the calls by about 1.6, so 42 needs a few hundred times the work of 30."
   },
   {
    "q": "A program gives a strange answer. How can you check whether Turbo is to blame?",
    "answer": "Switch Turbo off from the Build menu and rerun. A different answer suggests a Turbo bug worth reporting."
   },
   {
    "q": "Which loop gives Turbo no position check to worry about at all?",
    "answer": "A fea loop, because it never reads by position."
   },
   {
    "q": "Does Turbo speed up a raylib program?",
    "answer": "No. A program using a library is built the plain way."
   }
  ],
  "watch_out": [
   "With Turbo, a hsh or bag is walked in the order things were added; without it, C++ picks. Never rely on that order.",
   "Printing and file writes can lag by a few thousandths of a second, so lines can be lost if you stop with Shift+F5.",
   "Programs with xpp lines keep the proofs but lose the fast printing, maps and files; functions using dlm, msv or eyd are left alone; Classic programs get no Turbo."
  ],
  "recap": [
   "Know Turbo is on by default and keeps your program's result the same.",
   "See why a function like fib gets much faster when answers are remembered.",
   "Understand how a hunt is shared out across cores safely.",
   "Write loops that let Turbo prove position checks away.",
   "Treat speed figures as the Book's measurements on one test machine."
  ]
 },
 {
  "num": 48,
  "title": "English++ Against C++",
  "idea": "This chapter puts English++ next to C++ and reports what the Book measured, losses included. Every figure here is the Book's own measurement from Opus's benchmark files, taken on one machine; treat them as that, not as a rule for every computer.",
  "sections": [
   {
    "h": "Writing the same small jobs",
    "text": [
     "The Book wrote 13 small jobs both ways, with the same output. Across all 13 it counts 123 lines against 221, 1402 letters against 3886, and 0 control marks against 651.",
     "In its measurement the 13 also built in 6.69 seconds against 14.75, which it puts down to the Studio reading the C++ library once and keeping it."
    ]
   },
   {
    "h": "Running bigger jobs",
    "text": [
     "For speed the Book timed 25 larger jobs, each written the natural way. They were run with Turbo switched on, using a single laptop chip, and dated November 11, 2026. English++ was faster on 19, about level on 4, and slower on 2.",
     "The middle job ran 1.91 times as fast, and the average without fib was 2.52 times. The Book says plainly that your computer will give other numbers."
    ]
   },
   {
    "h": "How to read those numbers",
    "text": [
     "fib is a special case, because Turbo changes how the job is done. A C++ expert can always catch up by hand, since English++ becomes C++.",
     "Some C++ rows use slow default habits on Windows, some English++ rows use every core, and any row can shift by about a fifth from memory layout alone."
    ]
   },
   {
    "h": "What C++ leaves to you",
    "text": [
     "In C++ a forgotten value reads junk and reading past a list's end reads other memory. In English++ everything starts at zero or empty, and a bad position stops with the line shown.",
     "Printing a list, leaving two loops, and writing tests each take one line instead of extra code."
    ]
   },
   {
    "h": "What the safety checks cost",
    "text": [
     "Every v@i is checked first, which costs time. Turbo drops a check only when it can prove it never fails; the Book measured about 1% for the checks left in its dijkstra job.",
     "With Turbo off and a loop doing almost nothing else, the Book's measured cost runs from none for fea up to roughly double for some by-position loops. The checks can't be switched off."
    ]
   },
   {
    "h": "Where C++ still wins",
    "text": [
     "A bracketed formula is one line in C++ and a few here. Tight loops that keep their checks can run a bit slower, and library programs get no Turbo.",
     "C++ runs on more machines with more compilers, has decades of tools and far more users, and lets you control memory and safety yourself. You can always drop to C++ when needed."
    ]
   }
  ],
  "lines": [
   {
    "line": "a ebk now",
    "say": "Leave the loop named a, even from inside an inner loop."
   },
   {
    "line": "out prn v",
    "say": "Print a whole list in one line."
   },
   {
    "line": "now bts \"name\"",
    "say": "Start a test block named name, with no test library needed."
   },
   {
    "line": "x fea v",
    "say": "Walk a list with no position check to pay for."
   },
   {
    "line": "now xpp \"int a = 1;\"",
    "say": "Drop down to a line of C++ when you need it."
   }
  ],
  "mistakes": [],
  "practice": [
   {
    "q": "Someone says the table shows English++ is about twice as fast as C++. What would you tell them?",
    "answer": "That is too broad. The Book's figures come from 25 natural-style jobs on one laptop chip on one day; it won 19, tied 4 and lost 2, and an expert can always match it in C++."
   },
   {
    "q": "Why is fib treated as a special case in the speed table?",
    "answer": "Turbo remembers fib's answers, which changes how the work is done. Hand-written C++ could do the same."
   },
   {
    "q": "Which loop style has no extra safety-check cost in the Book's measurements?",
    "answer": "Walking a list with fea, since it never reads by position."
   },
   {
    "q": "Name two things C++ still does better.",
    "answer": "Any two of: one-line bracketed formulas, more computers and compilers, decades of tools and libraries, far more people who know it, and full control over memory and safety."
   }
  ],
  "watch_out": [
   "All timings are the Book's measurements on one test machine. Other computers, especially ones with fewer cores, will give different numbers."
  ],
  "recap": [
   "Compare lines, letters and control marks for the same job in both languages.",
   "Quote the Book's speed results with their conditions: 25 jobs, one machine, Turbo on, natural style.",
   "Explain why fib, core count and memory layout skew single numbers.",
   "Name what the safety checks cost and how to keep that cost low.",
   "Say honestly where C++ is still ahead."
  ]
 },
 {
  "num": 51,
  "title": "The Cheat Sheet",
  "idea": "A one-page list of the words you will reach for most. A handful of them carry most programs, so learn those first and look the rest up.",
  "sections": [
   {
    "h": "Start with twelve",
    "text": [
     "Twelve lines cover about three in four lines of the Studio's example programs: print, is, add, mak, ieq, flt, fea, dfn, dpm, ert, dcl and dfd."
    ]
   },
   {
    "h": "The rest, by job",
    "text": [
     "The sheet groups the other common words by what you are doing: making and changing, printing and asking, choosing, repeating, lists, and functions with classes."
    ]
   },
   {
    "h": "The marks",
    "text": [
     "@ reaches in, & hands over values, math has no spaces, now fills an empty spot, and \"@x\" puts a value inside text."
    ]
   },
   {
    "h": "Look a word up",
    "text": [
     "The site's Root Finder holds every word with its C++, so use it whenever the sheet does not have what you need."
    ]
   }
  ],
  "lines": [
   {
    "line": "out prn x",
    "say": "Print x and move to a new line."
   },
   {
    "line": "x is 6",
    "say": "x is 6."
   },
   {
    "line": "x add 1",
    "say": "Add 1 to x."
   },
   {
    "line": "x mak num",
    "say": "Make x, an empty whole number."
   },
   {
    "line": "x ieq 3",
    "say": "If x equals 3, run the lines under it."
   },
   {
    "line": "i flt 10",
    "say": "Count with i from 0 while it is below 10."
   },
   {
    "line": "x fea v",
    "say": "For each x in v."
   },
   {
    "line": "f dfn num",
    "say": "Define f, which gives back a whole number."
   },
   {
    "line": "a dpm num",
    "say": "f takes a, a whole number."
   },
   {
    "line": "f ert a+1",
    "say": "f gives back a+1."
   }
  ],
  "mistakes": [],
  "practice": [
   {
    "q": "Print the numbers 0, 1 and 2, one per line.",
    "answer": "Count with flt up to 3 and print i inside.",
    "answer_code": "i flt 3\n  out prn i",
    "answer_out": "0\n1\n2"
   },
   {
    "q": "Make a list of 1, 2 and 3, add 4 to it, and print how many it holds.",
    "answer": "add on a list puts a value at the end, and cct& counts it.",
    "answer_code": "v is 1&2&3\nv add 4\nout prn cct&v",
    "answer_out": "4"
   },
   {
    "q": "Write a function f that takes a number and gives back one more.",
    "answer": "Use dfn, dpm and ert, then call it with f&1.",
    "answer_code": "out prn f&1\n\nf dfn num\n  a dpm num\n  f ert a+1",
    "answer_out": "2"
   }
  ],
  "recap": [
   "Know the twelve lines that carry most programs.",
   "Find the right group for a job.",
   "Use @, &, math marks, now and \"@x\" correctly.",
   "Turn to the Root Finder for anything else."
  ]
 },
 {
  "num": 52,
  "title": "The Whole Chart",
  "idea": "Every word in English++ in one place. The chart is frozen, so a word never changes meaning, and its three-letter shape means you can often guess a word before you look it up.",
  "sections": [
   {
    "h": "Read a word by its letters",
    "text": [
     "The first letter names the family and the next two name the job. i is if and gt is greater than, so igt is if greater than.",
     "The same pair means the same thing across families: wgt is while greater than, and lrm and hrm both remove."
    ]
   },
   {
    "h": "The families",
    "text": [
     "a changes a value, b opens a block, d defines, e leaves, f repeats, g reads in, h handles files, i tests, l changes a collection, m makes, o is otherwise, p writes out, r runs threads and programs, s checks and stops, u ends a do block, w repeats while, and x reaches C++.",
     "c, h, i, k, n, t and x also have value words used inside a word, like cct&v."
    ]
   },
   {
    "h": "Kinds and special words",
    "text": [
     "Kinds say what a thing is, like num, dec, txt, yno or vec@num. Eight special words can never be names: now, nil, yes, nay, out, err, inp and slf."
    ]
   },
   {
    "h": "Use the Root Finder",
    "text": [
     "The site's Root Finder lists every root and value word with its C++ and the chapter to read, so search there rather than memorising the chart."
    ]
   }
  ],
  "lines": [
   {
    "line": "score add 10",
    "say": "Add 10 to score in place."
   },
   {
    "line": "now btr now",
    "say": "Open a try block."
   },
   {
    "line": "add_up dfn num",
    "say": "Define add_up, which gives back a whole number."
   },
   {
    "line": "now ebk now",
    "say": "Leave the loop."
   },
   {
    "line": "i flt 10",
    "say": "Count i up while it is below 10."
   },
   {
    "line": "x ieq 3",
    "say": "If x equals 3."
   },
   {
    "line": "\"a.txt\" hwr \"hello\"",
    "say": "Write hello into the file a.txt."
   },
   {
    "line": "n is cct&scores",
    "say": "n is how many items scores holds."
   }
  ],
  "mistakes": [],
  "practice": [
   {
    "q": "Without looking, what might wle mean?",
    "answer": "w is while and le is less or equal, so it repeats while a value is at most the one given."
   },
   {
    "q": "lrm and hrm both end in rm. What do they each remove from?",
    "answer": "lrm removes from a list (the l family); hrm removes from the hard drive (the h family)."
   },
   {
    "q": "Make score 0, add 10 to it, and print it.",
    "answer": "is makes it, add changes it in place, prn prints it.",
    "answer_code": "score is 0\nscore add 10\nout prn score",
    "answer_out": "10"
   }
  ],
  "recap": [
   "Guess a word from its family letter and its job pair.",
   "Name the main families and what each does.",
   "Know the kinds and the eight special words.",
   "Look anything else up in the Root Finder."
  ]
 }
];
  /* Fix the Line: real Studio mistakes from the Book (and one from roots.cpp), with the one fixed line. */
  var fixline = [{"id": "4.0", "ch": 4, "title": "The Three Words", "code": "x is 6 7", "line": 1, "bad": "x is 6 7", "says": "Line 1: This line has 4 words. Every line has exactly 3: who, the root, and what. Text with spaces goes in quotes, and & joins values into one word: add&1&2.", "fix": "Keep only one value in the last spot, such as x is 6.", "good": "x is 6", "src": "Book Ch. 4"}, {"id": "4.1", "ch": 4, "title": "The Three Words", "code": "out prn", "line": 1, "bad": "out prn", "says": "Line 1: This line has 2 words. Every line has exactly 3: who, the root, and what. If there is nothing to say in a spot, fill it with now, like now ebk now.", "fix": "Give prn something to print in the third spot, for example out prn \"hi\".", "good": "out prn \"hi\"", "src": "Book Ch. 4"}, {"id": "4.2", "ch": 4, "title": "The Three Words", "code": "x is 6;", "line": 1, "bad": "x is 6;", "says": "Line 1: English++ has no semicolons. A line ends where it ends.", "fix": "Delete the semicolon; the end of the line is the end of the step.", "good": "x is 6", "src": "Book Ch. 4"}, {"id": "4.3", "ch": 4, "title": "The Three Words", "code": "out prn(x)", "line": 1, "bad": "out prn(x)", "says": "Line 1: English++ has no round brackets. Make a step for the part inside: t is a+b, then x is t*c. To call something, use &: add&1&2.", "fix": "Drop the brackets and put x in its own spot with a space: out prn x.", "good": "out prn x", "src": "Book Ch. 4"}, {"id": "6.2", "ch": 6, "title": "Names and Values", "code": "yes is 6", "line": 1, "bad": "yes is 6", "says": "Line 1: yes is a word the language keeps for itself. Pick another name.", "fix": "Choose a name that is not one of the eight special words, such as votes is 6.", "good": "votes is 6", "src": "Book Ch. 6"}, {"id": "6.3", "ch": 6, "title": "Names and Values", "code": "class is 6", "line": 1, "bad": "class is 6", "says": "Line 1: class is a word C++ keeps for itself, and English++ is C++ underneath. Pick another name.", "fix": "Pick a name C++ has not reserved, such as group is 6.", "good": "group is 6", "src": "Book Ch. 6"}, {"id": "9.0", "ch": 9, "title": "Text", "code": "line is \"n is \"+1", "line": 1, "bad": "line is \"n is \"+1", "says": "Line 1: I can't add text and a whole number. Turn the number into text first: \"a\"+txt&x.", "fix": "Wrap the number with txt& before joining: \"n is \"+txt&1.", "good": "line is \"n is \"+txt&1", "src": "Book Ch. 9"}, {"id": "10.0", "ch": 10, "title": "Yes, No and Tests", "code": "x is 3\nok is 1<x<5", "line": 2, "bad": "ok is 1<x<5", "says": "Line 2: Compare one pair at a time. a<b<c doesn't do what it looks like: write a<b&&b<c.", "fix": "Split it into two comparisons joined with &&: 1<x&&x<5.", "good": "ok is 1<x&&x<5", "src": "Book Ch. 10"}, {"id": "20.0", "ch": 20, "title": "Other Collections", "code": "plates mak stk@num\nplates add 1\nout prn plates", "line": 3, "bad": "out prn plates", "says": "Line 3: A stack or a queue can only be read from one end. Print its top: s@top.", "fix": "A stack only shows one end, so print the top item with @top instead of the whole stack.", "good": "out prn plates@top", "src": "Book Ch. 20"}, {"id": "21.0", "ch": 21, "title": "Functions", "code": "out prn add_up&1\n\nadd_up dfn num\n  a dpm num\n  b dpm num\n  add_up ert a+b", "line": 1, "bad": "out prn add_up&1", "says": "Line 1: add_up takes 2 values, but it was given 1.", "fix": "Give add_up both of the values it asks for.", "good": "out prn add_up&1&2", "src": "Book Ch. 21"}, {"id": "21.1", "ch": 21, "title": "Functions", "code": "out prn add_up&1&\"two\"\n\nadd_up dfn num\n  a dpm num\n  b dpm num\n  add_up ert a+b", "line": 1, "bad": "out prn add_up&1&\"two\"", "says": "Line 1: add_up wants a whole number for b, but \"two\" is a text.", "fix": "Hand add_up a number for b, not a text.", "good": "out prn add_up&1&2", "src": "Book Ch. 21"}, {"id": "21.6", "ch": 21, "title": "Functions", "code": "scores is 1&2&3\nnow wipe_it scores\n\nwipe_it dfn now\n  v dpm see@vec@num\n  v lwp now", "line": 5, "bad": "v dpm see@vec@num", "says": "Line 6: v is only a look at the real thing (see@), so it can't change. To change it, take it with ref@.", "fix": "Take the list with ref@ instead of see@ when the function needs to change it.", "good": "v dpm ref@vec@num", "src": "Book Ch. 21"}, {"id": "26.1", "ch": 26, "title": "Your Own Kinds of Things", "code": "Box dcl now\n  w dfd 2\n  grow dkn now\n    w add 1", "line": 3, "bad": "grow dkn now", "says": "Line 4: grow is a constant function (dkn), so it can't change w.", "fix": "A method that changes a field can't be dkn; make grow a plain dfn and keep dkn for methods that only read.", "good": "grow dfn now", "src": "Book Ch. 26"}, {"id": "28.0", "ch": 28, "title": "More Kinds of Your Own", "code": "Mood den happy&sad\nm is Mood@hapy", "line": 2, "bad": "m is Mood@hapy", "says": "Line 2: Mood has no choice called hapy. Its choices: happy, sad. Did you mean happy?", "fix": "Spell the choice exactly as it appears in the den line: Mood@happy.", "good": "m is Mood@happy", "src": "Book Ch. 28"}, {"id": "46.0", "ch": 46, "title": "When the Studio Says Something", "code": "x is 1 2", "line": 1, "bad": "x is 1 2", "says": "Line 1: This line has 4 words. Every line has exactly 3: who, the root, and what. Text with spaces goes in quotes, and & joins values into one word: add&1&2.", "fix": "Join the two values into one word with &, or put them in quotes if you meant text.", "good": "x is 1&2", "src": "Book Ch. 46"}, {"id": "46.2", "ch": 46, "title": "When the Studio Says Something", "code": "x is a + b", "line": 1, "bad": "x is a + b", "says": "Line 1: This line has 5 words. Every line has exactly 3: who, the root, and what. Write math with no spaces: x is a+b.", "fix": "Take the spaces out of the math so it stays one word.", "good": "x is a+b", "src": "Book Ch. 46"}, {"id": "46.3", "ch": 46, "title": "When the Studio Says Something", "code": "x is 1,2", "line": 1, "bad": "x is 1,2", "says": "Line 1: English++ has no commas. Use & between values: add&1&2.", "fix": "Swap the comma for &.", "good": "x is 1&2", "src": "Book Ch. 46"}, {"id": "46.4", "ch": 46, "title": "When the Studio Says Something", "code": "x is v[0]", "line": 1, "bad": "x is v[0]", "says": "Line 1: English++ has no square brackets. Use @ for a position: scores@0.", "fix": "Use @ with the position in place of square brackets.", "good": "x is v@0", "src": "Book Ch. 46"}, {"id": "46.5", "ch": 46, "title": "When the Studio Says Something", "code": "x is rex.age", "line": 1, "bad": "x is rex.age", "says": "Line 1: English++ has no dots, except inside a number like 2.5. Use @ to reach inside something: rex@speed. A file name goes in quotes.", "fix": "Reach the field with @, as in rex@age, not with a dot.", "good": "x is rex@age", "src": "Book Ch. 46"}, {"id": "46.8", "ch": 46, "title": "When the Studio Says Something", "code": "count is 1\nout prn coutn", "line": 2, "bad": "out prn coutn", "says": "Line 2: I don't know coutn yet. Make it first, like coutn is 0. Did you mean count?", "fix": "Fix the spelling so it matches the name you made: count.", "good": "out prn count", "src": "Book Ch. 46"}, {"id": "46.9", "ch": 46, "title": "When the Studio Says Something", "code": "x is 1\nx prt 1", "line": 2, "bad": "x prt 1", "says": "Line 2: I don't know prt. The middle word is a root, like igt or prn, or the name of a function. Did you mean prn (print a line) or put? Words starting with p are about put: it writes something out.", "fix": "Pick a real root for the middle spot; to print x, write out prn x.", "good": "out prn x", "src": "Book Ch. 46"}, {"id": "46.10", "ch": 46, "title": "When the Studio Says Something", "code": "x mak nmu", "line": 1, "bad": "x mak nmu", "says": "Line 1: I don't know the kind nmu. Did you mean num? Kinds look like num, dec, txt, ltr, yno, vec@num, map@txt@num, or a class's name.", "fix": "Correct the kind's spelling to num.", "good": "x mak num", "src": "Book Ch. 46"}, {"id": "46.11", "ch": 46, "title": "When the Studio Says Something", "code": "now is 1", "line": 1, "bad": "now is 1", "says": "Line 1: now is a word the language keeps for itself. Pick another name.", "fix": "now is kept by the language, so give your box a different name.", "good": "n is 1", "src": "Book Ch. 46"}, {"id": "46.21", "ch": 46, "title": "When the Studio Says Something", "code": "f dfn num\n  a dpm num\n  f ert a\nout prn f&1&2", "line": 4, "bad": "out prn f&1&2", "says": "Line 4: f takes 1 value, but it was given 2.", "fix": "Pass f exactly one value, because it has one dpm.", "good": "out prn f&1", "src": "Book Ch. 46"}, {"id": "46.22", "ch": 46, "title": "When the Studio Says Something", "code": "f dfn num\n  a dpm num\n  f ert a\nout prn f&\"x\"", "line": 4, "bad": "out prn f&\"x\"", "says": "Line 4: f wants a whole number for a, but \"x\" is a text.", "fix": "Hand f a whole number, since a is a num.", "good": "out prn f&5", "src": "Book Ch. 46"}, {"id": "46.24", "ch": 46, "title": "When the Studio Says Something", "code": "f dfn num\n  f ert \"a\"", "line": 2, "bad": "f ert \"a\"", "says": "Line 2: f promises to give back a whole number, but \"a\" is a text.", "fix": "Give back a number to match num, or change the promised kind to txt.", "good": "f ert 1", "src": "Book Ch. 46"}, {"id": "46.25", "ch": 46, "title": "When the Studio Says Something", "code": "f dfn now\n  f ert 1", "line": 1, "bad": "f dfn now", "says": "Line 2: f gives back nothing. To give something back, say what kind on its first line.", "fix": "Change now on the dfn line to the kind you want back, like num.", "good": "f dfn num", "src": "Book Ch. 46"}, {"id": "46.26", "ch": 46, "title": "When the Studio Says Something", "code": "f dfn num\n  g ert 1", "line": 2, "bad": "g ert 1", "says": "Line 2: ert starts with the name of the function it leaves. This one is f: f ert ...", "fix": "Start the ert line with f, the function it is leaving.", "good": "f ert 1", "src": "Book Ch. 46"}, {"id": "46.29", "ch": 46, "title": "When the Studio Says Something", "code": "D dcl now\n  age dfd 1\nd mak D\nout prn d@agee", "line": 4, "bad": "out prn d@agee", "says": "Line 4: D has no agee. Did you mean age? It has: age.", "fix": "Spell the field the way the class made it: age.", "good": "out prn d@age", "src": "Book Ch. 46"}, {"id": "roots.4676", "ch": 46, "title": "When the Studio Says Something", "code": "d is 2.0\nerr is d*0.15", "line": 2, "bad": "err is d*0.15", "says": "Line 2: err is a word the language keeps for itself. Pick another name.", "fix": "err is one of the eight special words (it is the screen for problems), so it can never be a name. Give the box its own name, such as aim_err.", "good": "aim_err is d*0.15", "src": "roots.cpp line 4676"}];
  var path = [{"name":"First lines","goal":"Read and write the three-word line: names, printing, math and text.","chapters":[2,3,4,5,6,7,8,9],"checkpoint":{"can":"Can you make three names, do math with them, and print one sentence that fills them in with \"@name\"?","project":"Word Echo"}},{"name":"Choices and loops","goal":"Make the program decide and repeat: yes and no, if and otherwise, every kind of loop, talking with the user.","chapters":[10,11,12,13,14,15,16],"checkpoint":{"can":"Can you write a game loop that asks, tests the answer, and stops at the right time?","project":"Guess the Number"}},{"name":"Collections","goal":"Hold many things at once: lists, asking a list, maps, sets, stacks and queues.","chapters":[17,18,19,20],"checkpoint":{"can":"Can you keep a list or map, change it, and ask it for its count, biggest and sum?","project":"Birthday Map"}},{"name":"Functions","goal":"Name your own jobs: functions, functions kept in a name, functions over lists, checks and tests.","chapters":[21,22,23,24,25],"checkpoint":{"can":"Can you write a function that takes two values, gives one back, and is used in three places?","project":"Greeter"}},{"name":"Your own kinds","goal":"Build classes: fields and methods, children, more class tricks, any kind, pointers.","chapters":[26,27,28,29,30,31,32],"checkpoint":{"can":"Can you write a class with a child class that changes one of its methods?","project":"Pet Shop"}},{"name":"Real programs","goal":"Programs that survive the real world: errors, bits and huge numbers, files, the clock.","chapters":[33,34,35,36,37],"checkpoint":{"can":"Can you save a list to a file, read it back, and catch the error when the file is missing?","project":"Shopping List"}},{"name":"Many things at once","goal":"Threads, threads that talk, groups and other files, the world outside, bytes and other computers, any C++ library.","chapters":[38,39,40,41,42,43,44],"checkpoint":{"can":"Can you start two threads, pass values through a channel, and join them both before the program ends?"}},{"name":"Master tools","goal":"Work like a pro: the Studio's tools, reading its messages, Turbo, English++ against C++, and the full reference.","chapters":[45,46,47,48,51,52],"checkpoint":{"can":"Can you find any root in the Root Finder, read a Studio message and fix the line it names, and say when Turbo can't help?"}}];

  /* The C++ Vewu's compiler (vewu29/englishpp @ 10f9e90) writes for each drill line and lesson key line, read from its output. */
  var cppReal = {"out prn \"Hello!\"":"std::cout << \"Hello!\" << std::endl;","out prn 1":"std::cout << 1 << std::endl;","score is 7":"int score = 7;","name is \"Ada\"":"std::string name = \"Ada\";","first is 'A'":"char first = 'A';","score mak num":"int score{};","DAYS mkn 7":"const int DAYS = 7;","ready mak yno":"bool ready{};","tiny mak sml":"short tiny{};","count mak pos":"unsigned int count{};","level mak byt":"unsigned char level{};","half mak flo":"float half{};","out prn ltr&65":"std::cout << static_cast<char>(65) << std::endl;","out put \"one \"":"std::cout << \"one \" << std::flush;","out prn name&age":"std::cout << name << \" \" << age << std::endl;","x add 5":"x += 5;","x asb 3":"x -= 3;","x aml 2":"x *= 2;","x adv 4":"x /= 4;","x amd 5":"x %= 5;","total is a+b":"int total = a + b;","out prn 7%2":"std::cout << 7 % 2 << std::endl;","y is nsq&16":"double y = std::sqrt(16);","first is nra&1&100":"int first = epp::RandomNumber(1, 100);","y apw 10":"y = std::pow(y, 10);","whole is first+\" \"+last":"std::string whole = first + \" \" + last;","out prn ths&t&\"lo\"":"std::cout << ((t.find(\"lo\") != std::string::npos) ? \"yes\" : \"nay\") << std::endl;","out prn trp&t&\"World\"&\"You\"":"std::cout << epp::ReplaceAll(t, std::string(\"World\"), std::string(\"You\")) << std::endl;","out prn tcu&t&0&5":"std::cout << t.substr(0, 5) << std::endl;","line is \"n is \"+txt&n":"std::string line = std::string(\"n is \") + epp::ToText(n);","old_enough is age>=6":"bool old_enough = age >= 6;","out prn age>5&&tall":"std::cout << ((age > 5 && tall) ? \"yes\" : \"nay\") << std::endl;","out prn !tall":"std::cout << ((!tall) ? \"yes\" : \"nay\") << std::endl;","x ilt 3":"if (x < 3) {","x ieq 3":"if (x == 3) {","x ine 3":"if (x != 3) {","x igt 3":"if (x > 3) {","x olt 5":"} else if (x < 5) {","now oth now":"} else {","day bsw now":"switch (day) {","now bcs 6&7":"case 6: case 7: {","now bdf now":"default: {","i flt 5":"for (int i = 0; i < 5; ++i) {","k fle 3":"for (; k <= 3; ++k) {","count fgt 0":"for (; count > 0; --count) {","s fea scores":"for (auto& s : scores) {","d wgt 2":"while (d > 2) {","n wlt 100":"while (n < 100) {","now wfv now":"while (true) {","now ebk now":"break;","now ebk n==3":"if (n == 3) break;","i enx i==1":"if (i == 1) continue;","now bdo now":"do {","n uge 6":"} while (!(n >= 6));","out prn tre&\"ha\"&3":"std::cout << epp::Repeated(std::string(\"ha\"), 3) << std::endl;","out prn tfa&\"{} has {} points\"&name&score":"std::cout << epp::Filled(std::string(\"{} has {} points\"), name, score) << std::endl;","name get \"Name? \"":"std::string name;\nepp::AskOrStop(\"Name? \", name);","scores mak vec@num":"std::vector<int> scores{};","out prn scores@0":"std::cout << scores[0] << std::endl;","v lin 0&8":"v.insert(v.begin() + 0, 8);","v lrm 3":"std::erase(v, 3);","v ldx 0":"v.erase(v.begin() + 0);","v lpl now":"v.pop_back();","v lso now":"std::sort(v.begin(), v.end());","out prn chs&v&9":"std::cout << (epp::Has(v, 9) ? \"yes\" : \"nay\") << std::endl;","ages mak map@txt@num":"std::map<std::string, int> ages{};","add_up dfn num":"int add_up(int a, int b) {","a dpm num":"int f(int a) {   (dpm puts int a into the function's first line)","add_up ert a+b":"return a + b;","now greet \"Ada\"":"greet(\"Ada\");","also mrf x":"int& also = x;","twice dlm num":"auto twice = [&](int n) -> int {","n&a fea czp&names&ages":"for (auto& [n, a] : epp::Zipped(names, ages)) {","k&n fea cnu&names":"for (auto& [k, n] : epp::Numbered(names)) {","cards lrw 1":"epp::Rotated(cards, 1);","names lss shorter":"std::stable_sort(names.begin(), names.end(), shorter);","xs dpm vec@num":"int add_all(std::vector<int> xs) {   (dpm puts the parameter into the function's first line)","n msv 0":"static int n = 0;","copy dlv num":"auto copy = [=]() mutable -> int {","square dcx num":"constexpr int square(int n) {","evens dfn gnr@num":"epp::Generator<int> evens() {","evens eyd i":"co_yield i;","now bdr now":"epp::Later epp_later1([&]() {","x seq 3":"if (!(x == 3)) epp::ShouldFail(2, \"x seq 3\", x, 3);","now bts \"adding small numbers\"":"static void EppTest1() {","Dog dcl now":"class Dog {","age dfd 3":"int age = 3;","Dog dmk now":"Dog(std::string n);\nDog::Dog(std::string n) {","a mak Dog&\"Rex\"":"Dog a(\"Rex\");","rex bark now":"rex.bark();","money dsc 0":"private: int money = 0; public:","now dbs given":"Dog::Dog(std::string given) : Animal(given) {   (dbs hands given to the parent's maker)","sound dvr txt":"virtual std::string sound();\nstd::string Animal::sound() {","sound dov txt":"std::string sound() override;\nstd::string Dog::sound() {","Spot dst now":"struct Spot {","Mood den happy&sad":"enum class Mood { happy, sad };","T dtp now":"template <typename T>   (written above the class or function under it)","p mpt x":"int* p = &x;","p mnw Torch":"Torch* p = new Torch();","now edl p":"delete p; p = nullptr;","at dop ref@num":"int& operator[](int i);\nint& Row::operator[](int i) {","call dop num":"int operator()(int n);\nint Adder::operator()(int n) {","dog is ptr@Dog&p":"Dog* dog = dynamic_cast<Dog*>(p);","ready dbb 1":"unsigned int ready : 1 = 0;","now btr now":"try {","e bch now":"} catch (const std::exception& e) {","now etw \"bad\"":"throw std::runtime_error(\"bad\");","x is hug&\"123456789012345678901234567890\"":"epp::Huge x = epp::Huge(\"123456789012345678901234567890\");","p mak cpx&1.0&2.0":"std::complex<double> p(1.0, 2.0);","\"a.txt\" hwr \"hello\"":"epp::WriteWholeFile(\"a.txt\", \"hello\");","\"a.txt\" hap \"more\"":"epp::AppendToFile(\"a.txt\", \"more\");","now rwt 100":"std::this_thread::sleep_for(std::chrono::milliseconds(100));","out prn kda":"std::cout << epp::DateTodayText() << std::endl;","out prn ktm":"std::cout << epp::TimeNowText() << std::endl;","out prn kwk":"std::cout << epp::DayOfWeekText() << std::endl;","out prn kyr":"std::cout << epp::CurrentYear() << std::endl;","out prn kmo":"std::cout << epp::CurrentMonth() << std::endl;","out prn kdy":"std::cout << epp::CurrentDayOfMonth() << std::endl;","out prn khr":"std::cout << epp::CurrentHour() << std::endl;","out prn kmi":"std::cout << epp::CurrentMinute() << std::endl;","out prn kse":"std::cout << epp::CurrentSecond() << std::endl;","out prn kel>0":"std::cout << ((epp::SecondsSinceStart() > 0) ? \"yes\" : \"nay\") << std::endl;","t mtd count_to&3":"std::thread t(count_to, 3);","t rjn now":"t.join();","m blk now":"{ std::lock_guard<std::mutex> m_held(m);","c add i+1":"c.push(i + 1);","c close now":"c.close();","seen mtl 0":"thread_local int seen = 0;","geo dgr now":"namespace geo {","now xim \"tools.epp\"":"(no line of its own: the definitions in tools.epp are written into this program)","now rcm \"echo Hello from Windows\"":"epp::RunCommand(\"echo Hello from Windows\");","said is xcm&\"echo hello\"":"std::string said = epp::CommandOutput(std::string(\"echo hello\"));","out prn xcd&\"exit 3\"":"std::cout << epp::CommandExitCode(std::string(\"exit 3\")) << std::endl;","out prn cct&xag":"std::cout << static_cast<int>(epp::ProgramArguments().size()) << std::endl;","out prn xev&\"SURELY_NOT_SET\"":"std::cout << epp::EnvironmentValue(std::string(\"SURELY_NOT_SET\")) << std::endl;","page is xwb&\"http://example.com\"":"std::string page = epp::WebPageText(std::string(\"http://example.com\"));","\"a.bin\" hby bytes":"epp::WriteBytes(\"a.bin\", bytes);","out prn xha&\"abc\"":"std::cout << epp::Sha256(std::string(\"abc\")) << std::endl;","j is tjs&\"{\\\"name\\\": \\\"Ada\\\", \\\"pets\\\": [\\\"Rex\\\", \\\"Tom\\\"]}\"":"epp::Json j = epp::Json::Parse(std::string(\"{\\\"name\\\": \\\"Ada\\\", \\\"pets\\\": [\\\"Rex\\\", \\\"Tom\\\"]}\"));","door mak srv&0":"epp::Server door(0);","c mak sck&\"127.0.0.1\"&p":"epp::Socket c(\"127.0.0.1\", p);","answer is xpo&\"http://127.0.0.1:1/form\"&\"name=Ada\"":"std::string answer = epp::WebPost(std::string(\"http://127.0.0.1:1/form\"), std::string(\"name=Ada\"));","now xlb raylib":"#include \"englishpp_raylib.h\"   (and the Studio links raylib)","now xic \"<vector>\"":"#include <vector>","now xpp \"int a = 1;\"":"int a = 1;","name is tpa&\"Ada\"&6":"std::string name = epp::PaddedTo(std::string(\"Ada\"), 6);","out prn \"She said \\\"hello\\\".\"":"std::cout << \"She said \\\"hello\\\".\" << std::endl;","out put x":"std::cout << x << std::flush;","err prn \"That file is missing.\"":"std::cerr << \"That file is missing.\" << std::endl;","out prn tfx&price&2":"std::cout << epp::WithDecimalPlaces(price, 2) << std::endl;","area is sum*4":"int area = sum * 4;","now rsd 7":"epp::SeedRandom(7);","out prn 10-a":"std::cout << 10 - a << std::endl;","out prn 7.0/2":"std::cout << 7.0 / 2 << std::endl;","out prn a*b":"std::cout << a * b << std::endl;","x and 3":"x &= 3;","x ant 0":"x = ~0;","x aor 3":"x |= 3;","x asl 2":"x <<= 2;","x asr 1":"x >>= 1;","x axr 3":"x ^= 3;","out prn nnd&a&b":"std::cout << (a & b) << std::endl;","out prn nor&a&b":"std::cout << (a | b) << std::endl;","out prn nxr&a&b":"std::cout << (a ^ b) << std::endl;","out prn nnt&a":"std::cout << (~(a)) << std::endl;","out prn nsl&a&2":"std::cout << (a << 2) << std::endl;","out prn nsr&a&1":"std::cout << (a >> 1) << std::endl;","out prn nsz&x":"std::cout << static_cast<int>(sizeof(x)) << std::endl;","out prn nlw":"std::cout << std::numeric_limits<int>::lowest() << std::endl;","huge mak pbg":"unsigned long long huge{};","y is 1+2*3":"int y = 1 + 2 * 3;","out prn npw&2&10":"std::cout << std::pow(2, 10) << std::endl;","out prn nab&-5":"std::cout << std::abs(-5) << std::endl;","out prn nmx&3&8":"std::cout << std::max<int>(3, 8) << std::endl;","out prn nmn&3&8":"std::cout << std::min<int>(3, 8) << std::endl;","out prn nro&2.5":"std::cout << std::round(2.5) << std::endl;","out prn ndn&2.9":"std::cout << std::floor(2.9) << std::endl;","out prn nup&2.1":"std::cout << std::ceil(2.1) << std::endl;","out prn nwh&-2.9":"std::cout << std::trunc(-2.9) << std::endl;","out prn nkb&5&0&10":"std::cout << std::clamp<int>(5, 0, 10) << std::endl;","out prn ngd&12&18":"std::cout << std::gcd(12, 18) << std::endl;","out prn nmu&4&6":"std::cout << std::lcm(4, 6) << std::endl;","out prn nfc&5":"std::cout << epp::Factorial(5) << std::endl;","out prn npe&7":"std::cout << (epp::IsPrime(7) ? \"yes\" : \"nay\") << std::endl;","out prn nhi":"std::cout << std::numeric_limits<int>::max() << std::endl;","out prn ncr&27":"std::cout << std::cbrt(27) << std::endl;","out prn nhy&3&4":"std::cout << std::hypot(3, 4) << std::endl;","out prn nsn&0":"std::cout << std::sin(0) << std::endl;","out prn nco&0":"std::cout << std::cos(0) << std::endl;","out prn ntn&0":"std::cout << std::tan(0) << std::endl;","out prn nas&0":"std::cout << std::asin(0) << std::endl;","out prn nac&1":"std::cout << std::acos(1) << std::endl;","out prn nat&0":"std::cout << std::atan(0) << std::endl;","out prn nep&0":"std::cout << std::exp(0) << std::endl;","out prn nlg&1":"std::cout << std::log(1) << std::endl;","out prn nlx&100":"std::cout << std::log10(100) << std::endl;","chance is nrz&0&1":"double chance = epp::RandomDecimal(0, 1);","out prn back+1":"std::cout << back + 1 << std::endl;","out prn tmt&\"a2\"&\"[0-9]+\"":"std::cout << (epp::MatchesPattern(std::string(\"a2\"), std::string(\"[0-9]+\")) ? \"yes\" : \"nay\") << std::endl;","back is tnm&\"7\"":"int back = std::stoi(std::string(\"7\"));","half is tdc&\"2.5\"":"double half = std::stod(std::string(\"2.5\"));","out prn tsz&word":"std::cout << static_cast<int>(word.size()) << std::endl;","out prn tuc&t":"std::cout << epp::ToUpper(t) << std::endl;","out prn tlc&t":"std::cout << epp::ToLower(t) << std::endl;","out prn ttc&\"hi there\"":"std::cout << epp::TitleCase(std::string(\"hi there\")) << std::endl;","out prn tti&\"  hi  \"":"std::cout << epp::Trim(std::string(\"  hi  \")) << std::endl;","out prn trv&\"abc\"":"std::cout << epp::Reversed(std::string(\"abc\")) << std::endl;","out prn tbg&t&\"He\"":"std::cout << (t.starts_with(\"He\") ? \"yes\" : \"nay\") << std::endl;","out prn ted&t&\"x\"":"std::cout << (t.ends_with(\"x\") ? \"yes\" : \"nay\") << std::endl;","out prn tps&t&\"l\"":"std::cout << epp::FindPosition(t, \"l\") << std::endl;","out prn twd&t":"std::cout << epp::SplitWords(t) << std::endl;","out prn tsp&\"a,b,c\"&\",\"":"std::cout << epp::Split(std::string(\"a,b,c\"), \",\") << std::endl;","out prn tln&\"one\\ntwo\"":"std::cout << epp::SplitLines(std::string(\"one\\ntwo\")) << std::endl;","out prn tma&t&\"[0-9]+\"":"std::cout << epp::PatternMatches(t, std::string(\"[0-9]+\")) << std::endl;","out prn trx&t&\"[0-9]+\"&\"some\"":"std::cout << epp::ReplacePattern(t, std::string(\"[0-9]+\"), std::string(\"some\")) << std::endl;","out prn tct&song&\"la\"":"std::cout << epp::CountOf(song, std::string(\"la\")) << std::endl;","tlr&c ieq yes":"if (epp::LetterIsLetter(c)) {","tdg&c ieq yes":"if (epp::LetterIsDigit(c)) {","tws&c ieq yes":"if (epp::LetterIsSpace(c)) {","out prn ttp&x":"std::cout << std::string(\"num\") << std::endl;","out prn \"apple\"<\"pear\"":"std::cout << ((std::string(\"apple\") < \"pear\") ? \"yes\" : \"nay\") << std::endl;","out prn age==8":"std::cout << ((age == 8) ? \"yes\" : \"nay\") << std::endl;","out prn age>9||tall":"std::cout << ((age > 9 || tall) ? \"yes\" : \"nay\") << std::endl;","out prn name!=\"Bob\"":"std::cout << ((name != \"Bob\") ? \"yes\" : \"nay\") << std::endl;","out prn name==\"Ada\"":"std::cout << ((name == \"Ada\") ? \"yes\" : \"nay\") << std::endl;","door_open is nay":"bool door_open = false;","age oeq 13":"} else if (age == 13) {","age oge 100":"} else if (age >= 100) {","age ogt 60":"} else if (age > 60) {","age ole 19":"} else if (age <= 19) {","age one 50":"} else if (age != 50) {","name ieq \"Ada\"":"if (name == \"Ada\") {","now bcs 1":"case 1: {","size is iff&x>3&\"big\"&\"small\"":"std::string size = (x > 3 ? \"big\" : \"small\");","x ige 3":"if (x >= 3) {","x ile 3":"if (x <= 3) {","a ueq 2":"} while (!(a == 2));","a weq 0":"while (a == 0) {","b une 0":"} while (!(b != 0));","b wne 2":"while (b != 2) {","c ult 2":"} while (!(c < 2));","c wle 2":"while (c <= 2) {","d fge 0":"for (; d >= 0; --d) {","d ule 2":"} while (!(d <= 2));","e ugt 1":"} while (!(e > 1));","e wge 2":"while (e >= 2) {","i fne 2":"for (int i = 0; i != 2; ++i) {","letter fea \"abc\"":"for (auto letter : std::string(\"abc\")) {","out prn a&b&c&d&e":"std::cout << a << \" \" << b << \" \" << c << \" \" << d << \" \" << e << std::endl;","out prn a*10+b":"std::cout << a * 10 + b << std::endl;","a get inp":"epp::AskOrStop(\"\", a);","line gln \"Say something: \"":"std::string line;\nepp::AskOrStop(\"Say something: \", line);","line wln inp":"std::string line;\nwhile (std::getline(std::cin, line)) {","grid add 1&2":"grid.push_back(std::vector<int>{1, 2});","i flt cct&names":"for (int i = 0; i < static_cast<int>(names.size()); ++i) {","names add \"Ada\"":"names.push_back(\"Ada\");","names is \"Ada\"&\"Bob\"":"std::vector<std::string> names = {\"Ada\", \"Bob\"};","names is \"Ada\"&\"Bob\"&\"Cy\"":"std::vector<std::string> names = {\"Ada\", \"Bob\", \"Cy\"};","out prn grid@1@0":"std::cout << grid[1][0] << std::endl;","v is 5&3&9&3":"std::vector<int> v = {5, 3, 9, 3};","v lfl 0":"std::fill(v.begin(), v.end(), 0);","v lrs 2":"v.resize(2);","v lrv now":"std::reverse(v.begin(), v.end());","v lsu now":"std::shuffle(v.begin(), v.end(), epp::RandomEngine());","v luq now":"std::sort(v.begin(), v.end()); v.erase(std::unique(v.begin(), v.end()), v.end());","v lwp now":"v.clear();","out prn csm&v":"std::cout << std::accumulate(v.begin(), v.end(), int{}) << std::endl;","out prn cpd&v":"std::cout << std::accumulate(v.begin(), v.end(), static_cast<int>(1), std::multiplies<int>()) << std::endl;","out prn cmx&v":"std::cout << *std::max_element(v.begin(), v.end()) << std::endl;","out prn cmn&v":"std::cout << *std::min_element(v.begin(), v.end()) << std::endl;","out prn cav&v":"std::cout << epp::Average(v) << std::endl;","out prn cme&v":"std::cout << epp::Median(v) << std::endl;","out prn cde&w":"std::cout << epp::StandardDeviation(w) << std::endl;","out prn chm&v&9":"std::cout << static_cast<int>(std::count(v.begin(), v.end(), 9)) << std::endl;","out prn cps&v&9":"std::cout << epp::IndexOf(v, 9) << std::endl;","out prn cfr&v":"std::cout << v.front() << std::endl;","out prn cla&v":"std::cout << v.back() << std::endl;","out prn cra&snacks":"std::cout << epp::RandomItem(snacks) << std::endl;","out prn cso&v":"std::cout << epp::SortedCopy(v) << std::endl;","out prn crv&v":"std::cout << epp::Reversed(v) << std::endl;","out prn ctx&names&\", \"":"std::cout << epp::Join(names, std::string(\", \")) << std::endl;","ages add \"Bob\"&41":"ages[\"Bob\"] = 41;","ages lrm \"Ada\"":"ages.erase(\"Ada\");","out prn cky&ages":"std::cout << epp::KeysOf(ages) << std::endl;","out prn cvl&ages":"std::cout << epp::ValuesOf(ages) << std::endl;","ages mak hsh@txt@num":"std::unordered_map<std::string, int> ages{};","out prn ages@\"Ada\"":"std::cout << ages[\"Ada\"] << std::endl;","line lpf now":"line.pop_front();","out prn found@value_or&0":"std::cout << found.value_or(0) << std::endl;","person is tup&\"Ada\"&36&yes":"std::tuple<std::string, int, bool> person = std::tuple<std::string, int, bool>(\"Ada\", 36, true);","seen mak set@txt":"std::set<std::string> seen{};","seen mak bag@num":"std::unordered_set<int> seen{};","plates mak stk@num":"std::stack<int> plates{};","line mak que@txt":"std::queue<std::string> line{};","jobs mak hep@num":"std::priority_queue<int> jobs{};","line mak dqu@num":"std::deque<int> line{};","line mak lst@num":"std::list<int> line{};","spot is par&3&4":"std::pair<int, int> spot = std::pair<int, int>(3, 4);","found mak opt@num":"std::optional<int> found{};","found ieq nil":"if (found == std::nullopt) {","thing mak alt@num@txt":"std::variant<int, std::string> thing{};","check_age ert now":"return;","divide dfn tup@num@num":"std::tuple<int, int> divide(int a, int b) {","divide ert whole&rest":"return {whole, rest};","factorial ert n*smaller":"return n * smaller;","now bbl now":"{","now beep now":"beep();","now check_age 20":"check_age(20);","now greet \"Ada\"&3":"greet(\"Ada\", 3);","now hello \"Ada\"":"hello(\"Ada\");","now hello \"Bob\"&\"Hi\"":"hello(\"Bob\", \"Hi\");","now score_up 2":"score_up(2);","now try_copy x":"try_copy(x);","now try_ref x":"try_ref(x);","peek mlo x":"const int& peek = x;","rest is a%b":"int rest = a % b;","score mgl 0":"int score = 0;","v dpm see@vec@num":"int top_of(const std::vector<int>& v) {   (see@ hands the list over without copying it)","whole is a/b":"int whole = a / b;","word dpm \"Hello\"":"void hello(std::string who, std::string word = \"Hello\");   (a default value)","big ert n>2":"return n > 2;","out prn cft&v&big":"std::cout << epp::KeepIf(v, big) << std::endl;","out prn cmp&v&square":"std::cout << epp::Transformed(v, square) << std::endl;","say_size mak fun@num@txt":"std::function<int(std::string)> say_size{};","first ert w@0":"return w[0];","names is \"Bo\"&\"Al\"&\"Cy\"&\"Di\"":"std::vector<std::string> names = {\"Bo\", \"Al\", \"Cy\", \"Di\"};","out prn jobs@top&":"std::cout << jobs.top() << std::endl;","jobs mak mhp@num":"epp::LowHeap<int> jobs{};","shorter ert x<y":"return x < y;","sorted is 2&4&6&8&10":"std::vector<int> sorted = {2, 4, 6, 8, 10};","out prn cea&scores&passed":"std::cout << (epp::EachPasses(scores, passed) ? \"yes\" : \"nay\") << std::endl;","out prn can&scores&passed":"std::cout << (epp::AnyPasses(scores, passed) ? \"yes\" : \"nay\") << std::endl;","out prn cnn&scores&passed":"std::cout << (epp::NonePasses(scores, passed) ? \"yes\" : \"nay\") << std::endl;","out prn crl&v&1&times":"std::cout << epp::RolledUp(v, 1, times) << std::endl;","out prn cun&a&b":"std::cout << epp::InEither(a, b) << std::endl;","out prn cbt&a&b":"std::cout << epp::InBoth(a, b) << std::endl;","out prn cot&a&b":"std::cout << epp::OnlyInFirst(a, b) << std::endl;","out prn ccu&v&1&2":"std::cout << epp::PartOf(v, 1, 2) << std::endl;","out prn crg&0&5":"std::cout << epp::Counted(0, 5, 1) << std::endl;","out prn cbf&sorted&6":"std::cout << (std::binary_search(sorted.begin(), sorted.end(), 6) ? \"yes\" : \"nay\") << std::endl;","out prn cpb&sorted&6":"std::cout << static_cast<int>(std::lower_bound(sorted.begin(), sorted.end(), 6) - sorted.begin()) << std::endl;","g is cgr&words&first":"std::map<char, std::vector<std::string>> g = epp::GroupedBy<std::map<char, std::vector<std::string>>>(words, first);","out prn cjn&lists":"std::cout << epp::JoinedUp(lists) << std::endl;","n fea evens&":"for (auto& n : evens()) {","out prn copy&":"std::cout << copy() << std::endl;","a sge 2":"if (!(a >= 2)) epp::ShouldFail(5, \"a sge 2\", a, 2);","a sle 2":"if (!(a <= 2)) epp::ShouldFail(4, \"a sle 2\", a, 2);","a slt 3":"if (!(a < 3)) epp::ShouldFail(3, \"a slt 3\", a, 3);","a sne 3":"if (!(a != 3)) epp::ShouldFail(2, \"a sne 3\", a, 3);","x sgt 2":"if (!(x > 2)) epp::ShouldFail(3, \"x sgt 2\", x, 2);","Dog dds now":"~Dog();\nDog::~Dog() {","acct pay_in 50":"acct.pay_in(50);","area dkn num":"int area() const;\nint Box::area() const {","made dsh 0":"static inline int made = 0;","now warm_up now":"warm_up();","owner dfd \"Ada\"":"std::string owner = \"Ada\";","r start now":"r.start();","report dsf txt":"static std::string report();\nstd::string Dog::report() {","report ert \"Dogs so far: \"+txt&made":"return std::string(\"Dogs so far: \") + epp::ToText(made);","rex grow 2":"rex.grow(2);","think dhd now":"private: void think(); public:\nvoid Thing::think() {","slf@x is x":"this->x = x;","Dog dcl Animal&Friend":"class Dog : public Animal, public Friend {","area dmb dec":"virtual double area() = 0;","area ert npi*r*r":"return std::numbers::pi * r * r;","c mwn Cat":"auto c = std::make_unique<Cat>();","energy dfm 5":"protected: int energy = 5; public:","now rest now":"rest();","rest dfy now":"protected: void rest(); public:\nvoid Animal::rest() {","pets mak vec@own@Animal":"std::vector<std::unique_ptr<Animal>> pets{};","sound ert \"...\"":"return \"...\";","< ert rank<o@rank":"return rank < o.rank;","Both dun now":"union Both {","Grid dal vec@Row":"using Grid = std::vector<Row>;","Mood den happy&sad&sleepy":"enum class Mood { happy, sad, sleepy };","m ieq Mood@happy":"if (m == Mood::happy) {","m is Mood@happy":"Mood m = Mood::happy;","r is Spot&x+o@x&y+o@y":"Spot r(x + o.x, y + o.y);","now show \"five\"":"show(std::string(\"five\"));","now show 5":"show(5);","x dpm any":"void show(auto x) {   (any lets the parameter be any kind)","a msh Torch":"auto a = std::make_shared<Torch>();","b mmv a":"auto b = std::move(a);","now show_it a":"show_it(a);","out prn *p":"std::cout << *p << std::endl;","t dpm shr@Torch":"void show_it(std::shared_ptr<Torch> t) {","v dfd arr@num@4":"std::array<int, 4> v{};","o dpm tkn@Kept":"Kept(Kept&& o);   (a move maker: it takes over o)","x is o@x+1":"x = o.x + 1;","next is forever&n+1":"std::vector<int> next = {forever, n + 1};","now etw Late&5":"throw Late(5);","now etw now":"throw;","now ext 0":"std::exit(0);","now set_age -3":"set_age(-3);","\"a\" hcp \"b\"":"std::filesystem::copy_file(\"a\", \"b\", std::filesystem::copy_options::overwrite_existing);","\"a\" hmv \"b\"":"std::filesystem::rename(\"a\", \"b\");","\"a.txt\" hrm now":"std::filesystem::remove_all(\"a.txt\");","\"box\" hmk now":"std::filesystem::create_directories(\"box\");","f mfi \"a.txt\"":"std::ifstream f(\"a.txt\");","f mfo \"a.txt\"":"std::ofstream f(\"a.txt\");","f open \"later.txt\"":"f.open(\"later.txt\");","now note_it f&\"finished\"":"note_it(f, \"finished\");","now show_all g":"show_all(g);","rest gln f":"std::string rest;\nstd::getline(f, rest);","out prn hrd&\"notes.txt\"":"std::cout << epp::ReadWholeFile(std::string(\"notes.txt\")) << std::endl;","out prn hln&name":"std::cout << epp::ReadLines(name) << std::endl;","out prn hex&name":"std::cout << (std::filesystem::exists(name) ? \"yes\" : \"nay\") << std::endl;","out prn hsz&name":"std::cout << static_cast<long long>(std::filesystem::file_size(name)) << std::endl;","out prn hls&\"box\"":"std::cout << epp::ListFolder(std::string(\"box\")) << std::endl;","file dpm ref@ofs":"void note_it(std::ofstream& file, std::string what) {","file dpm ref@ifs":"void show_all(std::ifstream& file) {","took is kms-start":"long long took = epp::MillisecondsSinceStart() - start;","a msy work&5":"auto a = std::async(std::launch::async, work, 5);","answer msy slow_add&1&2":"auto answer = std::async(std::launch::async, slow_add, 1, 2);","n fpr v":"std::for_each(std::execution::par, v.begin(), v.end(), [&](auto& n) {","t mtd say_hi&\"there\"":"std::thread t(say_hi, \"there\");","t rdt now":"t.detach();","t1 mtd add_name&names&guard&\"Ada\"":"std::thread t1(add_name, std::ref(names), std::ref(guard), \"Ada\");","workers mak vec@thd":"std::vector<std::thread> workers{};","total mak atm@num":"std::atomic<int> total{};","guard mak mtx":"std::mutex guard{};","results mak vec@fut@num":"std::vector<std::future<int>> results{};","cv notify_one now":"cv.notify_one();","cv wait g&check":"cv.wait(g, check);","v mtd show":"std::thread v(show);","x is c@get&":"int x = c.get();","c mak chn@num":"epp::Channel<int> c{};","cv mak cnd":"std::condition_variable_any cv{};","start is kns":"long long start = epp::NanosecondsSinceStart();","year is kfa&\"%Y\"":"std::string year = epp::TimeFilled(std::string(\"%Y\"));","m is zoo@Mood@calm":"zoo::Mood m = zoo::Mood::calm;","c send \"hello there\\n\"":"c.send(\"hello there\\n\");","back is hrb&\"bytes.bin\"":"std::vector<unsigned char> back = epp::ReadBytes(std::string(\"bytes.bin\"));","code is xbe&\"hello\"":"std::string code = epp::ToBase64(std::string(\"hello\"));","out prn xbd&code":"std::cout << epp::FromBase64(code) << std::endl;","n mak jsn":"epp::Json n{};","out prn j@\"name\"@text&":"std::cout << j[\"name\"].text() << std::endl;","out prn num&back@1":"std::cout << static_cast<int>(back[1]) << std::endl;","out prn num&j@\"age\"":"std::cout << static_cast<int>(j[\"age\"]) << std::endl;","out prn p@0@text&":"std::cout << p[0].text() << std::endl;","out prn stop>=start":"std::cout << ((stop >= start) ? \"yes\" : \"nay\") << std::endl;","p is j@\"pets\"":"epp::Json p = j[\"pets\"];","b fill 5":"b.fill(5);","n is std@stoi&\"12\"":"auto n = std::stoi(\"12\");","now xgl \"...\"":"...","now xus std":"using namespace std;","t ring 4":"t.ring(4);","v push_back 3":"v.push_back(3);","now enx now":"continue;","ok is x>3":"bool ok = x > 3;","evens eyd i*2":"co_yield i * 2;","i enx x<0":"if (x < 0) continue;","out prn \"Hello, V!\"":"std::cout << \"Hello, V!\" << std::endl;","x is 6":"int x = 6;","x add 1":"x += 1;","out prn x":"std::cout << x << std::endl;","out prn \"One\"":"std::cout << \"One\" << std::endl;","out prn 2":"std::cout << 2 << std::endl;","c is a+b":"int c = a + b;","scores is 90&72&85":"std::vector<int> scores = {90, 72, 85};","out prn nsq&16":"std::cout << std::sqrt(16) << std::endl;","n wge 1":"while (n >= 1) {","scores lso now":"std::sort(scores.begin(), scores.end());","pet is \"Rex\"":"std::string pet = \"Rex\";","name mak txt":"std::string name{};","stars mak big":"long long stars{};","out prn \"@name is @age years old.\"":"std::cout << name << \" is \" << age << \" years old.\" << std::endl;","out prn word@0":"std::cout << word[0] << std::endl;","x%2 ieq 0":"if (x % 2 == 0) {","i flt 3":"for (int i = 0; i < 3; ++i) {","a ebk now":"goto after_a_1;","c fea s":"for (auto& c : s) {","letters add 1":"letters += 1;","out prn tfa&\"{:.2f}\"&3.14159":"std::cout << epp::Filled(std::string(\"{:.2f}\"), 3.14159) << std::endl;","name get \"What is your name? \"":"std::string name;\nepp::AskOrStop(\"What is your name? \", name);","age mak num":"int age{};","story gln \"Tell me something: \"":"std::string story;\nepp::AskOrStop(\"Tell me something: \", story);","total add i":"total += i;","total add i+1":"total += i + 1;","n wgt 1":"while (n > 1) {","n asb 1":"n -= 1;","secret is nra&1&100":"int secret = epp::RandomNumber(1, 100);","guess mak num":"int guess{};","guess ilt secret":"if (guess < secret) {","guess ogt secret":"} else if (guess > secret) {","tries add 1":"tries += 1;","now rsd 3":"epp::SeedRandom(3);","scores@1 is 75":"scores[1] = 75;","last is cct&scores":"int last = static_cast<int>(scores.size());","name fea names":"for (auto& name : names) {","grid mak vec@vec@num":"std::vector<std::vector<int>> grid{};","ages@\"Ada\" is 36":"ages[\"Ada\"] = 36;","out prn chs&ages&\"Zed\"":"std::cout << (epp::Has(ages, \"Zed\") ? \"yes\" : \"nay\") << std::endl;","counts@word add 1":"counts[word] += 1;","name&age fea ages":"for (auto& [name, age] : ages) {","out prn plates@top":"std::cout << plates.top() << std::endl;","days mak arr@num@7":"std::array<int, 7> days{};","out prn add_up&1&2":"std::cout << add_up(1, 2) << std::endl;","twice ert n*2":"return n * 2;","big dlm yno":"auto big = [&](int n) -> bool {","v lso bigger_first":"std::sort(v.begin(), v.end(), bigger_first);","rex mak Dog":"Dog rex{};","rex@name is \"Rex\"":"rex.name = \"Rex\";","Dog dcl Animal":"class Dog : public Animal {","now bcs happy":"case Mood::happy: {","+ dop Spot":"Spot operator+(const Spot& o);\nSpot Spot::operator+(const Spot& o) {","Row dal vec@num":"using Row = std::vector<int>;","biggest dfn T":"template <typename T>\nT biggest(T x, T y) {","n mak Box@num":"Box<int> n{};","*p is 7":"*p = 7;","q mak ptr@num":"int* q = nullptr;","q ieq nil":"if (q == nullptr) {","t mwn Torch":"auto t = std::make_unique<Torch>();","+= dop ref@Dot":"Dot& operator+=(int o);\nDot& Dot::operator+=(int o) {","ok dbb 1":"unsigned int ok : 1 = 0;","p mak Pet&\"Rex\"":"Pet p(\"Rex\");","hunger add 2":"hunger += 2;","Dog dcl Pet":"class Dog : public Pet {","hunger is nmx&hunger-food&0":"hunger = std::max<int>(hunger - food, 0);","sound dmb txt":"virtual std::string sound() = 0;","shop mak vec@own@Pet":"std::vector<std::unique_ptr<Pet>> shop{};","d mwn Dog&\"Rex\"":"auto d = std::make_unique<Dog>(\"Rex\");","e bch Late":"} catch (const Late& e) {","main ert 0":"return 0;","x mak hug":"epp::Huge x{};","y apw 100":"y = y.Power(100);","\"notes.txt\" hwr \"Remember the milk.\\n\"":"epp::WriteWholeFile(\"notes.txt\", \"Remember the milk.\\n\");","name hap \"two\\n\"":"epp::AppendToFile(name, \"two\\n\");","\"notes.txt\" hrm now":"std::filesystem::remove_all(\"notes.txt\");","f mfo \"notes.txt\"":"std::ofstream f(\"notes.txt\");","line wln f":"std::string line;\nwhile (std::getline(f, line)) {","items mak vec@txt":"std::vector<std::string> items{};","has is chs&items&thing":"bool has = epp::Has(items, thing);","items lrm thing":"std::erase(items, thing);","load dfn vec@txt":"std::vector<std::string> load() {","LIST_FILE mgl \"shopping.txt\"":"std::string LIST_FILE = \"shopping.txt\";","hour is khr":"int hour = epp::CurrentHour();","start is kms":"long long start = epp::MillisecondsSinceStart();","t mtd feed&c":"std::thread t(feed, std::ref(c));","n fea c":"for (auto& n : c) {","out prn geo@area&3":"std::cout << geo::area(3) << std::endl;","b mak zoo@Bear":"zoo::Bear b{};","w fea xag":"for (auto& w : epp::ProgramArguments()) {","where is xev&\"USERPROFILE\"":"std::string where = epp::EnvironmentValue(std::string(\"USERPROFILE\"));","bytes mak vec@byt":"std::vector<unsigned char> bytes{};","\"bytes.bin\" hby bytes":"epp::WriteBytes(\"bytes.bin\", bytes);","c is door@next&":"epp::Socket c = door.next();","b mak Bag":"Bag b{};","Sack dcl Bag":"class Sack : public Bag {","weight dkn num":"int weight() const;\nint Sack::weight() const {","WindowShouldClose& weq nay":"while (!WindowShouldClose()) {","left is IsKeyDown&KEY_LEFT":"auto left = IsKeyDown(KEY_LEFT);","x asb 6":"x -= 6;","x is nra&10&790":"x = epp::RandomNumber(10, 790);","y igt 600":"if (y > 600) {","s fea stars":"for (auto& s : stars) {","Player dcl now":"class Player {","x dfd 400.0":"double x = 400.0;","caught_by ert y>550&&near<50":"return y > 550 && near < 50;","x is a+b":"int x = a + b;","x is 6.0":"double x = 6.0;","q is j+1":"int q = j + 1;","copy is v":"std::vector<int> copy = v;","f ert a":"return a;","i is 0":"int i = 0;","i flt cct&v":"for (int i = 0; i < static_cast<int>(v.size()); ++i) {","total add v@i":"total += v[i];","n ilt cct&v":"if (n < static_cast<int>(v.size())) {","fib ert a+b":"return a + b;","steps igt best":"if (steps > best) {","out prn v":"std::cout << v << std::endl;","x mak num":"int x{};","f dfn num":"int f() {","f ert a+1":"return a + 1;","score add 10":"score += 10;"};

  /* Step by Step: short programs that build from a first line to classes,
     templates (dtp), lambdas (dlm) and pointers. Every program and every
     answer here was built and run with the English++ Studio's own builder
     (eppbuild), and each "says" is the message it really gave. */
  var steps = [
    {"id": "s01", "stage": "Basics", "title": "Say hi to a name", "goal": "Keep a name in a box, then say hi to it.", "code": "name is \"Ada\"\nout prn \"Hi, @name!\"", "line": 2, "see": "Hi, Ada!", "tip": "@name inside the quotes is swapped for what is in name.", "slip": "name is Ada", "says": "", "why": "No quotes, so the computer looks for a thing called Ada and can't find it.", "fix": "name is \"Ada\"", "ask": "Change it so it says hi to Bo.", "answer": "name is \"Bo\"\nout prn \"Hi, @name!\""},
    {"id": "s02", "stage": "Basics", "title": "Add two numbers", "goal": "Put numbers in two boxes and print them added up.", "code": "a is 3\nb is 4\nout prn a+b", "line": 3, "see": "7", "tip": "a+b has no spaces, so it stays one word.", "slip": "out prn a + b", "says": "", "why": "With spaces, that line has five words. Every line has exactly three.", "fix": "out prn a+b", "ask": "Make it print 10 by changing b.", "answer": "a is 3\nb is 7\nout prn a+b"},
    {"id": "s03", "stage": "Basics", "title": "Pick with if", "goal": "Print big kid when age is more than 6, and small kid when it is not.", "code": "age is 8\nage igt 6\n  out prn \"big kid\"\nnow oth now\n  out prn \"small kid\"", "line": 2, "see": "big kid", "tip": "igt means if greater than. The lines that belong to it move in two spaces.", "slip": "age igt 6\nout prn \"big kid\"", "says": "Line 2: Nothing is inside this igt. Indent the lines that belong to it.", "why": "", "fix": "age igt 6\n  out prn \"big kid\"", "ask": "What does it print if age is 5?", "answer": "small kid"},
    {"id": "s04", "stage": "Basics", "title": "Count with a loop", "goal": "Print 0, 1 and 2, one on each line.", "code": "i flt 3\n  out prn i", "line": 1, "see": "0\n1\n2", "tip": "flt counts from 0 while the count is less than 3.", "slip": "i flt 3\nout prn i", "says": "", "why": "The print line is not moved in, so it is not part of the loop.", "fix": "i flt 3\n  out prn i", "ask": "Make it print 0 up to 4.", "answer": "i flt 5\n  out prn i"},
    {"id": "s05", "stage": "Basics", "title": "Sort a list", "goal": "Make a list of three numbers, sort it, and print it.", "code": "v is 5&3&9\nv lso now\nout prn v", "line": 2, "see": "[3, 5, 9]", "tip": "& joins the items into one list. lso sorts the list in place.", "slip": "v is 5 3 9", "says": "", "why": "Spaces make five words. Join the items with & instead.", "fix": "v is 5&3&9", "ask": "Sort the list 8&1&4.", "answer": "v is 8&1&4\nv lso now\nout prn v"},
    {"id": "s06", "stage": "Basics", "title": "Make a function", "goal": "Make add_up, a function that adds two numbers and gives the answer back.", "code": "out prn add_up&2&3\n\nadd_up dfn num\n  a dpm num\n  b dpm num\n  add_up ert a+b", "line": 3, "see": "5", "tip": "dfn makes the function, dpm gives it a value to take, and ert gives the answer back.", "slip": "out prn add_up 2&3", "says": "", "why": "That is four words. Join the function and its values with &.", "fix": "out prn add_up&2&3", "ask": "Print add_up of 10 and 20.", "answer": "out prn add_up&10&20"},
    {"id": "s07", "stage": "Classes", "title": "Make a class", "goal": "Make a Dog class with a name and a bark, then make one dog.", "code": "rex mak Dog&\"Rex\"\nrex bark now\n\nDog dcl now\n  name dfd txt\n  Dog dmk now\n    given dpm txt\n    name is given\n  bark dfn now\n    out prn \"@name says woof\"", "line": 4, "see": "Rex says woof", "tip": "dcl makes the class. dfd is a field it keeps. dmk runs when a new Dog is made.", "slip": "rex mak Dog", "says": "Line 1: Dog takes 1 value, but it was given 0.", "why": "", "fix": "rex mak Dog&\"Rex\"", "ask": "Make a second dog called Bo and make it bark.", "answer": "bo mak Dog&\"Bo\"\nbo bark now"},
    {"id": "s08", "stage": "Classes", "title": "A child class", "goal": "Make Dog a child of Animal, and let Dog say its own sound.", "code": "rex mak Dog\nrex speak now\n\nAnimal dcl now\n  speak dvr now\n    out prn \"...\"\n\nDog dcl Animal\n  speak dov now\n    out prn \"Woof\"", "line": 8, "see": "Woof", "tip": "Dog dcl Animal means a Dog is an Animal. dvr can be redone, and dov redoes it.", "slip": "Animal dcl now\n  speak dfn now", "says": "Line 9: speak can only be redone if the parent lets it: there, it has to be made with dvr or dmb, not dfn.", "why": "", "fix": "Animal dcl now\n  speak dvr now", "ask": "Add a Cat child that prints Meow.", "answer": "Cat dcl Animal\n  speak dov now\n    out prn \"Meow\""},
    {"id": "s09", "stage": "Templates", "title": "One function, any kind", "goal": "Make biggest, one function that works for numbers and for text.", "code": "out prn biggest&3&9\nout prn biggest&\"apple\"&\"pear\"\n\nT dtp now\nbiggest dfn T\n  x dpm T\n  y dpm T\n  x igt y\n    biggest ert x\n  biggest ert y", "line": 4, "see": "9\npear", "tip": "T dtp now makes T a stand-in kind. It is filled in each time biggest is used.", "slip": "biggest dfn T", "says": "", "why": "Without T dtp now on the line above, the compiler does not know the kind T.", "fix": "T dtp now\nbiggest dfn T", "ask": "Print the biggest of 2.5 and 1.5.", "answer": "out prn biggest&2.5&1.5"},
    {"id": "s10", "stage": "Templates", "title": "A box for any kind", "goal": "Make a Box class that can hold a number or a text.", "code": "n mak Box@num\nn@item is 7\nout prn n@item\nt mak Box@txt\nt@item is \"hi\"\nout prn t@item\n\nT dtp now\nBox dcl now\n  item dfd T", "line": 1, "see": "7\nhi", "tip": "Box@num fills T with num. Box@txt fills T with txt.", "slip": "n mak Box", "says": "Line 1: Box has to say what it holds: Box@num.", "why": "", "fix": "n mak Box@num", "ask": "Make a Box that holds a yes-no, and put yes in it.", "answer": "b mak Box@yno\nb@item is yes"},
    {"id": "s11", "stage": "Lambdas", "title": "A tiny function in a name", "goal": "Make twice, a small function kept in a name, and use it.", "code": "twice dlm num\n  n dpm num\n  twice ert n*2\nout prn twice&21", "line": 1, "see": "42", "tip": "dlm makes a lambda: a function made right where you need it.", "slip": "out prn twice", "says": "", "why": "twice needs a number to work on. Hand it one with &: twice&21.", "fix": "out prn twice&21", "ask": "Make thrice, which gives back n times 3.", "answer": "thrice dlm num\n  n dpm num\n  thrice ert n*3\nout prn thrice&5"},
    {"id": "s12", "stage": "Lambdas", "title": "A lambda on every item", "goal": "Double every number in a list with one line.", "code": "v is 1&2&3\ntwice dlm num\n  n dpm num\n  twice ert n*2\nout prn cmp&v&twice", "line": 5, "see": "[2, 4, 6]", "tip": "cmp sends each item through the function and gives back a new list.", "slip": "out prn cmp&twice&v", "says": "", "why": "The list comes first, then the function: cmp&v&twice.", "fix": "out prn cmp&v&twice", "ask": "What does it print for v is 5&10?", "answer": "[10, 20]"},
    {"id": "s13", "stage": "Lambdas", "title": "A lambda that sees names", "goal": "Make plus, a lambda that uses base, a name made outside it.", "code": "base is 10\nplus dlm num\n  n dpm num\n  plus ert n+base\nout prn plus&5", "line": 4, "see": "15", "tip": "A dlm lambda can see the names around it, like base.", "slip": "plus ert n + base", "says": "", "why": "Spaces make five words. Write n+base with no spaces.", "fix": "plus ert n+base", "ask": "Change base so plus&5 prints 105.", "answer": "base is 100"},
    {"id": "s14", "stage": "Pointers", "title": "Point at a box", "goal": "Make p point at x, then change x through p.", "code": "x is 5\np mpt x\nout prn *p\n*p is 7\nout prn x", "line": 2, "see": "5\n7", "tip": "mpt makes a pointer. *p means the thing p points at.", "slip": "out prn p", "says": "", "why": "p is the pointer itself, not 5. Put * in front to get what p points at.", "fix": "out prn *p", "ask": "Make it change x to 9 through p.", "answer": "*p is 9"},
    {"id": "s15", "stage": "Pointers", "title": "An owned pointer", "goal": "Make a Dog that d owns. It cleans itself up when d is done.", "code": "d mwn Dog\nd@name is \"Rex\"\nd bark now\n\nDog dcl now\n  name dfd txt\n  bark dfn now\n    out prn \"@name barks\"", "line": 1, "see": "Rex barks", "tip": "mwn makes a new thing that one owner keeps. No edl is needed.", "slip": "d mwn Dgo", "says": "", "why": "A typo in the kind. The compiler stops it because it does not know the kind Dgo.", "fix": "d mwn Dog", "ask": "Name the dog Bo instead.", "answer": "d@name is \"Bo\""},
    {"id": "s16", "stage": "Pointers", "title": "New and delete", "goal": "Make a Dog with mnw, use it, then delete it yourself.", "code": "old mnw Dog\nold bark now\nnow edl old\nold ieq nil\n  out prn \"gone\"\n\nDog dcl now\n  bark dfn now\n    out prn \"woof\"", "line": 3, "see": "woof\ngone", "tip": "mnw makes a thing you must clean up. edl deletes it and sets the pointer to nil.", "slip": "now edl old\nold bark now", "says": "", "why": "The Dog is gone after edl, so old points at nothing. Never use a thing after you delete it.", "fix": "old bark now\nnow edl old", "ask": "Which word deletes a thing made with mnw?", "answer": "edl, as in now edl old"}
  ];

  return {
    chart: chart, lessons: lessons, path: path, fixline: fixline, steps: steps, cppReal: cppReal, cppRev: "10f9e90",
    blocks: blocks, chapters: chapters, shelves: shelves, glossary: glossary, field: field, cheats: cheats,
    projects: projects, vt: vt, themes: themes,
    fill: function (k, r) {
      if (k === "f") return pick(FUNCS, r);
      if (k === "sv") return pick(TEXTS, r);
      if (k === "o") return pick(THINGS, r);
      if (k === "c") return pick(KINDS, r);
      if (k === "k") return pick(BASES, r);
      if (k === "col") return pick(COLORS, r);
      if (k === "b") return r() < 0.5 ? "yes" : "nay";
      return null;
    },
    sandboxNote: "English++ in the book's main form — three words on every line: who, the root, and what — in the order The English++ Book teaches it, from out prn to threads and libraries. Every explanation is written in plain words for Code Block. Each block takes 8 perfect repetitions, and your English++ progress is saved separately from every other track.",
    sourcesHTML: "English++ facts and syntax follow <i>The English++ Book</i> (for English++ Studio 3) and its Whole Chart, in the three-words-a-line form. Turbo and speed figures follow the Book's chapters on Turbo and on English++ against C++, with extra detail from the English++ Studio notes TURBO.md and SPEED.md and the Revolutionizer's source notes. Every drill line, Vault pattern, Fix the Line mistake, lesson program and Library example is checked with Vewu's own English++ compiler (vewu29/englishpp, revision 10f9e90): each line compiles, the C++ shown on drill cards and key lines is the C++ that compiler writes, each Studio message is the compiler's own words, and each program's output was compared after building its C++ with g++. A few Windows-only programs (windows, sockets, exit codes, the Studio's stop messages) can't run in that check and follow the Book. Every explanation is written in Code Block's own words."
  };
});
