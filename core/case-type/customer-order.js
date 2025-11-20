const BlazeCase = require("@blaze-case-ai/blaze-engine/core/case-type/blaze-case");

class CustomerOrderCase extends BlazeCase {
  constructor() {
    super(
      "customer-order",
      "Customer Order",
      [
{
      id: "Order_Placement",
      label: "Order Placement",
      steps: [
{
          id: "start",
          label: "Start",
          type: "start",
          status: "pending",
          view: "customer-order-order-placement-start",
          dataModelReference: { models: [] }
        },
{
          id: "order-create",
          label: "Create Order",
          type: "manual",
          status: "pending",
          view: "customer-order-order-placement-create-order",
          dataModelReference: { models: ["order.order_id", "order.customer_id", "order.product_id", "order.quantity", "order.total_amount", "order.order_date", "order.shipping_address"] },
          routingConfig:           {
            "routeTo": "CurrentUser"
          }
        },
{
          id: "order-validate-customer",
          label: "Validate Customer",
          type: "manual",
          status: "pending",
          view: "customer-order-order-placement-validate-customer",
          dataModelReference: { models: ["customer.customer_id", "customer.name", "customer.email", "customer.shipping_address"] }
        },
{
          id: "end",
          label: "End",
          type: "end",
          status: "pending",
          view: "customer-order-order-placement-end",
          dataModelReference: { models: [] }
        }
      ]
    },
{
      id: "Payment",
      label: "Payment",
      steps: [
{
          id: "start",
          label: "Start",
          type: "start",
          status: "pending",
          view: "customer-order-payment-start",
          dataModelReference: { models: [] }
        },
{
          id: "order-process-payment",
          label: "Process Payment",
          type: "manual",
          status: "pending",
          view: "customer-order-payment-process-payment",
          dataModelReference: { models: ["order.order_id", "order.total_amount", "order.payment_method", "order.status"] }
        },
{
          id: "end",
          label: "End",
          type: "end",
          status: "pending",
          view: "customer-order-payment-end",
          dataModelReference: { models: [] }
        }
      ]
    },
{
      id: "Fulfillment",
      label: "Fulfillment",
      steps: [
{
          id: "start",
          label: "Start",
          type: "start",
          status: "pending",
          view: "customer-order-fulfillment-start",
          dataModelReference: { models: [] }
        },
{
          id: "order-pick-pack",
          label: "Pick and Pack",
          type: "manual",
          status: "pending",
          view: "customer-order-fulfillment-pick-and-pack",
          dataModelReference: { models: ["order.order_id", "order.product_id", "order.quantity", "product.sku", "product.stock_quantity"] }
        },
{
          id: "order-ship",
          label: "Ship Order",
          type: "manual",
          status: "pending",
          view: "customer-order-fulfillment-ship-order",
          dataModelReference: { models: ["shipment.shipment_id", "shipment.order_id", "shipment.carrier", "shipment.tracking_number", "shipment.shipped_date"] }
        },
{
          id: "end",
          label: "End",
          type: "end",
          status: "pending",
          view: "customer-order-fulfillment-end",
          dataModelReference: { models: [] }
        }
      ]
    },
{
      id: "Delivery",
      label: "Delivery",
      steps: [
{
          id: "start",
          label: "Start",
          type: "start",
          status: "pending",
          view: "customer-order-delivery-start",
          dataModelReference: { models: [] }
        },
{
          id: "order-confirm-delivery",
          label: "Confirm Delivery",
          type: "manual",
          status: "pending",
          view: "customer-order-delivery-confirm-delivery",
          dataModelReference: { models: ["shipment.order_id", "shipment.delivery_date", "shipment.status", "order.status"] }
        },
{
          id: "end",
          label: "End",
          type: "end",
          status: "pending",
          view: "customer-order-delivery-end",
          dataModelReference: { models: [] }
        }
      ]
    }
      ]
    );
  }
}

module.exports = new CustomerOrderCase();