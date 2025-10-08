// ============================================
// ABSTRACT FACTORY PATTERN FOR PAYMENT SYSTEMS
// ============================================

// Abstract Product 1: Payment Processor Interface
class PaymentProcessor {
    processPayment() {
        throw new Error('processPayment() must be implemented');
    }
    getPaymentForm() {
        throw new Error('getPaymentForm() must be implemented');
    }
    getTransactionId() {
        return 'TXN' + Date.now() + Math.random().toString(36).substr(2, 9);
    }
}

// Abstract Product 2: Payment Validator Interface
class PaymentValidator {
    validate() {
        throw new Error('validate() must be implemented');
    }
    getErrorMessage() {
        throw new Error('getErrorMessage() must be implemented');
    }
}

// ============================================
// CONCRETE PRODUCTS - UPI PAYMENT
// ============================================
class UPIPaymentProcessor extends PaymentProcessor {
    processPayment() {
        const upiId = document.getElementById('upiId')?.value;
        const upiApp = document.getElementById('upiApp')?.value;
        console.log(`Processing UPI Payment with ${upiApp} for ${upiId}`);
        return {
            success: true,
            transactionId: this.getTransactionId(),
            method: 'upi',
            message: 'Payment successful via UPI'
        };
    }
    getPaymentForm() {
        return `
            <h4>Enter UPI Details</h4>
            <div class="payment-input">
                <label>UPI ID</label>
                <input type="text" id="upiId" placeholder="example@upi" />
            </div>
            <div class="payment-input">
                <label>Select UPI App</label>
                <select id="upiApp">
                    <option value="Google Pay">Google Pay</option>
                    <option value="PhonePe">PhonePe</option>
                    <option value="Paytm">Paytm</option>
                    <option value="BHIM">BHIM</option>
                </select>
            </div>
        `;
    }
}

class UPIPaymentValidator extends PaymentValidator {
    constructor() {
        super();
        this.errorMessage = '';
    }
    validate() {
        const upiId = document.getElementById('upiId')?.value;
        if (!upiId) {
            this.errorMessage = 'Please enter UPI ID';
            return false;
        }
        const regex = /^[\w.-]+@[\w.-]+$/;
        if (!regex.test(upiId)) {
            this.errorMessage = 'Invalid UPI ID format';
            return false;
        }
        return true;
    }
    getErrorMessage() {
        return this.errorMessage;
    }
}

// ============================================
// CONCRETE PRODUCTS - WALLET PAYMENT
// ============================================
class WalletPaymentProcessor extends PaymentProcessor {
    processPayment() {
        const walletType = document.getElementById('walletType')?.value;
        const walletPhone = document.getElementById('walletPhone')?.value;
        console.log(`Processing ${walletType} wallet payment for ${walletPhone}`);
        return {
            success: true,
            transactionId: this.getTransactionId(),
            method: 'wallet',
            message: 'Payment successful via Wallet'
        };
    }
    getPaymentForm() {
        return `
            <h4>Enter Wallet Details</h4>
            <div class="payment-input">
                <label>Select Wallet</label>
                <select id="walletType">
                    <option value="Paytm">Paytm Wallet</option>
                    <option value="PhonePe">PhonePe Wallet</option>
                    <option value="Amazon Pay">Amazon Pay</option>
                </select>
            </div>
            <div class="payment-input">
                <label>Registered Phone</label>
                <input type="tel" id="walletPhone" placeholder="+91 98765 43210" />
            </div>
        `;
    }
}

class WalletPaymentValidator extends PaymentValidator {
    constructor() {
        super();
        this.errorMessage = '';
    }
    validate() {
        const walletPhone = document.getElementById('walletPhone')?.value;
        if (!walletPhone) {
            this.errorMessage = 'Please enter wallet phone number';
            return false;
        }
        const regex = /^[+]?[0-9]{10,13}$/;
        if (!regex.test(walletPhone.replace(/\s/g, ''))) {
            this.errorMessage = 'Invalid phone number';
            return false;
        }
        return true;
    }
    getErrorMessage() {
        return this.errorMessage;
    }
}

