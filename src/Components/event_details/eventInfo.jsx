export const event = {
  title: 'Beach party',
  description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla accumsan, metus ultrices eleifend gravida, nulla nunc varius lectus, nec rutrum justo nibh eu lectus.',
  image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80',
  date: 'October 10 2024',
  time: '04:00 pm',
  location: 'Lekki Beach Lagos, Nigeria',
  tickets: [
    {
    id: 1,
    category: 'single (Early Bird)',
    price: 100,
    charge: 10,
    terms: 'This ticket admits one person',
    noOfTickets: 10
    },
    {
      id: 2,
      category: 'single',
      price: 200,
      charge: 20,
      terms: 'This ticket admits one person',
      noOfTickets: 10
    },
    {
      id: 3,
      category: 'VIP',
      price: 850,
      charge: 85,
      terms: 'This ticket admits one person',
      noOfTickets: 10
    },
    {
      id: 4,
      category: 'Table for 10',
      price: 1000,
      charge: 100,
      terms: 'This ticket admits 10 persons',
      noOfTickets: 10
    }
  ]
}
