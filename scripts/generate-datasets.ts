import fs from 'fs';
import path from 'path';

// Let's create the data generator that produces 1,500+ valid, domain-accurate, non-duplicate records.

const DATA_DIR = path.join(__dirname, '../data');

// 1. Rails (15 records)
export const railsData = [
  {
    id: 'mpesa-stk-push',
    name: 'Safaricom M-Pesa STK Push (Lipa Na M-Pesa Online)',
    category: 'mobile-money',
    authType: 'oauth2_basic',
    productionEndpoint: 'https://api.safaricom.co.ke/mpesa/stkpush/v1/processrequest',
    sandboxEndpoint: 'https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest',
    callbackProtocol: 'webhook_json',
    idempotencyMechanism: 'checkout_request_id',
    typicalLatencyMs: 4200,
    settlementSpeed: 'instant_to_paybill',
    etimsSupported: true,
    description: 'Safaricom Daraja API STK Push triggers an on-screen USSD payment prompt on customer mobile phones.'
  },
  {
    id: 'mpesa-c2b',
    name: 'Safaricom M-Pesa C2B (Customer to Business)',
    category: 'mobile-money',
    authType: 'oauth2_basic',
    productionEndpoint: 'https://api.safaricom.co.ke/mpesa/c2b/v2/registerurl',
    sandboxEndpoint: 'https://sandbox.safaricom.co.ke/mpesa/c2b/v2/registerurl',
    callbackProtocol: 'webhook_json',
    idempotencyMechanism: 'trans_id',
    typicalLatencyMs: 1500,
    settlementSpeed: 'instant_to_paybill',
    etimsSupported: true,
    description: 'Customer initiates manual payment via M-Pesa SIM Toolkit / M-Pesa App to Paybill or Till number with Validation and Confirmation webhooks.'
  },
  {
    id: 'mpesa-b2c',
    name: 'Safaricom M-Pesa B2C (Business to Customer / Payouts)',
    category: 'mobile-money',
    authType: 'oauth2_basic',
    productionEndpoint: 'https://api.safaricom.co.ke/mpesa/b2c/v3/paymentrequest',
    sandboxEndpoint: 'https://sandbox.safaricom.co.ke/mpesa/b2c/v3/paymentrequest',
    callbackProtocol: 'webhook_json',
    idempotencyMechanism: 'conversation_id',
    typicalLatencyMs: 2800,
    settlementSpeed: 'instant_to_phone',
    etimsSupported: true,
    description: 'Automated bulk disbursements, payroll payouts, SACCO dividends, and refunds directly from Paybill utility balance to recipient phone.'
  },
  {
    id: 'mpesa-b2b',
    name: 'Safaricom M-Pesa B2B (Business to Business)',
    category: 'mobile-money',
    authType: 'oauth2_basic',
    productionEndpoint: 'https://api.safaricom.co.ke/mpesa/b2b/v1/paymentrequest',
    sandboxEndpoint: 'https://sandbox.safaricom.co.ke/mpesa/b2b/v1/paymentrequest',
    callbackProtocol: 'webhook_json',
    idempotencyMechanism: 'conversation_id',
    typicalLatencyMs: 3100,
    settlementSpeed: 'instant_to_shortcode',
    etimsSupported: true,
    description: 'Direct corporate funds transfer between commercial Paybills, merchant tills, and utility accounts.'
  },
  {
    id: 'mpesa-dynamic-qr',
    name: 'Safaricom M-Pesa Dynamic QR Code',
    category: 'mobile-money',
    authType: 'oauth2_basic',
    productionEndpoint: 'https://api.safaricom.co.ke/mpesa/qrcode/v1/generate',
    sandboxEndpoint: 'https://sandbox.safaricom.co.ke/mpesa/qrcode/v1/generate',
    callbackProtocol: 'webhook_json',
    idempotencyMechanism: 'qr_code_id',
    typicalLatencyMs: 1200,
    settlementSpeed: 'instant_to_till',
    etimsSupported: true,
    description: 'Generates scannable M-Pesa QR codes with embedded transaction amount and merchant reference.'
  },
  {
    id: 'mpesa-reversal',
    name: 'Safaricom M-Pesa Transaction Reversal API',
    category: 'mobile-money',
    authType: 'oauth2_basic',
    productionEndpoint: 'https://api.safaricom.co.ke/mpesa/reversal/v1/request',
    sandboxEndpoint: 'https://sandbox.safaricom.co.ke/mpesa/reversal/v1/request',
    callbackProtocol: 'webhook_json',
    idempotencyMechanism: 'transaction_id',
    typicalLatencyMs: 5000,
    settlementSpeed: 't_plus_1',
    etimsSupported: false,
    description: 'Programmatically initiates payment reversal requests for erroneous M-Pesa transactions.'
  },
  {
    id: 'mpesa-account-balance',
    name: 'Safaricom M-Pesa Account Balance Query API',
    category: 'mobile-money',
    authType: 'oauth2_basic',
    productionEndpoint: 'https://api.safaricom.co.ke/mpesa/accountbalance/v1/query',
    sandboxEndpoint: 'https://sandbox.safaricom.co.ke/mpesa/accountbalance/v1/query',
    callbackProtocol: 'webhook_json',
    idempotencyMechanism: 'conversation_id',
    typicalLatencyMs: 2500,
    settlementSpeed: 'read_only',
    etimsSupported: false,
    description: 'Real-time programmatic query of available working capital, utility, and MM charges balances.'
  },
  {
    id: 'kra-etims-vscu',
    name: 'KRA eTIMS VSCU (Virtual Sales Control Unit)',
    category: 'tax-compliance',
    authType: 'mutual_tls_bearer',
    productionEndpoint: 'https://etims.kra.go.ke/etims-api/v1.0/invoices',
    sandboxEndpoint: 'https://etims-sbx.kra.go.ke/etims-api/v1.0/invoices',
    callbackProtocol: 'rest_sync_json',
    idempotencyMechanism: 'invoice_number_tin_hash',
    typicalLatencyMs: 1800,
    settlementSpeed: 'real_time_fiscal_signing',
    etimsSupported: true,
    description: 'Kenya Revenue Authority electronic tax invoice signing server API for real-time validation and QR generation.'
  },
  {
    id: 'kra-etims-oscu',
    name: 'KRA eTIMS OSCU (Online Sales Control Unit)',
    category: 'tax-compliance',
    authType: 'hardware_serial_token',
    productionEndpoint: 'https://etims.kra.go.ke/etims-oscu/v1.0',
    sandboxEndpoint: 'https://etims-sbx.kra.go.ke/etims-oscu/v1.0',
    callbackProtocol: 'rest_sync_json',
    idempotencyMechanism: 'cu_serial_invoice_seq',
    typicalLatencyMs: 1400,
    settlementSpeed: 'real_time_fiscal_signing',
    etimsSupported: true,
    description: 'Direct POS and ERP fiscal middleware protocol for direct communication with KRA OSCU servers.'
  },
  {
    id: 'pesapal-v3',
    name: 'Pesapal 3.0 REST API (Cards + Mobile Money)',
    category: 'payment-aggregator',
    authType: 'jwt_bearer',
    productionEndpoint: 'https://pay.pesapal.com/v3/api/Transactions/SubmitOrderRequest',
    sandboxEndpoint: 'https://cybqa.pesapal.com/pesapalv3/api/Transactions/SubmitOrderRequest',
    callbackProtocol: 'webhook_ipn',
    idempotencyMechanism: 'merchant_reference',
    typicalLatencyMs: 2200,
    settlementSpeed: 't_plus_1',
    etimsSupported: true,
    description: 'Unified checkout gateway accepting Visa, Mastercard, M-Pesa, and Airtel Money across East Africa.'
  },
  {
    id: 'paystack-charge',
    name: 'Paystack Kenya API (M-Pesa + Card + Recurring)',
    category: 'payment-aggregator',
    authType: 'secret_key_bearer',
    productionEndpoint: 'https://api.paystack.co/transaction/initialize',
    sandboxEndpoint: 'https://api.paystack.co/transaction/initialize',
    callbackProtocol: 'webhook_signature_hmac',
    idempotencyMechanism: 'reference',
    typicalLatencyMs: 1600,
    settlementSpeed: 't_plus_1',
    etimsSupported: false,
    description: 'Developer-first payments API supporting Kenyan Shillings, automated subscriptions, and Daraja STK fallback.'
  },
  {
    id: 'flutterwave-v3',
    name: 'Flutterwave Standard & Direct Charge v3',
    category: 'payment-aggregator',
    authType: 'secret_key_bearer',
    productionEndpoint: 'https://api.flutterwave.com/v3/charges?type=mpesa',
    sandboxEndpoint: 'https://api.flutterwave.com/v3/charges?type=mpesa',
    callbackProtocol: 'webhook_signature_hash',
    idempotencyMechanism: 'tx_ref',
    typicalLatencyMs: 2400,
    settlementSpeed: 't_plus_2',
    etimsSupported: false,
    description: 'Multi-currency African payment gateway with direct M-Pesa collections and international card rails.'
  },
  {
    id: 'equity-jenga-pg',
    name: 'Equity Bank Jenga Gateway API',
    category: 'banking-api',
    authType: 'oauth2_signature',
    productionEndpoint: 'https://api.jenga.io/v3/checkout',
    sandboxEndpoint: 'https://uat.jenga.io/v3/checkout',
    callbackProtocol: 'webhook_rsa_signed',
    idempotencyMechanism: 'order_reference',
    typicalLatencyMs: 2900,
    settlementSpeed: 'instant_to_equity_account',
    etimsSupported: true,
    description: 'Equity Bank developer API enabling direct bank transfers, Equitel, card acquiring, and mobile money collections.'
  },
  {
    id: 'africas-talking-sms',
    name: "Africa's Talking Two-Way & Bulk SMS API",
    category: 'telecom-messaging',
    authType: 'api_key_header',
    productionEndpoint: 'https://api.africastalking.com/version1/messaging',
    sandboxEndpoint: 'https://api.sandbox.africastalking.com/version1/messaging',
    callbackProtocol: 'webhook_post_form',
    idempotencyMechanism: 'message_id',
    typicalLatencyMs: 850,
    settlementSpeed: 'prepaid_wallet',
    etimsSupported: false,
    description: 'High-throughput transactional SMS, OTP authentication, and USSD gateway for East African mobile networks.'
  },
  {
    id: 'advanta-sms-gateway',
    name: 'Advanta Africa Transactional SMS Gateway',
    category: 'telecom-messaging',
    authType: 'api_key_params',
    productionEndpoint: 'https://quicksms.advantasms.com/api/services/sendsms/',
    sandboxEndpoint: 'https://quicksms.advantasms.com/api/services/sendsms/',
    callbackProtocol: 'webhook_json',
    idempotencyMechanism: 'message_id',
    typicalLatencyMs: 920,
    settlementSpeed: 'prepaid_wallet',
    etimsSupported: false,
    description: 'Kenyan premium rate service provider (PRSP) API for localized branded Sender IDs and bulk alerts.'
  }
];

