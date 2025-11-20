// Data Model: order
module.exports = {
  "id": "order",
  "label": "Order",
  "description": "Represents a customer purchase containing one or more product items.",
  "isEditable": true,
  "attributes": [
    {
      "id": "id",
      "type": "string",
      "label": "ID",
      "required": true,
      "unique": true,
      "indexed": true
    },
    {
      "id": "description",
      "type": "string",
      "label": "Description",
      "defaultValue": ""
    },
    {
      "id": "startDate",
      "type": "date",
      "label": "Start Date",
      "required": true
    },
    {
      "id": "endDate",
      "type": "date",
      "label": "End Date"
    },
    {
      "id": "createdBy",
      "type": "string",
      "label": "Created By",
      "accessControl": {
        "read": [
          "admin"
        ],
        "write": [
          "admin"
        ]
      }
    },
    {
      "id": "createdAt",
      "type": "datetime",
      "label": "Created At"
    },
    {
      "id": "status",
      "type": "string",
      "label": "Status",
      "defaultValue": "draft",
      "allowedValues": [
        "draft",
        "active",
        "inactive",
        "archived"
      ]
    },
    {
      "id": "version",
      "type": "number",
      "label": "Version",
      "defaultValue": 1
    },
    {
      "id": "createdAge",
      "type": "computed",
      "label": "Age (days)",
      "dependencies": [
        "createdAt"
      ]
    },
    {
      "id": "order.order_id",
      "label": "Order ID",
      "type": "text",
      "description": "Unique order identifier.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "order.customer_id",
      "label": "Customer ID (ref)",
      "type": "text",
      "description": "Reference to the customer who placed the order.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "order.product_id",
      "label": "Product ID (ref)",
      "type": "text",
      "description": "Reference to the ordered product (single-line representation for primary item).",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "order.quantity",
      "label": "Quantity",
      "type": "number",
      "description": "Number of units ordered for the referenced product.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "order.total_amount",
      "label": "Total Amount",
      "type": "number",
      "description": "Total charged for the order.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "order.order_date",
      "label": "Order Date",
      "type": "date",
      "description": "Date and time when the order was placed.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "order.status",
      "label": "Order Status",
      "type": "text",
      "description": "Current lifecycle status of the order (e.g., Pending, Paid, Fulfilled).",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "order.payment_method",
      "label": "Payment Method",
      "type": "text",
      "description": "Method used for payment (card, wallet, etc.).",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "order.shipping_address",
      "label": "Shipping Address",
      "type": "text",
      "description": "Shipping address for the order (could differ from customer default).",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    }
  ],
  "extends": null,
  "isProtected": false
};