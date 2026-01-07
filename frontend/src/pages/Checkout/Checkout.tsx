import { useState } from "react";

import { Check, Square } from "lucide-react";
import "./checkout.css";

type PaymentType = "stripe" | "card";

const Checkout = () => {
  const [paymentOption, setPaymentOption] = useState<PaymentType>("stripe");

  const changePaymentType = (type: PaymentType) => {
    setPaymentOption(type);
  };

  

  return (
    <div className="checkout-container">
      <div className="card">
        <div className="card-header">Payment</div>
        <div className="payment-options">
          <div
            onClick={() => {
              changePaymentType("stripe");
            }}
            className="payment-option-item"
          >
            <div className="payment-option-item-header">
              {paymentOption == "stripe" ? <Check /> : <Square />} Stripe
            </div>
          </div>
          <div
            onClick={() => {
              changePaymentType("card");
            }}
            className="payment-option-item"
          >
            <div className="payment-option-item-header">
              {paymentOption == "card" ? <Check /> : <Square />} Credit Card
            </div>
            <div className="payment-credit-card-form">
              <div>
                <label htmlFor="card_number">Card Number</label>
                <input id="card_number" type="text" />
              </div>
              <div>
                <label htmlFor="date">Date</label>
                <input id="date" type="text" />
              </div>
              <div>
                <label htmlFor="cvs">CVS</label>
                <input id="cvs" type="text" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="card">
        <div className="card-header">Summary</div>
        <div className="summary-form">
          <div>
            <label htmlFor="amount">Amount</label>
            <input id="amount" type="text" />
          </div>
          <div>
            <input id="cvs" type="button" value="Submit" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