// ============================================
// CONCRETE PRODUCTS - CARD PAYMENT
// ============================================
class CardPaymentProcessor extends PaymentProcessor {
    processPayment() {
        const cardNumber = document.getElementById('cardNumber')?.value;
        console.log(`Processing card ending with ${cardNumber?.slice(-4)}`);
        return {
            success: true,
            transactionId: this.getTransactionId(),
            method: 'card',
            message: 'Payment successful via Card'
        };
    }
    getPaymentForm() {
        return `
            <h4>Enter Card Details</h4>
            <div class="payment-input">
                <label>Card Number</label>
                <input type="text" id="cardNumber" maxlength="19" placeholder="1234 5678 9012 3456" />
            </div>
            <div class="payment-input">
                <label>Name on Card</label>
                <input type="text" id="cardName" placeholder="John Doe" />
            </div>
            <div class="payment-input">
                <label>Expiry Date</label>
                <input type="text" id="expiryDate" maxlength="5" placeholder="MM/YY" />
            </div>
            <div class="payment-input">
                <label>CVV</label>
                <input type="password" id="cvv" maxlength="3" placeholder="123" />
            </div>
        `;
    }
}

class CardPaymentValidator extends PaymentValidator {
    constructor() {
        super();
        this.errorMessage = '';
    }
    validate() {
        const cardNumber = document.getElementById('cardNumber')?.value?.replace(/\s/g, '');
        if (!cardNumber || cardNumber.length < 16) {
            this.errorMessage = 'Invalid card number';
            return false;
        }
        return true;
    }
    getErrorMessage() {
        return this.errorMessage;
    }
}

// ============================================
// CONCRETE PRODUCTS - CASH ON DELIVERY
// ============================================
class CODPaymentProcessor extends PaymentProcessor {
    processPayment() {
        return {
            success: true,
            transactionId: this.getTransactionId(),
            method: 'cod',
            message: 'Cash on Delivery selected'
        };
    }
    getPaymentForm() {
        return `
            <div style="background: #fff3cd; padding: 15px; border-radius: 10px;">
                <p>?? Pay cash to the delivery partner when your food arrives.</p>
            </div>
        `;
    }
}

class CODPaymentValidator extends PaymentValidator {
    validate() {
        return true; // No validation needed
    }
    getErrorMessage() {
        return '';
    }
}

// ============================================
// ABSTRACT FACTORY INTERFACE
// ============================================
class PaymentFactory {
    createProcessor() {
        throw new Error('createProcessor() must be implemented');
    }
    createValidator() {
        throw new Error('createValidator() must be implemented');
    }
}

// ============================================
// CONCRETE FACTORIES
// ============================================
class UPIPaymentFactory extends PaymentFactory {
    createProcessor() { return new UPIPaymentProcessor(); }
    createValidator() { return new UPIPaymentValidator(); }
}

class WalletPaymentFactory extends PaymentFactory {
    createProcessor() { return new WalletPaymentProcessor(); }
    createValidator() { return new WalletPaymentValidator(); }
}

class CardPaymentFactory extends PaymentFactory {
    createProcessor() { return new CardPaymentProcessor(); }
    createValidator() { return new CardPaymentValidator(); }
}

class CODPaymentFactory extends PaymentFactory {
    createProcessor() { return new CODPaymentProcessor(); }
    createValidator() { return new CODPaymentValidator(); }
}

// ============================================
// CLIENT CODE (USED IN CHECKOUT PAGE)
// ============================================
const PaymentSystem = {
    getFactory(type) {
        switch (type) {
            case 'upi': return new UPIPaymentFactory();
            case 'wallet': return new WalletPaymentFactory();
            case 'card': return new CardPaymentFactory();
            case 'cod': return new CODPaymentFactory();
            default: throw new Error('Unknown payment type');
        }
    }
};
