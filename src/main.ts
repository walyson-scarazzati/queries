import { open } from "sqlite";
import sqlite3 from "sqlite3";

import { createSchema } from "./schema";
import { getPendingOrders } from "./queries/order_queries";
import { sendSlackMessage } from "./slack";

async function main() {
  const db = await open({
    filename: "ecommerce.db",
    driver: sqlite3.Database,
  });

  await createSchema(db, false);

  const pendingOrders = await getPendingOrders(db);
  const staleOrders = pendingOrders.filter(
    (order) => order.days_since_created > 3,
  );

  for (const order of staleOrders) {
    const days = Math.floor(order.days_since_created);
    const text = `:warning: Order #${order.order_id} has been pending for ${days} day(s). Customer: ${order.customer_name}, Phone: ${order.phone || "N/A"}`;
    await sendSlackMessage(text);
  }

  console.log(staleOrders);
}

main();
