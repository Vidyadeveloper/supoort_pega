// Data Model: shipment
module.exports = {
  "id": "shipment",
  "label": "Shipment",
  "description": "Shipping and tracking details for an order.",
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
      "id": "shipment.shipment_id",
      "label": "Shipment ID",
      "type": "text",
      "description": "Unique shipment identifier.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "shipment.order_id",
      "label": "Order ID (ref)",
      "type": "text",
      "description": "Reference to the order being shipped.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "shipment.carrier",
      "label": "Carrier",
      "type": "text",
      "description": "Shipping carrier (e.g., UPS, DHL).",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "shipment.tracking_number",
      "label": "Tracking Number",
      "type": "text",
      "description": "Carrier tracking ID.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "shipment.shipped_date",
      "label": "Shipped Date",
      "type": "date",
      "description": "Date the package left the warehouse.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "shipment.delivery_date",
      "label": "Delivery Date",
      "type": "date",
      "description": "Actual or expected delivery date.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "shipment.status",
      "label": "Shipment Status",
      "type": "text",
      "description": "Shipment lifecycle status (Ready, In Transit, Delivered).",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    }
  ],
  "extends": null,
  "isProtected": false
};