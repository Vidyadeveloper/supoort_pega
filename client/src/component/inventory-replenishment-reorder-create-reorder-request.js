
import {DynamicHtmlElement} from "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/dynamic-html-element.js";
import "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/blaze-field-group.js";

class InventoryReplenishmentReorderCreateReorderRequest extends DynamicHtmlElement {
   constructor() {
    super();
  }


  connectedCallback() {
    this.render();
    super.connectedCallback();
  }

  render() {
    this.shadowRoot.innerHTML = `
      
        <blaze-field-group id="fg-product" context="product"></blaze-field-group>
      
    `;

    
      const fgproduct = this.shadowRoot.getElementById("fg-product");
      fgproduct.context = "product";
      fgproduct.model = {};
      
    
          // 1️⃣ Render fields immediately with default labels
    fgproduct.fields = [{"id":"product_id","name":"Product ID","type":"text","required":false,"description":"Unique identifier for the product.","label":"Product ID"},{"id":"sku","name":"SKU","type":"text","required":false,"description":"SKU used for internal inventory and reorder.","label":"SKU"},{"id":"title","name":"Title","type":"text","required":false,"description":"Primary display name for the product.","label":"Title"}];

    // 2️⃣ Apply translations later (if available)
    this.updateFieldLabels();
      
      fgproduct.data = { "product": this._formData.product || {} };
   

  }

  populateForm() {
    
    const fgproduct = this.shadowRoot?.getElementById("fg-product");
    if (fgproduct) {
      fgproduct.data = { "product": this._formData["product"] || {} };
    }
  
  }
}

customElements.define("inventory-replenishment-reorder-create-reorder-request", InventoryReplenishmentReorderCreateReorderRequest);
export default InventoryReplenishmentReorderCreateReorderRequest;
