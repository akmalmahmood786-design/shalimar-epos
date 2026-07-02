import db from "./database";

// SAVE ORDER
export function saveOrder(order, customer, type, deliveryCharge) {
  const subtotal = order.reduce((sum, i) => sum + i.price * i.qty, 0);
  const delivery = type === "delivery" ? Number(deliveryCharge) : 0;
  const total = subtotal + delivery;

  const insertOrder = db.prepare(`
    INSERT INTO orders (customer_name, phone, address, type, subtotal, delivery, total)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  const result = insertOrder.run(
    customer.name,
    customer.phone,
    customer.address,
    type,
    subtotal,
    delivery,
    total
  );

  const orderId = result.lastInsertRowid;

  const insertItem = db.prepare(`
    INSERT INTO order_items (order_id, name, price, qty)
    VALUES (?, ?, ?, ?)
  `);

  order.forEach((item) => {
    insertItem.run(orderId, item.name, item.price, item.qty);
  });

  return orderId;
}