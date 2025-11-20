
import {DynamicHtmlElement} from "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/dynamic-html-element.js";
import "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/blaze-field-group.js";

class NewProductDropApprovalInternalApprovals extends DynamicHtmlElement {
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
    fgproduct.fields = [{"id":"product_id","name":"Product ID","type":"text","required":false,"description":"Unique identifier for the product.","label":"Product ID"},{"id":"publish_status","name":"Publish Status","type":"text","required":false,"description":"Draft / Scheduled / Live / Archived status for the product.","label":"Publish Status"},{"id":"price","name":"Price","type":"number","required":false,"description":"Retail price for the product (in platform currency).","label":"Price"}];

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

customElements.define("new-product-drop-approval-internal-approvals", NewProductDropApprovalInternalApprovals);
export default NewProductDropApprovalInternalApprovals;
