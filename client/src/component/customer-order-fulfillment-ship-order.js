
import {DynamicHtmlElement} from "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/dynamic-html-element.js";
import "../../../node_modules/@blaze-case-ai/blaze-engine/client/src/component/ux/blaze-field-group.js";

class CustomerOrderFulfillmentShipOrder extends DynamicHtmlElement {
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
      
    `;

    
      const fgshipment = this.shadowRoot.getElementById("fg-shipment");
      fgshipment.context = "shipment";
      fgshipment.model = {};
      
    
          // 1️⃣ Render fields immediately with default labels
    fgshipment.fields = [{"id":"shipment_id","name":"Shipment ID","type":"text","required":false,"description":"Unique shipment identifier.","label":"Shipment ID"},{"id":"order_id","name":"Order ID (ref)","type":"text","required":false,"description":"Reference to the order being shipped.","label":"Order ID (ref)"},{"id":"carrier","name":"Carrier","type":"text","required":false,"description":"Shipping carrier (e.g., UPS, DHL).","label":"Carrier"},{"id":"tracking_number","name":"Tracking Number","type":"text","required":false,"description":"Carrier tracking ID.","label":"Tracking Number"},{"id":"shipped_date","name":"Shipped Date","type":"date","required":false,"description":"Date the package left the warehouse.","label":"Shipped Date"}];

    // 2️⃣ Apply translations later (if available)
    this.updateFieldLabels();
      
      fgshipment.data = { "shipment": this._formData.shipment || {} };
   

  }

  populateForm() {
    
    const fgshipment = this.shadowRoot?.getElementById("fg-shipment");
    if (fgshipment) {
      fgshipment.data = { "shipment": this._formData["shipment"] || {} };
    }
  
  }
}

customElements.define("customer-order-fulfillment-ship-order", CustomerOrderFulfillmentShipOrder);
export default CustomerOrderFulfillmentShipOrder;
