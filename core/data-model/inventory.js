// Data Model: inventory
module.exports = {
  "id": "inventory",
  "label": "Inventory Adjustment",
  "description": "Records inventory adjustments, replenishments, and current quantity.",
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
      "id": "inventory.adjustment_id",
      "label": "Adjustment ID",
      "type": "text",
      "description": "Unique inventory adjustment record ID.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "inventory.product_id",
      "label": "Product ID (ref)",
      "type": "text",
      "description": "Product impacted by the inventory change.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "inventory.change_amount",
      "label": "Change Amount",
      "type": "number",
      "description": "Positive or negative change to stock quantity.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "inventory.reason",
      "label": "Reason",
      "type": "text",
      "description": "Reason for adjustment (reorder received, return restock, shrinkage).",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "inventory.adjusted_by",
      "label": "Adjusted By",
      "type": "text",
      "description": "User or system that performed the adjustment.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "inventory.adjustment_date",
      "label": "Adjustment Date",
      "type": "date",
      "description": "Date the inventory was adjusted.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "inventory.current_quantity",
      "label": "Current Quantity",
      "type": "number",
      "description": "Resulting quantity after adjustment.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    }
  ],
  "extends": null,
  "isProtected": false
};