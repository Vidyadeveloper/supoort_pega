
import {DynamicHtmlElement} from "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/dynamic-html-element.js";
import "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/blaze-field-group.js";

class ReturnExchangeRequestSubmitReturnExchange extends DynamicHtmlElement {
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
      
    `;

    
      const fgreturn = this.shadowRoot.getElementById("fg-return");
      fgreturn.context = "return";
      fgreturn.model = {};
      
    
          // 1️⃣ Render fields immediately with default labels
    fgreturn.fields = [{"id":"return_id","name":"Return ID","type":"text","required":false,"description":"Unique return request identifier.","label":"Return ID"},{"id":"order_id","name":"Order ID (ref)","type":"text","required":false,"description":"Reference to the original order for the return.","label":"Order ID (ref)"},{"id":"product_id","name":"Product ID (ref)","type":"text","required":false,"description":"Product being returned or exchanged.","label":"Product ID (ref)"},{"id":"reason","name":"Reason","type":"text","required":false,"description":"Customer-provided reason for the return/exchange.","label":"Reason"},{"id":"requested_date","name":"Requested Date","type":"date","required":false,"description":"Date the return request was submitted.","label":"Requested Date"}];

    // 2️⃣ Apply translations later (if available)
    this.updateFieldLabels();
      
      fgreturn.data = { "return": this._formData.return || {} };
   

  }

  populateForm() {
    
    const fgreturn = this.shadowRoot?.getElementById("fg-return");
    if (fgreturn) {
      fgreturn.data = { "return": this._formData["return"] || {} };
    }
  
  }
}

customElements.define("return-exchange-request-submit-return-exchange", ReturnExchangeRequestSubmitReturnExchange);
export default ReturnExchangeRequestSubmitReturnExchange;
