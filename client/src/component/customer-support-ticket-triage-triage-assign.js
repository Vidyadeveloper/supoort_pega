
import {DynamicHtmlElement} from "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/dynamic-html-element.js";
import "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/blaze-field-group.js";

class CustomerSupportTicketTriageTriageAssign extends DynamicHtmlElement {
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
      
        <blaze-field-group id="fg-order" context="order"></blaze-field-group>
      
    `;

    
      const fgsupport = this.shadowRoot.getElementById("fg-support");
      fgsupport.context = "support";
      fgsupport.model = {};
      
    
          // 1️⃣ Render fields immediately with default labels
    fgsupport.fields = [{"id":"ticket_id","name":"Ticket ID","type":"text","required":false,"description":"Unique support ticket identifier.","label":"Ticket ID"},{"id":"status","name":"Status","type":"text","required":false,"description":"Ticket status (Open, In Progress, Resolved, Closed).","label":"Status"},{"id":"assigned_to","name":"Assigned To","type":"text","required":false,"description":"Agent or team owning the ticket.","label":"Assigned To"}];

    // 2️⃣ Apply translations later (if available)
    this.updateFieldLabels();
      
      fgsupport.data = { "support": this._formData.support || {} };
   
      const fgorder = this.shadowRoot.getElementById("fg-order");
      fgorder.context = "order";
      fgorder.model = {};
      
    
          // 1️⃣ Render fields immediately with default labels
    fgorder.fields = [{"id":"order_id","name":"Order ID","type":"text","required":false,"description":"Unique order identifier.","label":"Order ID"}];

    // 2️⃣ Apply translations later (if available)
    this.updateFieldLabels();
      
      fgorder.data = { "order": this._formData.order || {} };
   

  }

  populateForm() {
    
    const fgsupport = this.shadowRoot?.getElementById("fg-support");
    if (fgsupport) {
      fgsupport.data = { "support": this._formData["support"] || {} };
    }
  
    const fgorder = this.shadowRoot?.getElementById("fg-order");
    if (fgorder) {
      fgorder.data = { "order": this._formData["order"] || {} };
    }
  
  }
}

customElements.define("customer-support-ticket-triage-triage-assign", CustomerSupportTicketTriageTriageAssign);
export default CustomerSupportTicketTriageTriageAssign;
