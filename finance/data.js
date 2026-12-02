const transactions = [
  // September 3000
  {
    id: 1,
    type: 'expense',
    category: 'travel',
    amount: 25,
    description: 'Trip to Hobbiton',
    date: '3000-09-22',
  },
  {
    id: 2,
    type: 'expense',
    category: 'food',
    amount: 12,
    description: 'Tea and seed cakes at the Green Dragon',
    date: '3000-09-24',
  },
  {
    id: 3,
    type: 'expense',
    category: 'books',
    amount: 18,
    description: 'Books for Bilbo library',
    date: '3000-09-28',
  },

  // October 3000
  {
    id: 4,
    type: 'expense',
    category: 'housing',
    amount: 30,
    description: 'Repairs at Bag End',
    date: '3000-10-02',
  },
  {
    id: 5,
    type: 'expense',
    category: 'food',
    amount: 15,
    description: 'Pantry supplies for Bilbo',
    date: '3000-10-08',
  },
  {
    id: 6,
    type: 'expense',
    category: 'gardening',
    amount: 10,
    description: 'Seeds for Bag End garden',
    date: '3000-10-15',
  },

  // November 3000
  {
    id: 7,
    type: 'expense',
    category: 'clothing',
    amount: 22,
    description: 'New waistcoat for Bilbo',
    date: '3000-11-03',
  },
  {
    id: 8,
    type: 'expense',
    category: 'food',
    amount: 20,
    description: 'Autumn feast at Bag End',
    date: '3000-11-11',
  },
  {
    id: 9,
    type: 'income',
    category: 'book-income',
    amount: 100,
    description: 'Income from Bilbo travel stories',
    date: '3000-11-20',
  },

  // December 3000
  {
    id: 10,
    type: 'expense',
    category: 'gifts',
    amount: 35,
    description: 'Yule gifts for friends',
    date: '3000-12-01',
  },
  {
    id: 11,
    type: 'expense',
    category: 'food',
    amount: 40,
    description: 'Yule feast at Bag End',
    date: '3000-12-20',
  },
  {
    id: 12,
    type: 'expense',
    category: 'entertainment',
    amount: 15,
    description: 'Music and storytelling for Yule',
    date: '3000-12-25',
  },

  // January 3001
  {
    id: 13,
    type: 'expense',
    category: 'food',
    amount: 18,
    description: 'Winter supplies for Bilbo',
    date: '3001-01-05',
  },
  {
    id: 14,
    type: 'expense',
    category: 'books',
    amount: 25,
    description: 'New maps for Bilbo study',
    date: '3001-01-22',
  },
  {
    id: 15,
    type: 'income',
    category: 'book-income',
    amount: 120,
    description: 'Income from The Hobbit manuscript',
    date: '3001-01-30',
  },

  // February 3001
  {
    id: 16,
    type: 'expense',
    category: 'housing',
    amount: 45,
    description: 'Chimney repairs at Bag End',
    date: '3001-02-02',
  },
  {
    id: 17,
    type: 'expense',
    category: 'food',
    amount: 20,
    description: 'Bilbo favorite cheeses',
    date: '3001-02-10',
  },
  {
    id: 18,
    type: 'expense',
    category: 'travel',
    amount: 30,
    description: 'Visit to the Brandywine Bridge',
    date: '3001-02-18',
  },

  // March 3001
  {
    id: 19,
    type: 'expense',
    category: 'gardening',
    amount: 15,
    description: 'Spring flowers for Bag End',
    date: '3001-03-03',
  },
  {
    id: 20,
    type: 'expense',
    category: 'food',
    amount: 25,
    description: 'Spring luncheon with hobbit friends',
    date: '3001-03-12',
  },
  {
    id: 21,
    type: 'expense',
    category: 'books',
    amount: 20,
    description: 'Writing materials for Bilbo memoirs',
    date: '3001-03-25',
  },

  // April 3001
  {
    id: 22,
    type: 'expense',
    category: 'housing',
    amount: 60,
    description: 'Painting and decorating Bag End',
    date: '3001-04-02',
  },
  {
    id: 23,
    type: 'expense',
    category: 'food',
    amount: 30,
    description: 'Spring picnic in the Shire',
    date: '3001-04-10',
  },
  {
    id: 24,
    type: 'income',
    category: 'book-income',
    amount: 150,
    description: 'Payment for Bilbo travel journal',
    date: '3001-04-20',
  },

  // May 3001
  {
    id: 25,
    type: 'expense',
    category: 'travel',
    amount: 40,
    description: 'Visit to Hobbiton market',
    date: '3001-05-04',
  },
  {
    id: 26,
    type: 'expense',
    category: 'clothing',
    amount: 35,
    description: 'New birthday party waistcoat',
    date: '3001-05-15',
  },
  {
    id: 27,
    type: 'expense',
    category: 'food',
    amount: 50,
    description: 'Special cakes for the birthday party',
    date: '3001-05-28',
  },

  // June 3001
  {
    id: 28,
    type: 'expense',
    category: 'birthday',
    amount: 80,
    description: 'Birthday party decorations',
    date: '3001-06-02',
  },
  {
    id: 29,
    type: 'expense',
    category: 'food',
    amount: 100,
    description: 'Food and drink for birthday guests',
    date: '3001-06-12',
  },
  {
    id: 30,
    type: 'expense',
    category: 'gifts',
    amount: 45,
    description: 'Birthday gifts for Bilbo friends',
    date: '3001-06-22',
  },

  // July 3001
  {
    id: 31,
    type: 'expense',
    category: 'birthday',
    amount: 120,
    description: 'Fireworks for Bilbo birthday',
    date: '3001-07-01',
  },
  {
    id: 32,
    type: 'expense',
    category: 'entertainment',
    amount: 60,
    description: 'Hiring musicians for the party',
    date: '3001-07-10',
  },
  {
    id: 33,
    type: 'income',
    category: 'book-income',
    amount: 200,
    description: 'Income from Bilbo memoirs',
    date: '3001-07-20',
  },

  // August 3001
  {
    id: 34,
    type: 'expense',
    category: 'birthday',
    amount: 150,
    description: 'Final preparations for the birthday feast',
    date: '3001-08-03',
  },
  {
    id: 35,
    type: 'expense',
    category: 'gifts',
    amount: 75,
    description: 'Birthday presents for the guests',
    date: '3001-08-12',
  },
  {
    id: 36,
    type: 'expense',
    category: 'travel',
    amount: 50,
    description: 'Invitations delivered across the Shire',
    date: '3001-08-22',
  },

  // September 3001
  {
    id: 37,
    type: 'expense',
    category: 'birthday',
    amount: 200,
    description: 'Final birthday party arrangements',
    date: '3001-09-01',
  },
  {
    id: 38,
    type: 'expense',
    category: 'food',
    amount: 180,
    description: 'Birthday feast supplies',
    date: '3001-09-10',
  },
  {
    id: 39,
    type: 'expense',
    category: 'birthday',
    amount: 40,
    description: 'Birthday party gifts',
    date: '3001-09-15',
  },
  {
    id: 40,
    type: 'expense',
    category: 'birthday',
    amount: 250,
    description: 'Bilbo 111th birthday party',
    date: '3001-09-22',
  },
  {
    id: 41,
    type: 'income',
    category: 'gift',
    amount: 500,
    description: 'Birthday gifts received by Bilbo',
    date: '3001-09-22',
  },
];

module.exports = {
  transactions,
};
