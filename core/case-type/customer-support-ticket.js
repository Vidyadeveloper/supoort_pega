const BlazeCase = require("@blaze-case-ai/blaze-engine/core/case-type/blaze-case");

class CustomerSupportTicketCase extends BlazeCase {
  constructor() {
    super(
      "customer-support-ticket",
      "Customer Support Ticket",
      [
{
      id: "Intake",
      label: "Intake",
      steps: [
{
          id: "start",
          label: "Start",
          type: "start",
          status: "pending",
          view: "customer-support-ticket-intake-start",
          dataModelReference: { models: [] }
        },
{
          id: "sup-log",
          label: "Log Ticket",
          type: "manual",
          status: "pending",
          view: "customer-support-ticket-intake-log-ticket",
          dataModelReference: { models: ["support.ticket_id", "support.customer_id", "support.subject", "support.message", "support.created_date"] },
          routingConfig:           {
            "routeTo": "AnotherUser"
          }
        },
{
          id: "end",
          label: "End",
          type: "end",
          status: "pending",
          view: "customer-support-ticket-intake-end",
          dataModelReference: { models: [] }
        }
      ]
    },
{
      id: "Triage",
      label: "Triage",
      steps: [
{
          id: "start",
          label: "Start",
          type: "start",
          status: "pending",
          view: "customer-support-ticket-triage-start",
          dataModelReference: { models: [] }
        },
{
          id: "sup-triage",
          label: "Triage & Assign",
          type: "manual",
          status: "pending",
          view: "customer-support-ticket-triage-triage-&-assign",
          dataModelReference: { models: ["support.ticket_id", "support.status", "support.assigned_to", "order.order_id"] }
        },
{
          id: "end",
          label: "End",
          type: "end",
          status: "pending",
          view: "customer-support-ticket-triage-end",
          dataModelReference: { models: [] }
        }
      ]
    },
{
      id: "Resolution",
      label: "Resolution",
      steps: [
{
          id: "start",
          label: "Start",
          type: "start",
          status: "pending",
          view: "customer-support-ticket-resolution-start",
          dataModelReference: { models: [] }
        },
{
          id: "sup-resolve",
          label: "Investigate & Resolve",
          type: "manual",
          status: "pending",
          view: "customer-support-ticket-resolution-investigate-&-resolve",
          dataModelReference: { models: ["support.ticket_id", "support.resolution_notes", "support.status", "customer.email"] }
        },
{
          id: "end",
          label: "End",
          type: "end",
          status: "pending",
          view: "customer-support-ticket-resolution-end",
          dataModelReference: { models: [] }
        }
      ]
    },
{
      id: "Follow-up",
      label: "Follow-up",
      steps: [
{
          id: "start",
          label: "Start",
          type: "start",
          status: "pending",
          view: "customer-support-ticket-follow-up-start",
          dataModelReference: { models: [] }
        },
{
          id: "sup-follow",
          label: "Customer Follow-up",
          type: "manual",
          status: "pending",
          view: "customer-support-ticket-follow-up-customer-follow-up",
          dataModelReference: { models: ["support.ticket_id", "support.status", "customer.customer_id", "customer.email"] }
        },
{
          id: "end",
          label: "End",
          type: "end",
          status: "pending",
          view: "customer-support-ticket-follow-up-end",
          dataModelReference: { models: [] }
        }
      ]
    }
      ]
    );
  }
}

module.exports = new CustomerSupportTicketCase();