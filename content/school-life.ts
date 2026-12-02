import type { SchoolLifeContent } from "./types";

export const schoolLife: SchoolLifeContent = {
  intro: {
    eyebrow: "School life",
    heading: "Busy, happy days beyond the timetable",
    text: "Clubs, house sport, Cultural Day and trips give every child a chance to find something they love, and the friends to share it with.",
    imageSlot: "gallery-football",
  },
  clubs: {
    eyebrow: "Clubs and activities",
    heading: "Something for every child",
    intro: "Primary clubs run on Tuesday and Thursday afternoons; JHS clubs run after lessons. Most clubs are free; any cost is shown below.",
    items: [
      { name: "Football (boys and girls)", when: "Tue and Thu", who: "Basic 2 – JHS 3", text: "Training on the school field and friendly matches against nearby schools." },
      { name: "Cultural troupe", when: "Thu", who: "Basic 3 – JHS 3", text: "Drumming, Adowa and Kpanlogo dance. Performs at Cultural Day and the carol service." },
      { name: "Choir", when: "Tue and Thu", who: "Basic 1 – JHS 3", text: "Sings at assemblies, Independence Day and the end-of-term carol service." },
      { name: "Science and maths club", when: "Tue", who: "Basic 4 – JHS 3", text: "Experiments, puzzles and quiz practice. Enters the regional schools' quiz." },
      { name: "Coding club", when: "Wed", who: "JHS 1 – JHS 3", text: "Scratch, then simple web pages and Python, in the computing lab." },
      { name: "Debate and public speaking", when: "Thu", who: "Basic 5 – JHS 3", text: "Builds confident speakers. Runs the inter-house debate each second term." },
      { name: "Art and craft", when: "Tue", who: "Basic 1 – Basic 6", text: "Painting, beadwork and paper craft. Materials fee GH₵ 50 per term." },
      { name: "Chess and oware", when: "Thu", who: "Basic 3 – JHS 3", text: "Strategy games, old and new. Ends each term with a school tournament." },
      { name: "Young farmers", when: "Tue", who: "Basic 4 – JHS 3", text: "Looks after the school garden; harvest is shown on Farmers' Day." },
    ],
  },
  houses: {
    eyebrow: "Houses",
    heading: "Four houses, named after Ghana's rivers",
    intro: "Every child and teacher belongs to a house. Points are won all year, and the house cup is presented on the last day of the third term.",
    items: [
      { name: "Afram", colour: "Blue", namedFor: "The Afram River" },
      { name: "Densu", colour: "Green", namedFor: "The Densu River" },
      { name: "Pra", colour: "Yellow", namedFor: "The Pra River" },
      { name: "Volta", colour: "Red", namedFor: "The Volta River" },
    ],
    competitions: ["Inter-house athletics", "Inter-house debate", "Quiz and spelling bee", "Cleanest classroom", "Cultural Day performances"],
  },
  calendar: {
    eyebrow: "Through the year",
    heading: "The days children remember",
    // In school-year order, September to July.
    items: [
      { month: "October", name: "Reading Week", text: "Reading logs, visiting authors and a book fair." },
      { month: "November", name: "Inter-house athletics and Cultural Day", text: "Our two biggest days: races on the field, and every region of Ghana in music, dress and food." },
      { month: "December", name: "Farmers' Day and carol service", text: "The young farmers show their harvest, and the term ends with carols for families." },
      { month: "March", name: "Independence Day", text: "March past on the school field, with the choir and the national pledge." },
      { month: "May", name: "Africa Day", text: "Classes research an African country and share what they found at assembly." },
      { month: "July", name: "Speech and prize-giving", text: "Celebrating effort and achievement at the end of the school year." },
    ],
  },
  trips: {
    eyebrow: "Trips",
    heading: "Learning outside the classroom",
    intro: "Every class has at least one trip a year, linked to what they are studying.",
    items: [
      { stage: "Early Years", places: ["Aburi Botanical Gardens", "A local farm and market"] },
      { stage: "Primary", places: ["Tetteh Quarshie Cocoa Farm, Mampong", "Kwame Nkrumah Memorial Park, Accra", "Shai Hills"] },
      { stage: "Junior High", places: ["Akosombo Dam", "Cape Coast Castle", "Kakum National Park"] },
    ],
  },
  gallery: {
    eyebrow: "Gallery",
    heading: "A few moments from the year",
    items: [
      { slot: "gallery-football", caption: "Football club", focus: "50% 20%" },
      { slot: "gallery-drums", caption: "Drumming for Cultural Day" },
      { slot: "gallery-food", caption: "Jollof Wednesdays" },
      { slot: "gallery-art", caption: "Art and craft" },
      { slot: "gallery-oware", caption: "Chess and oware club" },
      { slot: "gallery-music", caption: "Music lessons" },
    ],
  },
  practical: {
    eyebrow: "Practical information",
    heading: "The everyday details",
    items: [
      {
        id: "uniform",
        title: "Uniform",
        paragraphs: [
          "The uniform pack (shirt or dress, shorts or skirt, PE kit and school bag) is bought from the school shop when your child joins. Black school shoes are bought separately.",
          "On Fridays, pupils may come in smart African print instead of uniform.",
        ],
        rows: [
          { label: "Early Years", value: "Green and white checked dress or shirt with green shorts" },
          { label: "Primary", value: "White shirt or blouse, green skirt or shorts, house-colour tie" },
          { label: "Junior High", value: "White shirt or blouse, dark green skirt or trousers, school tie" },
          { label: "PE", value: "House-colour T-shirt, green shorts, white trainers" },
        ],
      },
      {
        id: "transport",
        title: "School bus",
        feature: "transport",
        paragraphs: [
          "Four bus routes run every school day, with a staff member on every bus. Fares are paid per term and depend on the route.",
        ],
        rows: [
          { label: "Route 1", value: "Madina, Ashongman, Pantang · leaves 6:15 am" },
          { label: "Route 2", value: "East Legon, Adjiringanor, Ogbojo · leaves 6:10 am" },
          { label: "Route 3", value: "Adenta, Oyarifa, Teiman · leaves 6:20 am" },
          { label: "Route 4", value: "Peduase, Aburi, Kitase · leaves 6:45 am" },
        ],
      },
      {
        id: "meals",
        title: "Meals",
        feature: "meals",
        paragraphs: [
          "Our kitchen cooks fresh lunch every day. Lunch is included for Early Years; from Basic 1 it is optional, paid termly. Children may bring a packed lunch instead.",
          "Please tell us about any allergies on the admission form.",
        ],
        rows: [
          { label: "Monday", value: "Rice and chicken stew with vegetables" },
          { label: "Tuesday", value: "Yam with kontomire stew and egg" },
          { label: "Wednesday", value: "Jollof rice with chicken" },
          { label: "Thursday", value: "Beans with plantain (red-red)" },
          { label: "Friday", value: "Fried rice with fish and salad" },
        ],
      },
      {
        id: "boarding",
        title: "Boarding",
        feature: "boarding",
        paragraphs: ["Weekly boarding is available for JHS students. Boarders go home on Friday afternoon and return on Sunday evening."],
      },
      {
        id: "health",
        title: "Health and safety",
        paragraphs: [
          "A full-time nurse runs the sick bay. If your child becomes unwell, we call you straight away. We keep a record of allergies and medical needs, and only give medicine with written permission.",
          "Children are collected only by adults named on their pick-up card.",
        ],
      },
      {
        id: "aftercare",
        title: "After-school care",
        paragraphs: [
          "Supervised homework and play until 5:30 pm, Monday to Friday, for a termly fee. Children have a snack at 3:30 pm.",
        ],
      },
    ],
  },
};
