// The free sample test, with every type of question. Real tests must come from the server, without the answers: a student can
// read anything in this file.
//
// A question:
//   subject, text, why
//   type        'one' (default): options, and answer is the position of the right one
//               'many': options, and answer is a list of positions; all of them and no others must be chosen
//               'number': answer is a number, with unit and, if a near answer counts, within
//   options     texts, or pictures as { picture, alt }
// and, where it has them:
//   passage     { title, text }, shown before the question
//   statements  [{ label, text }]
//   match       { left: [name, items], right: [name, items] }
//   table       { head: [...], rows: [[...]] }
//   picture     { src, alt }
//   formula     a formula on a line of its own
// Fractions, roots, integrals, sums, matrices and chemical formulas can be used in every text: see utils/mathText.js.
// tone is the subject's colour (al-tone-* in index.css).
//
// Time: minutes on the test is one time for all of it. When every subject has minutes too, each section has its own time, which
// runs only while that section is open. The minutes of the test are then those of its sections together.

const numbered = (texts) => texts.map((text, i) => ({ label: String(i + 1), text }));

const FIELD_VISIT = {
  title: 'A visit to the field',
  text: 'A farmer grows rice on two acres. In the fifth week there are a few leafhoppers on each plant, and many spiders too. Spiders eat leafhoppers. An officer counts the insects and says the number of pests is still below the level at which control should start. The officer asks the farmer not to spray now, and to count again after one week.',
};

const SPRAY_DAY = {
  title: 'Meena and the tomato field',
  text: `Meena grows tomatoes on one acre and sells them at the village market. At the end of May she finds fruit borers in many plants. She counts them, and there are more than the level at which control should start.\nOn the morning of 1 June she sprays a pesticide. She wears gloves, a mask and long sleeves, and she does not spray against the wind. The label says: “Waiting period: 7 days. Do not pick the fruit before the waiting period is over.”\nOn 3 June a trader offers her a good price if she picks the fruit on the same day. Her neighbour says that washing the fruit is enough. Meena reads the label again and decides to wait.`,
};

