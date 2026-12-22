export const neighbourPairs = [
  {
    id: 'music',
    left: "Tenant: Hi, excuse me. Your music is very loud at night. Could you please turn it down?",
    match: 'music',
    right: "Neighbour: Sorry! I'm having a small party tonight, but I'll lower the music.",
  },
  {
    id: 'dog',
    left: "Tenant: Your dog keeps barking very early in the morning. I can't sleep well.",
    match: 'dog',
    right: "Neighbour: I'm sorry about that. I'll try to keep the dog inside at night.",
  },
  {
    id: 'smell',
    left: "Tenant: There is a bad smell coming from your apartment sometimes.",
    match: 'smell',
    right: "Neighbour: Oh, I didn't realize that. I'll check the problem.",
  },
  {
    id: 'parking',
    left: "Tenant: Could you please stop parking in front of my garage?",
    match: 'parking',
    right: "Neighbour: I'm really sorry. I'll park somewhere else from now on.",
  },
  {
    id: 'washing',
    left: "Tenant: The washing machine is very loud every evening. Can you do the laundry earlier?",
    match: 'washing',
    right: "Neighbour: Of course. That is a good idea. I will try to finish before 8 p.m.",
  },
];

export const vocabPairs = [
  { id: 'undercooked', left: '1. undercooked', match: 'c', right: 'c. not cooked enough' },
  { id: 'chef', left: '2. chef', match: 'e', right: 'e. the main cook in a restaurant' },
  { id: 'patience', left: '3. patience', match: 'b', right: 'b. waiting calmly' },
  { id: 'offer', left: '4. offer', match: 'a', right: 'a. to give something' },
  { id: 'bill', left: '5. bill', match: 'd', right: 'd. the paper showing the total cost' },
];

export const quizSlide7 = [
  { id: 'q1', type: 'mcq', prompt: 'What was wrong with the pasta?', options: ['It was too spicy', 'It was cold', 'It was expensive'], answer: 'It was cold' },
  { id: 'q2', type: 'mcq', prompt: 'What did the waiter offer the customer?', options: ['A dessert', 'A free drink', 'Another table'], answer: 'A free drink' },
  { id: 'q3', type: 'mcq', prompt: 'What happened at the end?', options: ['The customer left angry', 'The food stayed cold', 'The restaurant removed the dish from the bill'], answer: 'The restaurant removed the dish from the bill' },
  { id: 'q4', type: 'fill', prompt: 'The chicken pasta was ____.', answer: 'cold' },
  { id: 'q5', type: 'fill', prompt: 'The waiter offered a free ____.', answer: 'drink' },
  { id: 'q6', type: 'tf', prompt: 'The customer asked for a different dish.', answer: 'False' },
  { id: 'q7', type: 'tf', prompt: 'The waiter listened politely and solved the problem.', answer: 'True' },
];

export const listeningQuestions = [
  { id: 'l1', type: 'mcq', prompt: 'How did the customer want the steak cooked?', options: ['Rare', 'Medium', 'Well done'], answer: 'Medium' },
  { id: 'l2', type: 'mcq', prompt: 'What was wrong with the steak?', options: ['It was cold', 'It was burned', 'It was almost rare'], answer: 'It was almost rare' },
  { id: 'l3', type: 'mcq', prompt: 'What did the waiter do?', options: ['Ignored the customer', 'Apologized and offered help', 'Changed the table'], answer: 'Apologized and offered help' },
  { id: 'l4', type: 'mcq', prompt: 'What else did the customer ask for?', options: ['Salad', 'Soup', 'Fresh fries'], answer: 'Fresh fries' },
  { id: 'l5', type: 'mcq', prompt: 'Where would the waiter take the steak?', options: ['To the manager', 'To the kitchen', 'To another customer'], answer: 'To the kitchen' },
];

export const unjumbleSentences = [
  { id: 's1', words: ['This', 'dish', 'is', 'too', 'spicy.'] },
  { id: 's2', words: ["There's", 'a', 'mistake', 'with', 'my', 'order.'] },
  { id: 's3', words: ['The', 'chicken', 'sandwich', 'is', 'too', 'spicy.'] },
  { id: 's4', words: ['The', 'food', 'is', 'completely', 'cold.'] },
  { id: 's5', words: ['The', 'steak', 'is', 'overcooked.'] },
  { id: 's6', words: ['The', 'steak', 'is', 'undercooked.'] },
  { id: 's7', words: ['This', 'is', 'the', 'wrong', 'order.'] },
];

export const sortGroups = [
  { id: 'explain', label: 'Explaining the problem' },
  { id: 'request', label: 'Making a request' },
  { id: 'respond', label: 'Responding to the apology' },
  { id: 'apologize', label: 'Making an apology' },
];

export const sortItems = [
  { id: 'i1', text: 'There seems to be a mistake', group: 'explain' },
  { id: 'i2', text: "I'm afraid I can't eat this.", group: 'explain' },
  { id: 'i3', text: 'Would you mind waiting?', group: 'request' },
  { id: 'i4', text: 'Could you possibly bring me a cloth?', group: 'request' },
  { id: 'i5', text: "I'd like to order something else, please.", group: 'request' },
  { id: 'i6', text: "It's not your fault.", group: 'respond' },
  { id: 'i7', text: "Don't worry about it.", group: 'respond' },
  { id: 'i8', text: "I'm terribly sorry.", group: 'apologize' },
  { id: 'i9', text: 'I do apologize.', group: 'apologize' },
];

export const situationItems = [
  { id: 'wait', label: "I've been waiting for the waiter for too long",
    good: ["Sorry, could you check on our order, please?", "Sorry, could you tell us how long our order will take?"] },
  { id: 'notice', label: "The waiter doesn't notice you",
    good: ["Excuse me, could you help us, please?", "Sorry, could we have a moment?"] },
  { id: 'takehome', label: "I want to take the rest of the food home",
    good: ["Could I get this to go, please?", "Can I have a box for the rest of the food?"] },
  { id: 'time', label: "I need more time to decide what to order",
    good: ["Could you give us a few more minutes, please?", "Sorry, I'm not ready yet. Give me a bit more time, please."] },
  { id: 'sauce', label: "I'm not sure if this sauce is included in the price",
    good: ["Is the sauce included in the price?", "Do I need to pay extra for the sauce?"] },
  { id: 'music', label: "The music is too loud in the restaurant",
    good: ["Excuse me, the music is a bit loud. Could you turn it down, please?", "Could you turn the music down please?"] },
  { id: 'soup', label: "My soup is cold",
    good: ["Excuse me, the soup is cold, could you heat it, please?"] },
];