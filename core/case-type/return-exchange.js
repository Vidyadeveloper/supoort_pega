const BlazeCase = require("@blaze-case-ai/blaze-engine/core/case-type/blaze-case");

class Return&ExchangeCase extends BlazeCase {
  constructor() {
    super(
      "return-exchange",
      "Return & Exchange",
      [
{
      id: "Request",
      label: "Request",
      steps: [
{
          id: "start",
          label: "Start",
          type: "start",
          status: "pending",
          view: "return-&-exchange-request-start",
          dataModelReference: { models: [] }
        },
{
          id: "ret-submit",
          label: "Submit Return / Exchange",
          type: "manual",
          status: "pending",
          view: "return-&-exchange-request-submit-return-/-exchange",
          dataModelReference: { models: ["return.return_id", "return.order_id", "return.product_id", "return.reason", "return.requested_date"] }
        },
{
          id: "end",
          label: "End",
          type: "end",
          status: "pending",
          view: "return-&-exchange-request-end",
          dataModelReference: { models: [] }
        }
      ]
    },
{
      id: "Review",
      label: "Review",
      steps: [
{
          id: "start",
          label: "Start",
          type: "start",
          status: "pending",
          view: "return-&-exchange-review-start",
          dataModelReference: { models: [] }
        },
{
          id: "ret-assess",
          label: "Assess Eligibility",
          type: "manual",
          status: "pending",
          view: "return-&-exchange-review-assess-eligibility",
          dataModelReference: { models: ["return.return_id", "order.order_id", "order.order_date", "return.status"] }
        },
{
          id: "ret-approve",
          label: "Approve / Reject",
          type: "manual",
          status: "pending",
          view: "return-&-exchange-review-approve-/-reject",
          dataModelReference: { models: ["return.return_id", "return.status", "return.refund_amount", "return.exchange_for_product_id"] }
        },
{
          id: "end",
          label: "End",
          type: "end",
          status: "pending",
          view: "return-&-exchange-review-end",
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
          view: "return-&-exchange-fulfillment-start",
          dataModelReference: { models: [] }
        },
{
          id: "ret-process",
          label: "Process Refund or Exchange",
          type: "manual",
          status: "pending",
          view: "return-&-exchange-fulfillment-process-refund-or-exchange",
          dataModelReference: { models: ["return.return_id", "return.refund_amount", "return.exchange_for_product_id", "inventory.product_id", "inventory.change_amount", "inventory.adjustment_date"] }
        },
{
          id: "end",
          label: "End",
          type: "end",
          status: "pending",
          view: "return-&-exchange-fulfillment-end",
          dataModelReference: { models: [] }
        }
      ]
    },
{
      id: "Closure",
      label: "Closure",
      steps: [
{
          id: "start",
          label: "Start",
          type: "start",
          status: "pending",
          view: "return-&-exchange-closure-start",
          dataModelReference: { models: [] }
        },
{
          id: "ret-close",
          label: "Close Return Case",
          type: "manual",
          status: "pending",
          view: "return-&-exchange-closure-close-return-case",
          dataModelReference: { models: ["return.return_id", "return.status", "inventory.current_quantity"] }
        },
{
          id: "end",
          label: "End",
          type: "end",
          status: "pending",
          view: "return-&-exchange-closure-end",
          dataModelReference: { models: [] }
        }
      ]
    }
      ]
    );
  }
}

module.exports = new Return&ExchangeCase();