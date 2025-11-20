
import {DynamicHtmlElement} from "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/dynamic-html-element.js";
import "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/blaze-field-group.js";

class CustomerOrderFulfillmentPickAndPack extends DynamicHtmlElement {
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
      
        <blaze-field-group id="fg-product" context="product"></blaze-field-group>
      
    `;

    
      const fgorder = this.shadowRoot.getElementById("fg-order");
      fgorder.context = "order";
      fgorder.model = {};
      
    
          // 1️⃣ Render fields immediately with default labels
    fgorder.fields = [{"id":"order_id","name":"Order ID","type":"text","required":false,"description":"Unique order identifier.","label":"Order ID"},{"id":"product_id","name":"Product ID (ref)","type":"text","required":false,"description":"Reference to the ordered product (single-line representation for primary item).","label":"Product ID (ref)"},{"id":"quantity","name":"Quantity","type":"number","required":false,"description":"Number of units ordered for the referenced product.","label":"Quantity"}];

    // 2️⃣ Apply translations later (if available)
    this.updateFieldLabels();
      
      fgorder.data = { "order": this._formData.order || {} };
   
      const fgproduct = this.shadowRoot.getElementById("fg-product");
      fgproduct.context = "product";
      fgproduct.model = {};
      
    
          // 1️⃣ Render fields immediately with default labels
    fgproduct.fields = [{"id":"sku","name":"SKU","type":"text","required":false,"description":"SKU used for internal inventory and reorder.","label":"SKU"},{"id":"stock_quantity","name":"Stock Quantity","type":"number","required":false,"description":"Current total inventory quantity for the product.","label":"Stock Quantity"}];

    // 2️⃣ Apply translations later (if available)
    this.updateFieldLabels();
      
      fgproduct.data = { "product": this._formData.product || {} };
   

  }

  populateForm() {
    
    const fgorder = this.shadowRoot?.getElementById("fg-order");
    if (fgorder) {
      fgorder.data = { "order": this._formData["order"] || {} };
    }
  
    const fgproduct = this.shadowRoot?.getElementById("fg-product");
    if (fgproduct) {
      fgproduct.data = { "product": this._formData["product"] || {} };
    }
  
  }
}

customElements.define("customer-order-fulfillment-pick-and-pack", CustomerOrderFulfillmentPickAndPack);
export default CustomerOrderFulfillmentPickAndPack;
