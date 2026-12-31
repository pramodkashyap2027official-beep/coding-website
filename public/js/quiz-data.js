/*
  Coding Gyan — Quiz question bank
  --------------------------------
  Add or edit quiz questions inside questionBanks.
  Each quiz has:
    title   = quiz heading
    minutes = timer duration
    items   = array of question objects
  Each question uses:
    q   = question text
    o   = four answer options
    a   = correct option index (0, 1, 2 or 3)
    why = short explanation
  Keep the questionBanks variable name unchanged because app.js uses it.
*/
const questionBanks={
"python-daily":{title:"Python Fundamentals · Daily Quiz",minutes:5,items:[
{q:"Which keyword defines a function in Python?",o:["func","def","function","define"],a:1,why:"Python uses def to define a function."},
{q:"Which type stores True or False?",o:["int","str","bool","float"],a:2,why:"bool represents True and False values."},
{q:"What is 3 ** 2?",o:["6","9","8","5"],a:1,why:"** is the exponentiation operator."},
{q:"Which collection is ordered and mutable?",o:["tuple","list","frozenset","str"],a:1,why:"A list preserves order and can be modified."},
{q:"What does len([1,2,3]) return?",o:["2","3","4","1"],a:1,why:"len() returns the number of elements."}]},
"dsa-weekly":{title:"DSA & Problem Solving · Weekly Test",minutes:15,items:[
{q:"Which data structure follows FIFO?",o:["Stack","Queue","Tree","Graph"],a:1,why:"Queue means First In, First Out."},
{q:"What is the average time complexity of binary search?",o:["O(n)","O(log n)","O(n²)","O(1)"],a:1,why:"The search space is halved at each step."},
{q:"Which traversal visits left, root, right in a binary tree?",o:["Preorder","Inorder","Postorder","Level order"],a:1,why:"Inorder traversal is Left, Root, Right."},
{q:"Which structure is commonly used for function calls?",o:["Queue","Stack","Heap","Hash table"],a:1,why:"Function calls are managed using the call stack."},
{q:"What is the worst-case time complexity of linear search?",o:["O(1)","O(log n)","O(n)","O(n log n)"],a:2,why:"In the worst case every element is checked."}]},
"web-weekly":{title:"HTML & CSS · Weekly Test",minutes:15,items:[
{q:"Which HTML element creates a hyperlink?",o:["<link>","<a>","<href>","<url>"],a:1,why:"The anchor element <a> creates links."},
{q:"Which CSS property changes text colour?",o:["font-style","text-color","color","background"],a:2,why:"Use the color property for text colour."},
{q:"What does CSS stand for?",o:["Computer Style Sheets","Cascading Style Sheets","Creative Style Syntax","Colourful Style Sheets"],a:1,why:"CSS stands for Cascading Style Sheets."},
{q:"Which HTML tag is the largest standard heading?",o:["<h6>","<head>","<h1>","<header>"],a:2,why:"h1 is the highest-level heading."},
{q:"Which CSS layout system is one-dimensional?",o:["Grid","Flexbox","Table","Float"],a:1,why:"Flexbox is designed for one-dimensional layouts."}]},
"cs-mock":{title:"Computer Science & AI · Mock Test",minutes:30,items:[
{q:"Which keyword defines a function in Python?",o:["func","def","function","define"],a:1,why:"def defines a Python function."},
{q:"Which data structure follows LIFO?",o:["Queue","Stack","Graph","Array"],a:1,why:"Stack follows Last In, First Out."},
{q:"Which HTML element creates a hyperlink?",o:["<link>","<a>","<href>","<url>"],a:1,why:"The anchor tag creates hyperlinks."},
{q:"What does SQL stand for?",o:["Structured Query Language","Simple Question Language","System Query Logic","Sequential Query List"],a:0,why:"SQL means Structured Query Language."},
{q:"What is the main goal of supervised learning?",o:["Learn from labelled data","Remove all data","Compress files","Render graphics"],a:0,why:"Supervised models learn patterns from labelled examples."},
{q:"Which algorithm is commonly used for classification?",o:["K-means","Logistic regression","PCA","Apriori"],a:1,why:"Logistic regression is a common classification algorithm."},
{q:"Which protocol secures web traffic?",o:["FTP","HTTP","HTTPS","SMTP"],a:2,why:"HTTPS encrypts communication using TLS."},
{q:"What is the average lookup time in a hash table?",o:["O(n²)","O(log n)","O(1)","O(n log n)"],a:2,why:"Average-case hash lookup is O(1)."},
{q:"Which component executes program instructions?",o:["CPU","Monitor","Keyboard","Router"],a:0,why:"The CPU processes and executes instructions."},
{q:"What does AI stand for?",o:["Automated Internet","Artificial Intelligence","Advanced Interface","Applied Input"],a:1,why:"AI stands for Artificial Intelligence."}]},
"cpp-chapter":{title:"C++ Fundamentals · Chapter Test",minutes:10,items:[
{q:"Which function is the entry point of a standard C++ program?",o:["start()","main()","run()","init()"],a:1,why:"Execution begins in main()."},
{q:"Which header provides std::cout?",o:["<string>","<iostream>","<vector>","<fstream>"],a:1,why:"The iostream header declares standard input/output streams."},
{q:"Which operator is used to access a member through an object?",o:["->",".","::","&"],a:1,why:"The dot operator accesses members through an object."},
{q:"Which loop checks its condition before the first iteration?",o:["do-while","while","Both always execute once","None"],a:1,why:"A while loop checks its condition before executing its body."},
{q:"Which container stores elements in contiguous dynamic storage?",o:["std::list","std::map","std::vector","std::set"],a:2,why:"std::vector stores elements contiguously and can grow dynamically."}]},
"dbms-chapter":{title:"DBMS & SQL · Chapter Test",minutes:10,items:[
{q:"What is the main purpose of a primary key?",o:["Allow duplicate rows","Uniquely identify each row","Encrypt a table","Sort every query"],a:1,why:"A primary key uniquely identifies each record in a table."},
{q:"Which SQL command retrieves rows?",o:["INSERT","UPDATE","SELECT","DELETE"],a:2,why:"SELECT retrieves data from tables or views."},
{q:"Which normal form removes partial dependency on a composite key?",o:["1NF","2NF","3NF","BCNF only"],a:1,why:"Second Normal Form requires 1NF and no partial dependency of non-prime attributes on a candidate key."},
{q:"Which clause filters grouped results?",o:["WHERE","ORDER BY","HAVING","LIMIT"],a:2,why:"HAVING filters groups after GROUP BY."},
{q:"A foreign key is used to:",o:["Link related tables","Compress records","Create indexes only","Encrypt columns"],a:0,why:"A foreign key enforces a relationship to a candidate or primary key in another or the same table."}]},
"os-chapter":{title:"Operating Systems · Chapter Test",minutes:10,items:[
{q:"Which component allocates CPU time among ready processes?",o:["Scheduler","Compiler","Loader","Assembler"],a:0,why:"The CPU scheduler selects a process from the ready queue."},
{q:"A process is best described as:",o:["A program in execution","A source-code comment","A storage device","A network protocol"],a:0,why:"A process is an executing instance of a program."},
{q:"Which is a necessary condition for deadlock?",o:["Circular wait","High CPU speed","Large RAM","File compression"],a:0,why:"Circular wait is one of the four Coffman conditions for deadlock."},
{q:"Virtual memory allows a system to:",o:["Run without a CPU","Use secondary storage to extend addressable memory","Remove all page faults","Guarantee zero latency"],a:1,why:"Virtual memory maps virtual addresses to physical memory and can keep some pages on secondary storage."},
{q:"Which scheduling algorithm uses a fixed time quantum?",o:["FCFS","Round Robin","SJF","Priority without preemption"],a:1,why:"Round Robin gives each ready process a time slice."}]},
"js-chapter":{title:"JavaScript Fundamentals · Chapter Test",minutes:10,items:[
{q:"Which keyword declares a block-scoped variable that can be reassigned?",o:["const","let","static","define"],a:1,why:"let declares a block-scoped variable that can be reassigned."},
{q:"What does === compare?",o:["Values after coercion","Value and type","Only object identity","Only strings"],a:1,why:"Strict equality compares without type coercion."},
{q:"Which array method creates a new array by transforming each element?",o:["filter","map","push","pop"],a:1,why:"map returns a new array containing each callback result."},
{q:"Which syntax creates an arrow function?",o:["function => ()","() => {}","-> () {}","lambda()"],a:1,why:"Arrow functions use the => token."},
{q:"Which browser API selects an element by CSS selector?",o:["document.querySelector()","window.fetch()","console.log()","JSON.parse()"],a:0,why:"querySelector returns the first element matching a CSS selector."}]},
"aiml-chapter":{title:"AI & Machine Learning · Chapter Test",minutes:10,items:[
{q:"In supervised learning, training examples include:",o:["Only unlabeled inputs","Inputs and target labels","Only model weights","No data"],a:1,why:"Supervised learning uses labelled examples to learn input-to-target relationships."},
{q:"Which metric is the harmonic mean of precision and recall?",o:["Accuracy","F1-score","Specificity","MAE"],a:1,why:"F1-score is the harmonic mean of precision and recall."},
{q:"What does overfitting mean?",o:["Model performs well on training data but poorly on unseen data","Model has no parameters","Training data is always missing","Model cannot learn"],a:0,why:"Overfitting occurs when a model fits training-specific patterns and generalises poorly."},
{q:"Which method is commonly used for dimensionality reduction?",o:["PCA","KNN","Naive Bayes","Linear search"],a:0,why:"Principal Component Analysis projects data onto directions of maximum variance."},
{q:"What is the purpose of a validation set?",o:["Tune model choices during development","Replace all training data","Store passwords","Guarantee perfect accuracy"],a:0,why:"Validation data helps compare models and tune hyperparameters without using the final test set."}]},
"c-chapter":{title:"C Programming · Chapter Test",minutes:10,items:[
{q:"Which format specifier is commonly used with printf to display an int?",o:["%c","%d","%s","%f"],a:1,why:"%d is the standard printf conversion specifier for a signed decimal integer."},
{q:"What does the expression sizeof(char) evaluate to in C?",o:["0 bytes","1 byte","2 bytes","Compiler-dependent number of bits"],a:1,why:"The C standard defines sizeof(char) as exactly 1 byte."},
{q:"Which operator obtains the address of an object?",o:["*","&","%","->"],a:1,why:"The unary address-of operator & produces a pointer to its operand."},
{q:"Which function dynamically allocates uninitialized memory?",o:["calloc()","malloc()","free()","realloc()"],a:1,why:"malloc allocates a block of uninitialized storage; calloc additionally zero-initializes it."},
{q:"Which statement immediately skips to the next loop iteration?",o:["break","return","continue","goto"],a:2,why:"continue skips the remaining loop body and begins the next iteration."}]},
"java-chapter":{title:"Java Fundamentals · Chapter Test",minutes:10,items:[
{q:"Which keyword is used to create an object in Java?",o:["class","new","this","static"],a:1,why:"The new operator creates an object and invokes its constructor."},
{q:"Which collection interface does ArrayList implement directly?",o:["Set","Queue","List","Map"],a:2,why:"ArrayList implements List and provides an indexed, resizable sequence."},
{q:"Which keyword prevents a class from being subclassed?",o:["static","final","private","abstract"],a:1,why:"A class declared final cannot be extended."},
{q:"What is method overloading?",o:["Same method name with different parameter lists","Replacing a parent method in a subclass","Hiding all class fields","Calling a method recursively"],a:0,why:"Overloaded methods share a name but differ in their parameter list."},
{q:"Which block is typically used to handle an exception?",o:["try-catch","if-else","for-each","switch-case"],a:0,why:"A try block encloses code that may throw; catch handles matching exceptions."}]},
"networks-chapter":{title:"Computer Networks · Chapter Test",minutes:10,items:[
{q:"Which OSI layer is responsible for routing packets between networks?",o:["Physical","Data Link","Network","Presentation"],a:2,why:"The Network layer handles logical addressing and routing across networks."},
{q:"Which transport protocol provides a reliable, connection-oriented byte stream?",o:["UDP","TCP","IP","ARP"],a:1,why:"TCP establishes a connection and provides ordered, reliable byte-stream delivery."},
{q:"What is the usual purpose of DNS?",o:["Map domain names to IP addresses","Encrypt disk files","Assign MAC addresses","Compress web pages"],a:0,why:"DNS resolves domain names to resource records, commonly IP addresses."},
{q:"Which device primarily forwards Ethernet frames using MAC addresses?",o:["Router","Switch","Repeater","Modem"],a:1,why:"A Layer 2 switch learns MAC addresses and forwards frames within a LAN."},
{q:"Which protocol automatically leases IP configuration to clients?",o:["FTP","DHCP","SMTP","SSH"],a:1,why:"DHCP dynamically supplies IP addresses and related network configuration."}]},
"algorithms-chapter":{title:"Algorithms & Complexity · Chapter Test",minutes:10,items:[
{q:"What is the time complexity of merge sort in the worst case?",o:["O(n)","O(log n)","O(n log n)","O(n²)"],a:2,why:"Merge sort divides the input into logarithmically many levels and merges n elements per level."},
{q:"Which technique solves a problem by combining solutions to smaller subproblems?",o:["Divide and conquer","Linear probing","Brute-force enumeration only","Hashing"],a:0,why:"Divide and conquer splits a problem, solves subproblems, then combines their results."},
{q:"Which algorithmic strategy is used by Dijkstra's algorithm with non-negative edge weights?",o:["Greedy","Backtracking","String matching","Randomized hashing"],a:0,why:"Dijkstra repeatedly finalizes the currently closest unsettled vertex, a greedy choice."},
{q:"What does Big-O notation describe?",o:["Exact execution time in seconds","An asymptotic upper bound on growth","Only memory allocated by an OS","The number of source-code lines"],a:1,why:"Big-O expresses an asymptotic upper bound on an algorithm's growth rate."},
{q:"Which data structure is commonly used to implement a priority queue efficiently?",o:["Stack","Binary heap","Unsorted linked list only","Trie"],a:1,why:"A binary heap supports efficient insertion and access to the highest- or lowest-priority item."}]},
"coa-chapter":{title:"Computer Organization · Chapter Test",minutes:10,items:[
{q:"Which CPU component performs arithmetic and logical operations?",o:["ALU","Control unit","Program counter","Cache controller"],a:0,why:"The arithmetic logic unit performs arithmetic and Boolean operations."},
{q:"Which memory is typically the fastest among these?",o:["Main memory","SSD","CPU register","Hard disk"],a:2,why:"Registers are located inside the CPU and provide very low-latency storage."},
{q:"What does the program counter normally hold?",o:["Address of the next instruction","Current user password","Number of CPU cores","Contents of the stack"],a:0,why:"The program counter tracks the address from which the next instruction is fetched."},
{q:"Which number system uses base 16?",o:["Binary","Octal","Decimal","Hexadecimal"],a:3,why:"Hexadecimal uses sixteen symbols: 0–9 and A–F."},
{q:"What is the main purpose of cache memory?",o:["Store frequently used data close to the CPU","Replace the instruction set","Provide permanent archival storage","Connect separate networks"],a:0,why:"Cache reduces average memory access time by keeping likely-needed data near the processor."}]},
"compiler-chapter":{title:"Compiler Design · Chapter Test",minutes:10,items:[
{q:"Which compiler phase converts a character stream into tokens?",o:["Parsing","Lexical analysis","Code generation","Linking"],a:1,why:"The lexical analyser groups characters into tokens such as identifiers and operators."},
{q:"Which representation is commonly produced by a parser?",o:["Parse tree or syntax tree","Machine code only","Object file","Network packet"],a:0,why:"Parsing checks grammatical structure and builds a parse tree or abstract syntax tree."},
{q:"What does a symbol table typically store?",o:["Identifier attributes and scope information","Only runtime output","CPU temperature","Network routes"],a:0,why:"A symbol table records information such as names, types, scopes and storage details."},
{q:"Which phase commonly checks whether operands have compatible types?",o:["Semantic analysis","Lexical analysis","Linking","Loading"],a:0,why:"Semantic analysis checks meaning-related rules, including type compatibility."},
{q:"What is the purpose of intermediate code generation?",o:["Create a machine-independent representation for later phases","Run the source code in a browser","Encrypt the source file","Allocate network addresses"],a:0,why:"Intermediate representation separates source-language analysis from target-specific code generation."}]},
"aptitude-chapter":{title:"Aptitude & Reasoning · Chapter Test",minutes:10,items:[
{q:"A product marked at ₹800 is discounted by 10%. What is its sale price?",o:["₹700","₹720","₹740","₹780"],a:1,why:"10% of ₹800 is ₹80; ₹800 − ₹80 = ₹720."},
{q:"The average of 6, 8 and 10 is:",o:["7","8","9","10"],a:1,why:"The mean is (6 + 8 + 10) / 3 = 24 / 3 = 8."},
{q:"If 5 workers complete a fixed task in 12 days at the same rate, how many worker-days does the task require?",o:["17","30","60","72"],a:2,why:"Total work is 5 × 12 = 60 worker-days."},
{q:"Find the next number: 2, 6, 18, 54, __",o:["108","126","162","216"],a:2,why:"Each term is multiplied by 3, so 54 × 3 = 162."},
{q:"A fair six-sided die is rolled once. What is the probability of getting an even number?",o:["1/6","1/3","1/2","2/3"],a:2,why:"The even outcomes are 2, 4 and 6: 3 favourable outcomes out of 6, giving 1/2."}]}};
