require('dotenv').config();
const mongoose = require('mongoose');
const Question = require('./models/Question');
const LearningTopic = require('./models/LearningTopic');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/python_interview_prep';

const questions = [
  {
    title: "What is the difference between a list and a tuple in Python?",
    description: "Explain the fundamental structural and behavioral differences between lists and tuples in Python, including when to use each.",
    difficulty: "Easy",
    answer: "1. Mutability: Lists are mutable (can be changed after creation, e.g., appending or deleting elements), while tuples are immutable (read-only after creation).\n2. Syntax: Lists use square brackets `[1, 2, 3]`, whereas tuples use parentheses `(1, 2, 3)`.\n3. Memory & Performance: Tuples are stored in a single memory block, making them faster to instantiate and iterate over, and slightly more memory-efficient than lists.\n4. Usage: Use lists for homogeneous data collections that can dynamically change. Use tuples for heterogeneous collections of fixed data (like coords or DB records) or when keys are needed for dictionaries (tuples are hashable, lists are not).",
    tags: ["basics", "data structures", "mutability"]
  },
  {
    title: "How do you reverse a string in Python?",
    description: "Write code to reverse a string, explaining the most efficient and Pythonic way.",
    difficulty: "Easy",
    answer: "The most Pythonic and efficient way to reverse a string in Python is using slicing notation:\n\n```python\noriginal_str = \"Python\"\nreversed_str = original_str[::-1]  # 'nohtyP'\n```\n\nAlternative Methods:\n- Using `reversed()` and `join()`:\n```python\nreversed_str = ''.join(reversed(original_str))\n```\n- Using a loop (slower and less concise):\n```python\nreversed_str = ''\nfor char in original_str:\n    reversed_str = char + reversed_str\n```",
    tags: ["basics", "strings", "slicing"]
  },
  {
    title: "What is the difference between 'is' and '==' in Python?",
    description: "Explain the difference in comparison checks when using the 'is' operator versus the double equality '==' operator.",
    difficulty: "Medium",
    answer: "- `==` is the equality operator. It compares the *values* or contents of two objects to check if they are equal.\n- `is` is the identity operator. It compares the *memory addresses* (IDs) of two objects to check if they point to the exact same object in memory.\n\nExample:\n```python\na = [1, 2, 3]\nb = [1, 2, 3]\nc = a\n\nprint(a == b)  # True (same values)\nprint(a is b)  # False (different objects in memory)\nprint(a is c)  # True (points to the same memory object)\n```",
    tags: ["comparison", "memory", "operators"]
  },
  {
    title: "Explain list comprehensions and write an example that filters even numbers.",
    description: "Discuss how list comprehensions work in Python, outline their advantages, and show an example that filters even numbers from a range.",
    difficulty: "Medium",
    answer: "List comprehensions provide a concise and readable way to create lists from existing iterables. They are generally faster than standard `for` loops because they are executed at the C level inside Python.\n\nSyntax:\n`[expression for item in iterable if condition]`\n\nExample (Filtering Even Numbers):\n```python\n# Traditional for-loop\nevens = []\nfor x in range(10):\n    if x % 2 == 0:\n        evens.append(x)\n\n# List comprehension\nevens_comp = [x for x in range(10) if x % 2 == 0]\nprint(evens_comp)  # [0, 2, 4, 6, 8]\n```",
    tags: ["basics", "list comprehension", "loops"]
  },
  {
    title: "Explain the GIL (Global Interpreter Lock) in Python and its impact on multi-threading.",
    description: "Detail what the GIL is in the standard CPython implementation and explain how it affects multi-threaded execution.",
    difficulty: "Hard",
    answer: "The Global Interpreter Lock (GIL) is a mutex (lock) that protects access to Python objects, preventing multiple threads from executing Python bytecodes at once in standard CPython. This lock is necessary because CPython's memory management is not thread-safe.\n\nImpact on Multi-threading:\n- CPU-bound tasks: Multi-threading does *not* speed up CPU-bound tasks (e.g., intensive calculations) because the GIL forces threads to execute serially. Running multiple threads on multi-core systems can actually be slower due to context switching overhead.\n- I/O-bound tasks: Multi-threading remains highly effective for I/O-bound tasks (e.g., web scraping, file writing, network calls) because Python releases the GIL while waiting for I/O operations.\n\nSolutions for Parallelism in CPU-bound tasks:\nUse the `multiprocessing` module, which spawns separate OS processes (each with its own Python interpreter and GIL) instead of threads, or use alternative interpreters like Jython or PyPy (which can run GIL-less implementations depending on configurations).",
    tags: ["concurrency", "GIL", "multithreading", "advanced"]
  },
  {
    title: "How does Method Resolution Order (MRO) work in Python multiple inheritance?",
    description: "Explain how Python determines the lookup order of attributes and methods when class inheritance is complex, specifically mentioning MRO and the C3 linearization algorithm.",
    difficulty: "Hard",
    answer: "In multiple inheritance scenarios, Python determines the method and attribute lookup order using   Method Resolution Order (MRO)  , which is calculated using the   C3 Linearization   algorithm.\n\n  Key principles of C3 Linearization:  \n1.   Subclasses before superclasses  : A class is searched before its parent classes.\n2.  Specification order : If a class inherits from multiple parents (e.g., `class A(B, C)`), parent `B` is searched before parent `C`.\n3.  Monotonicity : The search order does not violate the inheritance hierarchies of any base classes.\n\n Inspecting MRO: \nYou can check a class's lookup path using the `__mro__` attribute or the `mro()` method.\n\n```python\nclass A: pass\nclass B(A): pass\nclass C(A): pass\nclass D(B, C): pass\n\nprint(D.__mro__)\n# Output: (<class '__main__.D'>, <class '__main__.B'>, <class '__main__.C'>, <class '__main__.A'>, <class 'object'>)\n```",
    tags: ["OOP", "inheritance", "advanced", "MRO"]
  },
  {
    title: "How do you convert numbers between decimal and binary/octal/hexadecimal in Python?",
    description: "Show how to convert an integer to its binary, octal, and hexadecimal representation, and how to cast them back to decimal.",
    difficulty: "Easy",
    answer: "1.  Integer to Other Bases :\nUse built-in functions: `bin()`, `oct()`, and `hex()`.\n```python\nnum = 10\nprint(bin(num))  # '0b1010' (Binary)\nprint(oct(num))  # '0o12'   (Octal)\nprint(hex(num))  # '0xa'    (Hexadecimal)\n```\n\n2.  Bases back to Decimal :\nUse the `int()` function with a second argument specifying the base.\n```python\nprint(int(\"1010\", 2)) # 10 (Binary to Decimal)\nprint(int(\"12\", 8))   # 10 (Octal to Decimal)\nprint(int(\"A\", 16))   # 10 (Hexadecimal to Decimal)\n```",
    tags: ["basics", "numbers", "conversion"]
  },
  {
    title: "How does width formatting and alignment work in Python f-strings?",
    description: "Explain how to left-align, right-align, and center-align strings using f-string specifiers, including how to define a width and a fill character.",
    difficulty: "Easy",
    answer: "In Python f-strings, alignment and width formatting are specified using a colon `:` followed by an optional fill character, an alignment character, and a width integer.\n\n Alignment Characters: \n- `<` : Left alignment (default for text)\n- `>` : Right alignment (default for numbers)\n- `^` : Center alignment\n\n Examples: \n```python\nname = \"Sai\"\n\n# Left-aligned with 10 spaces\nprint(f\"{name:<10}\")  # 'Sai       '\n\n# Right-aligned with 10 spaces\nprint(f\"{name:>10}\")  # '       Sai'\n\n# Center-aligned in 10 spaces\nprint(f\"{name:^10}\")  # '   Sai    '\n\n# Center-aligned with asterisk (*) padding\nprint(f\"{name:*^10}\") # ' *Sai  '\n```",
    tags: ["basics", "formatting", "f-strings"]
  },
  {
    title: "What is the difference between type() and isinstance() in Python?",
    description: "Compare `type()` and `isinstance()` for checking object types. Explain when to use each, especially in relation to inheritance.",
    difficulty: "Medium",
    answer: "- `type(object)` returns the concrete type of an object. It does not account for subclassing or class inheritance hierarchies.\n- `isinstance(object, classinfo)` returns `True` if the object is an instance of the class (or subclass thereof).\n\n Key Difference (Inheritance Support): \n```python\nclass Animal: pass\nclass Dog(Animal): pass\n\nmy_dog = Dog()\n\n# Using type() - Checks for exact class only\nprint(type(my_dog) == Dog)    # True\nprint(type(my_dog) == Animal) # False\n\n# Using isinstance() - Checks hierarchy\nprint(isinstance(my_dog, Dog))    # True\nprint(isinstance(my_dog, Animal)) # True\n```\n\n Recommendation:  Always prefer `isinstance()` for type checks as it conforms to the principle of polymorphism.",
    tags: ["basics", "OOP", "typechecking"]
  },
  {
    title: "What are the Falsy values in Python?",
    description: "List all values that evaluate to `False` when passed to the `bool()` function in Python.",
    difficulty: "Easy",
    answer: "In Python, the following values are considered  Falsy  (evaluate to `False` under boolean check):\n\n1.  Boolean : `False`\n2.  Null : `None`\n3.  Numeric Zero : `0` (integer), `0.0` (float), `0j` (complex)\n4.  Empty Sequences : `\"\"` (empty string), `[]` (empty list), `()` (empty tuple)\n5.  Empty Mappings : `{}` (empty dictionary)\n6.  Empty Sets : `set()`\n\nAll other values are considered  Truthy  (evaluate to `True`).",
    tags: ["basics", "boolean", "type conversion"]
  },
  {
    title: "Explain the safety concerns associated with using eval() in Python.",
    description: "Explain what the `eval()` function does, show an example, and discuss why using it on untrusted user inputs is a major security risk.",
    difficulty: "Medium",
    answer: "The `eval()` function parses and executes a string expression as Python code. It returns the result of the evaluated expression.\n\n Example: \n```python\nexpression = \"10 + 20\"\nprint(eval(expression))  # Output: 30\n```\n\n Security Risks: \nPassing untrusted user input directly into `eval()` is a massive security vulnerability. Because `eval()` can execute arbitrary code, a malicious user could input system commands (using the `os` or `subprocess` modules) to delete files, access private system data, or execute reverse shells.\n\n Example of a Malicious Input: \n`__import__('os').system('rm -rf /')`  # (Attempts to delete files on Unix)\n\n Rule of Thumb:  Avoid using `eval()`. Use `ast.literal_eval()` if you need to safely parse strings into Python literals (like dicts, lists, tuples).",
    tags: ["security", "builtins", "advanced"]
  },
  {
    title: "How do you swap two variables in Python without using a third temporary variable?",
    description: "Write code to swap two variables and explain how Python accomplishes this internally.",
    difficulty: "Easy",
    answer: "The most Pythonic way to swap two variables is using  tuple unpacking  (parallel assignment):\n\n```python\na = 10\nb = 20\na, b = b, a\nprint(a, b)  # Output: 20 10\n```\n\n How it works internally: \n1. Python first evaluates the right side `b, a`. It creates a temporary tuple `(b, a)` in memory (e.g., `(20, 10)`).\n2. Then, Python unpacks this tuple into the variables on the left side `a, b`, assigning `20` to `a` and `10` to `b`.\n\nThis is extremely clean and eliminates the need for a temporary variable.",
    tags: ["basics", "syntax", "unpacking"]
  },
  {
    title: "Why does 0.1 + 0.2 == 0.3 return False in Python?",
    description: "Explain the floating-point precision issue in Python and how to handle comparisons of floating-point numbers accurately.",
    difficulty: "Hard",
    answer: "In Python (and most programming languages), floating-point numbers are represented using binary fractions (IEEE 754 standard). Because of this, certain decimal fractions (like `0.1` and `0.2`) cannot be represented exactly in binary, leading to tiny rounding errors.\n\n Example: \n```python\nprint(0.1 + 0.2)  # Output: 0.30000000000000004\nprint(0.1 + 0.2 == 0.3)  # Output: False\n```\n\n How to solve this: \n- Use `math.isclose()` for comparisons:\n```python\nimport math\nprint(math.isclose(0.1 + 0.2, 0.3))  # Output: True\n```\n- Use the `decimal` module for exact precision arithmetic:\n```python\nfrom decimal import Decimal\nprint(Decimal('0.1') + Decimal('0.2') == Decimal('0.3'))  # Output: True\n```",
    tags: ["basics", "numbers", "precision", "advanced"]
  },
  {
    title: "What is the difference between break and continue in Python loops?",
    description: "Contrast the purpose and behavior of the `break` and `continue` control statements inside loop blocks.",
    difficulty: "Easy",
    answer: "- `break` is used to  terminate  the loop execution immediately. The control of the program flows to the statement immediately following the body of the loop.\n- `continue` is used to  skip  the rest of the current iteration. The loop does not terminate; instead, it immediately jumps to the next iteration check.\n\n Example (break): \n```python\nfor i in range(1, 5):\n    if i == 3: break\n    print(i)  # Prints: 1, 2\n```\n\n Example (continue): \n```python\nfor i in range(1, 5):\n    if i == 3: continue\n    print(i)  # Prints: 1, 2, 4\n```",
    tags: ["basics", "loops", "control statements"]
  },
  {
    title: "What is the purpose of the pass statement in Python?",
    description: "Discuss the `pass` statement, explain what it does, and outline common scenarios where it is useful.",
    difficulty: "Easy",
    answer: "The `pass` statement is a  null statement  (no-op). When it is executed, nothing happens. It is used as a syntax placeholder in Python where a statement is syntactically required, but you don't want to execute any code yet.\n\n Common Scenarios: \n-  Empty function stub :\n```python\ndef my_future_function():\n    pass\n```\n-  Empty class definition :\n```python\nclass FutureClass:\n    pass\n```\n-  Empty conditional block :\n```python\nif age > 18:\n    pass  # To be implemented later\nelse:\n    print(\"Minor\")\n```",
    tags: ["basics", "syntax", "placeholder"]
  },
  {
    title: "How does the match-case statement work in Python 3.10+?",
    description: "Explain the `match-case` syntax introduced in Python 3.10, showing a simple weekday converter, and discuss the default match-all wildcard.",
    difficulty: "Medium",
    answer: "Introduced in Python 3.10, the `match-case` statement provides structural pattern matching, similar to `switch-case` in other languages. It compares a subject value against different pattern blocks.\n\n Syntax & Example: \n```python\ndef get_weekday(day_num):\n    match day_num:\n        case 1:\n            return \"Monday\"\n        case 2:\n            return \"Tuesday\"\n        case 3 | 4 | 5:  # Multiple values in one case (or pattern)\n            return \"Midweek/Friday\"\n        case _:\n            return \"Weekend/Invalid\"  # Wildcard default case\n```\n\n Key Elements: \n- The underscore `_` acts as the  wildcard / default case  that matches anything if no previous pattern matches.\n- You can use the pipe `|` to check for multiple values in a single case block.",
    tags: ["basics", "syntax", "match case", "python 3.10"]
  },
  {
    title: "How does the else clause work with loops in Python?",
    description: "Explain what happens when an `else` block is attached to a `for` or `while` loop, specifically discussing the effect of `break`.",
    difficulty: "Medium",
    answer: "In Python, both `for` and `while` loops can have an optional `else` clause. \n\n Key Rule: \nThe `else` block executes  only if  the loop completes its iterations naturally without encountering a `break` statement.\n\n Example (Normal Execution): \n```python\nfor i in range(3):\n    print(i)\nelse:\n    print(\"Loop completed successfully!\") # Will execute\n```\n\n Example (Terminated by break): \n```python\nfor i in range(3):\n    if i == 1: break\n    print(i)\nelse:\n    print(\"Loop completed successfully!\") # Will NOT execute\n```\n\n Common Use Case:  Searching lists. If the item is found, you `break`. If the loop finishes without finding the item, the `else` block executes to raise an error or show a fallback message.",
    tags: ["basics", "loops", "else clause"]
  },
  {
    title: "What is short-circuit evaluation in Python logical operators?",
    description: "Explain how Python evaluates logical expressions involving `and` and `or`, and describe the benefit of short-circuit evaluation.",
    difficulty: "Medium",
    answer: " Short-circuit evaluation  means that Python stops evaluating a logical expression as soon as the overall result is determined.\n\n1.  For `and` operator :\nIf the first operand is `False`, the entire expression must be `False`, so Python  stops  and does not evaluate the second operand.\n```python\nprint(False and 10/0) # Outputs False (No division-by-zero error)\n```\n\n2.  For `or` operator :\nIf the first operand is `True`, the entire expression must be `True`, so Python  stops  and does not evaluate the second operand.\n```python\nprint(True or 10/0)  # Outputs True (No division-by-zero error)\n```\n\n Benefit:  It allows safe checks. For example, `if obj is not None and obj.value > 10` will not crash if `obj` is `None` because the check stops at `obj is not None`.",
    tags: ["basics", "operators", "logical"]
  },
  {
    title: "How do append() and extend() differ in Python lists?",
    description: "Compare the behavior of the append() and extend() methods on list structures, showing code examples for both.",
    difficulty: "Easy",
    answer: "`append()` adds its argument as a single element to the end of the list. `extend()` iterates over its argument and adds each item in the iterable to the end of the list. \n\n Example: \n```python\na = [1, 2]\nb = [1, 2]\n\na.append([3, 4])  # a becomes [1, 2, [3, 4]]\nb.extend([3, 4])  # b becomes [1, 2, 3, 4]\n```",
    tags: ["lists", "basics"]
  },
  {
    title: "Why would you choose a tuple over a list in Python?",
    description: "Discuss the differences in mutability, memory usage, performance, and key usage that distinguish tuples from lists.",
    difficulty: "Easy",
    answer: "1.  Immutability : Protects data against accidental modification.\n2.  Hashability : Tuples can be used as keys in dictionaries or elements in sets, whereas lists cannot.\n3.  Performance : Tuples are faster to instantiate and consume less memory because they are allocated in a single, static block of memory.\n4.  Semantic clarity : Indicates that the elements represent a structured, fixed record (like database coordinates).",
    tags: ["tuples", "basics"]
  },
  {
    title: "What is a frozenset and how does it differ from a standard set?",
    description: "Define a frozenset in Python, explain its immutability, and state the primary benefit this provides over standard sets.",
    difficulty: "Medium",
    answer: "A `frozenset` is an immutable version of a Python `set`. Once created, its elements cannot be modified (no `add()` or `remove()`). Because it is immutable, a `frozenset` is  hashable , meaning it can be used as a key in a dictionary or added as an element to another set, whereas a standard set cannot.",
    tags: ["sets", "frozenset", "basics"]
  },
  {
    title: "How do you merge two dictionaries in Python 3.9+?",
    description: "Show the new syntax operators introduced in Python 3.9 for merging dictionaries and discuss legacy methods.",
    difficulty: "Easy",
    answer: "In Python 3.9+, you can use the  merge operator  (`|`) or the  update operator  (`|=`) to merge dictionaries:\n\n```python\ndict1 = {'a': 1, 'b': 2}\ndict2 = {'b': 99, 'c': 3}\n\n# Non-destructive merge\nmerged = dict1 | dict2\nprint(merged)  # {'a': 1, 'b': 99, 'c': 3}\n\n# Destructive update (in-place)\ndict1 |= dict2\n```\n*Prior to 3.9, you used `{ dict1,  dict2}` or `dict1.update(dict2)`.*",
    tags: ["dictionaries", "syntax"]
  },
  {
    title: "Explain the difference between *args and **kwargs in function definitions.",
    description: "Explain variable-length positional and keyword arguments unpacking and provide a code snippet illustrating both usages.",
    difficulty: "Easy",
    answer: "- `*args` collects any extra positional arguments passed to the function into a  tuple .\n- `**kwargs` collects any extra keyword arguments passed to the function into a  dictionary .\n\n Example: \n```python\ndef show(a, *args, **kwargs):\n    print(args)   # (2, 3)\n    print(kwargs) # {'c': 4}\n\nshow(1, 2, 3, c=4)\n```",
    tags: ["functions", "basics"]
  },
  {
    title: "What is the LEGB rule and how do global and nonlocal keywords work?",
    description: "Discuss how Python resolves variable namespaces using the LEGB rules, and show how scope overrides operate inside nested functions.",
    difficulty: "Medium",
    answer: "The  LEGB rule  defines the lookup order for variables in Python:  L ocal,  E nclosing,  G lobal, and  B uilt-in.\n- By default, variables defined inside a function are Local and cannot modify outer variables.\n- Use the `global` keyword to declare that a variable resides in the module-level (global) namespace.\n- Use the `nonlocal` keyword inside nested functions to declare that a variable resides in the nearest outer enclosing scope (excluding global).",
    tags: ["scopes", "basics", "LEGB"]
  },
  {
    title: "What is the difference between an iterable and an iterator in Python?",
    description: "Compare iterable and iterator protocols, identifying their magic methods and outlining how custom iterators are constructed.",
    difficulty: "Medium",
    answer: "- An  iterable  is any object that can return its elements one by one (e.g. list, string, tuple). It implements the `__iter__()` method, which returns an iterator.\n- An  iterator  is the helper object that actually does the traversal. It keeps track of its current state and implements the `__next__()` method, which returns the next item or raises `StopIteration` when done.\n\n*All iterators are iterables, but not all iterables are iterators (e.g., lists do not implement `__next__()`).*",
    tags: ["iterators", "basics", "advanced"]
  },
  {
    title: "Why do we use if __name__ == '__main__': in Python scripts?",
    description: "Discuss Python script execution execution guards and the role of the special build-in variable __name__.",
    difficulty: "Easy",
    answer: "`__name__` is a special built-in variable set by Python. When a script is run directly, `__name__` is set to `'__main__'`. When the script is imported as a module in another script, `__name__` is set to the script's actual file name. Using `if __name__ == '__main__':` ensures that execution blocks (like tests or CLI launchers) only run when the script is executed directly, not when imported.",
    tags: ["modules", "imports", "basics"]
  },
  {
    title: "Why is it recommended to open files using the 'with' statement?",
    description: "Discuss the advantages of Python's Context Manager protocol when manipulating files compared to manually closing them.",
    difficulty: "Easy",
    answer: "The `with` statement utilizes a  Context Manager  protocol. It automatically manages the opening and closing of resource files. Even if an exception is thrown inside the block, the file will be closed safely. This prevents resource locks, memory leaks, and file corruptions.",
    tags: ["file handling", "exceptions", "basics"]
  },
  {
    title: "What is the difference between json.load() and json.loads() in Python?",
    description: "Compare standard string parsing vs stream file parsing inside Python's built-in json library.",
    difficulty: "Easy",
    answer: "- `json.loads()` (load string) is used to parse a JSON  string  into a Python object.\n- `json.load()` (load file) is used to read and parse JSON data from a  file-like stream  object (which supports a `.read()` method).\n\n Example: \n```python\n# json.loads\ndict_data = json.loads('{\"a\": 1}')\n\n# json.load\nwith open('data.json', 'r') as f:\n    dict_data = json.load(f)\n```",
    tags: ["json", "basics"]
  },
  {
    title: "How do instance, class, and static methods differ in Python?",
    description: "Compare the usage of self, cls, staticmethod decorators, and instance state modifications inside OOP class bodies.",
    difficulty: "Medium",
    answer: "-  Instance Methods : The default method type. They take `self` as the first argument, allowing access and modifications to instance attributes.\n-  Class Methods : Decorated with `@classmethod`. They take `cls` as the first argument, allowing access and modification to class-level state (sharing across all instances).\n-  Static Methods : Decorated with `@staticmethod`. They take no implicit class/instance arguments. They behave like utility functions within the class's namespace.",
    tags: ["OOP", "methods", "advanced"]
  },
  {
    title: "What is the Walrus Operator and how does it optimize code?",
    description: "Explain the := assignment expression syntax introduced in Python 3.8 and show a loop reduction optimization snippet.",
    difficulty: "Medium",
    answer: "The  Walrus Operator  (`:=`), introduced in Python 3.8, is an  assignment expression  that allows you to assign a value to a variable *inside* an expression where variables are evaluated. This optimizes code by avoiding redundant function calls or double evaluations.\n\n Example: \n```python\n# Without Walrus\nchunk = file.read(1024)\nwhile chunk:\n    process(chunk)\n    chunk = file.read(1024)\n\n# With Walrus\nwhile chunk := file.read(1024):\n    process(chunk)\n```",
    tags: ["syntax", "advanced", "walrus"]
  },
  {
    title: "Why should you use functools.wraps when writing a custom decorator?",
    description: "Identify how decorators replace standard function metadata and show how functools.wraps restores original properties.",
    difficulty: "Medium",
    answer: "When you wrap a function with a decorator, the original function is replaced by the nested wrapper function. This causes the function to lose its original identity, including its name (`__name__`) and docstring (`__doc__`). Using `@functools.wraps(func)` on the wrapper copies this original metadata back onto the wrapper, keeping debugging and documentation tools accurate.",
    tags: ["decorators", "advanced", "functools"]
  },
  {
    title: "How does asynchronous programming differ from multi-threading in Python?",
    description: "Contrast task context switches, memory overhead, cooperative vs preemptive multitasking, and events loops against native threads.",
    difficulty: "Hard",
    answer: "-  Asynchronous programming  (using `asyncio`) is  single-threaded  and relies on  cooperative multitasking . The event loop switches tasks only when they explicitly yield control (via `await`). It has virtually zero memory overhead, making it ideal for thousands of concurrent socket/network I/O connections.\n-  Multi-threading  (using `threading`) relies on  preemptive multitasking , where the operating system handles thread switches. Due to the GIL (Global Interpreter Lock), threads cannot run in parallel on multi-core systems anyway, and context switching incurs high thread overhead.",
    tags: ["concurrency", "asyncio", "advanced"]
  }
];

