
import {DynamicHtmlElement} from "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/dynamic-html-element.js";
import "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/blaze-field-group.js";

class NewProductDropPlanningAllocateInventory extends DynamicHtmlElement {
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
      
        <blaze-field-group id="fg-inventory" context="inventory"></blaze-field-group>
      
    `;

    
      const fgproduct = this.shadowRoot.getElementById("fg-product");
      fgproduct.context = "product";
      fgproduct.model = {};
      
    
          // 1️⃣ Render fields immediately with default labels
    fgproduct.fields = [{"id":"product_id","name":"Product ID","type":"text","required":false,"description":"Unique identifier for the product.","label":"Product ID"},{"id":"sku","name":"SKU","type":"text","required":false,"description":"SKU used for internal inventory and reorder.","label":"SKU"},{"id":"stock_quantity","name":"Stock Quantity","type":"number","required":false,"description":"Current total inventory quantity for the product.","label":"Stock Quantity"}];

    // 2️⃣ Apply translations later (if available)
    this.updateFieldLabels();
      
      fgproduct.data = { "product": this._formData.product || {} };
   
      const fginventory = this.shadowRoot.getElementById("fg-inventory");
      fginventory.context = "inventory";
      fginventory.model = {};
      
    
          // 1️⃣ Render fields immediately with default labels
    fginventory.fields = [{"id":"current_quantity","name":"Current Quantity","type":"number","required":false,"description":"Resulting quantity after adjustment.","label":"Current Quantity"}];

    // 2️⃣ Apply translations later (if available)
    this.updateFieldLabels();
      
      fginventory.data = { "inventory": this._formData.inventory || {} };
   

  }

  populateForm() {
    
    const fgproduct = this.shadowRoot?.getElementById("fg-product");
    if (fgproduct) {
      fgproduct.data = { "product": this._formData["product"] || {} };
    }
  
    const fginventory = this.shadowRoot?.getElementById("fg-inventory");
    if (fginventory) {
      fginventory.data = { "inventory": this._formData["inventory"] || {} };
    }
  
  }
}

customElements.define("new-product-drop-planning-allocate-inventory", NewProductDropPlanningAllocateInventory);
export default NewProductDropPlanningAllocateInventory;
