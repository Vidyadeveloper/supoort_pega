const BlazeCase = require("@blaze-case-ai/blaze-engine/core/case-type/blaze-case");

class NewProductDropCase extends BlazeCase {
  constructor() {
    super(
      "new-product-drop",
      "New Product Drop",
      [
{
      id: "Planning",
      label: "Planning",
      steps: [
{
          id: "start",
          label: "Start",
          type: "start",
          status: "pending",
          view: "new-product-drop-planning-start",
          dataModelReference: { models: [] }
        },
{
          id: "pd-draft",
          label: "Draft Product Info",
          type: "manual",
          status: "pending",
          view: "new-product-drop-planning-draft-product-info",
          dataModelReference: { models: ["product.product_id", "product.title", "product.description", "product.drop_date", "product.price", "product.size_options", "product.images"] },
          routingConfig:           {
            "routeTo": "TaskQueue",
            "taskQueue": {
              "id": "chektikcet"
            }
          }
        },
{
          id: "pd-allocate",
          label: "Allocate Inventory",
          type: "manual",
          status: "pending",
          view: "new-product-drop-planning-allocate-inventory",
          dataModelReference: { models: ["product.product_id", "product.sku", "product.stock_quantity", "inventory.current_quantity"] }
        },
{
          id: "end",
          label: "End",
          type: "end",
          status: "pending",
          view: "new-product-drop-planning-end",
          dataModelReference: { models: [] }
        }
      ]
    },
{
      id: "Approval",
      label: "Approval",
      steps: [
{
          id: "start",
          label: "Start",
          type: "start",
          status: "pending",
          view: "new-product-drop-approval-start",
          dataModelReference: { models: [] }
        },
{
          id: "pd-internal-approval",
          label: "Internal Approvals",
          type: "manual",
          status: "pending",
          view: "new-product-drop-approval-internal-approvals",
          dataModelReference: { models: ["product.product_id", "product.publish_status", "product.price"] }
        },
{
          id: "end",
          label: "End",
          type: "end",
          status: "pending",
          view: "new-product-drop-approval-end",
          dataModelReference: { models: [] }
        }
      ]
    },
{
      id: "Launch",
      label: "Launch",
      steps: [
{
          id: "start",
          label: "Start",
          type: "start",
          status: "pending",
          view: "new-product-drop-launch-start",
          dataModelReference: { models: [] }
        },
{
          id: "pd-publish",
          label: "Publish Product",
          type: "manual",
          status: "pending",
          view: "new-product-drop-launch-publish-product",
          dataModelReference: { models: ["product.product_id", "product.publish_status", "product.drop_date"] }
        },
{
          id: "end",
          label: "End",
          type: "end",
          status: "pending",
          view: "new-product-drop-launch-end",
          dataModelReference: { models: [] }
        }
      ]
    },
{
      id: "Post-Launch",
      label: "Post-Launch",
      steps: [
{
          id: "start",
          label: "Start",
          type: "start",
          status: "pending",
          view: "new-product-drop-post-launch-start",
          dataModelReference: { models: [] }
        },
{
          id: "pd-monitor",
          label: "Monitor Sales & Stock",
          type: "manual",
          status: "pending",
          view: "new-product-drop-post-launch-monitor-sales-&-stock",
          dataModelReference: { models: ["product.product_id", "product.stock_quantity", "inventory.current_quantity"] }
        },
{
          id: "end",
          label: "End",
          type: "end",
          status: "pending",
          view: "new-product-drop-post-launch-end",
          dataModelReference: { models: [] }
        }
      ]
    }
      ]
    );
  }
}

module.exports = new NewProductDropCase();