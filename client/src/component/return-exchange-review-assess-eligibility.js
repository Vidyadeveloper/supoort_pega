
import {DynamicHtmlElement} from "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/dynamic-html-element.js";
import "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/blaze-field-group.js";

class ReturnExchangeReviewAssessEligibility extends DynamicHtmlElement {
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
      
        <blaze-field-group id="fg-order" context="order"></blaze-field-group>
      
    `;

    
      const fgreturn = this.shadowRoot.getElementById("fg-return");
      fgreturn.context = "return";
      fgreturn.model = {};
      
    
          // 1️⃣ Render fields immediately with default labels
    fgreturn.fields = [{"id":"return_id","name":"Return ID","type":"text","required":false,"description":"Unique return request identifier.","label":"Return ID"},{"id":"status","name":"Return Status","type":"text","required":false,"description":"Lifecycle status of the return (Submitted, Approved, Received, Refunded, Closed).","label":"Return Status"}];

    // 2️⃣ Apply translations later (if available)
    this.updateFieldLabels();
      
      fgreturn.data = { "return": this._formData.return || {} };
   
      const fgorder = this.shadowRoot.getElementById("fg-order");
      fgorder.context = "order";
      fgorder.model = {};
      
    
          // 1️⃣ Render fields immediately with default labels
    fgorder.fields = [{"id":"order_id","name":"Order ID","type":"text","required":false,"description":"Unique order identifier.","label":"Order ID"},{"id":"order_date","name":"Order Date","type":"date","required":false,"description":"Date and time when the order was placed.","label":"Order Date"}];

    // 2️⃣ Apply translations later (if available)
    this.updateFieldLabels();
      
      fgorder.data = { "order": this._formData.order || {} };
   

  }

  populateForm() {
    
    const fgreturn = this.shadowRoot?.getElementById("fg-return");
    if (fgreturn) {
      fgreturn.data = { "return": this._formData["return"] || {} };
    }
  
    const fgorder = this.shadowRoot?.getElementById("fg-order");
    if (fgorder) {
      fgorder.data = { "order": this._formData["order"] || {} };
    }
  
  }
}

customElements.define("return-exchange-review-assess-eligibility", ReturnExchangeReviewAssessEligibility);
export default ReturnExchangeReviewAssessEligibility;
