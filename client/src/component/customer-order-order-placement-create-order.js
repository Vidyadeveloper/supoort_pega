
import {DynamicHtmlElement} from "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/dynamic-html-element.js";
import "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/blaze-field-group.js";

class CustomerOrderOrderPlacementCreateOrder extends DynamicHtmlElement {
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
    fgorder.fields = [{"id":"order_id","name":"Order ID","type":"text","required":false,"description":"Unique order identifier.","label":"Order ID"},{"id":"customer_id","name":"Customer ID (ref)","type":"text","required":false,"description":"Reference to the customer who placed the order.","label":"Customer ID (ref)"},{"id":"product_id","name":"Product ID (ref)","type":"text","required":false,"description":"Reference to the ordered product (single-line representation for primary item).","label":"Product ID (ref)"},{"id":"quantity","name":"Quantity","type":"number","required":false,"description":"Number of units ordered for the referenced product.","label":"Quantity"},{"id":"total_amount","name":"Total Amount","type":"number","required":false,"description":"Total charged for the order.","label":"Total Amount"},{"id":"order_date","name":"Order Date","type":"date","required":false,"description":"Date and time when the order was placed.","label":"Order Date"},{"id":"shipping_address","name":"Shipping Address","type":"text","required":false,"description":"Shipping address for the order (could differ from customer default).","label":"Shipping Address"}];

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

customElements.define("customer-order-order-placement-create-order", CustomerOrderOrderPlacementCreateOrder);
export default CustomerOrderOrderPlacementCreateOrder;
