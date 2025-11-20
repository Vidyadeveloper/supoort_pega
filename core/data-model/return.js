// Data Model: return
module.exports = {
  "id": "return",
  "label": "Return",
  "description": "Customer return or exchange request for an order or product.",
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
      "id": "return.return_id",
      "label": "Return ID",
      "type": "text",
      "description": "Unique return request identifier.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "return.order_id",
      "label": "Order ID (ref)",
      "type": "text",
      "description": "Reference to the original order for the return.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "return.product_id",
      "label": "Product ID (ref)",
      "type": "text",
      "description": "Product being returned or exchanged.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "return.reason",
      "label": "Reason",
      "type": "text",
      "description": "Customer-provided reason for the return/exchange.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "return.requested_date",
      "label": "Requested Date",
      "type": "date",
      "description": "Date the return request was submitted.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "return.status",
      "label": "Return Status",
      "type": "text",
      "description": "Lifecycle status of the return (Submitted, Approved, Received, Refunded, Closed).",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "return.refund_amount",
      "label": "Refund Amount",
      "type": "number",
      "description": "Calculated refund value for the return.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "return.exchange_for_product_id",
      "label": "Exchange For Product ID",
      "type": "text",
      "description": "If exchange requested, reference to the replacement product.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    }
  ],
  "extends": null,
  "isProtected": false
};