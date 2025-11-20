
import {DynamicHtmlElement} from "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/dynamic-html-element.js";
import "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/blaze-field-group.js";

class CustomerSupportTicketResolutionInvestigateResolve extends DynamicHtmlElement {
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
      
        <blaze-field-group id="fg-customer" context="customer"></blaze-field-group>
      
    `;

    
      const fgsupport = this.shadowRoot.getElementById("fg-support");
      fgsupport.context = "support";
      fgsupport.model = {};
      
    
          // 1️⃣ Render fields immediately with default labels
    fgsupport.fields = [{"id":"ticket_id","name":"Ticket ID","type":"text","required":false,"description":"Unique support ticket identifier.","label":"Ticket ID"},{"id":"resolution_notes","name":"Resolution Notes","type":"text","required":false,"description":"Notes captured when resolving the ticket.","label":"Resolution Notes"},{"id":"status","name":"Status","type":"text","required":false,"description":"Ticket status (Open, In Progress, Resolved, Closed).","label":"Status"}];

    // 2️⃣ Apply translations later (if available)
    this.updateFieldLabels();
      
      fgsupport.data = { "support": this._formData.support || {} };
   
      const fgcustomer = this.shadowRoot.getElementById("fg-customer");
      fgcustomer.context = "customer";
      fgcustomer.model = {};
      
    
          // 1️⃣ Render fields immediately with default labels
    fgcustomer.fields = [{"id":"email","name":"Email","type":"email","required":false,"description":"Customer email address.","label":"Email"}];

    // 2️⃣ Apply translations later (if available)
    this.updateFieldLabels();
      
      fgcustomer.data = { "customer": this._formData.customer || {} };
   

  }

  populateForm() {
    
    const fgsupport = this.shadowRoot?.getElementById("fg-support");
    if (fgsupport) {
      fgsupport.data = { "support": this._formData["support"] || {} };
    }
  
    const fgcustomer = this.shadowRoot?.getElementById("fg-customer");
    if (fgcustomer) {
      fgcustomer.data = { "customer": this._formData["customer"] || {} };
    }
  
  }
}

customElements.define("customer-support-ticket-resolution-investigate-resolve", CustomerSupportTicketResolutionInvestigateResolve);
export default CustomerSupportTicketResolutionInvestigateResolve;
