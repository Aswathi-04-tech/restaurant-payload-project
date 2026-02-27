import type { CollectionConfig } from "payload";

export const Orders: CollectionConfig = {
  slug: "orders",
  access: {
    create: () => true,
    read: () => true, // Allowing read for demo/success page, restricted in production
    update: () => false,
    delete: () => false,
  },
  fields: [
  {
    name: "customerName",
    type: "text",
    required: true
  },

  {
    name: "phone",
    type: "text"
  },

  {
    name: "address",
    type: "textarea"
  },

  {
    name: "items",
    type: "array",
    fields: [
      {
        name: "title",
        type: "text"
      },
      {
        name: "price",
        type: "number"
      },
      {
        name: "quantity",
        type: "number"
      }
    ]
  },

  {
    name: "totalAmount",
    type: "number"
  },

  {
    name: "paymentStatus",
    type: "select",
    options: [
      { label: "Pending", value: "pending" },
      { label: "Paid", value: "paid" }
    ],
    defaultValue: "pending"
  }
],
};