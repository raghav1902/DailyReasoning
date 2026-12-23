// Three more NCERT topics for every class. n runs from 2 to 7, and 8 in worked examples.
const L = (grade, slug, title, concept, trap, rule, problems, allowNegative = false) => ({id: 'class-' + grade + '-' + slug, title, concept, trap, rule, problems, allowNegative});
export const schoolLessons = [
  L(1, 'subtract', 'Taking away', ['Start with the whole group and count back once for each item that leaves.', 'Check by adding: what is left plus what went away makes the group you began with.'], 'Do not count the starting number as the first step back.', 'left = start − taken away', [
    n => [`${n + 5} birds sit on a wall. ${n} fly away. How many are left?`, 5, `${n + 5} − ${n}`],
    n => [`You have ${n + 3} toffees and eat 2. How many are left?`, n + 1, `${n + 3} − 2`],
    n => [`What is ${n + 8} − 4?`, n + 4, `${n + 8} − 4`]]),
  L(1, 'compare', 'Bigger, smaller and between', ['On a number line, numbers grow as you move right.', 'To find how much bigger one number is, count the steps between the two.'], 'More digits or bigger writing does not make a number larger; its place on the number line does.', 'how much more = bigger − smaller', [
    n => [`Which number comes just after ${n + 9}?`, n + 10, `${n + 9} + 1`],
    n => [`Which number is between ${n + 10} and ${n + 12}?`, n + 11, `${n + 10} + 1`],
    n => [`Tara has ${n + 6} stickers and Om has 6. How many more does Tara have?`, n, `${n + 6} − 6`]]),
  L(1, 'time-money', 'Days, clocks and coins', ['A week has 7 days, and the long hand of a clock points to 12 at every full hour.', 'Add coin values, not the number of coins.'], 'Three coins are not always ₹3; look at what each coin is worth.', 'total = value of each coin added together', [
    n => [`You have one ₹5 coin and ${n} coins of ₹1. How many rupees is that?`, n + 5, `5 + ${n}`],
    n => [`It is ${n} o’clock. What hour will it be 2 hours later?`, n + 2, `${n} + 2`],
    n => [`How many days are there in 1 week and ${n} days?`, n + 7, `7 + ${n}`]]),
  L(2, 'add-carry', 'Adding with regrouping', ['Add the ones first. If they make 10 or more, trade ten ones for one ten.', 'Then add all the tens, including the new one.'], 'Forgetting the carried ten makes the answer exactly 10 too small.', 'add ones → carry a ten → add tens', [
    n => [`What is ${n + 27} + 15?`, n + 42, `${n + 27} + 15`],
    n => [`A shop sold ${n + 38} kites on Saturday and 24 on Sunday. How many in all?`, n + 62, `${n + 38} + 24`],
    n => [`What must be added to ${n + 20} to make 50?`, 30 - n, `50 − ${n + 20}`]]),
  L(2, 'multiply', 'Multiplication as repeated adding', ['4 × 3 means four groups of three: 3 + 3 + 3 + 3.', 'Swapping the numbers gives the same total, so use the table you know better.'], 'Do not add the two numbers; count how many equal groups there are.', 'groups × items in each group', [
    n => [`There are ${n} autos with 3 wheels each. How many wheels?`, 3 * n, `${n} × 3`],
    n => [`One hand has 5 fingers. How many fingers are on ${n} hands?`, 5 * n, `${n} × 5`],
    n => [`${n} bags hold 10 laddoos each. How many laddoos are there?`, 10 * n, `${n} × 10`]]),
  L(2, 'length-weight', 'Measuring length and weight', ['Use centimetres for a pencil and metres for a room. 100 cm make 1 m.', 'Use kilograms for heavy things and grams for light ones.'], 'Change everything to one unit before adding or comparing.', '1 m = 100 cm', [
    n => [`How many centimetres are there in ${n} metres?`, 100 * n, `${n} × 100`],
    n => [`A ribbon is ${n + 20} cm long. You cut off 8 cm. How many centimetres are left?`, n + 12, `${n + 20} − 8`],
    n => [`A bag has ${n} kg of rice and 4 kg of dal. What is its weight in kg?`, n + 4, `${n} + 4`]]),
  L(3, 'numbers', 'Numbers up to 1,000', ['Each place is worth ten times the place on its right.', 'Compare hundreds first, then tens, then ones.'], 'A zero holds a place; 305 is not the same as 35.', 'number = hundreds × 100 + tens × 10 + ones', [
    n => [`What number has ${n} hundreds, 4 tens and 6 ones?`, 100 * n + 46, `${n} × 100 + 40 + 6`],
    n => [`What is 100 more than ${n * 100 + 25}?`, 100 * n + 125, `${n * 100 + 25} + 100`],
    n => [`What is the value of the digit ${n} in ${100 + n * 10 + 1}?`, 10 * n, `${n} × 10`]]),
  L(3, 'time', 'Reading time', ['One hour is 60 minutes. Each number on the clock is 5 minutes from the next.', 'To find how long something took, count on from the start to the end.'], 'The minute hand at 4 means 20 minutes, not 4.', 'minutes = number on the clock face × 5', [
    n => [`The minute hand points to ${n}. How many minutes past the hour is it?`, 5 * n, `${n} × 5`],
    n => [`How many minutes are there in ${n} hours?`, 60 * n, `${n} × 60`],
    n => [`A film starts at ${n} o’clock and runs for 3 hours. At what hour does it end?`, n + 3, `${n} + 3`]]),
  L(3, 'money', 'Shopping and change', ['Add the prices first, then subtract from the money given.', 'Counting up from the price to the amount paid is a quick check.'], 'Give change from the money paid, not from the price of one item.', 'change = money paid − total price', [
    n => [`A pencil costs ₹${n} and an eraser costs ₹5. You pay ₹20. How many rupees do you get back?`, 15 - n, `20 − ${n + 5}`],
    n => [`One notebook costs ₹25. How many rupees do ${n} notebooks cost?`, 25 * n, `${n} × 25`],
    n => [`You save ₹10 a day for ${n} days and spend ₹15. How many rupees are left?`, 10 * n - 15, `${n} × 10 − 15`]], false),
  L(4, 'long-multiply', 'Multiplying larger numbers', ['Split one number into tens and ones, multiply each part, then add.', '23 × 14 is 23 × 10 plus 23 × 4.'], 'When you multiply by the tens digit, write the zero in the ones place first.', 'a × (tens + ones) = a × tens + a × ones', [
    n => [`What is ${n + 20} × 12?`, 12 * (n + 20), `${n + 20} × 10 + ${n + 20} × 2`],
    n => [`A bus carries 45 people. How many can ${n} buses carry?`, 45 * n, `45 × ${n}`],
    n => [`A crate holds 24 bottles. How many bottles are in ${n + 10} crates?`, 24 * (n + 10), `24 × ${n + 10}`]]),
  L(4, 'fractions', 'Halves, quarters and thirds', ['The bottom number tells how many equal parts; the top number tells how many you take.', 'To find a fraction of a group, divide by the bottom number and multiply by the top.'], 'The parts must be equal; three unequal pieces are not thirds.', 'part = total ÷ bottom × top', [
    n => [`What is one half of ${2 * n + 10}?`, n + 5, `${2 * n + 10} ÷ 2`],
    n => [`What is three quarters of ${4 * n}?`, 3 * n, `${4 * n} ÷ 4 × 3`],
    n => [`A ribbon of ${3 * n} m is cut into three equal pieces. How many metres long are two pieces together?`, 2 * n, `${3 * n} ÷ 3 × 2`]]),
  L(4, 'division', 'Division with remainders', ['Division shares a number into equal groups. What cannot be shared is the remainder.', 'Check: groups × size + remainder gives back the number you started with.'], 'The remainder must always be smaller than the number you divide by.', 'number = divisor × quotient + remainder', [
    n => [`What is the remainder when ${5 * n + 3} is divided by 5?`, 3, `${5 * n + 3} − 5 × ${n}`],
    n => [`${6 * n + 2} children sit 6 to a bench. How many benches are completely full?`, n, `${6 * n + 2} ÷ 6, whole part`],
    n => [`${8 * n} sweets are packed 8 to a box. How many boxes are needed?`, n, `${8 * n} ÷ 8`]]),
  L(5, 'large-numbers', 'Lakhs and place value', ['In the Indian system, commas come after three digits from the right, then after every two: 5,23,410.', '1 lakh is 100 thousands.'], 'Do not place commas after every three digits when reading lakhs.', '1,00,000 = 100 × 1,000', [
    n => [`How many thousands make ${n} lakh?`, 100 * n, `${n} × 100`],
    n => [`What is 1,000 more than ${n}4,500?`, n * 10000 + 5500, `${n * 10000 + 4500} + 1000`],
    n => [`Round ${n * 1000 + 480} to the nearest thousand.`, n * 1000, `480 is below 500, so round down to ${n} × 1000`]]),
  L(5, 'factors', 'Factors and multiples', ['A factor divides a number exactly. A multiple is what you get in its times table.', 'The smallest shared multiple of two numbers tells when two repeating events happen together.'], 'Factors are never larger than the number; multiples are never smaller.', 'number = factor × factor', [
    n => [`What is the ${n}th multiple of 7?`.replace('2th', '2nd').replace('3th', '3rd'), 7 * n, `7 × ${n}`],
    n => [`One factor of ${6 * n} is 6. What is the factor that pairs with it?`, n, `${6 * n} ÷ 6`],
    n => [`What is the smallest number that both ${n} and ${2 * n} divide exactly?`, 2 * n, `${2 * n} is already a multiple of ${n}: 2 × ${n}`]]),
  L(5, 'area-perimeter', 'Area and perimeter', ['Perimeter is the distance around a shape. Area is the space inside it.', 'A rectangle’s area is length × breadth; its perimeter is twice their sum.'], 'Perimeter is in cm; area is in square cm. Check which one is asked.', 'area = l × b,  perimeter = 2 × (l + b)', [
    n => [`A rectangle is ${n + 5} cm long and 4 cm wide. What is its area in square cm?`, 4 * (n + 5), `${n + 5} × 4`],
    n => [`A square garden has sides of ${n + 6} m. How many metres of fence go around it?`, 4 * (n + 6), `4 × ${n + 6}`],
    n => [`A rectangle’s perimeter is ${2 * n + 20} cm and its length is 10 cm. What is its breadth in cm?`, n, `${2 * n + 20} ÷ 2 − 10`]]),
  L(6, 'fractions-decimals', 'Fractions and decimals', ['Fractions need the same denominator before you add or subtract them.', 'Tenths and hundredths are fractions with denominators 10 and 100.'], 'Never add denominators: 1/5 + 2/5 is 3/5, not 3/10.', 'a/c + b/c = (a + b)/c', [
    n => [`${n}/11 + 3/11 = ?/11. What number replaces the question mark?`, n + 3, `${n} + 3`],
    n => [`What is 0.${n} × 100?`, 10 * n, `0.${n} × 100`],
    n => [`2/5 of a class of ${5 * n} students cycle to school. How many students cycle?`, 2 * n, `${5 * n} × 2 ÷ 5`]]),
  L(6, 'integers', 'Integers on a number line', ['Moving right adds; moving left subtracts. Zero sits between positive and negative numbers.', 'The further left a number is, the smaller it is, so −8 is less than −3.'], 'A bigger-looking negative number is smaller: −10 is less than −2.', 'a − b means move b steps left from a', [
    n => [`Start at ${n} on the number line and move ${n + 4} steps left. Where are you?`, -4, `${n} − ${n + 4}`],
    n => [`What is −${n} + 9?`, 9 - n, `−${n} + 9`],
    n => [`A lift is ${n} floors below ground and goes up ${n + 3} floors. Which floor is it on now?`, 3, `−${n} + ${n + 3}`]], true),
  L(6, 'algebra', 'Letters for numbers', ['A letter stands for a number that can change. 3x means 3 times x.', 'To find the value of an expression, put the number in place of the letter.'], '3x with x = 5 is 15, not 35.', 'replace the letter, then calculate', [
    n => [`What is 3x + 2 when x = ${n}?`, 3 * n + 2, `3 × ${n} + 2`],
    n => [`A pen costs ₹x. If x = ${n + 4}, how many rupees do 5 pens cost?`, 5 * (n + 4), `5 × ${n + 4}`],
    n => [`If x + 7 = ${n + 7}, what is x?`, n, `${n + 7} − 7`]]),
  L(7, 'fractions', 'Multiplying and dividing fractions', ['“Of” means multiply: 2/3 of 12 is 2/3 × 12.', 'To divide by a fraction, turn it upside down and multiply.'], 'Only the fraction you divide by is turned over, never the first one.', 'a ÷ (b/c) = a × c/b', [
    n => [`What is 2/3 of ${3 * n + 6}?`, 2 * (n + 2), `${3 * n + 6} × 2 ÷ 3`],
    n => [`How many pieces of 1/4 m can be cut from a ${n} m rope?`, 4 * n, `${n} ÷ 1/4 = ${n} × 4`],
    n => [`A tank is 3/5 full and holds ${3 * n} litres. How many litres does the full tank hold?`, 5 * n, `${3 * n} ÷ 3/5 = ${3 * n} × 5 ÷ 3`]]),
  L(7, 'equations', 'Simple equations', ['An equation is a balance: do the same thing to both sides to keep it level.', 'Undo addition and subtraction first, then multiplication and division.'], 'When a number moves across the equals sign, its operation is reversed.', 'ax + b = c → x = (c − b) ÷ a', [
    n => [`Solve 4x + 5 = ${4 * n + 5}.`, n, `(${4 * n + 5} − 5) ÷ 4`],
    n => [`Riya is x years old. Her father is 3 times as old plus 4 years, which is ${3 * (n + 8) + 4}. How old is Riya?`, n + 8, `(${3 * (n + 8) + 4} − 4) ÷ 3`],
    n => [`Solve x/3 − 2 = ${n}.`, 3 * (n + 2), `(${n} + 2) × 3`]]),
  L(7, 'geometry', 'Lines, angles and triangles', ['Angles on a straight line add to 180°. Vertically opposite angles are equal.', 'The three angles of any triangle also add to 180°.'], 'An exterior angle equals the two far interior angles added together, not the one beside it.', 'sum of angles in a triangle = 180°', [
    n => [`Two angles lie on a straight line. One is ${10 * n + 40}°. How many degrees is the other?`, 140 - 10 * n, `180 − ${10 * n + 40}`],
    n => [`Two angles of a triangle are 60° and ${5 * n + 30}°. How many degrees is the third?`, 90 - 5 * n, `180 − 60 − ${5 * n + 30}`],
    n => [`The two far interior angles of a triangle are 50° and ${10 * n}°. How many degrees is the exterior angle?`, 50 + 10 * n, `50 + ${10 * n}`]]),
  L(8, 'squares-roots', 'Squares, cubes and roots', ['A square root undoes squaring; a cube root undoes cubing.', 'The square of a number ending in 5 always ends in 25.'], 'Squaring is not doubling: 7² is 49, not 14.', '√(a²) = a,  ∛(a³) = a', [
    n => [`What is √${(n + 10) ** 2}?`, n + 10, `${n + 10} × ${n + 10} = ${(n + 10) ** 2}, so √${(n + 10) ** 2}`],
    n => [`A square field has an area of ${(n + 7) ** 2} m². How many metres long is one side?`, n + 7, `√${(n + 7) ** 2}`],
    n => [`What is the cube of ${n}?`, n ** 3, `${n} × ${n} × ${n}`]]),
  L(8, 'percent-interest', 'Discount, tax and compound growth', ['A discount is taken off the marked price. GST is added to the selling price.', 'In compound growth, each year’s increase is worked out on the new amount.'], 'A 10% rise followed by a 10% fall does not bring you back to the start.', 'new amount = old amount × (1 ± rate)', [
    n => [`A bag marked ₹${100 * n} has a 20% discount. What is its selling price in rupees?`, 80 * n, `${100 * n} × 80 ÷ 100`],
    n => [`A fan costs ₹${100 * n} plus 18% GST. What is the bill in rupees?`, 118 * n, `${100 * n} × 118 ÷ 100`],
    n => [`₹${1000 * n} grows by 10% a year, compounded yearly. How many rupees is it after 2 years?`, 1210 * n, `${1000 * n} × 1.1 × 1.1`]]),
  L(8, 'mensuration', 'Area and volume of solids', ['A trapezium’s area is half the sum of its parallel sides times the height.', 'A cuboid’s volume is length × breadth × height.'], 'Volume is in cubic units. Do not add the three sides.', 'V = l × b × h', [
    n => [`A box is ${n + 2} cm by 5 cm by 4 cm. What is its volume in cubic cm?`, 20 * (n + 2), `${n + 2} × 5 × 4`],
    n => [`A trapezium has parallel sides ${n} cm and ${n + 6} cm, and height 4 cm. What is its area in square cm?`, 4 * n + 12, `(${n} + ${n + 6}) ÷ 2 × 4`],
    n => [`What is the total surface area of a cube with edges of ${n} cm, in square cm?`, 6 * n * n, `6 × ${n}²`]]),
  L(9, 'polynomials', 'Polynomials and identities', ['To find p(a), replace every x with a. If p(a) = 0, then x − a is a factor.', '(a + b)² = a² + 2ab + b², so the middle term matters.'], '(a + b)² is not a² + b².', 'x − a is a factor when p(a) = 0', [
    n => [`If p(x) = x² + 3x − 1, what is p(${n})?`, n * n + 3 * n - 1, `${n}² + 3 × ${n} − 1`],
    n => [`x − ${n} is a factor of x² − ${n + 5}x + k. What is k?`, 5 * n, `${n} × ${n + 5} − ${n}²`],
    n => [`What is the coefficient of x in (x + ${n})²?`, 2 * n, `2 × ${n}`]]),
  L(9, 'triangles-circles', 'Triangles, quadrilaterals and circles', ['Angles of a quadrilateral add to 360°.', 'An angle at the centre of a circle is twice the angle at the edge on the same arc.'], 'The angle in a semicircle is always 90°, whatever the size of the circle.', 'angle at centre = 2 × angle at circumference', [
    n => [`An arc makes an angle of ${5 * n + 20}° at the circumference. How many degrees does it make at the centre?`, 10 * n + 40, `2 × ${5 * n + 20}`],
    n => [`Three angles of a quadrilateral are 90°, 80° and ${10 * n + 50}°. How many degrees is the fourth?`, 140 - 10 * n, `360 − 90 − 80 − ${10 * n + 50}`],
    n => [`In a cyclic quadrilateral, one angle is ${10 * n + 60}°. How many degrees is the opposite angle?`, 120 - 10 * n, `180 − ${10 * n + 60}`]]),
  L(9, 'surface-volume', 'Cones, cylinders and spheres', ['A cone holds one third as much as a cylinder with the same base and height.', 'Leave π in the answer unless you are told which value to use.'], 'Use the slant height for a cone’s curved surface, not the vertical height.', 'cone volume = ⅓πr²h', [
    n => [`A cylinder has radius ${n} cm and height 10 cm. Its volume is kπ cubic cm. What is k?`, 10 * n * n, `${n}² × 10`],
    n => [`A cone has radius ${n} cm and height 6 cm. Its volume is kπ cubic cm. What is k?`, 2 * n * n, `${n}² × 6 ÷ 3`],
    n => [`A sphere has radius ${n} cm. Its surface area is kπ square cm. What is k?`, 4 * n * n, `4 × ${n}²`]]),
  L(10, 'real-numbers', 'HCF, LCM and prime factors', ['Every number has exactly one prime factorisation.', 'For any two numbers, HCF × LCM equals their product.'], 'This product rule works for two numbers only, not for three.', 'HCF × LCM = a × b', [
    n => [`The HCF of two numbers is ${n} and their LCM is ${12 * n}. One number is ${3 * n}. What is the other?`, 4 * n, `${n} × ${12 * n} ÷ ${3 * n}`],
    n => [`What is the largest number that divides both ${12 * n} and ${18 * n} exactly?`, 6 * n, `HCF of 12 and 18 is 6, so 6 × ${n}`],
    n => [`Two lights flash every ${2 * n} and ${3 * n} seconds. They flash together now. After how many seconds will they flash together again?`, 6 * n, `LCM of ${2 * n} and ${3 * n} = 6 × ${n}`]]),
  L(10, 'trigonometry', 'Trigonometry and heights', ['In a right triangle, sin = opposite ÷ hypotenuse, cos = adjacent ÷ hypotenuse and tan = opposite ÷ adjacent.', 'tan 45° = 1, so the height equals the distance at 45°.'], 'Opposite and adjacent swap when you switch to the other acute angle.', 'sin²θ + cos²θ = 1', [
    n => [`A tower’s top is seen at 45° from a point ${5 * n} m from its foot. How many metres tall is the tower?`, 5 * n, `${5 * n} × tan 45°`],
    n => [`A ${2 * n} m ladder makes 30° with the ground. How many metres up the wall does it reach?`, n, `${2 * n} × sin 30°`],
    n => [`In a right triangle, the side opposite θ is ${3 * n} and the hypotenuse is ${5 * n}. How long is the third side?`, 4 * n, `√(${5 * n}² − ${3 * n}²)`]]),
  L(10, 'linear-pairs', 'Pairs of linear equations', ['Two different conditions on two unknowns fix both values.', 'Add or subtract the equations to remove one letter, then solve for the other.'], 'Multiply every term, including the constant, when you scale an equation.', 'eliminate one variable, then substitute', [
    n => [`x + y = ${2 * n + 6} and x − y = 6. What is y?`, n, `(${2 * n + 6} − 6) ÷ 2`],
    n => [`2 pencils and 3 pens cost ₹${2 * n + 30}. 2 pencils and 1 pen cost ₹${2 * n + 10}. What does one pen cost in rupees?`, 10, `(${2 * n + 30} − ${2 * n + 10}) ÷ 2`],
    n => [`The sum of two numbers is ${3 * n} and one is twice the other. What is the smaller number?`, n, `${3 * n} ÷ 3`]]),
  L(11, 'sets', 'Sets and Venn diagrams', ['Adding two sets counts the overlap twice, so subtract it once.', 'A set with n elements has 2ⁿ subsets, including the empty set.'], 'Do not forget the empty set and the full set when counting subsets.', 'n(A ∪ B) = n(A) + n(B) − n(A ∩ B)', [
    n => [`n(A) = ${n + 10}, n(B) = 12 and n(A ∩ B) = 5. What is n(A ∪ B)?`, n + 17, `${n + 10} + 12 − 5`],
    n => [`How many subsets does a set of ${n} elements have?`, 2 ** n, `2 multiplied by itself ${n} times`],
    n => [`In a class of 40, ${n + 15} play cricket, 18 play hockey and ${n} play both. How many play neither?`, 7, `40 − (${n + 15} + 18 − ${n})`]]),
  L(11, 'progressions', 'Sequences and series', ['In an arithmetic progression you add a fixed number; in a geometric progression you multiply by one.', 'The sum of an arithmetic progression is the average of its first and last terms times the number of terms.'], 'The nth term uses n − 1 steps, not n.', 'aₙ = a + (n − 1)d', [
    n => [`An AP starts at ${n} with common difference 3. What is its 10th term?`, n + 27, `${n} + 9 × 3`],
    n => [`A GP starts at ${n} with common ratio 2. What is its 5th term?`, 16 * n, `${n} × 2 × 2 × 2 × 2`],
    n => [`What is the sum of the first ${n + 8} natural numbers?`, (n + 8) * (n + 9) / 2, `${n + 8} × ${n + 9} ÷ 2`]]),
  L(11, 'limits', 'Limits and first derivatives', ['If a limit gives 0 ÷ 0, factorise and cancel before putting in the value.', 'The derivative of xⁿ is n × xⁿ⁻¹.'], '0 ÷ 0 does not mean the limit is zero.', 'd/dx(xⁿ) = n xⁿ⁻¹', [
    n => [`What is the limit of (x² − ${n * n}) ÷ (x − ${n}) as x approaches ${n}?`, 2 * n, `x + ${n} at x = ${n}: ${n} + ${n}`],
    n => [`What is the derivative of x³ at x = ${n}?`, 3 * n * n, `3 × ${n}²`],
    n => [`What is the limit of 5x + ${n} as x approaches 2?`, 10 + n, `5 × 2 + ${n}`]]),
  L(12, 'relations', 'Functions and inverses', ['To find f(g(x)), work out g(x) first and put the result into f.', 'An inverse function undoes the original, so solve y = f(x) for x.'], 'f(g(x)) and g(f(x)) are usually different.', 'f⁻¹(y) = x when f(x) = y', [
    n => [`f(x) = 2x + 3 and g(x) = x². What is f(g(${n}))?`, 2 * n * n + 3, `2 × ${n}² + 3`],
    n => [`f(x) = 5x − 4. What is f⁻¹(${5 * n - 4})?`, n, `(${5 * n - 4} + 4) ÷ 5`],
    n => [`How many one-to-one functions are there from a set of 2 elements to a set of ${n + 1} elements?`, n * (n + 1), `${n + 1} × ${n}`]]),
  L(12, 'vectors', 'Vectors and three-dimensional geometry', ['The dot product multiplies matching components and adds them. It is zero when vectors are perpendicular.', 'The size of a vector is the square root of the sum of the squares of its components.'], 'A dot product is a number, not a vector.', 'a · b = a₁b₁ + a₂b₂ + a₃b₃', [
    n => [`What is (1, 2, ${n}) · (3, 1, 2)?`, 5 + 2 * n, `1 × 3 + 2 × 1 + ${n} × 2`],
    n => [`What is the magnitude of the vector (${n}, ${2 * n}, ${2 * n})?`, 3 * n, `√(${n}² + ${2 * n}² + ${2 * n}²)`],
    n => [`(2, ${n}, 1) and (${n}, k, 0) are perpendicular. What is k?`, -2, `−(2 × ${n}) ÷ ${n}`]], true),
  L(12, 'probability', 'Conditional probability', ['Conditional probability looks only at the cases where the given event has happened.', 'For independent events, multiply their probabilities.'], 'P(A | B) and P(B | A) are different questions.', 'P(A | B) = P(A ∩ B) ÷ P(B)', [
    n => [`P(A ∩ B) = ${n}/20 and P(B) = 10/20. What is P(A | B) as a percentage?`, 10 * n, `${n} ÷ 10 × 100`],
    n => [`Of 100 students, 50 play chess and ${5 * n} of those also play carrom. A chess player is chosen. What is the percentage chance that they play carrom?`, 10 * n, `${5 * n} ÷ 50 × 100`],
    n => [`A coin is tossed and one of ${n + 3} numbered cards is drawn. How many equally likely outcomes are there?`, 2 * (n + 3), `2 × ${n + 3}`]])
];
export const schoolLessonIds = grade => schoolLessons.filter(l => l.id.startsWith('class-' + grade + '-')).map(l => l.id);
