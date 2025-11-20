
import {DynamicHtmlElement} from "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/dynamic-html-element.js";
import "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/blaze-field-group.js";

class CustomerOrderOrderPlacementValidateCustomer extends DynamicHtmlElement {
   constructor() {
    super();
  }


  connectedCallback() {
    this.render();
    super.connectedCallback();
  }

  render() {
    this.shadowRoot.innerHTML = `
      
        <blaze-field-group id="fg-customer" context="customer"></blaze-field-group>
      
    `;

    
      const fgcustomer = this.shadowRoot.getElementById("fg-customer");
      fgcustomer.context = "customer";
      fgcustomer.model = {};
      
    
          // 1️⃣ Render fields immediately with default labels
    fgcustomer.fields = [{"id":"customer_id","name":"Customer ID","type":"text","required":false,"description":"Unique customer identifier.","label":"Customer ID"},{"id":"name","name":"Name","type":"text","required":false,"description":"Full name of the customer.","label":"Name"},{"id":"email","name":"Email","type":"email","required":false,"description":"Customer email address.","label":"Email"},{"id":"shipping_address","name":"Shipping Address","type":"text","required":false,"description":"Default shipping address for the customer.","label":"Shipping Address"}];

    // 2️⃣ Apply translations later (if available)
    this.updateFieldLabels();
      
      fgcustomer.data = { "customer": this._formData.customer || {} };
   

  }

  populateForm() {
    
    const fgcustomer = this.shadowRoot?.getElementById("fg-customer");
    if (fgcustomer) {
      fgcustomer.data = { "customer": this._formData["customer"] || {} };
    }
  
  }
}

customElements.define("customer-order-order-placement-validate-customer", CustomerOrderOrderPlacementValidateCustomer);
export default CustomerOrderOrderPlacementValidateCustomer;
