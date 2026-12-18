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
// tone is the subject's colour (al-tone-* in index.css).

const numbered = (texts) => texts.map((text, i) => ({ label: String(i + 1), text }));

const FIELD_VISIT = {
  title: 'A visit to the field',
  text: 'A farmer grows rice on two acres. In the fifth week there are a few leafhoppers on each plant, and many spiders too. Spiders eat leafhoppers. An officer counts the insects and says the number of pests is still below the level at which control should start. The officer asks the farmer not to spray now, and to count again after one week.',
};

const SAMPLE = {
  id: 'agriculture-sample',
  title: 'Agriculture sample test',
  minutes: 15,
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
    { subject: 'agronomy', text: 'Growing two or more crops in the same field at the same time is called intercropping.', options: ['True', 'False'], answer: 0, why: 'Intercropped plants share the field in the same season. In crop rotation, one crop follows another.' },
    { subject: 'agronomy', text: 'In rice farming, what does SRI stand for?', options: ['System of Rice Intensification', 'Standard Rice Index', 'Seasonal Rice Irrigation', 'Simple Rice Inspection'], answer: 0, why: 'SRI is the System of Rice Intensification. It uses young seedlings, wide spacing and less water.' },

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
      subject: 'protection', text: 'Match each disease with its crop.',
      match: { left: ['Disease', ['Red rot', 'Late blight', 'Tungro', 'Karnal bunt']], right: ['Crop', ['Wheat', 'Sugarcane', 'Potato', 'Rice']] },
      options: ['a-2, b-3, c-4, d-1', 'a-2, b-4, c-3, d-1', 'a-1, b-3, c-4, d-2', 'a-3, b-2, c-1, d-4'], answer: 0, why: 'Red rot attacks sugarcane, late blight attacks potato, tungro attacks rice and Karnal bunt attacks wheat.',
    },
    { subject: 'protection', text: 'Young rice plants show “dead hearts”. Which pest is the likely cause?', options: ['Leaf folder', 'Rice bug', 'Stem borer', 'Thrips'], answer: 2, why: 'The stem borer larva feeds inside the stem, so the middle shoot dries up. This is a dead heart.' },
    { subject: 'protection', passage: FIELD_VISIT, text: 'Why does the officer ask the farmer not to spray now?', options: ['Leafhoppers do not harm rice', 'Rice cannot be sprayed in the fifth week', 'The spiders have eaten all the pests', 'The pests are still few, and spiders are eating them'], answer: 3, why: 'The pests are below the level for control. A spray could also kill the spiders, and then the pests could increase.' },
    { subject: 'protection', passage: FIELD_VISIT, text: 'What is the level at which control should start called?', options: ['Lethal dose', 'Economic threshold level', 'Field capacity', 'Waiting period'], answer: 1, why: 'At the economic threshold level, control starts before the pests cause a loss greater than the cost of control.' },
    { subject: 'protection', text: 'Which fungicide was first used against downy mildew of grapes?', options: ['Bordeaux mixture', 'Mancozeb', 'Carbendazim', 'Captan'], answer: 0, why: 'Bordeaux mixture is made from copper sulphate and lime. Millardet developed it in France in the 1880s.' },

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
    { subject: 'horticulture', text: 'Who is known as the father of the Green Revolution in India?', options: ['M. S. Swaminathan', 'Verghese Kurien', 'Norman Borlaug', 'Salim Ali'], answer: 0, why: 'M. S. Swaminathan led the work in India. Verghese Kurien is known for the White Revolution in milk.' },
    { subject: 'horticulture', text: 'Golden Rice contains ________, which the body turns into vitamin A.', options: ['Lycopene', 'Beta-carotene', 'Chlorophyll', 'Anthocyanin'], answer: 1, why: 'Beta-carotene gives Golden Rice its yellow colour. The body turns it into vitamin A.' },
  ],
};

export const EXAM_PAPERS = { [SAMPLE.id]: SAMPLE };
