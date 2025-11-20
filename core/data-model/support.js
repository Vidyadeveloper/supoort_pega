// Data Model: support
module.exports = {
  "id": "support",
  "label": "Support Ticket",
  "description": "Customer support tickets for inquiries, complaints or feedback.",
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
      "id": "support.ticket_id",
      "label": "Ticket ID",
      "type": "text",
      "description": "Unique support ticket identifier.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "support.customer_id",
      "label": "Customer ID (ref)",
      "type": "text",
      "description": "Customer who raised the ticket.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "support.subject",
      "label": "Subject",
      "type": "text",
      "description": "Short subject line for the ticket.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "support.message",
      "label": "Message",
      "type": "text",
      "description": "Detailed customer message or complaint.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "support.created_date",
      "label": "Created Date",
      "type": "date",
      "description": "Date/time the ticket was created.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "support.status",
      "label": "Status",
      "type": "text",
      "description": "Ticket status (Open, In Progress, Resolved, Closed).",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "support.assigned_to",
      "label": "Assigned To",
      "type": "text",
      "description": "Agent or team owning the ticket.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "support.resolution_notes",
      "label": "Resolution Notes",
      "type": "text",
      "description": "Notes captured when resolving the ticket.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    }
  ],
  "extends": null,
  "isProtected": false
};