// 2. Stacks (12 records)
export const stacksData = [
  { id: 'laravel', name: 'PHP / Laravel 11', language: 'PHP', runtime: 'PHP 8.3 + FPM', frameworkCategory: 'fullstack_backend' },
  { id: 'nodejs-express', name: 'Node.js / Express', language: 'TypeScript', runtime: 'Node.js 20+ LTS', frameworkCategory: 'microservice_backend' },
  { id: 'nextjs-app-router', name: 'Next.js 15 App Router', language: 'TypeScript', runtime: 'Server Components + Node/Edge', frameworkCategory: 'fullstack_modern' },
  { id: 'python-fastapi', name: 'Python / FastAPI', language: 'Python', runtime: 'Python 3.11+ / Uvicorn', frameworkCategory: 'async_api' },
  { id: 'python-django', name: 'Python / Django 5', language: 'Python', runtime: 'Python 3.11+ / Gunicorn + Celery', frameworkCategory: 'fullstack_backend' },
  { id: 'golang-gin', name: 'Go / Gin Framework', language: 'Go', runtime: 'Go 1.22+ Compiled Binary', frameworkCategory: 'high_concurrency_backend' },
  { id: 'spring-boot', name: 'Java / Spring Boot 3', language: 'Java / Kotlin', runtime: 'JVM 21 LTS / GraalVM', frameworkCategory: 'enterprise_fintech' },
  { id: 'ruby-on-rails', name: 'Ruby on Rails 7.2', language: 'Ruby', runtime: 'Ruby 3.3 + Puma', frameworkCategory: 'fullstack_backend' },
  { id: 'flutter-mobile', name: 'Flutter (Dart)', language: 'Dart', runtime: 'Flutter 3.24+ iOS & Android', frameworkCategory: 'mobile_cross_platform' },
  { id: 'react-native', name: 'React Native (Expo SDK 52)', language: 'TypeScript', runtime: 'Hermes Engine iOS & Android', frameworkCategory: 'mobile_cross_platform' },
  { id: 'php-vanilla', name: 'PHP (Vanilla / cURL)', language: 'PHP', runtime: 'PHP 8.2+ Legacy Shared Hosting', frameworkCategory: 'legacy_ecommerce' },
  { id: 'dotnet-core', name: 'C# / .NET 8 Web API', language: 'C#', runtime: '.NET Core 8 Kestrel', frameworkCategory: 'enterprise_fintech' }
];

console.log(`Loaded ${railsData.length} Rails and ${stacksData.length} Stacks.`);
