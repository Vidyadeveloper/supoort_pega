
import {DynamicHtmlElement} from "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/dynamic-html-element.js";
import "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/blaze-field-group.js";

class InventoryReplenishmentReceiptReceiveStockUpdateInventory extends DynamicHtmlElement {
   constructor() {
    super();
  }


  connectedCallback() {
    this.render();
    super.connectedCallback();
  }

  render() {
    this.shadowRoot.innerHTML = `
      
        <blaze-field-group id="fg-inventory" context="inventory"></blaze-field-group>
      
    `;

    
      const fginventory = this.shadowRoot.getElementById("fg-inventory");
      fginventory.context = "inventory";
      fginventory.model = {};
      
    
          // 1️⃣ Render fields immediately with default labels
    fginventory.fields = [{"id":"adjustment_id","name":"Adjustment ID","type":"text","required":false,"description":"Unique inventory adjustment record ID.","label":"Adjustment ID"},{"id":"product_id","name":"Product ID (ref)","type":"text","required":false,"description":"Product impacted by the inventory change.","label":"Product ID (ref)"},{"id":"change_amount","name":"Change Amount","type":"number","required":false,"description":"Positive or negative change to stock quantity.","label":"Change Amount"},{"id":"adjustment_date","name":"Adjustment Date","type":"date","required":false,"description":"Date the inventory was adjusted.","label":"Adjustment Date"},{"id":"adjusted_by","name":"Adjusted By","type":"text","required":false,"description":"User or system that performed the adjustment.","label":"Adjusted By"},{"id":"current_quantity","name":"Current Quantity","type":"number","required":false,"description":"Resulting quantity after adjustment.","label":"Current Quantity"}];

    // 2️⃣ Apply translations later (if available)
    this.updateFieldLabels();
      
      fginventory.data = { "inventory": this._formData.inventory || {} };
   

  }

  populateForm() {
    
    const fginventory = this.shadowRoot?.getElementById("fg-inventory");
    if (fginventory) {
      fginventory.data = { "inventory": this._formData["inventory"] || {} };
    }
  
  }
}

customElements.define("inventory-replenishment-receipt-receive-stock-update-inventory", InventoryReplenishmentReceiptReceiveStockUpdateInventory);
export default InventoryReplenishmentReceiptReceiveStockUpdateInventory;