const learningTopics = [
  {
    title: "Data Structures",
    explanation: "Data structures are the core building blocks of any Python application. Python provides clean, built-in implementations of fundamental structures like lists (dynamic arrays), tuples (immutable records), sets (hash tables of unique items), and dicts (hash maps). Choosing the right structure is critical for optimal time complexity.",
    codeSnippet: `# Lists (mutable, ordered)
fruits = ['apple', 'banana']
fruits.append('cherry')

# Tuples (immutable, ordered)
point = (10, 20)

# Dictionaries (mutable, key-value mappings)
user = {'name': 'Alice', 'role': 'Admin'}
user['email'] = 'alice@example.com'

# Sets (mutable, unique, unordered)
unique_numbers = {1, 2, 2, 3}  # Result: {1, 2, 3}

print(f"List: {fruits}\\nTuple: {point}\\nDict: {user}\\nSet: {unique_numbers}")`,
    order: 1
  },
  {
    title: "Decorators",
    explanation: "Decorators are a powerful way to modify or wrap the behavior of functions or methods without permanently editing their actual code. They accept a function as an argument, perform custom logic, and return a new callable. Commonly used for logging, auth checks, and performance timing.",
    codeSnippet: `import time

def log_duration(func):
    def wrapper(*args, **kwargs):
        start_time = time.time()
        result = func(*args, **kwargs)
        end_time = time.time()
        print(f"{func.__name__} took {(end_time - start_time):.6f} seconds")
        return result
    return wrapper

@log_duration
def compute_squares(limit):
    return [x**2 for x in range(limit)]

# Triggers the decorator's wrapper logic automatically
squares = compute_squares(100000)`,
    order: 2
  },
  {
    title: "Generators",
    explanation: "Generators allow you to declare a function that behaves like an iterator. Rather than constructing a full collection in memory and returning it, generators use the 'yield' keyword to return values lazily one-by-one. This results in minimal memory usage when working with large or infinite streams.",
    codeSnippet: `# Generator function
def count_up_to(limit):
    count = 1
    while count <= limit:
        yield count
        count += 1

# Calling generator returns a generator object, doesn't execute code yet
counter = count_up_to(3)

print(next(counter))  # Prints 1
print(next(counter))  # Prints 2
print(next(counter))  # Prints 3
# print(next(counter))  # Triggers StopIteration

# Standard usage in loops
for number in count_up_to(5):
    print(number) # Prints 1 to 5`,
    order: 3
  },
  {
    title: "Object-Oriented Programming (OOP)",
    explanation: "Python is fully multi-paradigm, supporting clean Object-Oriented structures. Classes represent object blueprints, grouping variables (attributes) and functions (methods). Core tenets include Encapsulation (naming private vars with double underscores), Inheritance (sharing traits among parent/children), and Polymorphism.",
    codeSnippet: `class Vehicle:
    def __init__(self, brand):
        self.brand = brand  # Public attribute
        self.__mileage = 0   # Private attribute (name mangling)

    def drive(self, distance):
        self.__mileage += distance
        print(f"Drove {distance} miles. Total: {self.__mileage}")

class ElectricCar(Vehicle):  # Inheritance
    def __init__(self, brand, battery_capacity):
        super().__init__(brand)
        self.battery_capacity = battery_capacity

    def charge(self):
        print(f"Charging the {self.brand}'s {self.battery_capacity} kWh battery...")

my_tesla = ElectricCar("Tesla", 85)
my_tesla.drive(50)
my_tesla.charge()`,
    order: 4
  },
  {
    title: "Python Fundamentals",
    explanation: "Python is a high-level, interpreted, and dynamically-typed programming language created by Guido van Rossum. It uses indentation instead of braces to define code blocks. Variables in Python are declared by simple assignment without explicit type declarations, and naming follows snake_case conventions. Multiple assignment is supported, allowing values to be assigned to multiple variables simultaneously.",
    codeSnippet: `# Variables and dynamic typing
name = "Sai"
age = 20
is_placed = False

# Multiple Assignment
a = b = c = 100
x, y = 10, "Hello"

# Indentation syntax
if age >= 18:
    print(f"{name} is an adult.") # Indented block`,
    order: 5
  },
  {
    title: "Numbers in Python",
    explanation: "Python supports three built-in numeric data types: Integers (whole numbers), Floats (decimal values), and Complex numbers (represented as a+bj). Python also offers native representation of binary (0b), octal (0o), and hexadecimal (0x) number formats. Several built-in mathematical functions like abs(), pow(), max(), min(), sum(), and round() allow for direct numeric operations.",
    codeSnippet: `# Numeric Types
integer_val = 10
float_val = 99.99
complex_val = 3 + 4j

# Accessing real & imaginary parts of complex number
print(complex_val.real)  # 3.0
print(complex_val.imag)  # 4.0

# Base representations
binary_num = 0b1010        # 10
hex_num = 0x1a             # 26

# Built-in math functions
absolute = abs(-20)        # 20
rounded = round(3.14159, 2) # 3.14
power = pow(2, 5)          # 32`,
    order: 6
  },
  {
    title: "Formatting & Specifiers",
    explanation: "String formatting allows you to construct dynamic string output. Python supports the old %-formatting, the .format() method, and the modern, recommended f-strings (introduced in Python 3.6). F-strings allow embedding expressions directly inside curly braces and support detailed formatting specifiers for decimal precision, width, padding, text alignments (<, >, ^), commas as thousand separators, and percentages.",
    codeSnippet: `name = "Sai"
pi = 3.141592653
salary = 1_00_00_000

# f-strings with alignments and decimal precision
print(f"Name: {name:^10}")       # Center aligned in 10 spaces
print(f"Pi: {pi:.2f}")           # 3.14 (Decimal precision)
print(f"Salary: INR {salary:,}") # 10,000,000 (Thousand separator)

# Alignment example
print(f"{name:*^10}")            # ***Sai****

# Percentage representation
marks = 0.85
print(f"Percentage: {marks:.2%}") # 85.00%`,
    order: 7
  },
  {
    title: "Type Conversion & Casting",
    explanation: "Type conversion is the process of changing one data type into another. Python supports both Implicit conversion (done automatically by the interpreter, e.g., int + float -> float) and Explicit conversion (casting done manually using constructor functions like int(), float(), str(), bool(), list(), tuple(), set(), dict(), ord(), and chr()). Using bool() evaluates values to True or False, where 0, 0.0, None, and empty structures like '', [], (), {}, and set() are Falsy, and everything else is Truthy.",
    codeSnippet: `# Implicit Conversion
result = 10 + 5.5  # 15.5 (float)

# Explicit Casting
str_num = "100"
converted_int = int(str_num)      # 100
converted_float = float("99.99")  # 99.99

# Truthy / Falsy Checks
print(bool(0))    # False
print(bool([]))   # False
print(bool("Hi")) # True

# Type Checking & Verification
x = 10
print(type(x))           # <class 'int'>
print(isinstance(x, int)) # True`,
    order: 8
  },
  {
    title: "Operators in Python",
    explanation: "Operators are symbols that perform operations on values and variables. Python provides several types of operators, including Arithmetic (+, -, *, /, //, %, **), Assignment, Comparison (==, !=, >, <), Logical (and, or, not with short-circuit evaluation), Bitwise (&, |, ^, ~, <<, >>), Membership (in, not in), and Identity (is, is not). Python supports chained comparisons and operator overloading through magic methods (e.g., a + b calls class.__add__).",
    codeSnippet: `# Exponentiation and Associativity (Right-to-Left)
print(2 ** 3 ** 2)  # 2 ** 9 = 512

# Floor division and Modulus
print(17 // 5)  # 3
print(17 % 5)   # 2

# Short-circuit Evaluation (No DivisionByZero error)
print(False and 10 / 0)  # False

# Identity (is) vs Equality (==)
x = [1, 2]
y = [1, 2]
print(x == y)  # True (Same values)
print(x is y)  # False (Different memory addresses)`,
    order: 9
  },
  {
    title: "Conditional Statements",
    explanation: "Conditional statements execute code blocks based on whether specific conditions are True or False. Python uses 'if', 'elif', and 'else' blocks for decision making. Indentation defines the scope of each block. Python also supports nested conditionals, short-hand single-line conditionals, chained comparisons (e.g., 18 <= age <= 60), and membership checks within conditional expressions.",
    codeSnippet: `# Chained Comparisons
age = 25
if 18 <= age <= 60:
    print("Eligible for working class")

# Short-hand if-else (Ternary Operator)
result = "Eligible" if age >= 18 else "Not Eligible"

# Membership conditional check
users = ["admin", "srinu", "john"]
username = "srinu"
if username in users:
    print("Access Granted")
else:
    print("Access Denied")`,
    order: 10
  },
  {
    title: "Loops (For & While)",
    explanation: "Loops are used to execute a block of code repeatedly. Python supports 'for' loops (used when the number of iterations is known, iterating over ranges, lists, strings, or other iterables) and 'while' loops (used when the condition is checked before each iteration). The range() function generates arithmetic sequences (start, stop, step). Loops can also contain an optional 'else' block which executes only if the loop finishes normally without a break.",
    codeSnippet: `# For loop with range(start, stop, step)
for i in range(2, 10, 2):
    print(i)  # Prints: 2, 4, 6, 8

# Loop through a list with enumerate()
fruits = ["Apple", "Banana", "Orange"]
for idx, fruit in enumerate(fruits):
    print(f"{idx}: {fruit}")

# While loop
count = 1
while count <= 3:
    print(count)
    count += 1`,
    order: 11
  },
  {
    title: "Control Statements",
    explanation: "Control statements alter the normal execution flow of loops. Python provides three keywords: 'break' (terminates the loop execution immediately), 'continue' (skips the rest of the current iteration and jumps to the next), and 'pass' (a null operation placeholder used where syntax requires a statement but no action is needed, such as in empty functions, classes, or loops).",
    codeSnippet: `# Break statement
for i in range(1, 10):
    if i == 5:
        break
    print(i)  # Prints: 1, 2, 3, 4

# Continue statement (Skip even numbers)
for i in range(1, 6):
    if i % 2 == 0:
        continue
    print(i)  # Prints: 1, 3, 5

# Pass placeholder in empty block
def future_function():
    pass`,
    order: 12
  },
  {
    title: "List & List Operations",
    explanation: "Lists are mutable, ordered sequences of elements. Python lists are dynamic arrays under the hood, meaning they can grow and shrink. Essential operations include slicing, appending, extending, inserting, popping, sorting, and reversing. List slicing allows extracting sublists using the syntax sequence[start:stop:step].",
    codeSnippet: `# List Creation and Modification
fruits = ["apple", "banana"]
fruits.append("cherry")       # ["apple", "banana", "cherry"]
fruits.insert(1, "mango")     # ["apple", "mango", "banana", "cherry"]

# Extending Lists
fruits.extend(["grape", "pear"])

# Slicing (start:stop:step)
numbers = [0, 1, 2, 3, 4, 5]
print(numbers[1:4])           # [1, 2, 3]
print(numbers[::-1])          # [5, 4, 3, 2, 1, 0] (Reversed)`,
    order: 13
  },
  {
    title: "Tuple & Tuple Operations",
    explanation: "Tuples are immutable, ordered collections. Once defined, elements cannot be added, removed, or changed. They are defined using parentheses. Since they are immutable, they are hashable (can be used as dictionary keys) and more memory-efficient than lists. Tuples support slicing, unpacking, and search operations like count() and index().",
    codeSnippet: `# Tuple Creation and Unpacking
point = (10, 20, 30)
x, y, z = point  # Tuple unpacking

# Single element tuple requires a trailing comma
single = (5,)

# Named or key usage
locations = {
    (40.7128, -74.0060): "New York",
    (34.0522, -118.2437): "Los Angeles"
}`,
    order: 14
  },
  {
    title: "Set, Frozenset & Operations",
    explanation: "Sets are unordered collections of unique, hashable elements. They are implemented using hash tables, offering O(1) average time complexity for memberships. A 'frozenset' is simply an immutable version of a set; because it is immutable, it is hashable and can be nested inside other sets or used as dictionary keys. Supported mathematical operations include union, intersection, difference, and symmetric difference.",
    codeSnippet: `# Set operations
a = {1, 2, 3}
b = {3, 4, 5}

print(a | b)  # Union: {1, 2, 3, 4, 5}
print(a & b)  # Intersection: {3}
print(a - b)  # Difference: {1, 2}
print(a ^ b)  # Symmetric Diff: {1, 2, 4, 5}

# Frozenset (Immutable)
immutable_set = frozenset([1, 2, 3])`,
    order: 15
  },
  {
    title: "Dictionary & Dictionary Operations",
    explanation: "Dictionaries are mutable mappings of key-value pairs. Keys must be unique and hashable (immutable types like strings, numbers, or tuples). Dictionaries preserve insertion order (since Python 3.7). Useful dictionary methods include get() for safe key access, update() for merging dictionaries, keys(), values(), and items(). Dictionary comprehensions allow fast dictionary creation.",
    codeSnippet: `# Safe dictionary access and manipulation
user = {"name": "Sai", "role": "Developer"}

# Using .get() avoids KeyError
email = user.get("email", "no-email@example.com")

# Merging dictionaries
user.update({"email": "sai@example.com", "status": "active"})

# Dictionary comprehension
squares = {x: x**2 for x in range(1, 5)}`,
    order: 16
  },
  {
    title: "Functions (Basic to Advanced)",
    explanation: "Functions are modular blocks of executable code defined using the 'def' keyword. Python functions support positional arguments, keyword arguments, default parameter values, variable positional arguments (*args), and variable keyword arguments (**kwargs). Python functions are 'first-class citizens', meaning they can be passed as arguments, returned from other functions, and assigned to variables.",
    codeSnippet: `# *args and **kwargs parameter unpacking
def complex_function(*args, **kwargs):
    print(f"Positional args: {args}")  # Tuple
    print(f"Keyword args: {kwargs}")    # Dict

complex_function(1, 2, name="Sai", role="Dev")

# First-class function assignment
def greet(name):
    return f"Hello, {name}!"

func_reference = greet`,
    order: 17
  },
  {
    title: "Built-in Functions & Scopes",
    explanation: "Python has several built-in functions (such as zip, map, filter, reduced) that support functional programming. Scopes in Python follow the LEGB rule (Local, Enclosing, Global, Built-in). To modify variables in global or outer enclosing scopes inside nested functions, Python provides the 'global' and 'nonlocal' keywords.",
    codeSnippet: `# LEGB Scope modification
count = 0  # Global variable

def outer():
    x = "enclosing"
    def inner():
        nonlocal x   # Accesses enclosing scope
        x = "modified enclosing"
        
        global count # Accesses global variable
        count += 1
    inner()
    print(x)  # "modified enclosing"

outer()`,
    order: 18
  },
  {
    title: "Comprehensions & Iterators",
    explanation: "Comprehensions provide a concise way to create lists, sets, and dictionaries. An iterator is an object representing a stream of data that implements the iterator protocol (defining `__iter__()` and `__next__()` methods). Every iterator is an iterable, but not every iterable is an iterator.",
    codeSnippet: `# Comprehensions
squares_list = [x**2 for x in range(5)]
squares_set = {x**2 for x in range(5)}
squares_dict = {x: x**2 for x in range(5)}

# Custom Iterator Class
class CounterIterator:
    def __init__(self, limit):
        self.limit = limit
        self.val = 0
    def __iter__(self):
        return self
    def __next__(self):
        if self.val >= self.limit:
            raise StopIteration
        self.val += 1
        return self.val`,
    order: 19
  },
  {
    title: "Modules, Imports & pip",
    explanation: "Modules are single Python files (.py) containing code. Packages are directories containing modules and a `__init__.py` file. Python uses the `import` statement to load external modules. The `if __name__ == '__main__':` boilerplate protects code from executing when imported. `pip` is Python's package installer used to install third-party packages from PyPI.",
    codeSnippet: `# Importing built-in modules
import math
from datetime import datetime

# Execution Guard in scripts
def main():
    print("This runs only when executing the script directly.")

if __name__ == "__main__":
    main()`,
    order: 20
  },
  {
    title: "Error & File Handling",
    explanation: "Exception handling allows programs to recover from runtime errors gracefully using 'try', 'except', 'else', and 'finally' blocks. File operations should be handled using the 'with' statement (Context Manager), which guarantees that files are closed automatically upon block exit, even if exceptions are raised.",
    codeSnippet: `# Safe File Reading with Context Manager
try:
    with open("example.txt", "r") as file:
        content = file.read()
except FileNotFoundError:
    print("File not found.")
except Exception as e:
    print(f"An error occurred: {e}")
finally:
    print("Cleanup actions here.")`,
    order: 21
  },
  {
    title: "JSON Processing",
    explanation: "JSON (JavaScript Object Notation) is a popular language-independent format for data interchange. Python's built-in `json` module provides methods to convert Python objects to JSON strings (dumps/dump) and parse JSON strings back into Python dictionaries/lists (loads/load).",
    codeSnippet: `import json

# Python Dict to JSON String (serialization)
user = {"name": "Sai", "is_developer": True}
json_string = json.dumps(user)

# JSON String back to Python Dict (deserialization)
parsed_dict = json.loads(json_string)
print(parsed_dict["name"])  # Sai`,
    order: 22
  },
  {
    title: "OOP Methods",
    explanation: "Classes in Python contain three main method types: Instance methods (operate on the instance, receive `self`), Class methods (operate on the class level, receive `cls`, decorated with `@classmethod`), and Static methods (act as regular functions, receive no implicit class/instance args, decorated with `@staticmethod`).",
    codeSnippet: `class Employee:
    company = "TechCorp"
    
    def __init__(self, name):
        self.name = name
        
    # Instance Method
    def get_details(self):
        return f"{self.name} works at {self.company}"
        
    # Class Method
    @classmethod
    def change_company(cls, new_name):
        cls.company = new_name
        
    # Static Method
    @staticmethod
    def is_work_day(day):
        return day not in ["Saturday", "Sunday"]`,
    order: 23
  },
  {
    title: "Lambdas, Walrus & Enums",
    explanation: "Python supports several advanced syntax elements: Lambdas (anonymous, single-expression functions), the Walrus Operator (assignment expression `:=` introduced in Python 3.8 to assign values to variables inside expressions), and Enums (symbolic name constants, defined using the `enum` module).",
    codeSnippet: `from enum import Enum

# Lambda function
add = lambda x, y: x + y

# Walrus Operator
if (n := len("Python")) > 5:
    print(f"String length is {n}")

# Enum Class
class Status(Enum):
    PENDING = 1
    ACTIVE = 2
    CLOSED = 3`,
    order: 24
  },
  {
    title: "LRU Cache & Wraps",
    explanation: "Python's `functools` module contains useful utilities for working with callable functions: `@lru_cache` provides Least Recently Used caching capabilities (memoization) to optimize slow, recursive, or repetitive function calls. `functools.wraps` is a decorator helper applied to custom wrappers to preserve original function names, docstrings, and metadata.",
    codeSnippet: `from functools import lru_cache, wraps

# lru_cache memoizes calculations
@lru_cache(maxsize=128)
def fibonacci(n):
    if n < 2: return n
    return fibonacci(n-1) + fibonacci(n-2)

# wraps preserves metadata
def my_decorator(f):
    @wraps(f)
    def wrapper(*args, **kwargs):
        return f(*args, **kwargs)
    return wrapper`,
    order: 25
  },
  {
    title: "Asynchronous Programming",
    explanation: "Asynchronous programming handles concurrent execution of I/O-bound tasks in a single thread using an event loop. Defined using the `async` and `await` keywords (introduced in Python 3.5), it allows functions to yield control back to the event loop while waiting for external resources (like database requests or network responses).",
    codeSnippet: `import asyncio

async def fetch_data(task_id, delay):
    print(f"Task {task_id} started...")
    await asyncio.sleep(delay)  # Yields control
    print(f"Task {task_id} completed!")
    return f"Result {task_id}"

async def main():
    # Run tasks concurrently
    results = await asyncio.gather(
        fetch_data(1, 2),
        fetch_data(2, 1)
    )
    print(results)

# Starting the event loop
asyncio.run(main())`,
    order: 26
  }
];

async function seedDatabase() {
  try {
    console.log('Connecting to database...');
    await mongoose.connect(MONGODB_URI);
    console.log(`Connected to database at ${MONGODB_URI}`);

    console.log('Clearing existing Questions...');
    await Question.deleteMany({});

    console.log('Clearing existing LearningTopics...');
    await LearningTopic.deleteMany({});

    console.log('Seeding Questions...');
    await Question.insertMany(questions);
    console.log(`${questions.length} questions successfully seeded!`);

    console.log('Seeding LearningTopics...');
    await LearningTopic.insertMany(learningTopics);
    console.log(`${learningTopics.length} learning topics successfully seeded!`);

    console.log('Database seeding process completed successfully!');
  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    console.log('Closing database connection...');
    await mongoose.connection.close();
    console.log('Database connection closed.');
    process.exit(0);
  }
}

seedDatabase();
