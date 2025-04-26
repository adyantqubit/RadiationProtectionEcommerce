/**Code added by Unnati on 13-10-2024
 * Reason-To have payment option page
 */

import React from "react";
import PaymentOptionStyles from "./PaymentOption.module.css";
const PaymentOption = () => {
  return (
    <div>
      <div className={`${PaymentOptionStyles.pageFrame}`}>
        <div className={`${PaymentOptionStyles.pageContainer}`}>
          <div className={`${PaymentOptionStyles.loginTitle}`}>
            <div className={PaymentOptionStyles.paymentContainer}>
              <h2 className={PaymentOptionStyles.heading}>
                Select Your Payment Method
              </h2>
              <div className={PaymentOptionStyles.optionsContainer}>
                <div className={PaymentOptionStyles.paymentOption}>
                  <img src="/paypal.png" alt="PayPal" />
                  <span>Pay with PayPal</span>
                </div>
                <div className={PaymentOptionStyles.paymentOption}>
                  <img src="/applepay.png" alt="Apple Pay" />
                  <span>Pay with Apple Pay</span>
                </div>
                <div className={PaymentOptionStyles.paymentOption}>
                  <img src="/creditcard.jpg" alt="Credit Card" />
                  <span>Pay with Credit Card</span>
                </div>
              </div>
              <button className={PaymentOptionStyles.continueButton}>
                Continue
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentOption;
/**End of code addition by Unnati on 13-10-2024
 * Reason-To have payment option page
 */
