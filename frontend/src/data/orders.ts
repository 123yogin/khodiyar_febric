import { Order } from '../types';

export const orders: Order[] = [
  {
    id: '1',
    customer: 'John Doe',
    date: '2023-03-15',
    total: 74.97,
    status: 'Delivered',
    items: [
      { productId: '1', quantity: 3 },
    ],
  },
  {
    id: '2',
    customer: 'Jane Smith',
    date: '2023-03-16',
    total: 49.99,
    status: 'Shipped',
    items: [
      { productId: '2', quantity: 1 },
    ],
  },
  {
    id: '3',
    customer: 'Bob Johnson',
    date: '2023-03-17',
    total: 97.50,
    status: 'Pending',
    items: [
      { productId: '3', quantity: 3 },
    ],
  },
];
