/* Zero-to-Hero Foundations: original teaching in plain language, progressively introducing the notation. Stable IDs, mathematical references and models are retained. */
window.SFS_CHAPTERS.push(
{
 "id": "math:sets-notation",
 "section": "Maths",
 "topic": "Foundations",
 "title": "Number systems, sets and mathematical notation",
 "aliases": [
  "natural numbers",
  "integers",
  "rational numbers",
  "real numbers",
  "intervals",
  "set notation",
  "logic",
  "inequalities",
  "absolute value"
 ],
 "description": "Start with counting and everyday measurements. Learn what different types of numbers represent, which values are allowed in a problem, and how to read the symbols used throughout mathematics.",
 "prerequisites": [],
 "related": [
  "eng:units",
  "eng:probability-statistics",
  "math:algebra",
  "math:functions",
  "math:equation-solving"
 ],
 "terms": [
  [
   "Natural numbers",
   "Counting numbers: 0, 1, 2, 3, and so on in this course; some authors begin at 1."
  ],
  [
   "Integers",
   "Whole numbers including negative whole numbers, zero and positive whole numbers, such as −3, 0 and 7."
  ],
  [
   "Rational number",
   "A number equal to a fraction of two integers with nonzero denominator, such as 2/3 or −3/1."
  ],
  [
   "Irrational number",
   "A real number not expressible as a ratio of integers, such as √2 or π."
  ],
  [
   "Real numbers",
   "The numbers on the continuous number line, including rational and irrational numbers (ℝ)."
  ],
  [
   "Complex number",
   "A number a+ib with real a,b and i²=−1; includes real numbers as the case b=0."
  ],
  [
   "Set",
   "A collection of distinct objects; membership is written x∈A."
  ],
  [
   "Subset",
   "A set whose every member belongs to another set."
  ],
  [
   "Union",
   "Members belonging to at least one of the specified sets."
  ],
  [
   "Intersection",
   "Members belonging to all of the specified sets."
  ],
  [
   "Complement",
   "Members of an agreed universal set not in the specified set."
  ],
  [
   "Empty set",
   "The set containing no members, denoted ∅."
  ],
  [
   "Interval",
   "A connected portion of the real number line, possibly including its endpoints."
  ],
  [
   "Absolute value",
   "Distance of a real number from zero, always nonnegative."
  ],
  [
   "Implication",
   "P⇒Q means whenever statement P is true, Q is true."
  ],
  [
   "Equivalence",
   "P⇔Q means P implies Q and Q implies P."
  ],
  [
   "Inequality",
   "A comparison of ordered quantities, such as x≥0."
  ],
  [
   "Quantifier",
   "A symbol expressing how many objects satisfy a statement: ∀ means for every; ∃ means there exists."
  ],
  [
   "Ratio",
   "A comparison of two quantities by division, such as 20:30 = 2:3."
  ],
  [
   "Fraction",
   "A number written as division of a numerator by a nonzero denominator, such as 2/3."
  ],
  [
   "Admissible value",
   "A value that is allowed by the mathematical or physical restrictions of a problem."
  ],
  [
   "Variable",
   "A letter or symbol representing a value that may change or is unknown."
  ],
  [
   "Constant",
   "A value held fixed within a problem."
  ],
  [
   "Parameter",
   "A quantity treated as fixed for one model but adjustable when comparing models."
  ],
  [
   "Expression",
   "A combination of numbers, symbols and operations that represents a quantity."
  ],
  [
   "Equation",
   "A statement that two expressions have the same value."
  ],
  [
   "Identity",
   "An equality true for every allowed input."
  ],
  [
   "Subscript",
   "A small lower label on a symbol, for instance x₁ for the first measurement."
  ],
  [
   "Substitution",
   "Replacing a symbol by a specified number or expression."
  ],
  [
   "Displacement",
   "Change of position relative to a reference, including direction."
  ],
  [
   "Imaginary unit",
   "The symbol i, defined by i²=−1."
  ],
  [
   "Endpoint",
   "The value at an end of an interval."
  ],
  [
   "Even integer",
   "An integer divisible by two with no remainder."
  ]
 ],
 "equations": [
  [
   "Number system inclusion",
   "ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ ⊂ ℂ",
   "⊂: proper subset; ℚ: rationals, ℂ: complex numbers.",
   "A larger number system permits a wider class of operations and solutions."
  ],
  [
   "Union and intersection",
   "A ∪ B = {x : x∈A or x∈B}; A ∩ B = {x : x∈A and x∈B}",
   "A,B sets; or is inclusive.",
   "Combine admissible conditions or require both."
  ],
  [
   "Absolute value and interval",
   "|x−c| ≤ r ⇔ c−r ≤ x ≤ c+r",
   "c: centre; r≥0: radius/distance on the real line.",
   "Expresses a symmetric band, for example a tolerance."
  ],
  [
   "Reversing an inequality",
   "a<b ⇒ ka>kb  (k<0)",
   "Ordered real numbers a,b,k.",
   "Multiplying by a negative reflects the order on the number line."
  ]
 ],
 "sections": [
  [
   "Why we need different kinds of numbers",
   [
    "Imagine counting the bolts in a box. You might find none, one, two or three bolts. The numbers 0, 1, 2, 3 and so on are called the natural numbers, written ℕ. We include zero in this course; some books start counting at 1. These numbers are sufficient for counting complete objects, but not for describing every measurement.",
    "Now imagine moving a part left or right from a marked starting position. Agree that right is positive. Three millimetres to the right is +3 mm; three millimetres to the left is −3 mm. This change in position is displacement. We need a negative sign to show the direction, not to suggest that a length of material is negative. Integers, written ℤ, are all whole numbers: negative numbers such as −3, zero, and positive numbers such as 3. They have no fractional part.",
    "A half-metre length cannot be written as a whole number of metres. A fraction represents division: the top number (numerator) is divided by the bottom number (denominator). A ratio compares two quantities, often by division. A gear with 20 teeth compared with a gear with 30 teeth has tooth-count ratio 20:30, or 20/30=2/3. A rational number is any number that can be expressed as one integer divided by another nonzero integer, written p/q. The letters p and q stand for those integers; q cannot equal zero because division by zero is undefined. Integers are also rational (3=3/1). Rational numbers include 0.5, −3/4 and repeating decimals such as 1/3=0.333…; the dots mean the digit continues forever. Their set is ℚ.",
    "Draw a square one metre wide and one metre high. Pythagoras' theorem says that the square of the longest side of a right triangle equals the sum of the squares of its other two sides. The diagonal of our square is the longest side of a right triangle of legs 1 and 1, so its squared length is 1²+1²=2. The diagonal has length √2 metres: √2 means the positive number that, multiplied by itself, gives 2. Its decimal starts 1.41421356… and never terminates or repeats in a fixed pattern. It cannot be expressed as an integer fraction: it is irrational. It is still a real number, just like a fraction. All the rational and irrational numbers form the real number line, denoted ℝ.",
    "Each new number system solves problems the smaller ones cannot. If x is an unknown, x+3=1 requires x=−2, so we need integers. 3x=1 requires one third, so we need rationals. x²=2 requires ±√2, so we need irrational real numbers. No real number multiplied by itself is negative. To solve x²=−1 we introduce the imaginary unit i, defined by i²=−1. Numbers such as 2+3i are complex numbers (ℂ); they are represented on a two-dimensional plane. You will study them carefully later. This is why the types of numbers are nested, not competing categories.",
    "A display rounded to 1.414 does not prove the measured quantity is rational: the exact mathematical number 1.414 is rational, but a rounded reading may represent an irrational value. Always distinguish an exact number from an approximation."
   ]
  ],
  [
   "Reading symbols, equations and mathematical statements",
   [
    "Mathematics uses letters to stand for quantities we do not yet know, or quantities whose values can change. In x+3=7, x is a variable and 3 is a fixed number (a constant). We read this as “a number plus three equals seven”; the answer is x=4. A parameter is a quantity we hold fixed while comparing or changing a model, such as a fixed price per bolt. Change that price and we obtain a different model.",
    "An expression is a calculation written down, such as x²+3. The small raised 2 is an exponent or power: x² means x multiplied by x. An equation states that two expressions are equal, such as x²+3=7. We can ask which values make it true. A subscript is a small lower label: x₁ and x₂ might label the first and second measurements. It is not multiplication by 1 or 2.",
    "Read the signs as words. = means exactly equal; ≈ means approximately equal; ≠ means not equal. An inequality compares sizes: < means less than, > greater than, ≤ less than or equal to, ≥ greater than or equal to. For example, x≥0 means that x may be zero or positive. The values satisfying the rules of a problem are called admissible values, meaning allowed values. A real length cannot be negative; division by x requires x≠0. These are restrictions on admissible inputs.",
    "An identity is an equality that is true for every allowed value of its variables. The identity (x+1)²=x²+2x+1 is true whichever real number we choose for x. The equation (x+1)²=4 is different: only particular values work (x=1 and x=−3; you can check both by substitution). To substitute means to replace a letter by its numerical value.",
    "An implication is a one-way logical instruction: x=−3 ⇒ x²=9 reads “if x equals negative three, then x squared equals nine”. It cannot be read backwards without additional information: +3 also squares to 9. Equivalence works in both directions (⇔): over the real numbers, x²=9 ⇔ x=3 or x=−3. A rearrangement should normally preserve all solutions; squaring may introduce extra answers, so check candidates in the original equation.",
    "A quantifier tells us how widely a statement applies. ∀ means “for every”, ∃ means “there exists at least one” and ∈ means “belongs to”. Thus ∀x∈ℝ, x²≥0 says that the square of every real number is at least zero. ∃x∈ℝ with x²=9 means that at least one real number squares to nine. You do not need to memorise these symbols immediately; learn to read the words first."
   ]
  ],
  [
   "Sets, overlapping groups and intervals",
   [
    "A set is simply a collection of distinct objects. For example, A={2,4,6} is a set containing the three numbers 2, 4 and 6. The braces mean “these are the members”. Writing 2∈A means 2 belongs to A. Reordering the values or writing 2 twice does not create new members. A rule can also describe a set, such as {x∈ℤ : x is even}, read “all integers x such that x is even”. An even integer is divisible by 2 with no remainder.",
    "Suppose A={1,2,3} and B={3,4,5}. Their union A∪B is everything in either set: {1,2,3,4,5}. Their intersection A∩B is everything in both: {3}. A subset contains only members from another set, e.g. {1,2} is a subset of A. A∖B means remove members of B from A, leaving {1,2}. A complement means all members of a specified larger universe that are outside a set. The empty set ∅ contains nothing; {0} contains the number zero, so it is not empty.",
    "An interval is a continuous portion of the real number line. For example, [2,5] includes every real number from 2 up to 5, including both ends. Square brackets include an endpoint; round brackets exclude it. Thus (2,5] excludes exactly 2 but includes 5. The symbol ∞ means unbounded, not a number that we can reach: (−∞,3] is every real number at or below 3.",
    "The absolute value |x| is the distance between x and zero on a number line. Distance is nonnegative: |−4|=4 and |4|=4. Similarly |x−5| is the distance between x and 5. Writing 3≤x≤7 means x is at least 3 and at most 7. Notice that multiplying both sides of an inequality by a negative reverses its direction: 2<3 but −2>−3. Squaring signed values does not preserve order (−3<2 but 9>4)."
   ]
  ],
  [
   "Worked example — combining restrictions",
   [
    "Suppose a model works for every value from 0 to 10, while the measuring instrument only gives reliable readings from 4 to 12. We require both conditions, not just one. The common range is [4,10], which is the intersection of the two intervals.",
    "Try a slightly more abstract example: |x−5|≤2 and x>4. The first condition says that x is at most two units away from 5. Two units to the left is 3; two to the right is 7. So the first allowed interval is [3,7].",
    "The second condition says x must be strictly larger than 4. On the number line, discard 3 through 4, including 4 itself. What remains is (4,7]. Check the ends: 4 has distance 1 from 5, but fails x>4; 7 has distance 2 and satisfies both rules.",
    "This kind of restriction also occurs in measurements. A part specified as 50±0.2 mm with a hard tolerance has a permitted length from 49.8 to 50.2 mm, including both ends. The ± symbol means plus or minus. If ± reports measurement uncertainty rather than a hard limit, do not interpret it as a guaranteed bound; the Measurement lesson explains the distinction."
   ]
  ],
  [
   "Why this matters later",
   [
    "The number system tells us what kind of answer makes sense. A set tells us which answers are allowed. A function, which you will study shortly, is a rule that uses an input to produce an output, and needs a set of permitted inputs called its domain. Probability uses a set of possible outcomes; vector spaces use collections of vectors; quantum mechanics uses sets of states. These ideas all build on the simple idea of belonging to a group.",
    "A calculated answer is useful only if it meets the original conditions. For instance, a mathematical solution of −2 m cannot represent the length of a manufactured part, although it may represent a signed change in position. Later, admissible displacements and boundary conditions determine what a structural model is allowed to do.",
    "Before solving any problem, ask: what does the symbol represent? What values can it take? What does the statement require? After solving, test whether your answer is allowed. These habits matter more than memorising unfamiliar notation."
   ]
  ]
 ],
 "exercise": [
  "A box contains 0 bolts, a displacement is −5 mm and a length is 3/4 m. Which are integers?",
  "0 and −5 are integers; 3/4 is not an integer but is rational. All three can be represented by real numbers."
 ],
 "exercises": [
  [
   "Which of −7, 0.125 and √3 are rational?",
   "−7=−7/1 and 0.125=1/8 are rational; √3 is irrational."
  ],
  [
   "Solve |x+1|≤3 with x<0.",
   "Distance from −1 is at most 3, giving [−4,2]. Keep only negative numbers: [−4,0)."
  ]
 ],
 "demo": "sets",
 "learningApproach": "zero-to-hero"
},
{
 "id": "math:algebra",
 "section": "Maths",
 "topic": "Foundations",
 "title": "Algebra, powers, fractions and rearranging formulae",
 "aliases": [
  "factorisation",
  "indices",
  "roots",
  "surds",
  "cancelling fractions",
  "scientific notation",
  "polynomial algebra",
  "formula manipulation"
 ],
 "description": "Learn how letters represent quantities, why brackets and fractions behave as they do, and how to rearrange an equation without changing its meaning.",
 "prerequisites": [
  "math:sets-notation"
 ],
 "related": [
  "eng:units",
  "eng:circuits",
  "eng:stress-strain",
  "eng:ideal-gas",
  "math:equation-solving",
  "math:functions",
  "math:exponentials"
 ],
 "terms": [
  [
   "Coefficient",
   "A constant multiplier of a variable or term."
  ],
  [
   "Term",
   "An additive part of an expression."
  ],
  [
   "Factor",
   "A multiplicative part of a product."
  ],
  [
   "Distributive law",
   "Multiplication distributes over addition: a(b+c)=ab+ac."
  ],
  [
   "Factorisation",
   "Writing an expression as a product of simpler expressions."
  ],
  [
   "Exponent",
   "A number specifying a power."
  ],
  [
   "Principal square root",
   "The nonnegative real root √a of a≥0."
  ],
  [
   "Surd",
   "An irrational root left in exact radical form."
  ],
  [
   "Numerator",
   "The quantity above the fraction bar."
  ],
  [
   "Denominator",
   "The nonzero quantity beneath the fraction bar."
  ],
  [
   "Reciprocal",
   "Multiplicative inverse 1/x, defined for x≠0."
  ],
  [
   "Scientific notation",
   "Writing a nonzero number as a×10ⁿ with 1≤|a|<10 and integer n."
  ],
  [
   "Dimensional consistency",
   "Equality of physical dimensions across terms being added or equated."
  ],
  [
   "Algebra",
   "Using letters and symbols to express numerical relationships and operations."
  ],
  [
   "Commutativity",
   "Changing the order of an operation without changing its result, as in 2+3=3+2."
  ],
  [
   "Associativity",
   "Changing the grouping of repeated operations without changing their result."
  ],
  [
   "Base",
   "The number being raised to a power."
  ],
  [
   "Common denominator",
   "A shared denominator used to express fractions with equal-sized parts."
  ],
  [
   "Rearrangement",
   "Applying operations to both sides of an equation to isolate a desired quantity."
  ],
  [
   "Power",
   "Repeated multiplication for positive whole-number exponents; more general exponents extend that idea."
  ]
 ],
 "equations": [
  [
   "Distributive law",
   "a(b+c) = ab+ac",
   "a,b,c real numbers.",
   "Expansion and factorisation are opposite operations."
  ],
  [
   "Difference of two squares",
   "a²−b² = (a−b)(a+b)",
   "a,b real.",
   "Useful for finding roots and cancelling factors."
  ],
  [
   "Square of a sum",
   "(a+b)² = a²+2ab+b²",
   "a,b real.",
   "The mixed term is present because two products ab occur."
  ],
  [
   "Product and quotient of powers",
   "aᵐaⁿ = aᵐ⁺ⁿ; aᵐ/aⁿ = aᵐ⁻ⁿ",
   "a>0 for arbitrary real m,n; a≠0 for integer negative powers.",
   "Exponents count multiplication or define equivalent scaling."
  ],
  [
   "Power of a power",
   "(aᵐ)ⁿ = aᵐⁿ",
   "a>0 for arbitrary real m,n.",
   "Successive power operations multiply exponents."
  ],
  [
   "Rational powers",
   "a^(p/q) = (qth root of a)ᵖ",
   "a>0, integers p,q with q>0.",
   "Negative and zero bases require separate domain checks."
  ],
  [
   "Adding fractions",
   "a/b + c/d = (ad+bc)/(bd)",
   "b,d≠0.",
   "Convert to a common denominator before adding."
  ],
  [
   "Dividing fractions",
   "(a/b)/(c/d) = ad/(bc)",
   "b,c,d≠0.",
   "Division multiplies by a reciprocal."
  ],
  [
   "Ohm’s law rearranged",
   "I = V/R",
   "I in A; V in V; R in Ω, R≠0.",
   "For an ideal ohmic element with specified resistance."
  ]
 ],
 "sections": [
  [
   "What algebra is and how to read an expression",
   [
    "Suppose a shop charges £5 for each part plus £10 delivery. If we buy one part we pay £15; if we buy two we pay £20. Instead of writing a new calculation every time, let x represent the number of parts. The total cost is 5x+10 pounds. Notice that writing 5x means 5 multiplied by x. This use of letters to express a relationship is algebra.",
    "A term is one part separated by addition or subtraction (5x and 10); a coefficient is the number multiplying a variable (5 in 5x); a factor is one of the things multiplied together (5 and x). We can change the order of addition or multiplication (2+3=3+2 and 2×3=3×2). This is called commutativity. We can also group additions or multiplications differently without changing the answer (associativity). Subtraction and division do not generally have these properties. Matrix multiplication, later in Maths, generally depends on order.",
    "Brackets group a calculation to be performed together. Use brackets first, then powers, then multiplication and division with equal priority from left to right, then addition and subtraction. So 2+3×4 is 14, whereas (2+3)×4 is 20. −3² means the negative of 3 squared (−9); (−3)² means (−3)×(−3)=9. A bar across an entire fraction does the job of brackets.",
    "Multiplying a bracket by 5 multiplies every term inside it: 5(x+2)=5x+10. This is the distributive law. Working backwards, 5x+10=5(x+2), is factorisation (writing a sum as a product). Expanding two brackets means multiplying each term in the first by each in the second. For (x+3)(x−2), the products are x², −2x, 3x and −6, which combine as x²+x−6. Both forms describe the same value; the product form helps find when the expression is zero."
   ]
  ],
  [
   "Powers, roots and very large or small numbers",
   [
    "A power gives a short way to write repeated multiplication. In 2³ the base is 2 and the exponent is 3, so the instruction is 2×2×2=8. Multiplying 2³ by 2² means multiplying five twos, giving 2⁵=32. With the same nonzero base, dividing cancels repeated factors: 2³/2³=1, hence 2⁰=1. A negative exponent means a reciprocal, not a negative number: 2⁻²=1/2²=1/4.",
    "A root undoes a power. A square of side 3 has area 9 because 3×3=9. Its side is √9=3, the principal (nonnegative) square root. The question “which real numbers square to 9?” has two answers, +3 and −3. This is why √(x²)=|x| rather than always x. A cube root undoes cubing: the cube root of −8 is −2. Fractional powers describe roots, e.g. 16^(1/2)=4 and 8^(1/3)=2; positive bases avoid complications when using arbitrary real exponents.",
    "An exact irrational root left as a root is called a surd. For example, √12=√(4×3)=2√3. To remove a root from the denominator 1/(√3+1), multiply top and bottom by √3−1; the denominator becomes 3−1=2, so the result is (√3−1)/2. Multiplying top and bottom by the same nonzero number preserves the fraction.",
    "Scientific notation writes a nonzero value as a number whose magnitude is at least 1 and less than 10, multiplied by a power of ten. 4.5×10⁻⁶ metres is 0.0000045 metres, or 4.5 micrometres. When converting areas, square the unit conversion: 1 mm is 0.001 m, so 1 mm² is 0.001×0.001 m²=0.000001 m². The exponent applies to the unit as well."
   ]
  ],
  [
   "Fractions show parts of the same whole",
   [
    "In 1/3, the denominator 3 tells us that a whole is split into three equal pieces; the numerator 1 tells us how many pieces we take. In 1/4 the whole is split into four. We cannot add one third and one quarter by adding the top and bottom numbers, because the pieces are different sizes.",
    "Split each whole into twelve equal parts. One third becomes 4/12 and one quarter becomes 3/12, so 1/3+1/4=7/12. A common denominator is the number of equal pieces used for both fractions. In general a/b+c/d=(ad+bc)/(bd), provided b and d are nonzero. A least common multiple can give a smaller common denominator.",
    "Multiplying fractions means taking a fraction of a fraction: half of one third is one sixth, since (1/2)×(1/3)=1/6. Dividing by 1/3 asks how many thirds fit into a quantity. Three thirds fit into one, so dividing by a nonzero fraction is multiplying by its reciprocal (turning it upside down).",
    "Cancellation removes common factors, not arbitrary terms. (3x+6)/3 becomes 3(x+2)/3=x+2; the entire numerator is a multiple of 3. But (x+2)/x is 1+2/x, not 2, with x≠0. Likewise (x²−4)/(x−2) becomes x+2 only for x≠2. When x=2 the original denominator is zero; simplifying does not repair that missing input."
   ]
  ],
  [
   "Rearranging an equation is keeping a balance",
   [
    "An equation states that the value on one side of the equals sign matches the value on the other. Imagine a balanced set of scales: adding or removing the same quantity from both sides preserves the balance. For x+3=7, subtract 3 on both sides, leaving x=4. We did not move a 3 by magic: we undid addition on both sides.",
    "Suppose 4x=12. Division by 4 undoes multiplication by 4, so x=3. Adding a value or multiplying by a nonzero number is reversible and preserves equivalence. Multiplying by zero is not reversible; squaring can introduce extra solutions. Check that a candidate answer satisfies the original problem and all allowed values.",
    "For an ideal resistor, voltage V equals current I multiplied by resistance R: V=IR. We want current on its own. Divide both sides by R (which must not be zero): I=V/R. With V=12 volts and R=4 ohms, I=3 amperes. This is a numerical illustration of a model, not an instruction to connect electrical equipment.",
    "The kinetic energy formula E=mv²/2 tells us the energy of a moving object of mass m and speed v. If mass is positive, multiply by 2/m, giving v²=2E/m. Take the positive square root for speed, v=√(2E/m), because speed is a magnitude and cannot be negative. A signed velocity component could have either sign."
   ]
  ],
  [
   "Reading a formula as a relationship",
   [
    "Instead of putting numbers into a formula immediately, rearrange it to see what changes what. For the ideal gas relationship pV=nRT, p is pressure, V is volume, n is the amount of gas, R is a gas constant and T is absolute temperature. Solving for p gives p=nRT/V. Holding n, R and T fixed, doubling the volume halves the pressure. Holding n, R and V fixed, doubling the absolute temperature doubles the pressure. The physical assumptions will be explained in Physics.",
    "The units of an equation must agree. For example, energy divided by mass has units of squared speed, so the square root of E/m has speed units. Adding a length to a time is meaningless even if our calculator will add the numbers. This is dimensional consistency, which Engineering Units explains further.",
    "Remember that a simplified formula inherits the restrictions of the original. Algebra can show how a relationship works, but it cannot make an invalid physical assumption valid."
   ]
  ]
 ],
 "exercise": [
  "Calculate 2+3×4, then (2+3)×4. Why are they different?",
  "14 and 20; brackets change which operations are done first."
 ],
 "exercises": [
  [
   "Add 1/3 and 1/4, then simplify (x²−9)/(x−3).",
   "7/12. The expression equals x+3 provided x≠3, since the original denominator cannot be zero."
  ],
  [
   "Rearrange F=k(x−x₀) for x, assuming k≠0.",
   "Divide by k, then add x₀: x=x₀+F/k."
  ]
 ],
 "demo": "fractions",
 "learningApproach": "zero-to-hero"
},
{
 "id": "math:functions",
 "section": "Maths",
 "topic": "Foundations",
 "title": "Functions, domains, composition and inverses",
 "aliases": [
  "domain",
  "range",
  "codomain",
  "piecewise function",
  "odd function",
  "even function",
  "rational function",
  "partial fractions",
  "polynomial"
 ],
 "description": "Think of a function as a rule that takes an input and produces an output. Read graphs, understand allowed inputs, combine rules and decide when they can be reversed.",
 "prerequisites": [
  "math:sets-notation",
  "math:algebra"
 ],
 "related": [
  "eng:measurement",
  "eng:calculus",
  "eng:stress-strain-curve",
  "eng:matrix-transform",
  "eng:numerical-integration",
  "math:equation-solving",
  "math:exponentials"
 ],
 "terms": [
  [
   "Function",
   "A rule assigning exactly one output to each input in its domain."
  ],
  [
   "Domain",
   "Set of permitted inputs of a function."
  ],
  [
   "Codomain",
   "Specified set containing all allowable outputs."
  ],
  [
   "Range",
   "Set of outputs actually attained by a function."
  ],
  [
   "Piecewise function",
   "A function whose rule changes between subsets of its domain."
  ],
  [
   "Even function",
   "A function on a symmetric domain satisfying f(−x)=f(x)."
  ],
  [
   "Odd function",
   "A function on a symmetric domain satisfying f(−x)=−f(x)."
  ],
  [
   "Composition",
   "Applying one function to the output of another."
  ],
  [
   "Injective function",
   "A function for which distinct inputs always give distinct outputs."
  ],
  [
   "Surjective function",
   "A function whose range equals its codomain."
  ],
  [
   "Bijective function",
   "A function both injective and surjective; it has an inverse on its codomain."
  ],
  [
   "Inverse function",
   "A function undoing another function on the domain and range where it is invertible."
  ],
  [
   "Polynomial",
   "A finite sum of constant coefficients times nonnegative integer powers of the variable."
  ],
  [
   "Rational function",
   "A quotient of polynomials whose denominator is nonzero."
  ],
  [
   "Partial fractions",
   "Decomposing a rational expression into a polynomial part if needed and simpler fractions."
  ],
  [
   "Asymptote",
   "A line or curve approached in an appropriate limit."
  ],
  [
   "Vertex",
   "The turning point of a parabola."
  ],
  [
   "Input",
   "A value supplied to a rule or function."
  ],
  [
   "Output",
   "The value returned by a rule for an input."
  ],
  [
   "Graph",
   "A visual plot of pairs of quantities, such as input and output."
  ],
  [
   "Slope",
   "Change in the vertical coordinate divided by change in the horizontal coordinate for a straight line."
  ],
  [
   "Intercept",
   "A point at which a graph crosses an axis."
  ],
  [
   "Continuity",
   "The property that outputs approach the function value as inputs approach a given point."
  ],
  [
   "Calibration",
   "Comparison with reference values to establish how a measurement output relates to its input."
  ]
 ],
 "equations": [
  [
   "Function composition",
   "(f ∘ g)(x) = f(g(x))",
   "f,g functions; g(x) must lie in domain of f.",
   "The order of operations matters."
  ],
  [
   "Inverse function identities",
   "f⁻¹(f(x))=x; f(f⁻¹(y))=y",
   "x in original domain, y in range; f one-to-one there.",
   "Input and output roles swap."
  ],
  [
   "Even and odd tests",
   "f(−x)=f(x) (even); f(−x)=−f(x) (odd)",
   "Domain symmetric under x↦−x.",
   "Symmetry simplifies graphs, integration and Fourier analysis."
  ],
  [
   "Straight-line model",
   "f(x)=mx+c",
   "m slope; c intercept.",
   "Equal increments in x produce equal increments in f."
  ],
  [
   "Quadratic completed square",
   "ax²+bx+c = a(x+b/(2a))² + c−b²/(4a)",
   "a≠0.",
   "Reveals vertex and range."
  ],
  [
   "Partial fractions (distinct linear factors)",
   "1/((x+1)(x+3)) = 1/(2(x+1)) − 1/(2(x+3))",
   "x≠−1,−3.",
   "Decomposes one rational function into terms easier to integrate."
  ]
 ],
 "sections": [
  [
   "A function is an input–output rule",
   [
    "Imagine a machine that doubles a number and adds one. Put in 3 and it returns 7; put in 4 and it returns 9. The rule can be written f(x)=2x+1, where x is the input and f(x), read “f of x”, is the output. The brackets here do not mean f multiplied by x. A function is a rule assigning exactly one output to each allowed input.",
    "The domain is the set of allowed inputs. The codomain is the set in which we say the outputs must live, and the range is the outputs actually produced. For f(x)=x² with all real numbers allowed as inputs and outputs specified to be real, the actual range is only nonnegative numbers. Write f:D→C to say f takes elements from domain D to codomain C.",
    "A graph is a picture of the relationship. On horizontal and vertical axes plot (x,f(x)): the first value tells us how far across, the second how far up. A vertical line through a particular input should meet the graph at most once; otherwise the input would have two outputs. A full circle is therefore not a single rule assigning y to x, though we can treat its upper and lower halves separately.",
    "A sensor may convert a measured temperature into a voltage. If one temperature produces one voltage under the model's assumptions, voltage can be represented as a function of temperature. A real sensor may be valid only over a specified range; the rule's domain is not automatically every possible number."
   ]
  ],
  [
   "Allowed inputs, gaps and different rules",
   [
    "The function f(x)=1/x divides 1 by its input. We can input 2 and get 0.5, or input −2 and get −0.5. But x=0 would require division by zero, so zero is excluded. Similarly √x is a real-valued function only for x≥0, and a real logarithm needs a positive input. The restrictions depend on what number system we are using.",
    "A piecewise function uses different rules for different groups of inputs. For example, charge £5 for delivery if an order is below £50, or £0 if it is £50 or more. The value at exactly £50 comes from the second rule. A graph may jump there. Continuity means that small input changes produce outputs close to the original output; discontinuity means that this property fails at a point.",
    "Algebra can hide an excluded input. For f(x)=(x²−4)/(x−2), divide out the common factor to get x+2, but only when x≠2. The graph follows the line y=x+2 with a missing point at (2,4). That missing point matters even though the surrounding line looks ordinary. A line that a curve approaches under a specified limiting process is called an asymptote; for 1/x the axes are asymptotes.",
    "Polynomials are finite sums of powers of x with nonnegative whole-number exponents and constant coefficients, e.g. 2x²+3x+1. Rational functions are one polynomial divided by another nonzero polynomial. Later, breaking a rational expression into simpler fractions (partial fractions) helps with integration."
   ]
  ],
  [
   "Combining functions and undoing a rule",
   [
    "Suppose the first machine doubles a number and the second adds 3. Let f(x)=2x and g(x)=x+3. Starting with 4, g gives 7 and f then gives 14. We write f(g(4))=14. This is composition: one output is fed into another function as its input. Reversing their order gives g(f(4))=11. Composition does not generally commute.",
    "An inverse function tries to undo a function. If f(x)=2x+1, subtract 1 and divide by 2 to recover x from an output y. We write f⁻¹(y)=(y−1)/2. The raised −1 means inverse function here, not the reciprocal 1/f.",
    "Not every rule can be reversed uniquely. Squaring 3 and −3 gives 9 in both cases. With all real inputs, the output 9 is insufficient to identify the input. Restrict x to nonnegative numbers and the ambiguity disappears; the inverse is the principal square root.",
    "A function is injective (one-to-one) if different inputs have different outputs, surjective (onto) if every value in the codomain is reached, and bijective if both properties hold. A bijection has an inverse from its codomain to its domain. These terms describe exactly why a reverse mapping is or is not possible."
   ]
  ],
  [
   "Families, graphs and symmetry",
   [
    "A family of functions shares a rule with adjustable quantities called parameters. For y=mx+c, m is the slope: how much y changes when x increases by one. c is the intercept: where the graph crosses the vertical axis (x=0). Change m from 1 to 2 and the line becomes steeper; change c from 0 to 2 and the line moves up.",
    "For y=ax²+bx+c with a≠0, the graph is a parabola (a curved U or upside-down U). Completing the square rewrites it in a form where the turning point, called the vertex, is easy to see. For y=(x−2)²+1, the lowest value is 1 at x=2, because a square is never negative.",
    "Symmetry can make calculations simpler. An even function has equal values at x and −x, such as x²: its graph mirrors across the vertical axis. An odd function reverses sign, such as x³: its graph is unchanged after turning it 180 degrees around the origin. These tests only make sense when both x and −x are allowed in the domain.",
    "A graph is not only an illustration. It reveals where a function increases, decreases, has gaps or turns. We will use these observations when studying rates of change and optimisation."
   ]
  ],
  [
   "Worked example — from a rule to a physical prediction",
   [
    "A hypothetical measuring instrument outputs V=0.2T+1 volts when its temperature T is between 0 and 50 degrees Celsius. The input is T and the output is V. At T=20, the prediction is 0.2×20+1=5 volts. The rule adds 1 volt at zero temperature and changes by 0.2 volts per degree.",
    "We can reverse the rule to estimate the temperature from the output: T=(V−1)/0.2. An observed 7 volts corresponds to (7−1)/0.2=30 degrees Celsius, within the stated domain. An observed 13 volts would algebraically give 60 degrees, but this is outside the calibration domain, so the rule has not been established as reliable there.",
    "The example illustrates a function, its inverse, and a restriction. In engineering we call a relationship established by comparison with reference values a calibration. For a real physical model, additional uncertainty and assumptions matter. The mathematics explains the mapping, while the application determines whether the prediction is trustworthy."
   ]
  ]
 ],
 "exercise": [
  "For f(x)=2x+1, find f(3) and f(0).",
  "f(3)=7 and f(0)=1. The input changes, but the rule stays the same."
 ],
 "exercises": [
  [
   "For f(x)=3x−4 and g(x)=x², find f(g(2)) and g(f(2)).",
   "f(4)=8; f(2)=2, then g(2)=4. Order matters."
  ],
  [
   "Does f(x)=x² on all real numbers have a single inverse?",
   "No, because f(3)=f(−3)=9. Restricting the domain to nonnegative reals permits the inverse √x."
  ]
 ],
 "demo": "composition",
 "learningApproach": "zero-to-hero"
},
{
 "id": "math:exponentials",
 "section": "Maths",
 "topic": "Foundations",
 "title": "Exponentials and logarithms",
 "aliases": [
  "exponential growth",
  "exponential decay",
  "natural logarithm",
  "logarithm laws",
  "half-life",
  "time constant",
  "decibels"
 ],
 "description": "Understand growth and decay when each change depends on the amount already present. Learn why logarithms reverse powers and how they reveal a physical timescale.",
 "prerequisites": [
  "math:algebra",
  "math:functions"
 ],
 "related": [
  "eng:lumped-capacitance",
  "eng:circuits",
  "eng:diffusion",
  "eng:differential-equations",
  "eng:frequency-response",
  "phys:energy-eigenstates",
  "math:equation-solving"
 ],
 "terms": [
  [
   "Exponential function",
   "A function in which the independent variable occurs in the exponent, such as aˣ for a>0."
  ],
  [
   "Natural exponential",
   "The exponential with base e≈2.71828."
  ],
  [
   "Logarithm",
   "The exponent to which a valid base must be raised to produce a positive argument."
  ],
  [
   "Natural logarithm",
   "Logarithm to base e, written ln."
  ],
  [
   "Exponential decay",
   "Behaviour whose rate of decrease is proportional to the current amount in the constant-rate model."
  ],
  [
   "Time constant",
   "For e^(−t/τ), the positive time τ after which the remaining fraction is 1/e."
  ],
  [
   "Half-life",
   "Time required for a decaying quantity to reduce to half its initial amount in an exponential model."
  ],
  [
   "Decibel",
   "A logarithmic representation of a ratio, commonly 10 log₁₀(P/P₀) for powers."
  ],
  [
   "Asymptotic behaviour",
   "Behaviour approached in a limit rather than necessarily attained."
  ],
  [
   "Percentage",
   "A fraction of one hundred, for example 10%=10/100=0.1."
  ],
  [
   "Proportional change",
   "A change whose size is a fixed fraction of the current quantity."
  ],
  [
   "Base of a logarithm",
   "The positive number, other than one, whose exponent a logarithm returns."
  ],
  [
   "Linearisation",
   "Transforming a relationship so that a plot in suitably chosen variables is straight."
  ],
  [
   "Dimensionless ratio",
   "A ratio of quantities with the same units, so those units cancel."
  ]
 ],
 "equations": [
  [
   "Logarithm definition",
   "logₐ(x)=y ⇔ aʸ=x",
   "a>0, a≠1; x>0.",
   "Exponential and logarithm are inverse operations."
  ],
  [
   "Logarithm product and quotient",
   "ln(xy)=ln x+ln y; ln(x/y)=ln x−ln y",
   "x,y>0.",
   "Products become sums, ratios become differences."
  ],
  [
   "Logarithm power",
   "ln(xᵖ)=p ln x",
   "x>0, p real.",
   "The exponent becomes a multiplier."
  ],
  [
   "Change of base",
   "logₐ x = ln x/ln a",
   "a>0, a≠1, x>0.",
   "Any valid base can be used to calculate the result."
  ],
  [
   "Exponential evolution",
   "Q(t)=Q₀e^(kt)",
   "Q₀ initial quantity; k constant with unit inverse time; t time.",
   "k>0 predicts growth; k<0 decay."
  ],
  [
   "Exponential relaxation",
   "Q(t)=Q∞+(Q₀−Q∞)e^(−t/τ)",
   "τ>0 time constant; Q∞ long-time value.",
   "Deviation from equilibrium decays exponentially."
  ],
  [
   "Half-life",
   "t½ = τ ln 2 = ln 2/λ",
   "λ=1/τ positive decay rate.",
   "Time to halve the remaining amount."
  ],
  [
   "Power ratio in decibels",
   "L = 10 log₁₀(P/P₀) dB",
   "Positive powers P,P₀ with the same units.",
   "A tenfold increase in power adds 10 dB."
  ]
 ],
 "sections": [
  [
   "When a quantity changes by a fixed proportion",
   [
    "Imagine starting with 100 cells in an idealised culture. If their number increases by 10% each hour, after one hour there are 110; after a second hour we add 10% of 110, not 10% of the original 100, giving 121. Percentage means parts per hundred, so 10% is 0.10. Each hour we multiply by 1.10. After n hours the rule is 100×1.10ⁿ.",
    "The exponent tells us how many times the multiplier is applied. If the multiplier is above 1, the quantity grows. If it lies between 0 and 1, the quantity decays: starting with 100 and retaining half each hour produces 100, 50, 25, 12.5. This is exponential change, distinguished from linear change in which we add an equal amount at each step.",
    "For continuous change we commonly use e, a special irrational number approximately 2.71828. Writing eˣ means the natural exponential function, where the variable x is in the exponent. It is special because its rate of change with respect to x equals its current value; the derivation belongs in calculus. The continuous model Q=Q₀e^(kt) means Q starts at Q₀ when time t=0. The parameter k sets the rate of growth (k>0) or decay (k<0). Its units are inverse time, so kt has no units."
   ]
  ],
  [
   "Logarithms ask which exponent was used",
   [
    "We know 2³=8. Now ask the reverse question: “What power of 2 gives 8?” The answer is 3. We write log₂8=3. The small lower 2 is the base; the 8 is the positive number we are taking the logarithm of. A logarithm returns an exponent. Thus log_b x=y means exactly the same thing as bʸ=x, for base b>0, b≠1 and x>0.",
    "For base ten, log₁₀1000=3 because 10³=1000. A natural logarithm ln uses base e, so ln(e²)=2 and e^(ln x)=x for x>0. There is no real logarithm of zero or a negative number because a positive base raised to a real power always gives a positive result.",
    "Powers multiply by adding exponents (2²×2³=2⁵). Therefore the logarithm of a product is the sum of the logarithms. Dividing subtracts logarithms, and raising a positive number to a power multiplies its logarithm by that power. The change-of-base rule lets us calculate logs using another valid base. Notice that log(a+b) is not generally log a+log b: multiplication, not addition, creates the logarithm sum rule."
   ]
  ],
  [
   "Worked example — cooling towards a surroundings temperature",
   [
    "Suppose a small object begins 60 °C warmer than its surrounding air. Under a simplified model, the temperature difference ΔT shrinks exponentially. The symbol Δ (delta) means a change or difference; here ΔT is object temperature minus surrounding temperature. Let its time constant τ (Greek tau) be 4 minutes.",
    "In the expression ΔT=60e^(−t/4), t is in minutes. At t=0, e⁰=1, so ΔT=60 °C. At t=4 minutes, e⁻¹≈0.368, leaving around 22.1 °C of difference. The time constant is the time after which the remaining difference is about 36.8% of the initial difference, not the time at which cooling finishes. The object does not instantly reach the surroundings.",
    "How long until only 10% remains? Divide by 60: 0.1=e^(−t/4). Take the natural logarithm to undo the exponential: ln(0.1)=−t/4. Multiplying by −4 gives t≈9.21 minutes. A half-life is the time for half of the initial difference to remain. For this model it is 4 ln 2≈2.77 minutes. The equations work for temperature differences under the stated idealisation; real cooling rates can change with conditions."
   ]
  ],
  [
   "Why logarithmic scales are useful",
   [
    "Exponential growth or decay is curved on ordinary axes. If Q=Q₀e^(kt), take logarithms of the positive ratio Q/Q₀, giving ln(Q/Q₀)=kt. Plotting that logarithm vertically against time horizontally gives a straight line with slope k. This operation is called linearisation: a curved relationship is transformed into a straight one so its parameter can be estimated. The ratio is dimensionless, meaning the units cancel.",
    "A logarithmic scale is useful when values cover a very large range. Equal steps on a base-ten log scale represent multiplication by 10 rather than adding a fixed quantity. For example, the scale positions of 1, 10, 100 and 1000 are equally spaced. The decibel uses a logarithm of a ratio: for power P compared with a positive reference P₀, the level is 10 log₁₀(P/P₀) dB. Doubling power increases this level by approximately 3.01 dB. Amplitude ratios require care about the relationship between amplitude and power.",
    "A logarithm does not remove model error. Taking a logarithm of noisy data alters the form of the errors, and zero or negative measurements cannot simply be logged. Use a physically appropriate model."
   ]
  ],
  [
   "Applications and limitations of exponential models",
   [
    "An ideal exponential decay approaches zero more and more closely but never reaches exactly zero at a finite time. This is called asymptotic behaviour. It describes the limiting form of the mathematical model, not a guarantee that a physical quantity can be measured indefinitely.",
    "Exponential behaviour appears in radioactive decay, ideal electrical discharge, vibration damping and cooling. In each example the change is proportional to the amount remaining, under specific assumptions. Linear change is different: it removes a fixed amount per unit time. A plot or repeated measurements can help distinguish the two.",
    "Before choosing an exponential model, ask what quantity is being measured, what reference it is approaching, and whether its rate parameter stays constant. The mathematical rule is general; the Physics and Engineering applications explain when it is justified."
   ]
  ]
 ],
 "exercise": [
  "Start at 100; increase by 10% twice. What is the result?",
  "100×1.1×1.1=121, not 120."
 ],
 "exercises": [
  [
   "Evaluate log₂8 and log₁₀1000.",
   "3 and 3, because 2³=8 and 10³=1000."
  ],
  [
   "For Q/Q₀=e^(−t/4), when is 10% left?",
   "Take ln on both sides: −t/4=ln(0.1), so t=4 ln 10≈9.21 time units."
  ]
 ],
 "demo": "decay",
 "learningApproach": "zero-to-hero"
},
{
 "id": "math:binomial",
 "section": "Maths",
 "topic": "Foundations",
 "title": "Summations, factorials and the binomial theorem",
 "aliases": [
  "sigma notation",
  "binomial expansion",
  "factorial",
  "Pascal triangle",
  "binomial coefficients",
  "small parameter approximation",
  "combinations"
 ],
 "description": "Learn to read summation notation as repeated addition, count arrangements with factorials, and develop the binomial expansion from small worked examples.",
 "prerequisites": [
  "math:algebra",
  "math:functions"
 ],
 "related": [
  "eng:probability-statistics",
  "eng:uncertainty",
  "eng:numerical",
  "eng:conditioning",
  "math:exponentials"
 ],
 "terms": [
  [
   "Summation notation",
   "A compact instruction to add terms by evaluating a rule for successive counter values."
  ],
  [
   "Dummy index",
   "A temporary counter inside a sum. Its name can be changed consistently without altering the sum."
  ],
  [
   "Factorial",
   "The product of all positive integers up to a given nonnegative integer, with 0!=1."
  ],
  [
   "Binomial",
   "An expression consisting of two terms added or subtracted, such as a+b."
  ],
  [
   "Binomial coefficient",
   "The number of ways to select k distinct items from n without regard to order, written C(n,k)."
  ],
  [
   "Pascal’s triangle",
   "Rows of binomial coefficients in which adjacent entries add to the entry between them in the next row."
  ],
  [
   "Truncation error",
   "Difference between an exact expression and an approximation obtained by retaining only finitely many of its terms."
  ],
  [
   "Small parameter",
   "A dimensionless quantity of magnitude sufficiently below one for an approximation to meet the required accuracy."
  ],
  [
   "Index",
   "A counter or label used to identify a term or measurement."
  ],
  [
   "Combination",
   "A selection of objects in which their order does not matter."
  ],
  [
   "Convergence",
   "The property of a sequence or accumulated sum approaching a definite value."
  ],
  [
   "Expansion",
   "Multiplying out brackets or expressing a quantity as a sum of terms."
  ]
 ],
 "equations": [
  [
   "Summation linearity",
   "Σ(a uₖ+b vₖ)=aΣuₖ+bΣvₖ",
   "Same finite index range; a,b constant with respect to k.",
   "Distribute addition and a constant multiplier across a sum."
  ],
  [
   "Factorial recurrence",
   "n!=n(n−1)!; 0!=1",
   "n positive integer.",
   "Counts ordered choices."
  ],
  [
   "Binomial coefficient",
   "C(n,k)=n!/[k!(n−k)!]",
   "Integers 0≤k≤n.",
   "Counts unordered selections of k positions."
  ],
  [
   "Binomial theorem",
   "(a+b)ⁿ = Σₖ₌₀ⁿ C(n,k)aⁿ⁻ᵏbᵏ",
   "n nonnegative integer; a,b commuting scalars.",
   "An exact finite expansion."
  ],
  [
   "Pascal recurrence",
   "C(n,k)=C(n−1,k−1)+C(n−1,k)",
   "0<k<n; boundary coefficients 1.",
   "Classify selections by whether a chosen item is included."
  ],
  [
   "First-order binomial approximation",
   "(1+x)ᵖ ≈ 1+px",
   "Real fixed p, |x| small enough, 1+x>0.",
   "Neglects terms of second and higher order; accuracy depends on p and x."
  ],
  [
   "Second-order binomial approximation",
   "(1+x)ᵖ ≈ 1+px+p(p−1)x²/2",
   "Real fixed p; expansion about x=0, |x| sufficiently small.",
   "The leading omitted term is ordinarily cubic."
  ]
 ],
 "sections": [
  [
   "Summation is a compact instruction to add",
   [
    "Suppose four bags contain 2 kg, 4 kg, 6 kg and 8 kg of material. Their total mass is 2+4+6+8=20 kg. If there are hundreds of bags, writing every number individually becomes cumbersome. Summation notation uses the capital Greek letter sigma, Σ, to say “add the following terms”.",
    "We can label the bags with numbers 1, 2, 3 and 4. Choose a letter k to stand for the current label. It is a counter, not an unknown we are solving for. If the bag mass is 2k kg, the value is 2 when k=1, 4 when k=2 and so on. The lower part of a summation gives the starting value of k, the upper part gives its last value, and the expression to its right is evaluated at each value. Read the annotated diagram, then list the terms and add.",
    "In the sum from k=1 to 4 of k², the instruction is: begin with k=1 and square it; advance to k=2 and square it; then 3, then 4. Add the four results: 1²+2²+3²+4²=1+4+9+16=30. We could call the counter j instead of k and get exactly the same answers, provided every k in the instruction changes to j. A dummy index is this temporary counter, whose name has no meaning outside the sum.",
    "What if the instruction to the right is just the number 3? The counter still runs through 1, 2, 3, 4, even though 3 does not depend on the counter. We write down 3 once for every counter value: 3+3+3+3=12. Thus adding a constant four times produces four times its value. Starting at k=0 and ending at k=4 would instead produce five terms, including zero.",
    "A finite sum has a last term. We can add two finite sums term by term when they have matching ranges, or factor a fixed multiplier outside, because the distributive law applies. An infinite sum (series) has no last term; we can only assign a finite sum if the totals of the first n terms approach a definite limit. This is convergence, studied later. Summations are used whenever many contributions need to be combined, from analysing repeated measurements to assembling a structural model."
   ]
  ],
  [
   "Factorials count possible arrangements",
   [
    "Imagine three different tools A, B and C placed in three slots. The first slot has three choices. Once one tool is placed, the second slot has two choices; the last slot has one. The multiplication 3×2×1=6 counts the possible orders. We call this the factorial of 3 and write 3!, read “three factorial”. In general n! means multiplying the positive integers from n down to 1. We define 0!=1, because there is exactly one way to arrange nothing.",
    "A factorial counts orders, but sometimes order does not matter. Suppose we want to select two tools from four labelled tools. There are 4×3=12 ordered selections. Each unordered pair is counted twice (AB and BA), so divide by 2!=2. The result is 6 different pairs.",
    "The binomial coefficient C(n,k), read “n choose k”, counts the number of ways to select k objects out of n distinct objects without considering order. The formula n!/(k!(n−k)!) first counts ordered arrangements, then divides out the excess orders. In our example C(4,2)=4!/(2!2!)=24/(2×2)=6. When k=0 or k=n there is exactly one selection.",
    "The term binomial means a sum of two terms, such as (a+b). It is connected to counting because multiplying repeated copies of the bracket means choosing either a or b from each bracket."
   ]
  ],
  [
   "Build the binomial expansion, rather than memorise it",
   [
    "An expansion removes brackets by multiplying out. Begin with (a+b)²=(a+b)(a+b). The four choices are a×a, a×b, b×a and b×b. Combining the two equal middle products gives a²+2ab+b². The labelled rectangle in the diagram explains why the coefficient of ab is two. A coefficient is the number multiplying a term.",
    "For (a+b)³ there are three brackets. To get a term a²b we choose b from exactly one bracket and a from the other two: three choices. To get ab², choose b from two of the three brackets: three choices again. Hence (a+b)³=a³+3a²b+3ab²+b³.",
    "For a nonnegative integer power n, every product contains n factors. If k of them are b, the remaining n−k are a. There are C(n,k) ways to choose the brackets that supply b. This yields the binomial theorem: the sum over k from 0 to n of C(n,k)a^(n−k)bᵏ. The formula is not a random collection of symbols; it lists the products according to how many b factors occur.",
    "Pascal's triangle is a quick way to produce the coefficients. Begin with 1; each row starts and ends at 1 and each interior number is the sum of the two immediately above it. The row for n=4 is 1,4,6,4,1. A selection of k items either contains the last item or not, which explains the Pascal recurrence C(n,k)=C(n−1,k−1)+C(n−1,k)."
   ]
  ],
  [
   "Worked example — a useful approximation",
   [
    "Suppose a square plate increases in length and width by 1%. If its original side is L, the new side is 1.01L. Its original area is L² and its new area is (1.01L)². The area ratio is (1+0.01)²=1+2(0.01)+(0.01)²=1.0201, or an increase of 2.01%.",
    "If we retain only the constant term and the term proportional to the small change x=0.01, we estimate (1+x)²≈1+2x=1.02. This is the first-order approximation. The term x² is only 0.0001, so the difference is small in this example. Keeping it gives the second-order approximation, which for the square is exact.",
    "For a cube (1+x)³, the exact expression is 1+3x+3x²+x³. At x=0.1 it is 1.331. The first-order approximation gives 1.3; the second-order approximation gives 1.33. The latter differs from the exact value by 0.001. The binomial coefficients tell us both the exact expansion and which terms can be dropped for an approximate calculation."
   ]
  ],
  [
   "When an approximation is good enough",
   [
    "A small parameter is a dimensionless number that is small compared with one, such as the fractional change in the previous example. Powers of a small number can become much smaller: 0.1²=0.01 and 0.1³=0.001. However, the coefficient multiplying a power matters too. If a neglected term is multiplied by a large number, it may not be negligible.",
    "Truncation error is the difference caused by stopping an expansion before all terms have been included. In our cube example, keeping terms through x² means omitting x³; at x=0.1 the magnitude of that error is 0.001. Changing x to 0.5 would make the omitted term 0.125. Whether that error is acceptable depends on the purpose and accuracy required.",
    "For whole-number nonnegative n the binomial expansion has finitely many terms. The extension to other exponents generally produces an infinite power series, which requires separate convergence and error conditions (often |x|<1 for the expansion of (1+x)ᵖ). Do not use an approximation just because it looks mathematically convenient.",
    "In Physics and Engineering, a first-order approximation can reveal how a small deformation, sensitivity or perturbation affects a system. In later lessons we will connect this to Taylor series. The full mathematical expansion remains here as the foundation."
   ]
  ]
 ],
 "exercise": [
  "Add the constant 3 for k=1,2,3,4. What if k instead runs from 0 to 4?",
  "Four copies give 12; five copies give 15. The counter determines how many additions occur."
 ],
 "exercises": [
  [
   "How many unordered pairs can be selected from four distinct tools?",
   "C(4,2)=4!/(2!2!)=6."
  ],
  [
   "Expand (2+x)⁴ and identify the coefficient of x².",
   "16+32x+24x²+8x³+x⁴; the coefficient is C(4,2)×2²=24."
  ]
 ],
 "demo": "binomial",
 "learningApproach": "zero-to-hero"
},
{
 "id": "math:equation-solving",
 "section": "Maths",
 "topic": "Foundations",
 "title": "Solving linear, polynomial and simultaneous equations",
 "aliases": [
  "quadratic formula",
  "discriminant",
  "completing the square",
  "factor theorem",
  "remainder theorem",
  "elimination",
  "simultaneous equations",
  "roots"
 ],
 "description": "Learn how an equation expresses a condition, solve one or more unknowns step by step, and use graphs to understand when an answer exists.",
 "prerequisites": [
  "math:algebra",
  "math:functions",
  "math:exponentials"
 ],
 "related": [
  "eng:equilibrium",
  "eng:matrices",
  "eng:numerical",
  "eng:conditioning",
  "math:eigenvalues",
  "math:trigonometry"
 ],
 "terms": [
  [
   "Equation",
   "A statement that two expressions have equal value; unknown values may be constrained by it."
  ],
  [
   "Root",
   "An input at which a function equals zero."
  ],
  [
   "Linear equation",
   "An equation first degree in its unknowns, with no products of unknowns."
  ],
  [
   "Quadratic equation",
   "An equation of the form ax²+bx+c=0 with a≠0."
  ],
  [
   "Discriminant",
   "For a quadratic, b²−4ac; its sign determines the number of distinct real roots."
  ],
  [
   "Repeated root",
   "A root occurring with multiplicity greater than one."
  ],
  [
   "Factor theorem",
   "For a polynomial P, P(r)=0 exactly when (x−r) divides P."
  ],
  [
   "Remainder theorem",
   "The remainder on dividing polynomial P(x) by x−r equals P(r)."
  ],
  [
   "Simultaneous equations",
   "Equations required to hold for the same values of their unknowns."
  ],
  [
   "Elimination",
   "Combining equations to remove a variable while preserving the joint solution set."
  ],
  [
   "Inconsistent system",
   "Equations with no common solution."
  ],
  [
   "Underdetermined system",
   "A system with fewer independent constraints than unknown degrees of freedom; if consistent, usually many solutions in linear systems."
  ],
  [
   "Unknown",
   "A value that a problem asks us to find."
  ],
  [
   "Solution",
   "A value or set of values satisfying all the original equations and restrictions."
  ],
  [
   "Completing the square",
   "Rewriting a quadratic expression using the square of a linear expression plus a constant."
  ],
  [
   "Candidate solution",
   "A possible answer that still needs to be checked against the original equation."
  ],
  [
   "Parallel lines",
   "Distinct straight lines of the same direction that do not intersect."
  ]
 ],
 "equations": [
  [
   "Single linear equation",
   "ax+b=0 ⇒ x=−b/a",
   "a≠0.",
   "One intersection with the horizontal axis."
  ],
  [
   "Quadratic discriminant",
   "Δ=b²−4ac",
   "a≠0, real coefficients.",
   "Δ>0: two distinct real roots; Δ=0: one repeated real root; Δ<0: no real roots."
  ],
  [
   "Quadratic formula",
   "x = (−b ± √(b²−4ac))/(2a)",
   "a≠0; real square root requires Δ≥0.",
   "For Δ<0 use complex roots."
  ],
  [
   "Sum and product of quadratic roots",
   "r₁+r₂=−b/a; r₁r₂=c/a",
   "Roots counted with multiplicity.",
   "Compare the coefficients of a(x−r₁)(x−r₂)."
  ],
  [
   "Factor and remainder theorem",
   "P(x)=(x−r)Q(x)+P(r)",
   "P,Q polynomials.",
   "A zero remainder exposes a root and lowers degree."
  ],
  [
   "Two-equation determinant",
   "D=ad−bc",
   "ax+by=e; cx+dy=f.",
   "D≠0 gives exactly one solution."
  ],
  [
   "Two-variable linear solution",
   "x=(ed−bf)/D; y=(af−ec)/D",
   "D=ad−bc≠0.",
   "Eliminate one unknown at a time; valid only for nonsingular system."
  ]
 ],
 "sections": [
  [
   "An equation asks which values make a statement true",
   [
    "When a menu says a part costs £5 plus £2 per attachment, the total for x attachments is 5+2x. Suppose we have £13. We want the value of x for which 5+2x=13. Subtract 5 from both sides, giving 2x=8; divide both sides by 2, giving x=4. Check: 5+2×4=13. Solving an equation means finding all values satisfying it, not moving symbols blindly.",
    "A linear equation in one unknown has the highest power of x equal to one. For ax+b=0 with a≠0, subtract b then divide by a: x=−b/a. If a=0 there is no x term, so either all allowed values work (b=0) or no values work (b≠0). This special case explains why we must not divide by zero.",
    "Plotting the two sides of an equation as functions offers another interpretation: where their graphs meet, they have equal values. For the example, y=5+2x meets y=13 at x=4. A root (or zero) of a function is an input where the output equals zero. We can subtract the right side to write an equation as f(x)=0, then look for where its graph crosses or touches the horizontal axis.",
    "We still need to check the allowed values. A count of attachments must be a nonnegative integer; a real number found algebraically does not automatically make sense as a count."
   ]
  ],
  [
   "Quadratics and why there can be two answers",
   [
    "A quadratic equation contains a squared term and has the form ax²+bx+c=0, with a not zero. For example, x²−9=0 says x²=9, which is true for both x=3 and x=−3. Plot y=x²−9 and you can see two crossings of the horizontal axis. Factoring gives (x−3)(x+3)=0: a product of real numbers is zero if at least one factor is zero.",
    "Not every quadratic can be factorised easily into integers. Instead we complete the square. Divide ax²+bx+c=0 by a so the coefficient of x² is one. Move c/a to the other side by subtracting it. Add (b/(2a))² to both sides; the left becomes (x+b/(2a))². We have made a perfect square because expanding gives x²+(b/a)x+(b/(2a))².",
    "Take both possible square-root signs of the right side and subtract b/(2a). Simplifying produces the quadratic formula shown in Key equations. The expression Δ=b²−4ac beneath the square root is called the discriminant. A positive discriminant gives two real roots; zero gives one repeated real root (the parabola touches the axis at its vertex); a negative discriminant gives no real roots, although it gives complex roots.",
    "For x²−2x−3=0, a=1, b=−2 and c=−3. The discriminant is 4+12=16. Substituting into the formula gives (2±4)/2: the roots are 3 and −1. Check by substitution. If two roots are r₁ and r₂ then their sum is −b/a and their product c/a, as seen by expanding a(x−r₁)(x−r₂)."
   ]
  ],
  [
   "Other equations and why a check matters",
   [
    "A polynomial contains a finite sum of whole-number powers of x, for example x³−4x. Factor out x: x(x²−4)=x(x−2)(x+2). Any factor can be zero, so the roots are 0, 2 and −2. The factor theorem says that if p(r)=0, then x−r is a factor of the polynomial. The remainder theorem says the remainder when dividing p(x) by x−r equals p(r).",
    "An exponential equation has the unknown in the exponent. To solve 2ˣ=8, ask what power of 2 gives 8: x=3. More generally apply logarithms to positive quantities. If a rule is complicated and cannot be solved exactly, numerical root finding approximates the answer; the numerical methods module teaches this later.",
    "Operations can change a set of solutions. To solve √x=x−2 with real x, the square root is nonnegative, so x≥2. Squaring gives x=(x−2)², which simplifies to x²−5x+4=0. Factoring gives x=1 or x=4. But x=1 fails the original right side, which would be −1; x=4 works. Squaring introduced an extra candidate. Check each answer in the original equation rather than merely the last line of working."
   ]
  ],
  [
   "Solving several conditions together",
   [
    "Suppose two different components have prices x and y. We know x+y=10 and x−y=2. One equation alone permits many pairs: x=4,y=6 and x=5,y=5 both satisfy the first. We require both statements to hold at the same time; this is a system of simultaneous equations.",
    "Add the equations, so +y and −y cancel: 2x=12, giving x=6. Substitute x into the first equation, giving 6+y=10 and y=4. This method is called elimination, because we removed one unknown. Substitution is another method: isolate one unknown in a first equation, then replace it in the second. Both methods preserve the requirements of the original system when used carefully.",
    "Draw each equation as a straight line on a graph of x and y. Their intersection gives the pair that satisfies both. Two parallel distinct lines never meet, so that system is inconsistent (no solution). Two identical lines meet everywhere along the line, so there are infinitely many solutions (underdetermined). The determinant of the two coefficients, explained fully in linear algebra, identifies whether a unique solution is possible; if it is zero, inspect the equations instead of dividing by it.",
    "Real engineering systems can contain thousands of equations and unknowns; the computer still finds values that simultaneously satisfy every modelled condition."
   ]
  ],
  [
   "Apply the result and check what it means",
   [
    "Imagine a mathematical model x²=16 for a nonnegative length. The mathematical real roots are −4 and +4, but only +4 is permitted as a length. If x instead represents a displacement measured in a chosen direction, both signs might make sense. The same mathematical equation can therefore have different admissible solutions in different physical settings.",
    "We can use a graph to understand whether our answer is plausible and substitute it into the equations to verify it. Later we will introduce linear systems, matrix methods and numerical approximations for cases where hand solutions are not straightforward, and use constraints in optimisation.",
    "For every model, identify the unknowns, write all conditions, solve using reversible operations when possible, and check the original restrictions. That procedure is the transferable skill."
   ]
  ]
 ],
 "exercise": [
  "Solve 5+2x=13 and check your answer.",
  "Subtract 5, then divide by 2: x=4. Substituting gives 13."
 ],
 "exercises": [
  [
   "Solve x²−6x+9=0 and describe the graph.",
   "(x−3)²=0, so x=3 is a repeated root; the parabola touches the horizontal axis."
  ],
  [
   "Solve x+y=10 and x−y=2.",
   "Add them: 2x=12, hence x=6. Substitute to find y=4."
  ]
 ],
 "demo": "quadratic",
 "learningApproach": "zero-to-hero"
},
{
 "id": "math:trigonometry",
 "section": "Maths",
 "topic": "Foundations",
 "title": "Trigonometry, radians and identities",
 "aliases": [
  "unit circle",
  "sine",
  "cosine",
  "tangent",
  "radian",
  "trigonometric identities",
  "addition formulas",
  "double angle",
  "inverse trigonometry"
 ],
 "description": "Start with angles and right triangles, learn to calculate their side lengths, and see how sine and cosine describe rotation, projections and repeating motion.",
 "prerequisites": [
  "math:algebra",
  "math:functions",
  "math:equation-solving"
 ],
 "related": [
  "eng:vectors",
  "eng:matrix-transform",
  "eng:equilibrium",
  "eng:complex-numbers",
  "eng:orbits",
  "math:waves",
  "phys:normal-modes",
  "phys:energy-eigenstates"
 ],
 "terms": [
  [
   "Radian",
   "Angle whose arc length on a circle equals the radius; 2π radians is a full turn."
  ],
  [
   "Unit circle",
   "Circle of radius 1 centred at the origin; points have coordinates (cos θ,sin θ)."
  ],
  [
   "Sine",
   "Vertical coordinate of a point on the unit circle at angle θ from positive x."
  ],
  [
   "Cosine",
   "Horizontal coordinate of a point on the unit circle at angle θ from positive x."
  ],
  [
   "Tangent",
   "sin θ/cos θ, undefined where cos θ=0."
  ],
  [
   "Secant",
   "Reciprocal of cosine wherever cosine is nonzero."
  ],
  [
   "Cosecant",
   "Reciprocal of sine wherever sine is nonzero."
  ],
  [
   "Cotangent",
   "cos θ/sin θ, defined wherever sine is nonzero."
  ],
  [
   "Reference angle",
   "The angle between the terminal ray and the x-axis, from 0 to π/2; combine with quadrant signs."
  ],
  [
   "Trigonometric identity",
   "Equality involving trig functions true for every argument where both sides are defined."
  ],
  [
   "Principal inverse trigonometric value",
   "Angle chosen in a restricted interval to make an inverse trig function single-valued."
  ],
  [
   "Angle",
   "A measure of the amount of turn between two directions."
  ],
  [
   "Radius",
   "The distance from a circle’s centre to its edge."
  ],
  [
   "Arc length",
   "Distance measured along a curved path, such as the edge of a circle."
  ],
  [
   "Hypotenuse",
   "The longest side of a right triangle, opposite its right angle."
  ],
  [
   "Adjacent side",
   "The side next to the chosen acute angle in a right triangle, excluding the hypotenuse."
  ],
  [
   "Opposite side",
   "The side across from the chosen angle."
  ],
  [
   "Quadrant",
   "One of the four regions formed by the horizontal and vertical axes."
  ]
 ],
 "equations": [
  [
   "Radian measure",
   "θ=s/r; θ(rad)=θ(deg)π/180",
   "r>0 radius, s signed arc length.",
   "Radians express angles by length ratios."
  ],
  [
   "Six trigonometric ratios",
   "sin θ=y/r; cos θ=x/r; tan θ=y/x; sec θ=r/x; csc θ=r/y; cot θ=x/y",
   "(x,y) on circle radius r>0; exclude zero denominators.",
   "Signed coordinate ratios generalise right triangles."
  ],
  [
   "Pythagorean identities",
   "sin²θ+cos²θ=1; 1+tan²θ=sec²θ; 1+cot²θ=csc²θ",
   "Second and third require cos θ≠0 and sin θ≠0 respectively.",
   "From x²+y²=r²."
  ],
  [
   "Sine and cosine addition",
   "sin(A±B)=sin A cos B ± cos A sin B; cos(A±B)=cos A cos B ∓ sin A sin B",
   "A,B angles.",
   "Composition of rotations."
  ],
  [
   "Tangent addition",
   "tan(A±B)=(tan A±tan B)/(1∓tan A tan B)",
   "All tangent expressions and denominator must be defined.",
   "Divide sine addition by cosine addition."
  ],
  [
   "Double-angle identities",
   "sin 2A=2 sin A cos A; cos 2A=cos²A−sin²A",
   "A angle.",
   "Set B=A in the addition identities."
  ],
  [
   "Half-angle squares",
   "sin²(A/2)=(1−cos A)/2; cos²(A/2)=(1+cos A)/2",
   "A angle; square-root signs depend on quadrant.",
   "Useful for power and integration."
  ],
  [
   "Product-to-sum identities",
   "2 sin A sin B=cos(A−B)−cos(A+B); 2 cos A cos B=cos(A−B)+cos(A+B); 2 sin A cos B=sin(A+B)+sin(A−B)",
   "A,B angles.",
   "Turn product terms into sums of oscillations."
  ],
  [
   "Sum-to-product identities",
   "sin A+sin B=2 sin((A+B)/2)cos((A−B)/2); cos A+cos B=2 cos((A+B)/2)cos((A−B)/2); sin A−sin B=2 cos((A+B)/2)sin((A−B)/2); cos A−cos B=−2 sin((A+B)/2)sin((A−B)/2)",
   "A,B angles.",
   "Shows the envelope underlying beats."
  ]
 ],
 "sections": [
  [
   "Angles measure a turn",
   [
    "Imagine a pointer rotating around a central pin. A full turn brings it back to its original direction. We often divide that turn into 360 degrees; a quarter turn is 90 degrees, and a half turn is 180 degrees. For mathematics there is a second useful angular unit, the radian.",
    "Take a circle of radius r (the distance from its centre to its edge). If a point travels along the curved edge a distance s, the angle swept out in radians is θ=s/r, where θ (theta) is a symbol for an angle. When the distance along the edge equals the radius, the angle is one radian. Because the perimeter of a circle is 2πr, a whole turn is 2π radians and half a turn is π radians. π is the ratio of a circle’s circumference to its diameter, approximately 3.14159.",
    "Degrees and radians measure the same turn in different units. Convert degrees to radians by multiplying by π/180. Thus 90°=π/2 radians and 45°=π/4 radians. A negative angle describes rotation in the opposite sense from the agreed positive direction (usually anticlockwise in Cartesian coordinates).",
    "Radians make the relationship between curved distance, radius and rotation especially simple. They are essential for the standard calculus formulas for sine and cosine."
   ]
  ],
  [
   "Right triangles and the unit circle",
   [
    "A right triangle has a 90-degree angle. The longest side opposite that angle is its hypotenuse. Choose one of the other angles θ. The side across from θ is the opposite side, and the side next to it (not the hypotenuse) is the adjacent side.",
    "Trigonometry studies how lengths and angles relate. For a right triangle with angle θ, sine is opposite divided by hypotenuse, cosine is adjacent divided by hypotenuse, and tangent is opposite divided by adjacent. If we enlarge the entire triangle without changing the angles, each side is multiplied by the same factor, so these ratios stay the same. This is why knowing one angle and one side lets us calculate the other sides.",
    "A unit circle is a circle with radius 1. Start at the rightmost point and turn anticlockwise by θ; the horizontal coordinate is cos θ and the vertical coordinate is sin θ. This extends the triangle ratios to any real angle, including negative angles or angles greater than 90°. Because the radius remains 1, Pythagoras' theorem gives cos²θ+sin²θ=1. Tangent is sin θ/cos θ whenever cosine is not zero.",
    "Secant, cosecant and cotangent are reciprocal functions: sec θ=1/cos θ, csc θ=1/sin θ and cot θ=cos θ/sin θ, where their denominators are nonzero. They use the same geometry rather than introducing new independent measurements."
   ]
  ],
  [
   "Graphs of sine and cosine and finding an angle",
   [
    "As a point moves around the unit circle, its height rises from zero to one, returns to zero, drops to negative one and returns to zero. Plotting this height against angle produces the sine wave. Its horizontal coordinate produces the cosine wave, which starts at one. Both repeat after a full turn (2π radians).",
    "Tangent is the ratio of the height to the horizontal coordinate. Near angles where the horizontal coordinate is zero the ratio becomes unbounded and at those exact angles it is undefined. Its graph repeats after π, half a turn.",
    "An inverse trigonometric function asks for an angle given a ratio. Because the sine wave repeats, different angles can have the same sine. For example, sin 30°=sin 150°=0.5. To return a single answer, arcsin uses a specified principal range (−90° to 90°); arccos uses 0° to 180°; arctan uses −90° to 90° without the endpoints. The principal answer is not necessarily every solution.",
    "A reference angle is the smallest nonnegative angle between the terminal direction and the horizontal axis; away from the coordinate axes it is acute. Use the signs of horizontal and vertical coordinates to locate the correct quadrant. For instance, cosine is negative on the left of the unit circle. If cos θ=−√2/2, both 135° and 225° work in one complete turn."
   ]
  ],
  [
   "Why trigonometric identities work",
   [
    "A trigonometric identity is an equality that holds for every angle for which both sides are defined. The unit-circle relation sin²θ+cos²θ=1 is an identity because the squared horizontal and vertical coordinates must add to the squared radius.",
    "Imagine pointing in a direction α, then rotating the pointer by another angle β. The new horizontal and vertical coordinates depend on both turns. Resolving the rotated horizontal and vertical components yields cos(α+β)=cos α cos β−sin α sin β and sin(α+β)=sin α cos β+cos α sin β. The diagram shows the rotation and how the components change; these identities keep track of the geometry.",
    "Using β=α produces the double-angle formulas. For example sin(2α)=2 sin α cos α, while cos(2α)=cos²α−sin²α. Rearranging the cosine double-angle identity gives half-angle squares, useful in integration. Adding or subtracting the addition formulas produces product-to-sum and sum-to-product identities, which help combine repeating signals. The Key equations section lists these expressions with their restrictions.",
    "Identities are useful because they rewrite the same quantity in a form better suited for a problem. They do not magically create new solutions, and any divisions (such as tangent) still require nonzero denominators."
   ]
  ],
  [
   "Worked example — describing a direction and its components",
   [
    "Suppose a force of 10 newtons acts at 30 degrees above the horizontal. A newton is a unit of force; here we only need to resolve its direction. Imagine an arrow from the origin to its tip and form a right triangle by dropping a vertical line from the tip to the horizontal axis.",
    "The arrow length (hypotenuse) is 10 N. The horizontal part is adjacent to the angle: 10 cos 30°=5√3≈8.66 N. The vertical part is opposite the angle: 10 sin 30°=5 N. These two signed components represent the same arrow, not two additional independent forces. Their squared values add to 100 N², so the original magnitude is recovered using the square root.",
    "If the angle is measured clockwise instead, the vertical component may be negative. Always draw the reference axes and the angle's sense before choosing the signs. The full treatment of vectors and projections follows in Geometry and Vectors; Physics uses components to express motion and forces, while Engineering uses them to calculate loads."
   ]
  ]
 ],
 "exercise": [
  "How many radians are in a half turn and a quarter turn?",
  "π radians and π/2 radians, respectively."
 ],
 "exercises": [
  [
   "A right triangle has opposite side 3 and hypotenuse 5. What is sin θ?",
   "3/5=0.6. The adjacent side is 4 by Pythagoras."
  ],
  [
   "Find all θ in [0,2π) for which cos θ=−√2/2.",
   "θ=3π/4 and 5π/4; cosine is negative on the left side of the circle."
  ]
 ],
 "demo": "circle",
 "learningApproach": "zero-to-hero"
},
{
 "id": "math:waves",
 "section": "Maths",
 "topic": "Foundations",
 "title": "Sinusoidal functions, phase and wave superposition",
 "aliases": [
  "amplitude",
  "angular frequency",
  "period",
  "phase shift",
  "wavelength",
  "travelling wave",
  "beats",
  "harmonic motion",
  "phasors"
 ],
 "description": "Connect rotation to repeating graphs. Learn what amplitude, frequency, period and phase describe, then use them to understand travelling waves and combined signals.",
 "prerequisites": [
  "math:trigonometry",
  "math:functions"
 ],
 "related": [
  "phys:normal-modes",
  "phys:energy-eigenstates",
  "eng:vibration",
  "eng:frequency-response",
  "eng:complex-numbers",
  "eng:transforms",
  "deep:partial-differential-equations",
  "eng:modal-superposition"
 ],
 "terms": [
  [
   "Amplitude",
   "Magnitude of the maximum deviation of a sinusoidal quantity from its mean."
  ],
  [
   "Period",
   "Time or input interval for one complete repetition; the fundamental period is the smallest positive such interval."
  ],
  [
   "Frequency",
   "Number of cycles per unit time, measured in hertz for time signals."
  ],
  [
   "Angular frequency",
   "Phase change per unit time in radians per second."
  ],
  [
   "Phase",
   "Angular position within a cycle, defined modulo 2π."
  ],
  [
   "Phase difference",
   "Difference in phases between comparable oscillations at specified locations or times."
  ],
  [
   "Wavelength",
   "Spatial interval corresponding to one cycle of a periodic wave."
  ],
  [
   "Wavenumber",
   "Spatial angular phase rate k=2π/λ for wavelength λ."
  ],
  [
   "Superposition",
   "Adding contributions to obtain a combined response where linearity permits it."
  ],
  [
   "Interference",
   "Reinforcement or cancellation from superposed waves."
  ],
  [
   "Beat frequency",
   "Frequency of the repeating amplitude-magnitude envelope of two nearby frequencies, equal to their absolute difference."
  ],
  [
   "Harmonic",
   "An oscillatory component at an integer multiple of a specified fundamental frequency."
  ],
  [
   "Oscillation",
   "Repeated variation of a quantity about a reference value."
  ],
  [
   "Sinusoid",
   "A function with the shape of sine or cosine, possibly rescaled or shifted."
  ],
  [
   "Peak-to-peak value",
   "The difference between the highest and lowest values of a waveform."
  ],
  [
   "Offset",
   "A constant added to a signal that shifts its central value."
  ],
  [
   "Phase speed",
   "Speed at which a point of constant phase in a wave moves."
  ],
  [
   "Constructive interference",
   "Superposed waves reinforce one another."
  ],
  [
   "Destructive interference",
   "Superposed waves reduce or cancel one another."
  ]
 ],
 "equations": [
  [
   "Sinusoidal time signal",
   "y(t)=C+A sin(ωt+φ)",
   "A≥0 amplitude; C mean; ω>0 rad/s; t s; φ rad.",
   "Phase sets where in the cycle the signal starts."
  ],
  [
   "Period and frequency",
   "T=1/f=2π/ω; ω=2πf",
   "T s, f Hz, ω rad/s.",
   "Cycles and angular phase describe the same rate in different units."
  ],
  [
   "Phase shift to time",
   "Δt=−φ/ω",
   "Relative to sin(ωt); shifts defined modulo T.",
   "Positive phase advances the wave to earlier times."
  ],
  [
   "Travelling sinusoid",
   "y(x,t)=A sin(kx−ωt+φ)",
   "k=2π/λ rad/m, ω>0 rad/s, x m.",
   "For this sign convention, constant phase travels towards positive x."
  ],
  [
   "Phase velocity",
   "vₚ=ω/k=fλ",
   "k>0, ω>0.",
   "Speed at which constant phase travels; not necessarily energy speed."
  ],
  [
   "Superposition at equal frequency",
   "a cos θ+b sin θ=R cos(θ−δ), R=√(a²+b²), δ=atan2(b,a)",
   "R>0; a,b same units; θ rad.",
   "Two quadrature components form one sinusoid."
  ],
  [
   "Superposition and beats",
   "sin(2πf₁t)+sin(2πf₂t)=2 cos(π(f₁−f₂)t)sin(π(f₁+f₂)t)",
   "f₁,f₂ positive Hz; equal unit amplitudes.",
   "Fast carrier at mean frequency, amplitude-magnitude envelope repeats at |f₁−f₂|."
  ]
 ],
 "sections": [
  [
   "A repeated motion needs a repeating rule",
   [
    "Imagine a point on a rotating wheel. If we observe only its vertical position relative to the centre, it rises, falls and repeats. A sine function describes this motion. A sinusoid is a graph shaped like sine or cosine, adjusted in size, time scale or starting position. Not every repeated signal is a sinusoid; the sine shape is one particularly useful mathematical building block.",
    "We can write y(t)=A sin(ωt+φ). Here t is time, y is the value at that time, A is the amplitude (the maximum distance above or below the central value), ω (omega) is the angular frequency in radians per second, and φ (phi) is the starting phase angle. If A=2 and the sine is 1, the output reaches 2. If the sine is −1, the output reaches −2. The total peak-to-peak difference is 4.",
    "The period T is the time required for one complete repetition. Frequency f is the number of repetitions in one second, measured in hertz (Hz). If T=0.5 seconds, two complete cycles fit in one second and f=2 Hz. Since one cycle is 2π radians, ω=2πf. These quantities describe the same timing in different ways."
   ]
  ],
  [
   "What the graph tells you about amplitude and phase",
   [
    "An ordinary sine graph begins at zero, rises to its highest value, falls through zero to its lowest value, then rises to zero. Increasing amplitude stretches the curve vertically; increasing frequency squeezes the cycles closer together horizontally. A constant offset moves the entire graph up or down, changing its central value but not its amplitude relative to that centre.",
    "Phase tells us the position within the cycle. At time zero sin(ωt)=0, but sin(ωt+π/2)=1. The second sinusoid is a quarter cycle ahead of the first. A positive φ in this convention shifts the graph left by φ/ω seconds, a negative φ shifts it right. Phase is an angle, not a time; convert it into a time shift using the angular frequency. Angles differing by 2π describe the same phase.",
    "For two signals of the same frequency, a phase difference of zero means corresponding peaks occur at the same time; a difference of π means a peak of one aligns with a trough of the other. We say the first case is in phase and the second is opposite in phase. With different frequencies their phase difference changes over time.",
    "Worked example: a 50 Hz sinusoidal voltage has amplitude 4 V. Its period is 1/50=0.02 seconds, angular frequency is 2π×50=100π radians per second and peak-to-peak voltage is 8 V. These are mathematical signal properties, not instructions for work on electrical equipment."
   ]
  ],
  [
   "From an oscillation in time to a wave in space",
   [
    "An oscillation is a repeated change at one position, such as a point moving up and down. A travelling wave is a disturbance whose pattern moves through space. Imagine equally spaced points along a rope; their repeated movements can form a pattern that travels even if each point stays near its original horizontal position.",
    "A wavelength λ is the distance between successive points of the same phase, such as neighbouring peaks, measured at one instant. Wavenumber k=2π/λ tells us the phase change per unit distance, in radians per metre. A simple travelling sinusoid is y(x,t)=A sin(kx−ωt+φ), where x is position and t is time. At fixed time its graph shows the spatial shape; at fixed position it shows an oscillation in time.",
    "Follow a peak by keeping the phase kx−ωt+φ constant. If time advances so that ωt increases, kx must increase by the same amount, so the pattern moves to increasing x. The phase speed is ω/k=λf. Replacing −ωt by +ωt reverses the direction. A phase speed describes the movement of a constant-phase point, not automatically the speed of material, energy or information in every medium.",
    "Real wave behaviour belongs in Physics. Here we are establishing the mathematical representation and learning which symbols refer to time and which refer to space."
   ]
  ],
  [
   "Adding waves and reading interference",
   [
    "Suppose two displacements are present at the same place and time. When the governing model is linear, their effects can be added: if one contribution gives +2 and the other −1, the total is +1. This rule is called superposition. It applies to linear models, not to every interacting physical system.",
    "Two identical sine signals in phase add to twice the amplitude because their peaks and troughs align. If one is opposite in phase, they cancel: sin θ+sin(θ+π)=0. These are examples of constructive and destructive interference. The individual contributions have not been changed by the arithmetic; the measured total is the sum.",
    "If two frequencies are close but not identical, their phase difference slowly changes. For a while the waves reinforce each other; later they nearly cancel. The resulting slow envelope is called a beat. For equal-amplitude pure tones at frequencies f₁ and f₂, the beat rate is |f₁−f₂|. The rapidly oscillating signal is not itself a pure tone at the difference frequency.",
    "Try two waves with different phases in the existing interactive graph. Watch both individual curves and their sum; ask whether the peak result increased, decreased or shifted. The plotted model illustrates superposition in an ideal linear setting."
   ]
  ],
  [
   "Why this language connects many disciplines",
   [
    "A harmonic is a sinusoidal contribution whose frequency is an integer multiple of a fundamental frequency. A repeating complex waveform can often be represented by a sum of harmonics of differing amplitudes and phases. This is the idea behind Fourier series: we separate a complicated graph into simpler sinusoidal building blocks, subject to conditions taught later.",
    "The same mathematics describes ideal vibrations, sound, alternating voltages, electromagnetic waves and many quantum states. But the quantity on the vertical axis can mean quite different things: displacement, pressure difference, electric field, voltage or a wave-function component. Always read the axis units and physical definition before interpreting its amplitude.",
    "In the later Maths transform modules we will learn how to extract frequency content. Physics explains propagation and energy; Engineering explains how the signals and vibrations affect actual systems. The common mathematical notation stays here, avoiding the need to relearn it independently in each discipline."
   ]
  ]
 ],
 "exercise": [
  "A wave repeats every 0.5 s. What is its frequency?",
  "1/0.5=2 Hz."
 ],
 "exercises": [
  [
   "A sinusoid has f=50 Hz and A=4 V. Find ω, T and peak-to-peak voltage.",
   "ω=100π≈314.16 rad/s; T=0.02 s; peak-to-peak=8 V."
  ],
  [
   "Two equal-amplitude sinusoidal signals at the same frequency differ in phase by π. What is their sum?",
   "Zero at all times: one signal is the negative of the other in this ideal linear example."
  ]
 ],
 "demo": "wave",
 "learningApproach": "zero-to-hero"
}
);
