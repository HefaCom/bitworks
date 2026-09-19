import { Rail } from '../lib/programmatic/types';

export const rails: Rail[] = [
  {
    "id": "mpesa-stk-push",
    "name": "Safaricom M-Pesa STK Push",
    "category": "mobile_money",
    "authType": "OAuth 2.0 Client Credentials",
    "sandboxUrl": "https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest",
    "productionUrl": "https://api.safaricom.co.ke/mpesa/stkpush/v1/processrequest",
    "callbackShape": "JSON POST with Body.stkCallback containing ResultCode and CallbackMetadata",
    "gotchas": [
      "Callbacks will fail if your endpoint returns anything other than HTTP 200 within 2.5s",
      "Phone numbers must be in 2547XXXXXXXX or 2541XXXXXXXX format without leading plus"
    ]
  },
  {
    "id": "mpesa-c2b",
    "name": "Safaricom M-Pesa C2B",
    "category": "mobile_money",
    "authType": "OAuth 2.0 Client Credentials",
    "sandboxUrl": "https://sandbox.safaricom.co.ke/mpesa/c2b/v2/registerurl",
    "productionUrl": "https://api.safaricom.co.ke/mpesa/c2b/v2/registerurl",
    "callbackShape": "JSON POST containing TransID, BillRefNumber, TransAmount, and MSISDN",
    "gotchas": [
      "Validation URL must return {\"ResultCode\": 0, \"ResultDesc\": \"Accepted\"} within 3s",
      "Confirmation URL is called asynchronously after money has moved"
    ]
  },
  {
    "id": "mpesa-b2c",
    "name": "Safaricom M-Pesa B2C Payouts",
    "category": "mobile_money",
    "authType": "OAuth 2.0 Client Credentials with SecurityCredential",
    "sandboxUrl": "https://sandbox.safaricom.co.ke/mpesa/b2c/v3/paymentrequest",
    "productionUrl": "https://api.safaricom.co.ke/mpesa/b2c/v3/paymentrequest",
    "callbackShape": "JSON POST Result containing ResultCode, ResultDesc, and TransactionID",
    "gotchas": [
      "SecurityCredential requires RSA encryption using Safaricom Public Key certificate",
      "Utility balance must cover transaction fee plus principal amount"
    ]
  },
  {
    "id": "mpesa-b2b",
    "name": "Safaricom M-Pesa B2B",
    "category": "mobile_money",
    "authType": "OAuth 2.0 Client Credentials",
    "sandboxUrl": "https://sandbox.safaricom.co.ke/mpesa/b2b/v1/paymentrequest",
    "productionUrl": "https://api.safaricom.co.ke/mpesa/b2b/v1/paymentrequest",
    "callbackShape": "JSON POST Result containing ConversationID and DebitShortCode parameters",
    "gotchas": [
      "Requires commercial B2B shortcode provisioning with Safaricom enterprise team",
      "Account balance notifications require separate webhook listener"
    ]
  },
  {
    "id": "mpesa-dynamic-qr",
    "name": "Safaricom Dynamic QR",
    "category": "mobile_money",
    "authType": "OAuth 2.0 Client Credentials",
    "sandboxUrl": "https://sandbox.safaricom.co.ke/mpesa/qrcode/v1/generate",
    "productionUrl": "https://api.safaricom.co.ke/mpesa/qrcode/v1/generate",
    "callbackShape": "Base64 encoded PNG or SVG image string in response payload",
    "gotchas": [
      "Dynamic QR codes have default 15-minute expiration time",
      "Amount embedded in QR cannot be altered by customer upon scanning"
    ]
  },
  {
    "id": "mpesa-reversal",
    "name": "Safaricom M-Pesa Reversal",
    "category": "mobile_money",
    "authType": "OAuth 2.0 with SecurityCredential",
    "sandboxUrl": "https://sandbox.safaricom.co.ke/mpesa/reversal/v1/request",
    "productionUrl": "https://api.safaricom.co.ke/mpesa/reversal/v1/request",
    "callbackShape": "JSON POST containing ResultCode and OriginalTransactionID",
    "gotchas": [
      "Reversals require merchant initiator username with reversal role privileges",
      "Cannot reverse transactions if recipient wallet has insufficient balance"
    ]
  },
  {
    "id": "mpesa-account-balance",
    "name": "Safaricom Balance Query",
    "category": "mobile_money",
    "authType": "OAuth 2.0 with SecurityCredential",
    "sandboxUrl": "https://sandbox.safaricom.co.ke/mpesa/accountbalance/v1/query",
    "productionUrl": "https://api.safaricom.co.ke/mpesa/accountbalance/v1/query",
    "callbackShape": "JSON POST containing WorkingAccount, UtilityAccount, and ChargesAccount balances",
    "gotchas": [
      "Result is returned asynchronously via callback URL, not synchronous HTTP response",
      "Shortcode must be in active state with valid initiator credentials"
    ]
  },
  {
    "id": "kra-etims-vscu",
    "name": "KRA eTIMS VSCU API",
    "category": "tax",
    "authType": "Mutual TLS + Token Bearer",
    "sandboxUrl": "https://etims-sbx.kra.go.ke/etims-api/v1.0/invoices",
    "productionUrl": "https://etims.kra.go.ke/etims-api/v1.0/invoices",
    "callbackShape": "Synchronous JSON response with fiscal invoice number and QR URL",
    "gotchas": [
      "Requires client certificate generation and annual renewal with KRA",
      "Invoice sequences must be strictly sequential with zero gaps"
    ]
  },
  {
    "id": "kra-etims-oscu",
    "name": "KRA eTIMS OSCU Protocol",
    "category": "tax",
    "authType": "Hardware Serial + Dynamic Token",
    "sandboxUrl": "https://etims-sbx.kra.go.ke/etims-oscu/v1.0",
    "productionUrl": "https://etims.kra.go.ke/etims-oscu/v1.0",
    "callbackShape": "Synchronous binary/JSON frame with cryptographic signature block",
    "gotchas": [
      "Hardware control units require uninterrupted local network connectivity",
      "Internal buffer locks if offline for more than 48 hours without sync"
    ]
  },
  {
    "id": "pesapal-v3",
    "name": "Pesapal 3.0 API",
    "category": "aggregator",
    "authType": "JWT Bearer Authentication",
    "sandboxUrl": "https://cybqa.pesapal.com/pesapalv3/api/Transactions/SubmitOrderRequest",
    "productionUrl": "https://pay.pesapal.com/v3/api/Transactions/SubmitOrderRequest",
    "callbackShape": "IPN Webhook with OrderTrackingId and OrderMerchantReference",
    "gotchas": [
      "IPN URL must be registered and verified via API before submitting orders",
      "Duplicate IPN deliveries require idempotent database transaction handlers"
    ]
  },
  {
    "id": "paystack-charge",
    "name": "Paystack Kenya API",
    "category": "aggregator",
    "authType": "Bearer Secret Key Header",
    "sandboxUrl": "https://api.paystack.co/transaction/initialize",
    "productionUrl": "https://api.paystack.co/transaction/initialize",
    "callbackShape": "HMAC SHA512 signed JSON webhook payload containing event data",
    "gotchas": [
      "Always verify x-paystack-signature header using your secret key",
      "Kenyan mobile money charges require customer authorization via STK"
    ]
  },
  {
    "id": "flutterwave-v3",
    "name": "Flutterwave v3 API",
    "category": "aggregator",
    "authType": "Bearer Secret Key Header",
    "sandboxUrl": "https://api.flutterwave.com/v3/charges?type=mpesa",
    "productionUrl": "https://api.flutterwave.com/v3/charges?type=mpesa",
    "callbackShape": "JSON Webhook with verif-hash header for authenticity verification",
    "gotchas": [
      "Must verify transaction reference via GET /v3/transactions/:id/verify",
      "Settlement to Kenyan bank accounts follows T+2 schedule"
    ]
  },
  {
    "id": "equity-jenga-pg",
    "name": "Equity Bank Jenga API",
    "category": "bank",
    "authType": "OAuth 2.0 with Signature Header",
    "sandboxUrl": "https://uat.jenga.io/v3/checkout",
    "productionUrl": "https://api.jenga.io/v3/checkout",
    "callbackShape": "JSON Webhook signed with Equity Bank private key",
    "gotchas": [
      "Requires RSA public/private key pair registered on Jenga Developer Portal",
      "Direct bank transfer requires valid Kenyan bank routing codes"
    ]
  },
  {
    "id": "africas-talking-sms",
    "name": "Africa's Talking SMS",
    "category": "aggregator",
    "authType": "apiKey Header + Username",
    "sandboxUrl": "https://api.sandbox.africastalking.com/version1/messaging",
    "productionUrl": "https://api.africastalking.com/version1/messaging",
    "callbackShape": "HTTP POST with form-urlencoded delivery report parameters",
    "gotchas": [
      "Sender IDs require prior regulatory registration with Kenyan telcos",
      "Sandbox testing requires simulator app on Android or web dashboard"
    ]
  },
  {
    "id": "advanta-sms-gateway",
    "name": "Advanta Africa SMS",
    "category": "aggregator",
    "authType": "API Key & Partner ID params",
    "sandboxUrl": "https://quicksms.advantasms.com/api/services/sendsms/",
    "productionUrl": "https://quicksms.advantasms.com/api/services/sendsms/",
    "callbackShape": "JSON response with message ID and delivery status code",
    "gotchas": [
      "Prepaid balance must be topped up via M-Pesa Paybill before sending",
      "DLR callbacks must be configured on Advanta admin dashboard"
    ]
  }
];
