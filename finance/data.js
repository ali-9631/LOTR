const transactions = [
  // September 1400 SR
  {
    id: 1,
    type: "expense",
    category: "travel",
    amount: 25,
    description: "Trip to Hobbiton",
    date: "1400-09-22",
  },
  {
    id: 2,
    type: "expense",
    category: "food",
    amount: 12,
    description: "Tea and seed cakes at the Green Dragon",
    date: "1400-09-24",
  },
  {
    id: 3,
    type: "expense",
    category: "books",
    amount: 18,
    description: "Books for Bilbo library",
    date: "1400-09-28",
  },

  // October 1400 SR
  {
    id: 4,
    type: "expense",
    category: "housing",
    amount: 30,
    description: "Repairs at Bag End",
    date: "1400-10-02",
  },
  {
    id: 5,
    type: "expense",
    category: "food",
    amount: 15,
    description: "Pantry supplies for Bilbo",
    date: "1400-10-08",
  },
  {
    id: 6,
    type: "expense",
    category: "gardening",
    amount: 10,
    description: "Seeds for Bag End garden",
    date: "1400-10-15",
  },

  // November 1400 SR
  {
    id: 7,
    type: "expense",
    category: "clothing",
    amount: 22,
    description: "New waistcoat for Bilbo",
    date: "1400-11-03",
  },
  {
    id: 8,
    type: "expense",
    category: "food",
    amount: 20,
    description: "Autumn feast at Bag End",
    date: "1400-11-11",
  },
  {
    id: 9,
    type: "income",
    category: "book-income",
    amount: 1000,
    description: "Income from Bilbo travel stories",
    date: "1400-11-20",
  },

  // December 1400 SR
  {
    id: 10,
    type: "expense",
    category: "gifts",
    amount: 35,
    description: "Yule gifts for friends",
    date: "1400-12-01",
  },
  {
    id: 11,
    type: "expense",
    category: "food",
    amount: 40,
    description: "Yule feast at Bag End",
    date: "1400-12-20",
  },
  {
    id: 12,
    type: "expense",
    category: "entertainment",
    amount: 15,
    description: "Music and storytelling for Yule",
    date: "1400-12-25",
  },

  // January 1401 SR
  {
    id: 13,
    type: "expense",
    category: "food",
    amount: 18,
    description: "Winter supplies for Bilbo",
    date: "1401-01-05",
  },
  {
    id: 14,
    type: "expense",
    category: "books",
    amount: 25,
    description: "New maps for Bilbo study",
    date: "1401-01-22",
  },
  {
    id: 15,
    type: "income",
    category: "book-income",
    amount: 490,
    description: "Income from The Hobbit manuscript",
    date: "1401-01-30",
  },

  // February 1401 SR
  {
    id: 16,
    type: "expense",
    category: "housing",
    amount: 45,
    description: "Chimney repairs at Bag End",
    date: "1401-02-02",
  },
  {
    id: 17,
    type: "expense",
    category: "food",
    amount: 20,
    description: "Bilbo favorite cheeses",
    date: "1401-02-10",
  },
  {
    id: 18,
    type: "expense",
    category: "travel",
    amount: 30,
    description: "Visit to the Brandywine Bridge",
    date: "1401-02-18",
  },

  // March 1401 SR
  {
    id: 19,
    type: "expense",
    category: "gardening",
    amount: 15,
    description: "Spring flowers for Bag End",
    date: "1401-03-03",
  },
  {
    id: 20,
    type: "expense",
    category: "food",
    amount: 25,
    description: "Spring luncheon with hobbit friends",
    date: "1401-03-12",
  },
  {
    id: 21,
    type: "expense",
    category: "books",
    amount: 20,
    description: "Writing materials for Bilbo memoirs",
    date: "1401-03-25",
  },

  // April 1401 SR
  {
    id: 22,
    type: "expense",
    category: "housing",
    amount: 60,
    description: "Painting and decorating Bag End",
    date: "1401-04-02",
  },
  {
    id: 23,
    type: "expense",
    category: "food",
    amount: 30,
    description: "Spring picnic in the Shire",
    date: "1401-04-10",
  },
  {
    id: 24,
    type: "income",
    category: "book-income",
    amount: 250,
    description: "Payment for Bilbo travel journal",
    date: "1401-04-20",
  },

  // May 1401 SR
  {
    id: 25,
    type: "expense",
    category: "travel",
    amount: 40,
    description: "Visit to Hobbiton market",
    date: "1401-05-04",
  },
  {
    id: 26,
    type: "expense",
    category: "clothing",
    amount: 35,
    description: "New birthday party waistcoat",
    date: "1401-05-15",
  },
  {
    id: 27,
    type: "expense",
    category: "food",
    amount: 50,
    description: "Special cakes for the birthday party",
    date: "1401-05-28",
  },

  // June 1401 SR
  {
    id: 28,
    type: "expense",
    category: "birthday",
    amount: 80,
    description: "Birthday party decorations",
    date: "1401-06-02",
  },
  {
    id: 29,
    type: "expense",
    category: "food",
    amount: 100,
    description: "Food and drink for birthday guests",
    date: "1401-06-12",
  },
  {
    id: 30,
    type: "expense",
    category: "gifts",
    amount: 45,
    description: "Birthday gifts for Bilbo friends",
    date: "1401-06-22",
  },

  // July 1401 SR
  {
    id: 31,
    type: "expense",
    category: "birthday",
    amount: 120,
    description: "Fireworks for Bilbo birthday",
    date: "1401-07-01",
  },
  {
    id: 32,
    type: "expense",
    category: "entertainment",
    amount: 60,
    description: "Hiring musicians for the party",
    date: "1401-07-10",
  },
  {
    id: 33,
    type: "income",
    category: "book-income",
    amount: 200,
    description: "Income from Bilbo memoirs",
    date: "1401-07-20",
  },

  // August 1401 SR
  {
    id: 34,
    type: "expense",
    category: "birthday",
    amount: 150,
    description: "Final preparations for the birthday feast",
    date: "1401-08-03",
  },
  {
    id: 35,
    type: "expense",
    category: "gifts",
    amount: 75,
    description: "Birthday presents for the guests",
    date: "1401-08-12",
  },
  {
    id: 36,
    type: "expense",
    category: "travel",
    amount: 50,
    description: "Invitations delivered across the Shire",
    date: "1401-08-22",
  },

  // September 1401 SR
  {
    id: 37,
    type: "expense",
    category: "birthday",
    amount: 200,
    description: "Final birthday party arrangements",
    date: "1401-09-01",
  },
  {
    id: 38,
    type: "expense",
    category: "food",
    amount: 180,
    description: "Birthday feast supplies",
    date: "1401-09-10",
  },
  {
    id: 39,
    type: "expense",
    category: "birthday",
    amount: 40,
    description: "Birthday party gifts",
    date: "1401-09-15",
  },
  {
    id: 40,
    type: "expense",
    category: "birthday",
    amount: 250,
    description: "Bilbo 111th birthday party",
    date: "1401-09-22",
  },
];

export { transactions };
