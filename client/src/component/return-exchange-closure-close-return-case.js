
import {DynamicHtmlElement} from "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/dynamic-html-element.js";
import "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/blaze-field-group.js";

class ReturnExchangeClosureCloseReturnCase extends DynamicHtmlElement {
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
    fgreturn.fields = [{"id":"return_id","name":"Return ID","type":"text","required":false,"description":"Unique return request identifier.","label":"Return ID"},{"id":"status","name":"Return Status","type":"text","required":false,"description":"Lifecycle status of the return (Submitted, Approved, Received, Refunded, Closed).","label":"Return Status"}];

    // 2️⃣ Apply translations later (if available)
    this.updateFieldLabels();
      
      fgreturn.data = { "return": this._formData.return || {} };
   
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

customElements.define("return-exchange-closure-close-return-case", ReturnExchangeClosureCloseReturnCase);
export default ReturnExchangeClosureCloseReturnCase;
