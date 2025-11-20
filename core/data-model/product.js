// Data Model: product
module.exports = {
  "id": "product",
  "label": "Product",
  "description": "Represents a fashion item / drop entry available on the platform.",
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
      "id": "product.product_id",
      "label": "Product ID",
      "type": "text",
      "description": "Unique identifier for the product.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "product.title",
      "label": "Title",
      "type": "text",
      "description": "Primary display name for the product.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "product.description",
      "label": "Description",
      "type": "text",
      "description": "Marketing and technical description of the product.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "product.drop_date",
      "label": "Drop Date",
      "type": "date",
      "description": "Planned release/publish date for the drop.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "product.price",
      "label": "Price",
      "type": "number",
      "description": "Retail price for the product (in platform currency).",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "product.size_options",
      "label": "Size Options",
      "type": "text",
      "description": "Available sizes or SKUs per size (comma-separated or structured string).",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "product.stock_quantity",
      "label": "Stock Quantity",
      "type": "number",
      "description": "Current total inventory quantity for the product.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "product.sku",
      "label": "SKU",
      "type": "text",
      "description": "SKU used for internal inventory and reorder.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "product.images",
      "label": "Images",
      "type": "text",
      "description": "Reference/URLs for product images (serialized string).",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "product.publish_status",
      "label": "Publish Status",
      "type": "text",
      "description": "Draft / Scheduled / Live / Archived status for the product.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    }
  ],
  "extends": null,
  "isProtected": false
};