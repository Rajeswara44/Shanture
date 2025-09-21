const mongoose = require('mongoose');
const { faker } = require('@faker-js/faker');
const moment = require('moment');
require('dotenv').config();

// Import models
const Customer = require('../models/Customer');
const Product = require('../models/Product');
const Order = require('../models/Order');

const connectDB = require('../config/db');

// Connect to MongoDB
connectDB();

const regions = ['North', 'South', 'East', 'West', 'Central'];
const customerTypes = ['Individual', 'Business', 'Enterprise'];
const productCategories = ['Electronics', 'Clothing', 'Home & Garden', 'Sports', 'Books', 'Health & Beauty', 'Automotive', 'Food & Beverage'];
const orderStatuses = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
const paymentMethods = ['Credit Card', 'Debit Card', 'PayPal', 'Bank Transfer', 'Cash on Delivery'];
const paymentStatuses = ['Pending', 'Paid', 'Failed', 'Refunded'];

async function seedCustomers(count = 50) {
  console.log('Seeding customers...');

  const customers = [];
  for (let i = 0; i < count; i++) {
    customers.push({
      name: faker.person.fullName(),
      email: faker.internet.email(),
      region: faker.helpers.arrayElement(regions),
      type: faker.helpers.arrayElement(customerTypes),
      phone: faker.phone.number(),
      address: {
        street: faker.location.streetAddress(),
        city: faker.location.city(),
        state: faker.location.state(),
        zipCode: faker.location.zipCode(),
        country: 'USA'
      }
    });
  }

  await Customer.insertMany(customers);
  console.log(`${count} customers seeded successfully`);
  return customers;
}

async function seedProducts(count = 100) {
  console.log('Seeding products...');

  const products = [];
  for (let i = 0; i < count; i++) {
    const category = faker.helpers.arrayElement(productCategories);
    const price = parseFloat(faker.commerce.price({ min: 10, max: 1000 }));
    const cost = price * faker.number.float({ min: 0.3, max: 0.8 });

    products.push({
      name: faker.commerce.productName(),
      description: faker.commerce.productDescription(),
      category,
      subcategory: faker.commerce.department(),
      price,
      cost,
      sku: `SKU-${faker.string.alphanumeric(8).toUpperCase()}`,
      stock: faker.number.int({ min: 0, max: 500 }),
      minStock: faker.number.int({ min: 5, max: 20 }),
      brand: faker.company.name(),
      supplier: faker.company.name(),
      weight: faker.number.float({ min: 0.1, max: 50 }),
      dimensions: {
        length: faker.number.float({ min: 1, max: 100 }),
        width: faker.number.float({ min: 1, max: 100 }),
        height: faker.number.float({ min: 1, max: 100 })
      },
      tags: faker.lorem.words(3).split(' ')
    });
  }

  await Product.insertMany(products);
  console.log(`${count} products seeded successfully`);
  return products;
}

async function seedOrders(customers, products, count = 500) {
  console.log('Seeding orders...');

  const orders = [];
  const startDate = moment().subtract(2, 'years').toDate();
  const endDate = new Date();

  for (let i = 0; i < count; i++) {
    const customer = faker.helpers.arrayElement(customers);
    const orderDate = faker.date.between({ start: startDate, end: endDate });
    const itemCount = faker.number.int({ min: 1, max: 5 });

    const items = [];
    let subtotal = 0;

    for (let j = 0; j < itemCount; j++) {
      const product = faker.helpers.arrayElement(products);
      const quantity = faker.number.int({ min: 1, max: 10 });
      const discount = faker.number.float({ min: 0, max: product.price * 0.3 });

      items.push({
        product: product._id,
        quantity,
        price: product.price,
        discount,
        total: quantity * product.price - discount
      });

      subtotal += quantity * product.price - discount;
    }

    const tax = subtotal * 0.08; // 8% tax
    const shipping = faker.number.float({ min: 0, max: 50 });
    const discount = faker.number.float({ min: 0, max: subtotal * 0.1 });
    const total = subtotal + tax + shipping - discount;

    orders.push({
      orderNumber: `ORD-${faker.string.alphanumeric(8).toUpperCase()}`,
      customer: customer._id,
      items,
      subtotal,
      tax,
      shipping,
      discount,
      total,
      status: faker.helpers.arrayElement(orderStatuses),
      orderDate,
      reportDate: orderDate,
      paymentMethod: faker.helpers.arrayElement(paymentMethods),
      paymentStatus: faker.helpers.arrayElement(paymentStatuses),
      shippingAddress: customer.address,
      notes: faker.lorem.sentence()
    });
  }

  await Order.insertMany(orders);
  console.log(`${count} orders seeded successfully`);
  return orders;
}

async function clearDatabase() {
  console.log('Clearing existing data...');
  await Customer.deleteMany({});
  await Product.deleteMany({});
  await Order.deleteMany({});
  await mongoose.connection.collection('analyticsreports').drop().catch(() => {});
  console.log('Database cleared');
}

async function seedDatabase() {
  try {
    await clearDatabase();

    const customers = await seedCustomers(50);
    const products = await seedProducts(100);
    const orders = await seedOrders(customers, products, 500);

    console.log('Database seeded successfully!');
    console.log(`Created: ${customers.length} customers, ${products.length} products, ${orders.length} orders`);

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

// Run the seeder
seedDatabase();