const SAMPLE = {
  id: 'agriculture-sample',
  title: 'Agriculture sample test',
  picture: 'images/exam-icar.webp', // the small picture beside the title
  minutes: 40,
  marks: { right: 1, wrong: 0.25 },
  subjects: [
    { id: 'agronomy', name: 'Agronomy', tone: 'sun' },
    { id: 'soil', name: 'Soil science', tone: 'peach' },
    { id: 'protection', name: 'Plant protection', tone: 'blue' },
    { id: 'horticulture', name: 'Horticulture and genetics', tone: 'green' },
  ],
  questions: [
    { subject: 'agronomy', text: 'Which of these is a Rabi season crop?', options: ['Cotton', 'Mustard', 'Jute', 'Pearl millet'], answer: 1, why: 'Mustard is sown around October and harvested around March, which is the Rabi season.' },
    { subject: 'agronomy', type: 'number', text: 'Rows are 20 cm apart and plants are 10 cm apart in each row. How many plants are there in one square metre?', answer: 50, unit: 'plants', why: 'Each plant has 0.20 m × 0.10 m = 0.02 square metre. 1 ÷ 0.02 = 50 plants.' },
    {
      subject: 'agronomy', text: 'Which amount of nitrogen gave the most extra grain for each kilogram of nitrogen?',
      table: { head: ['Nitrogen (kg/ha)', 'Extra grain (kg/ha)'], rows: [['40', '800'], ['80', '1,400'], ['120', '1,800'], ['160', '2,000']] },
      options: ['40 kg', '80 kg', '120 kg', '160 kg'], answer: 0, why: '800 ÷ 40 = 20 kg of grain for each kg of nitrogen. The others give 17.5, 15 and 12.5 kg.',
    },
    {
      subject: 'agronomy', type: 'number', text: 'On day t, a crop adds 6t kg of dry matter per hectare. How much dry matter does it add in the first 10 days?',
      formula: 'W = ∫{0}{10} 6t dt',
      answer: 300, unit: 'kg/ha', why: '∫{0}{10} 6t dt = 3 × 10^{2} − 3 × 0^{2} = 300 kg/ha.',
    },
    { subject: 'agronomy', text: 'Which formula gives the harvest index?', options: ['{total dry weight above the ground}/{grain weight} × 100', '{grain weight}/{straw weight} × 100', '{grain weight}/{total dry weight above the ground} × 100', '{straw weight}/{grain weight} × 100'], answer: 2, why: 'The harvest index is the share of grain in the whole dry weight above the ground.' },
    {
      subject: 'agronomy', text: 'The chart shows the rain and the water a crop needs. In which month is the shortage the largest?',
      picture: { src: 'images/questions/rain-chart.svg', alt: 'A chart of rain and crop need in millimetres. June: rain 60, need 100. July: rain 180, need 120. August: rain 160, need 130. September: rain 70, need 140.' },
      options: ['June', 'July', 'August', 'September'], answer: 3, why: 'September is short of 140 − 70 = 70 mm. June is short of only 40 mm, and July and August have more rain than the crop needs.',
    },
    { subject: 'agronomy', type: 'number', text: 'A field needs 46 kg of nitrogen. Urea has 46% nitrogen. How much urea is needed?', answer: 100, unit: 'kg', why: '46 ÷ 0.46 = 100 kg of urea.' },
    {
      subject: 'agronomy', text: 'This is the equation of photosynthesis. What is missing?',
      formula: '6CO_{2} + 6H_{2}O → ? + 6O_{2}',
      options: ['C_{6}H_{12}O_{6}', 'C_{12}H_{22}O_{11}', 'CH_{4}', 'C_{2}H_{5}OH'], answer: 0, why: 'Plants make glucose, C_{6}H_{12}O_{6}, from carbon dioxide and water with the energy of light. Both sides then have 6 C, 12 H and 18 O.',
    },
    { subject: 'agronomy', type: 'many', text: 'Which of these are pulse crops?', options: ['Chickpea', 'Sesame', 'Black gram', 'Pigeon pea'], answer: [0, 2, 3], why: 'Chickpea, black gram and pigeon pea are pulses. Sesame is an oilseed.' },
    {
      subject: 'agronomy', text: 'The yield Y (kg/ha) depends on the nitrogen N (kg/ha). Which amount of nitrogen gives the highest yield?',
      formula: 'Y = 2000 + 20N − 0.1N^{2}, {dY}/{dN} = 0',
      options: ['50 kg/ha', '100 kg/ha', '200 kg/ha', '400 kg/ha'], answer: 1, why: '{dY}/{dN} = 20 − 0.2N = 0 gives N = 100. Because {d^{2}Y}/{dN^{2}} = −0.2 < 0, this is the highest point.',
    },
    {
      subject: 'agronomy', type: 'number', text: 'A farmer wants to give 5 cm of water to a wheat field of half a hectare. The pump moves 25 m^{3} of water in one hour, and no water is lost on the way. The formula gives the time from the area A, the depth d and the flow Q. How many hours must the pump run?',
      formula: 't = {A × d}/{Q}',
      answer: 10, unit: 'hours', why: 'A = 5,000 m^{2} and d = 0.05 m, so the field needs 250 m^{3}. t = {250}/{25} = 10 hours.',
    },
    {
      subject: 'agronomy', text: 'Match each crop with its main use.',
      match: { left: ['Crop', ['Mustard', 'Jute', 'Sugarcane', 'Berseem']], right: ['Main use', ['Fibre', 'Fodder', 'Oil', 'Sugar']] },
      options: ['a-1, b-3, c-4, d-2', 'a-3, b-1, c-4, d-2', 'a-3, b-2, c-4, d-1', 'a-4, b-1, c-3, d-2'], answer: 1, why: 'Mustard gives oil, jute gives fibre, sugarcane gives sugar and berseem is fodder for animals.',
    },
    {
      subject: 'agronomy', text: 'Which of these statements about zero tillage are right?',
      statements: numbered(['The seed is sown without ploughing the field.', 'It saves fuel and time.', 'The field must be ploughed many times before sowing.']),
      options: ['1 only', '3 only', '1 and 3 only', '1 and 2 only'], answer: 3, why: 'In zero tillage, the seed goes straight into the field without ploughing, which saves fuel and time.',
    },

    {
      subject: 'soil', text: 'Which layer in the picture is the subsoil?',
      picture: { src: 'images/questions/soil-layers.svg', alt: 'A cut through the soil with four numbered layers. 1 is a thin dark layer with dead leaves. 2 is dark soil with many roots. 3 is lighter, thicker soil with few roots. 4 is rock.' },
      options: ['Layer 1', 'Layer 2', 'Layer 3', 'Layer 4'], answer: 2, why: 'Layer 1 is dead plant material, layer 2 is the topsoil, layer 3 is the subsoil and layer 4 is rock.',
    },
    { subject: 'soil', type: 'number', text: 'Wet soil weighs 120 g. After drying in an oven it weighs 100 g. What is the moisture content, based on the dry weight?', answer: 20, unit: '%', why: 'The water weighs 120 − 100 = 20 g. 20 ÷ 100 × 100 = 20%.' },
    { subject: 'soil', type: 'many', text: 'Which of these are micronutrients for plants?', options: ['Zinc', 'Potassium', 'Boron', 'Iron'], answer: [0, 2, 3], why: 'Plants need only a little zinc, boron and iron. Potassium is a major nutrient, like nitrogen and phosphorus.' },
    { subject: 'soil', text: 'Which bacteria fix nitrogen inside the root nodules of legumes?', options: ['Azotobacter', 'Nitrosomonas', 'Pseudomonas', 'Rhizobium'], answer: 3, why: 'Rhizobium lives in the root nodules of legumes. Azotobacter also fixes nitrogen, but it lives freely in the soil.' },
    {
      subject: 'soil', text: 'Read the assertion and the reason. Which answer is right?',
      statements: [{ label: 'Assertion', text: 'Black cotton soil cracks deeply when it is dry.' }, { label: 'Reason', text: 'It has a lot of montmorillonite clay, which shrinks when it loses water.' }],
      options: ['Both are true, and the reason explains the assertion', 'Both are true, but the reason does not explain the assertion', 'Only the assertion is true', 'Only the reason is true'], answer: 0, why: 'Montmorillonite takes in water between its layers. The soil swells when wet, then shrinks and cracks when dry.',
    },
    {
      subject: 'soil', text: 'In a soil solution, [H^{+}] = 10^{−5} mol/L. What is the pH?',
      formula: 'pH = −log_{10}[H^{+}]',
      options: ['5', '7', '9', '10'], answer: 0, why: '−log_{10}(10^{−5}) = 5. A pH below 7 is acidic.',
    },
    {
      subject: 'soil', text: 'Gypsum is used to improve a sodic soil. Which salt forms and is washed away by water?',
      formula: 'Na_{2}–clay + CaSO_{4} → Ca–clay + ?',
      options: ['NaOH', 'CaCO_{3}', 'Na_{2}SO_{4}', 'NaCl'], answer: 2, why: 'Ca^{2+} takes the place of 2 Na^{+} on the clay. The sodium leaves as Na_{2}SO_{4}, which dissolves in water.',
    },
    {
      subject: 'soil', type: 'number', text: 'A soil has a bulk density ρ_{b} = 1.3 g/cm^{3} and a particle density ρ_{p} = 2.6 g/cm^{3}. What is its porosity?',
      formula: 'Porosity = (1 − {ρ_{b}}/{ρ_{p}}) × 100',
      answer: 50, unit: '%', why: '{1.3}/{2.6} = 0.5, so the porosity is (1 − 0.5) × 100 = 50%.',
    },
    { subject: 'soil', type: 'number', text: 'A dry block of soil weighs 260 g. Its volume is 200 cubic centimetres. What is its bulk density?', answer: 1.3, unit: 'g/cm³', why: 'Bulk density is dry weight divided by volume: 260 ÷ 200 = 1.3 g/cm³.' },
    { subject: 'soil', type: 'many', text: 'In which forms do plant roots mainly take up nitrogen?', options: ['NO_{3}^{−}', 'N_{2}', 'NH_{4}^{+}', 'K^{+}'], answer: [0, 2], why: 'Roots take up nitrate, NO_{3}^{−}, and ammonium, NH_{4}^{+}. N_{2} gas must first be fixed, and K^{+} is potassium.' },
    {
      subject: 'soil', text: 'Stokes’ law gives the speed at which a soil particle of radius r sinks in water. The radius becomes twice as large. What happens to the speed v?',
      formula: 'v = {2}/{9} × {(ρ_{p} − ρ_{w}) g r^{2}}/{η}',
      options: ['It becomes 2 times as large', 'It becomes 4 times as large', 'It becomes √{2} times as large', 'It becomes {1}/{4} as large'], answer: 1, why: 'v ∝ r^{2}, and (2r)^{2} = 4r^{2}. This is why sand sinks fast and clay stays in the water for a long time.',
    },
    {
      subject: 'soil', text: 'Which field needs lime the most?',
      table: { head: ['Field', 'Soil pH'], rows: [['A', '7.2'], ['B', '6.8'], ['C', '5.0'], ['D', '8.9']] },
      options: ['Field A', 'Field B', 'Field C', 'Field D'], answer: 2, why: 'Lime is used to correct acidic soil. Field C has the lowest pH, so it is the most acidic.',
    },
    {
      subject: 'soil', text: 'Which picture shows a platy soil structure?',
      options: [
        { picture: 'images/questions/structure-granular.svg', alt: 'Many small round crumbs.' },
        { picture: 'images/questions/structure-blocky.svg', alt: 'Blocks about as wide as they are high.' },
        { picture: 'images/questions/structure-columnar.svg', alt: 'Tall narrow columns with round tops.' },
        { picture: 'images/questions/structure-platy.svg', alt: 'Thin flat sheets lying on each other.' },
      ],
      answer: 3, why: 'In a platy structure the soil lies in thin flat sheets. Water and roots pass through it slowly.',
    },

    {
      subject: 'protection', text: 'Match each disease with its crop.',
      match: { left: ['Disease', ['Red rot', 'Late blight', 'Tungro', 'Karnal bunt']], right: ['Crop', ['Wheat', 'Sugarcane', 'Potato', 'Rice']] },
      options: ['a-2, b-3, c-4, d-1', 'a-2, b-4, c-3, d-1', 'a-1, b-3, c-4, d-2', 'a-3, b-2, c-1, d-4'], answer: 0, why: 'Red rot attacks sugarcane, late blight attacks potato, tungro attacks rice and Karnal bunt attacks wheat.',
    },
    { subject: 'protection', text: 'Young rice plants show “dead hearts”. Which pest is the likely cause?', options: ['Leaf folder', 'Rice bug', 'Stem borer', 'Thrips'], answer: 2, why: 'The stem borer larva feeds inside the stem, so the middle shoot dries up. This is a dead heart.' },
    { subject: 'protection', passage: FIELD_VISIT, text: 'Why does the officer ask the farmer not to spray now?', options: ['Leafhoppers do not harm rice', 'Rice cannot be sprayed in the fifth week', 'The spiders have eaten all the pests', 'The pests are still few, and spiders are eating them'], answer: 3, why: 'The pests are below the level for control. A spray could also kill the spiders, and then the pests could increase.' },
    { subject: 'protection', passage: FIELD_VISIT, text: 'What is the level at which control should start called?', options: ['Lethal dose', 'Economic threshold level', 'Field capacity', 'Waiting period'], answer: 1, why: 'At the economic threshold level, control starts before the pests cause a loss greater than the cost of control.' },
    {
      subject: 'protection', text: 'Copper sulphate and lime are mixed to make Bordeaux mixture. Which copper compound forms?',
      formula: 'CuSO_{4} + Ca(OH)_{2} → ? + CaSO_{4}',
      options: ['Cu(OH)_{2}', 'CuO', 'CuCO_{3}', 'CuCl_{2}'], answer: 0, why: 'Copper hydroxide, Cu(OH)_{2}, forms. Its copper stops fungus spores from growing on the leaves.',
    },
    {
      subject: 'protection', type: 'number', text: 'After a spray, the residue on a leaf is N_{0} = 80 mg/kg. Half of it is lost in every T = 5 days. How much is left after t = 15 days?',
      formula: 'N(t) = N_{0} e^{−λt} = N_{0} ({1}/{2})^{t/T}, λ = {ln 2}/{T}',
      answer: 10, unit: 'mg/kg', why: '{t}/{T} = {15}/{5} = 3, so N = 80 × ({1}/{2})^{3} = {80}/{8} = 10 mg/kg.',
    },
    {
      subject: 'protection', text: 'The number of pests N grows as in the formula, where K, a and r are greater than 0. Which number does N come close to after a very long time?',
      formula: 'N(t) = {K}/{1 + a e^{−rt}}, lim{t→∞} N(t) = ?',
      options: ['0', '{K}/{1 + a}', 'K', '∞'], answer: 2, why: 'lim{t→∞} e^{−rt} = 0, so N comes close to {K}/{1 + 0} = K, the most that the field can feed. {K}/{1 + a} is the number at the start.',
    },
    {
      subject: 'protection', text: 'Read the two statements about integrated pest management (IPM). Which answer is right?',
      statements: [{ label: 'Statement I', text: 'IPM uses several methods together, such as strong varieties, clean fields, traps, natural enemies and, when it is needed, pesticides.' }, { label: 'Statement II', text: 'In IPM, a chemical pesticide is sprayed first, on fixed dates, even when there are very few pests in the field.' }],
      options: ['Both statements are right', 'Both statements are wrong', 'Only statement I is right', 'Only statement II is right'], answer: 2, why: 'IPM joins several methods and uses a pesticide only when the pests reach the level at which control should start.',
    },
    {
      subject: 'protection', text: 'The legs and wings of an insect are joined to which part?',
      picture: { src: 'images/questions/insect.svg', alt: 'An insect seen from above with four numbered parts. 1 is a thin feeler. 2 is the small front part with the eyes. 3 is the middle part. 4 is the long back part.' },
      options: ['Part 1', 'Part 2', 'Part 3', 'Part 4'], answer: 2, why: 'Part 3 is the thorax, which carries the legs and wings. Part 1 is an antenna, part 2 the head and part 4 the abdomen.',
    },
    { subject: 'protection', passage: SPRAY_DAY, text: 'What is the first day on which Meena can pick the tomatoes safely?', options: ['3 June', '5 June', '8 June', '15 June'], answer: 2, why: 'She sprayed on 1 June and must wait 7 days: 1 + 7 = 8 June.' },
    {
      subject: 'protection', text: 'Which label is used in India for the most poisonous pesticides?',
      options: [
        { picture: 'images/questions/label-green.svg', alt: 'A diamond with a green lower half.' },
        { picture: 'images/questions/label-red.svg', alt: 'A diamond with a red lower half.' },
        { picture: 'images/questions/label-yellow.svg', alt: 'A diamond with a yellow lower half.' },
        { picture: 'images/questions/label-blue.svg', alt: 'A diamond with a blue lower half.' },
      ],
      answer: 1, why: 'Red means extremely toxic. Yellow, blue and green follow, with green for the least toxic.',
    },
    { subject: 'protection', text: 'What does a sex pheromone trap usually catch?', options: ['Birds that eat insects', 'Every insect in the field', 'Male insects of one species', 'Spiders'], answer: 2, why: 'The trap smells like a female of one species, so the males of that species fly to it.' },

    { subject: 'horticulture', text: 'A farmer wants mango plants that are the same as the mother tree. Which method is commonly used?', options: ['Sowing seeds', 'Suckers', 'Grafting', 'Bulbs'], answer: 2, why: 'Grafting joins a shoot of the chosen tree to a rootstock, so the fruit stays the same as the mother tree.' },
    {
      subject: 'horticulture', text: 'Which leaf has parallel veins?',
      options: [
        { picture: 'images/questions/leaf-pinnate.svg', alt: 'An oval leaf. Side veins branch from one middle vein.' },
        { picture: 'images/questions/leaf-palmate.svg', alt: 'A leaf with five points. One vein goes to each point.' },
        { picture: 'images/questions/leaf-parallel.svg', alt: 'A long narrow leaf. The veins run side by side to the tip.' },
        { picture: 'images/questions/leaf-round.svg', alt: 'A round leaf. Veins spread out from its centre.' },
      ],
      answer: 2, why: 'Parallel veins run side by side along the leaf, as in rice, wheat and maize.',
    },
    {
      subject: 'horticulture', text: 'Which of these statements are right?',
      statements: numbered(['Ethylene starts ripening in bananas.', 'Bananas go on ripening after harvest.', 'Grapes go on ripening after harvest, like bananas.']),
      options: ['1 only', '1 and 2 only', '2 and 3 only', '1, 2 and 3'], answer: 1, why: 'Bananas ripen after harvest, and ethylene starts it. Grapes must ripen on the plant.',
    },
    {
      subject: 'horticulture', text: 'Put the steps of T-budding in the right order.',
      statements: [{ label: 'P', text: 'Push the bud under the bark of the rootstock.' }, { label: 'Q', text: 'Cut the bark of the rootstock in the shape of a T.' }, { label: 'R', text: 'After the bud has joined, cut off the top of the rootstock.' }, { label: 'S', text: 'Tie the bud with a plastic strip.' }],
      options: ['P → Q → S → R', 'Q → P → S → R', 'Q → S → P → R', 'R → Q → P → S'], answer: 1, why: 'First comes the T cut, then the bud goes in and is tied. The top is cut off only after the bud has joined.',
    },
    { subject: 'horticulture', text: 'Golden Rice contains ________, which the body turns into vitamin A.', options: ['Lycopene', 'Beta-carotene', 'Chlorophyll', 'Anthocyanin'], answer: 1, why: 'Beta-carotene gives Golden Rice its yellow colour. The body turns it into vitamin A.' },
    { subject: 'horticulture', text: 'Fruit trees are planted in equal triangles with side a. What is the distance between two rows?', options: ['√{2} a', '{√{3}}/{2} a', '{a}/{2}', 'a^{2}'], answer: 1, why: 'The distance between rows is the height of the triangle: √{a^{2} − ({a}/{2})^{2}} = {√{3}}/{2} a.' },
    {
      subject: 'horticulture', type: 'number', text: 'Eight seedlings are 2, 4, 4, 4, 5, 5, 7 and 9 cm high. The mean is bar{x} = 5 cm. What is the standard deviation σ?',
      formula: 'σ = √{{1}/{n} Σ{i=1}{n} (x_{i} − bar{x})^{2}}',
      answer: 2, unit: 'cm', why: 'Σ{i=1}{8} (x_{i} − 5)^{2} = 9 + 1 + 1 + 1 + 0 + 0 + 4 + 16 = 32, and √{{32}/{8}} = √{4} = 2 cm.',
    },
    {
      subject: 'horticulture', text: 'Two tall pea plants (Tt) are crossed, as in the table. Which part of the young plants is expected to be short (tt)?',
      table: { head: ['Tt × Tt', 'T', 't'], rows: [['T', 'TT', 'Tt'], ['t', 'Tt', 'tt']] },
      options: ['{1}/{2}', '{3}/{4}', '{1}/{3}', '{1}/{4}'], answer: 3, why: 'One of the four boxes is tt, so {1}/{4} of the plants are expected to be short. The other {3}/{4} are tall.',
    },
    {
      subject: 'horticulture', type: 'number', text: 'Five mango trees gave 12, 14, 16, 18 and 20 kg of fruit. What is the mean yield of a tree?',
      formula: 'bar{x} = {Σx}/{n}',
      answer: 16, unit: 'kg', why: 'Σx = 12 + 14 + 16 + 18 + 20 = 80 and n = 5, so the mean is {80}/{5} = 16 kg.',
    },
    {
      subject: 'horticulture', text: 'Match each plant with the part used to grow new plants.',
      match: { left: ['Plant', ['Banana', 'Potato', 'Onion', 'Rose']], right: ['Part', ['Bulb', 'Stem cutting', 'Sucker', 'Tuber']] },
      options: ['a-3, b-1, c-4, d-2', 'a-4, b-3, c-1, d-2', 'a-2, b-4, c-1, d-3', 'a-3, b-4, c-1, d-2'], answer: 3, why: 'Banana grows from suckers, potato from tubers, onion from bulbs and rose from stem cuttings.',
    },
    {
      subject: 'horticulture', text: 'On which part of the flower must pollen land before seeds can form?',
      picture: { src: 'images/questions/flower.svg', alt: 'A flower cut open, with four numbered parts. 1 is a petal. 2 is the top of a thin stalk at the side. 3 is the top of the thick stalk in the middle. 4 is the round base of the middle stalk.' },
      options: ['Part 1', 'Part 2', 'Part 3', 'Part 4'], answer: 2, why: 'Part 3 is the stigma, which catches the pollen. Part 1 is a petal, part 2 an anther and part 4 the ovary.',
    },
    {
      subject: 'horticulture', text: 'Farm 1 buys 2 mango and 3 guava plants. Farm 2 buys 1 mango and 4 guava plants. A mango plant costs ₹50 and a guava plant ₹20. Which matrix shows what each farm pays?',
      formula: 'matrix{2,3;1,4} × matrix{50;20} = ?',
      options: ['matrix{130;160}', 'matrix{100;80}', 'matrix{160;130}', 'matrix{160;90}'], answer: 2, why: 'Farm 1: 2 × 50 + 3 × 20 = 160. Farm 2: 1 × 50 + 4 × 20 = 130.',
    },
  ],
};

// The same test, short, with a time for each section
const SECTION_MINUTES = 10;
const SECTIONS_SAMPLE = {
  ...SAMPLE,
  id: 'agriculture-sections',
  title: 'Sample test with section times',
  minutes: SECTION_MINUTES * SAMPLE.subjects.length,
  subjects: SAMPLE.subjects.map((s) => ({ ...s, minutes: SECTION_MINUTES })),
  questions: SAMPLE.subjects.flatMap(({ id }) => SAMPLE.questions.filter((q) => q.subject === id).slice(0, 5)),
};

export const EXAM_PAPERS = { [SAMPLE.id]: SAMPLE, [SECTIONS_SAMPLE.id]: SECTIONS_SAMPLE };
