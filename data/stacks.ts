import { Stack } from '../lib/programmatic/types';

export const stacks: Stack[] = [
  {
    "id": "laravel",
    "name": "PHP / Laravel 11",
    "language": "PHP 8.3",
    "framework": "Laravel 11",
    "httpClient": "Laravel Http Facade (Guzzle wrapper)",
    "idiomNotes": [
      "Use Laravel Cache::remember for OAuth token reuse",
      "Process webhooks via queued Jobs with database transaction locks"
    ],
    "archProse": "In Laravel 11, we encapsulate the payment logic inside an `App\\Services` service class registered as a singleton. Webhook callbacks dispatch through a dedicated controller invoking queued event listeners with atomic database locks to prevent duplicate order crediting.",
    "codeExample": "Http::withToken($token)->post($endpoint, $payload);",
    "webhookExample": "public function handleCallback(Request $request): JsonResponse { dispatch(new ProcessPaymentJob($request->all())); return response()->json([\"ResultCode\" => 0, \"ResultDesc\" => \"Accepted\"]); }"
  },
  {
    "id": "nodejs-express",
    "name": "Node.js / Express",
    "language": "TypeScript 5.4",
    "framework": "Express 4 / 5",
    "httpClient": "Axios / native Node.js fetch",
    "idiomNotes": [
      "Cache bearer tokens in Redis with 55-minute TTL",
      "Verify HMAC signatures using raw request body buffers before JSON parsing"
    ],
    "archProse": "In Node.js Express, we construct an asynchronous modular router using TypeScript. Middleware captures raw request buffers for cryptographic signature verification before database insertion, while BullMQ workers process downstream invoice generation.",
    "codeExample": "const res = await axios.post(endpoint, payload, { headers: { Authorization: `Bearer ${token}` } });",
    "webhookExample": "app.post(\"/webhook\", async (req, res) => { await redisQueue.add(\"payment-event\", req.body); res.status(200).json({ ResultCode: 0, ResultDesc: \"Accepted\" }); });"
  },
  {
    "id": "nextjs-app-router",
    "name": "Next.js 15 App Router",
    "language": "TypeScript 5.4",
    "framework": "Next.js 15 (React 19)",
    "httpClient": "Next.js enhanced fetch with cache tags",
    "idiomNotes": [
      "Implement Route Handlers in app/api/ for webhooks",
      "Verify webhook signatures using Web Crypto API and edge runtime"
    ],
    "archProse": "For Next.js 15 App Router, integration takes advantage of Route Handlers in `app/api/webhooks/route.ts`. We leverage React Server Components for real-time transaction status displays while enforcing runtime environment variable validation with Zod.",
    "codeExample": "const response = await fetch(endpoint, { method: \"POST\", headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify(payload) });",
    "webhookExample": "export async function POST(req: Request) { const body = await req.json(); await processLedger(body); return Response.json({ ResultCode: 0, ResultDesc: \"Accepted\" }); }"
  },
  {
    "id": "python-fastapi",
    "name": "Python / FastAPI",
    "language": "Python 3.11+",
    "framework": "FastAPI (ASGI)",
    "httpClient": "httpx (AsyncClient)",
    "idiomNotes": [
      "Use Pydantic v2 schemas for strict request/response typing",
      "Handle webhooks with BackgroundTasks for instant 200 responses"
    ],
    "archProse": "FastAPI leverages asynchronous `httpx.AsyncClient` with Python 3.11+ type hints and Pydantic v2 validation models. The webhook endpoint utilizes `BackgroundTasks` to immediately return an HTTP 200 acknowledgment to the telco while persisting transaction states in PostgreSQL asynchronously.",
    "codeExample": "async with httpx.AsyncClient() as client:\n    response = await client.post(endpoint, json=payload, headers={\"Authorization\": f\"Bearer {token}\"})",
    "webhookExample": "@app.post(\"/webhook\")\nasync def webhook_handler(payload: PaymentSchema, tasks: BackgroundTasks):\n    tasks.add_task(reconcile_payment, payload)\n    return {\"ResultCode\": 0, \"ResultDesc\": \"Accepted\"}"
  },
  {
    "id": "python-django",
    "name": "Python / Django 5",
    "language": "Python 3.11+",
    "framework": "Django 5 (WSGI/ASGI)",
    "httpClient": "requests / urllib3",
    "idiomNotes": [
      "Use Django Cache framework backed by Redis for access token storage",
      "Process webhooks with Celery background worker queues"
    ],
    "archProse": "Django 5 models financial ledger records using ACID transactions with `select_for_update()`. Celery tasks triggered by webhook views process settlement reconciliation, utilizing Django's cache framework backed by Redis for access token storage.",
    "codeExample": "response = requests.post(endpoint, json=payload, headers={\"Authorization\": f\"Bearer {token}\"})",
    "webhookExample": "def webhook_view(request):\n    data = json.loads(request.body)\n    process_callback_task.delay(data)\n    return JsonResponse({\"ResultCode\": 0, \"ResultDesc\": \"Accepted\"})"
  },
  {
    "id": "golang-gin",
    "name": "Go / Gin Framework",
    "language": "Go 1.22+",
    "framework": "Gin Gonic",
    "httpClient": "net/http standard library client",
    "idiomNotes": [
      "Implement sync.RWMutex or Redis for thread-safe token management",
      "Use goroutines with buffered channels for non-blocking webhook processing"
    ],
    "archProse": "In Go Gin, high-throughput financial endpoints are written with strong typing and zero-allocation JSON parsers. A thread-safe `sync.RWMutex` or Redis client manages token lifecycles, and webhook payloads are processed in non-blocking goroutines backed by buffered channels.",
    "codeExample": "req, _ := http.NewRequest(\"POST\", endpoint, bytes.NewBuffer(jsonBody))\nreq.Header.Set(\"Authorization\", \"Bearer \" + token)\nresp, err := httpClient.Do(req)",
    "webhookExample": "r.POST(\"/webhook\", func(c *gin.Context) {\n    var payload CallbackPayload\n    if err := c.ShouldBindJSON(&payload); err == nil {\n        go processTransaction(payload)\n    }\n    c.JSON(200, gin.H{\"ResultCode\": 0, \"ResultDesc\": \"Accepted\"})\n})"
  },
  {
    "id": "spring-boot",
    "name": "Java / Spring Boot 3",
    "language": "Java 21 LTS",
    "framework": "Spring Boot 3",
    "httpClient": "WebClient / RestTemplate",
    "idiomNotes": [
      "Use @Cacheable for access token management with Redis",
      "Process webhooks with @Async Spring event listeners"
    ],
    "archProse": "Spring Boot 3 enterprise services utilize `@Service` and `@RestController` with Spring Security filter chains. `WebClient` manages non-blocking REST calls, while `@Cacheable(value = \"tokens\")` and `@Async` Spring ApplicationEventMulticaster manage background webhook transactions.",
    "codeExample": "webClient.post().uri(endpoint).header(\"Authorization\", \"Bearer \" + token).bodyValue(payload).retrieve().bodyToMono(String.class);",
    "webhookExample": "@PostMapping(\"/webhook\")\npublic ResponseEntity<Map<String, Object>> handleWebhook(@RequestBody CallbackDto dto) {\n    eventPublisher.publishEvent(new PaymentReceivedEvent(dto));\n    return ResponseEntity.ok(Map.of(\"ResultCode\", 0, \"ResultDesc\", \"Accepted\"));\n}"
  },
  {
    "id": "ruby-on-rails",
    "name": "Ruby on Rails 7.2",
    "language": "Ruby 3.3",
    "framework": "Rails 7.2",
    "httpClient": "Faraday connection adapter",
    "idiomNotes": [
      "Use Rails.cache.fetch with expires_in for token persistence",
      "Handle callbacks in Sidekiq background workers"
    ],
    "archProse": "Rails 7.2 leverages ActiveSupport caching and Faraday connection adapters. Incoming callbacks route to a lightweight controller that enqueues Sidekiq jobs to maintain sub-second response times for upstream telco gateways.",
    "codeExample": "Faraday.post(endpoint, payload.to_json, \"Authorization\" => \"Bearer #{token}\", \"Content-Type\" => \"application/json\")",
    "webhookExample": "def callback\n  PaymentWorker.perform_async(params.to_unsafe_h)\n  render json: { ResultCode: 0, ResultDesc: \"Accepted\" }\nend"
  },
  {
    "id": "flutter-mobile",
    "name": "Flutter (Dart)",
    "language": "Dart 3.5",
    "framework": "Flutter SDK 3.24",
    "httpClient": "Dio / http package",
    "idiomNotes": [
      "Handle STK push initiation from client via secure proxy",
      "Use flutter_secure_storage for runtime config"
    ],
    "archProse": "Flutter mobile integration handles client-side checkout initiation with Dart Dio. Sensitive payment authorization handshakes are delegated to your secure backend, while the Flutter app listens on WebSockets or polling for transaction confirmation state changes.",
    "codeExample": "final response = await dio.post(proxyUrl, data: {\"phone\": phone, \"amount\": amount});",
    "webhookExample": "// Mobile client queries polling endpoint or listens on FCM push notification stream\nvoid onPaymentComplete(TransactionStatus status) { setState(() => _isPaid = status.isSuccess); }"
  },
  {
    "id": "react-native",
    "name": "React Native (Expo SDK 52)",
    "language": "TypeScript 5.4",
    "framework": "Expo SDK 52",
    "httpClient": "Axios with secure interceptors",
    "idiomNotes": [
      "Trigger backend initiation from app, never embed secrets in client",
      "Listen for push notifications or polling for payment status"
    ],
    "archProse": "In React Native Expo SDK 52, mobile clients initiate payment intents via backend server endpoints. Payment status confirmations trigger native push notifications via Expo Notifications, ensuring seamless checkout UX without embedding secret keys in the binary.",
    "codeExample": "const { data } = await axios.post(`${API_BASE}/checkout`, { phone, amount });",
    "webhookExample": "// Client triggers native biometric prompt and polls backend for confirmation\nconst checkStatus = async (checkoutId) => { const res = await axios.get(`${API_BASE}/status/${checkoutId}`); return res.data; };"
  },
  {
    "id": "php-vanilla",
    "name": "PHP (Vanilla / cURL)",
    "language": "PHP 8.2+",
    "framework": "Vanilla PHP",
    "httpClient": "cURL extension",
    "idiomNotes": [
      "Store tokens in APCu or filesystem with strict file locking (flock)",
      "Ensure error_reporting does not corrupt webhook JSON responses"
    ],
    "archProse": "For vanilla PHP 8.2+ environments and legacy cURL setups, we structure procedural or lightweight object-oriented wrappers. Token storage is handled via APCu or secure filesystem caching with strict file locking (`flock`) to avoid concurrent OAuth token requests.",
    "codeExample": "$ch = curl_init($endpoint); curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($payload)); curl_setopt($ch, CURLOPT_HTTPHEADER, [\"Authorization: Bearer \" . $token, \"Content-Type: application/json\"]); $res = curl_exec($ch);",
    "webhookExample": "$input = file_get_contents(\"php://input\"); file_put_contents(\"transactions.log\", $input . PHP_EOL, FILE_APPEND | LOCK_EX); header(\"Content-Type: application/json\"); echo json_encode([\"ResultCode\" => 0, \"ResultDesc\" => \"Accepted\"]); exit;"
  },
  {
    "id": "dotnet-core",
    "name": "C# / .NET 8 Web API",
    "language": "C# 12",
    "framework": ".NET 8 Core",
    "httpClient": "IHttpClientFactory with Polly policies",
    "idiomNotes": [
      "Use IMemoryCache for access token caching with sliding expiration",
      "Handle callbacks in background HostedServices or MediatR handlers"
    ],
    "archProse": "In .NET 8 Web API, we register typed `IHttpClientFactory` clients with Polly exponential backoff policies. MediatR commands handle incoming webhook dispatch, while `IMemoryCache` handles token storage with sliding expiration.",
    "codeExample": "using var client = httpClientFactory.CreateClient(\"PaymentClient\"); client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue(\"Bearer\", token); var resp = await client.PostAsJsonAsync(endpoint, payload);",
    "webhookExample": "[HttpPost(\"webhook\")] public async Task<IActionResult> HandleCallback([FromBody] JsonElement payload) { await mediator.Send(new ProcessCallbackCommand(payload)); return Ok(new { ResultCode = 0, ResultDesc = \"Accepted\" }); }"
  }
];
