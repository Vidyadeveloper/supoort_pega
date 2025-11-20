const BlazeCase = require("@blaze-case-ai/blaze-engine/core/case-type/blaze-case");

class InventoryReplenishmentCase extends BlazeCase {
  constructor() {
    super(
      "inventory-replenishment",
      "Inventory Replenishment",
      [
{
      id: "Trigger",
      label: "Trigger",
      steps: [
{
          id: "start",
          label: "Start",
          type: "start",
          status: "pending",
          view: "inventory-replenishment-trigger-start",
          dataModelReference: { models: [] }
        },
{
          id: "inv-detect",
          label: "Low Stock Detection",
          type: "manual",
          status: "pending",
          view: "inventory-replenishment-trigger-low-stock-detection",
          dataModelReference: { models: ["product.product_id", "product.stock_quantity", "inventory.current_quantity"] },
          routingConfig:           {
            "routeTo": "TaskQueue",
            "taskQueue": {
              "id": "bookticket"
            }
          }
        },
{
          id: "end",
          label: "End",
          type: "end",
          status: "pending",
          view: "inventory-replenishment-trigger-end",
          dataModelReference: { models: [] }
        }
      ]
    },
{
      id: "Reorder",
      label: "Reorder",
      steps: [
{
          id: "start",
          label: "Start",
          type: "start",
          status: "pending",
          view: "inventory-replenishment-reorder-start",
          dataModelReference: { models: [] }
        },
{
          id: "inv-create-reorder",
          label: "Create Reorder Request",
          type: "manual",
          status: "pending",
          view: "inventory-replenishment-reorder-create-reorder-request",
          dataModelReference: { models: ["product.product_id", "product.sku", "product.title"] }
        },
{
          id: "end",
          label: "End",
          type: "end",
          status: "pending",
          view: "inventory-replenishment-reorder-end",
          dataModelReference: { models: [] }
        }
      ]
    },
{
      id: "Receipt",
      label: "Receipt",
      steps: [
{
          id: "start",
          label: "Start",
          type: "start",
          status: "pending",
          view: "inventory-replenishment-receipt-start",
          dataModelReference: { models: [] }
        },
{
          id: "inv-receive",
          label: "Receive Stock & Update Inventory",
          type: "manual",
          status: "pending",
          view: "inventory-replenishment-receipt-receive-stock-&-update-inventory",
          dataModelReference: { models: ["inventory.adjustment_id", "inventory.product_id", "inventory.change_amount", "inventory.adjustment_date", "inventory.adjusted_by", "inventory.current_quantity"] }
        },
{
          id: "end",
          label: "End",
          type: "end",
          status: "pending",
          view: "inventory-replenishment-receipt-end",
          dataModelReference: { models: [] }
        }
      ]
    }
      ]
    );
  }
}

module.exports = new InventoryReplenishmentCase();