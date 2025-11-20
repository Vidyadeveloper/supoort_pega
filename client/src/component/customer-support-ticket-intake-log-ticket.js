
import {DynamicHtmlElement} from "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/dynamic-html-element.js";
import "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/blaze-field-group.js";

class CustomerSupportTicketIntakeLogTicket extends DynamicHtmlElement {
   constructor() {
    super();
  }


  connectedCallback() {
    this.render();
    super.connectedCallback();
  }

  render() {
    this.shadowRoot.innerHTML = `
      
        <blaze-field-group id="fg-support" context="support"></blaze-field-group>
      
    `;

    
      const fgsupport = this.shadowRoot.getElementById("fg-support");
      fgsupport.context = "support";
      fgsupport.model = {};
      
    
          // 1️⃣ Render fields immediately with default labels
    fgsupport.fields = [{"id":"ticket_id","name":"Ticket ID","type":"text","required":false,"description":"Unique support ticket identifier.","label":"Ticket ID"},{"id":"customer_id","name":"Customer ID (ref)","type":"text","required":false,"description":"Customer who raised the ticket.","label":"Customer ID (ref)"},{"id":"subject","name":"Subject","type":"text","required":false,"description":"Short subject line for the ticket.","label":"Subject"},{"id":"message","name":"Message","type":"text","required":false,"description":"Detailed customer message or complaint.","label":"Message"},{"id":"created_date","name":"Created Date","type":"date","required":false,"description":"Date/time the ticket was created.","label":"Created Date"}];

    // 2️⃣ Apply translations later (if available)
    this.updateFieldLabels();
      
      fgsupport.data = { "support": this._formData.support || {} };
   

  }

  populateForm() {
    
    const fgsupport = this.shadowRoot?.getElementById("fg-support");
    if (fgsupport) {
      fgsupport.data = { "support": this._formData["support"] || {} };
    }
  
  }
}

customElements.define("customer-support-ticket-intake-log-ticket", CustomerSupportTicketIntakeLogTicket);
export default CustomerSupportTicketIntakeLogTicket;
