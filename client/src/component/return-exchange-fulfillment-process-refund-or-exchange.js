
import {DynamicHtmlElement} from "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/dynamic-html-element.js";
import "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/blaze-field-group.js";

class ReturnExchangeFulfillmentProcessRefundOrExchange extends DynamicHtmlElement {
   constructor() {
    super();
  }


  connectedCallback() {
    this.render();
    super.connectedCallback();
  }

  render() {
    this.shadowRoot.innerHTML = `
      
        <blaze-field-group id="fg-return" context="return"></blaze-field-group>
      
        <blaze-field-group id="fg-inventory" context="inventory"></blaze-field-group>
      
    `;

    
      const fgreturn = this.shadowRoot.getElementById("fg-return");
      fgreturn.context = "return";
      fgreturn.model = {};
      
    
          // 1️⃣ Render fields immediately with default labels
    fgreturn.fields = [{"id":"return_id","name":"Return ID","type":"text","required":false,"description":"Unique return request identifier.","label":"Return ID"},{"id":"refund_amount","name":"Refund Amount","type":"number","required":false,"description":"Calculated refund value for the return.","label":"Refund Amount"},{"id":"exchange_for_product_id","name":"Exchange For Product ID","type":"text","required":false,"description":"If exchange requested, reference to the replacement product.","label":"Exchange For Product ID"}];

    // 2️⃣ Apply translations later (if available)
    this.updateFieldLabels();
      
      fgreturn.data = { "return": this._formData.return || {} };
   
      const fginventory = this.shadowRoot.getElementById("fg-inventory");
      fginventory.context = "inventory";
      fginventory.model = {};
      
    
          // 1️⃣ Render fields immediately with default labels
    fginventory.fields = [{"id":"product_id","name":"Product ID (ref)","type":"text","required":false,"description":"Product impacted by the inventory change.","label":"Product ID (ref)"},{"id":"change_amount","name":"Change Amount","type":"number","required":false,"description":"Positive or negative change to stock quantity.","label":"Change Amount"},{"id":"adjustment_date","name":"Adjustment Date","type":"date","required":false,"description":"Date the inventory was adjusted.","label":"Adjustment Date"}];

    // 2️⃣ Apply translations later (if available)
    this.updateFieldLabels();
      
      fginventory.data = { "inventory": this._formData.inventory || {} };
   

  }

  populateForm() {
    
    const fgreturn = this.shadowRoot?.getElementById("fg-return");
    if (fgreturn) {
      fgreturn.data = { "return": this._formData["return"] || {} };
    }
  
    const fginventory = this.shadowRoot?.getElementById("fg-inventory");
    if (fginventory) {
      fginventory.data = { "inventory": this._formData["inventory"] || {} };
    }
  
  }
}

customElements.define("return-exchange-fulfillment-process-refund-or-exchange", ReturnExchangeFulfillmentProcessRefundOrExchange);
export default ReturnExchangeFulfillmentProcessRefundOrExchange;
