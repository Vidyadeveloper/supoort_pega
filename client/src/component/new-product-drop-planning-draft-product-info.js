
import {DynamicHtmlElement} from "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/dynamic-html-element.js";
import "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/blaze-field-group.js";

class NewProductDropPlanningDraftProductInfo extends DynamicHtmlElement {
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
    fgproduct.fields = [{"id":"product_id","name":"Product ID","type":"text","required":false,"description":"Unique identifier for the product.","label":"Product ID"},{"id":"title","name":"Title","type":"text","required":false,"description":"Primary display name for the product.","label":"Title"},{"id":"description","name":"Description","type":"text","required":false,"description":"Marketing and technical description of the product.","label":"Description"},{"id":"drop_date","name":"Drop Date","type":"date","required":false,"description":"Planned release/publish date for the drop.","label":"Drop Date"},{"id":"price","name":"Price","type":"number","required":false,"description":"Retail price for the product (in platform currency).","label":"Price"},{"id":"size_options","name":"Size Options","type":"text","required":false,"description":"Available sizes or SKUs per size (comma-separated or structured string).","label":"Size Options"},{"id":"images","name":"Images","type":"text","required":false,"description":"Reference/URLs for product images (serialized string).","label":"Images"}];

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

customElements.define("new-product-drop-planning-draft-product-info", NewProductDropPlanningDraftProductInfo);
export default NewProductDropPlanningDraftProductInfo;
