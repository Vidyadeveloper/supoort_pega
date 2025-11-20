
import {DynamicHtmlElement} from "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/dynamic-html-element.js";
import "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/blaze-field-group.js";

class ReturnExchangeReviewApproveReject extends DynamicHtmlElement {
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
    fgreturn.fields = [{"id":"return_id","name":"Return ID","type":"text","required":false,"description":"Unique return request identifier.","label":"Return ID"},{"id":"status","name":"Return Status","type":"text","required":false,"description":"Lifecycle status of the return (Submitted, Approved, Received, Refunded, Closed).","label":"Return Status"},{"id":"refund_amount","name":"Refund Amount","type":"number","required":false,"description":"Calculated refund value for the return.","label":"Refund Amount"},{"id":"exchange_for_product_id","name":"Exchange For Product ID","type":"text","required":false,"description":"If exchange requested, reference to the replacement product.","label":"Exchange For Product ID"}];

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

customElements.define("return-exchange-review-approve-reject", ReturnExchangeReviewApproveReject);
export default ReturnExchangeReviewApproveReject;
