
import {DynamicHtmlElement} from "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/dynamic-html-element.js";
import "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/blaze-field-group.js";

class CustomerOrderPaymentProcessPayment extends DynamicHtmlElement {
   constructor() {
    super();
  }


  connectedCallback() {
    this.render();
    super.connectedCallback();
  }

  render() {
    this.shadowRoot.innerHTML = `
      
        <blaze-field-group id="fg-order" context="order"></blaze-field-group>
      
    `;

    
      const fgorder = this.shadowRoot.getElementById("fg-order");
      fgorder.context = "order";
      fgorder.model = {};
      
    
          // 1️⃣ Render fields immediately with default labels
    fgorder.fields = [{"id":"order_id","name":"Order ID","type":"text","required":false,"description":"Unique order identifier.","label":"Order ID"},{"id":"total_amount","name":"Total Amount","type":"number","required":false,"description":"Total charged for the order.","label":"Total Amount"},{"id":"payment_method","name":"Payment Method","type":"text","required":false,"description":"Method used for payment (card, wallet, etc.).","label":"Payment Method"},{"id":"status","name":"Order Status","type":"text","required":false,"description":"Current lifecycle status of the order (e.g., Pending, Paid, Fulfilled).","label":"Order Status"}];

    // 2️⃣ Apply translations later (if available)
    this.updateFieldLabels();
      
      fgorder.data = { "order": this._formData.order || {} };
   

  }

  populateForm() {
    
    const fgorder = this.shadowRoot?.getElementById("fg-order");
    if (fgorder) {
      fgorder.data = { "order": this._formData["order"] || {} };
    }
  
  }
}

customElements.define("customer-order-payment-process-payment", CustomerOrderPaymentProcessPayment);
export default CustomerOrderPaymentProcessPayment;
