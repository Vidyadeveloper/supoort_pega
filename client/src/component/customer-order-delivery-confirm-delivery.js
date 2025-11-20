
import {DynamicHtmlElement} from "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/dynamic-html-element.js";
import "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/blaze-field-group.js";

class CustomerOrderDeliveryConfirmDelivery extends DynamicHtmlElement {
   constructor() {
    super();
  }


  connectedCallback() {
    this.render();
    super.connectedCallback();
  }

  render() {
    this.shadowRoot.innerHTML = `
      
        <blaze-field-group id="fg-shipment" context="shipment"></blaze-field-group>
      
        <blaze-field-group id="fg-order" context="order"></blaze-field-group>
      
    `;

    
      const fgshipment = this.shadowRoot.getElementById("fg-shipment");
      fgshipment.context = "shipment";
      fgshipment.model = {};
      
    
          // 1️⃣ Render fields immediately with default labels
    fgshipment.fields = [{"id":"order_id","name":"Order ID (ref)","type":"text","required":false,"description":"Reference to the order being shipped.","label":"Order ID (ref)"},{"id":"delivery_date","name":"Delivery Date","type":"date","required":false,"description":"Actual or expected delivery date.","label":"Delivery Date"},{"id":"status","name":"Shipment Status","type":"text","required":false,"description":"Shipment lifecycle status (Ready, In Transit, Delivered).","label":"Shipment Status"}];

    // 2️⃣ Apply translations later (if available)
    this.updateFieldLabels();
      
      fgshipment.data = { "shipment": this._formData.shipment || {} };
   
      const fgorder = this.shadowRoot.getElementById("fg-order");
      fgorder.context = "order";
      fgorder.model = {};
      
    
          // 1️⃣ Render fields immediately with default labels
    fgorder.fields = [{"id":"status","name":"Order Status","type":"text","required":false,"description":"Current lifecycle status of the order (e.g., Pending, Paid, Fulfilled).","label":"Order Status"}];

    // 2️⃣ Apply translations later (if available)
    this.updateFieldLabels();
      
      fgorder.data = { "order": this._formData.order || {} };
   

  }

  populateForm() {
    
    const fgshipment = this.shadowRoot?.getElementById("fg-shipment");
    if (fgshipment) {
      fgshipment.data = { "shipment": this._formData["shipment"] || {} };
    }
  
    const fgorder = this.shadowRoot?.getElementById("fg-order");
    if (fgorder) {
      fgorder.data = { "order": this._formData["order"] || {} };
    }
  
  }
}

customElements.define("customer-order-delivery-confirm-delivery", CustomerOrderDeliveryConfirmDelivery);
export default CustomerOrderDeliveryConfirmDelivery;
