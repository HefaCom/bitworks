/**
 * Utility to map technology names, frameworks, and architecture stacks
 * to their corresponding programmatic hire listing slugs.
 * Used for high-value SEO internal linking across /, /us, and /uk landing pages.
 */

export const TECH_TO_HIRE_SLUG: Record<string, string> = {
  // Frontend
  react: 'hire-react-developers',
  'react.js': 'hire-react-developers',
  angular: 'hire-web-developers',
  'angular.js': 'hire-web-developers',
  vue: 'hire-vue-js-developer',
  'vue.js': 'hire-vue-js-developer',
  next: 'hire-next-js-developers',
  'next.js': 'hire-next-js-developers',
  typescript: 'hire-web-developers',
  javascript: 'hire-web-developers',
  html5: 'hire-web-developers',
  'html5 / css3': 'hire-web-developers',
  css3: 'hire-web-developers',
  'tailwind css': 'hire-web-developers',
  tailwind: 'hire-web-developers',
  graphql: 'hire-api-developers',
  webassembly: 'hire-rust-developers',
  svelte: 'hire-svelte-developers',
  'svelte.js': 'hire-svelte-developers',

  // Backend
  node: 'hire-mern-stack-developers',
  'node.js': 'hire-mern-stack-developers',
  golang: 'hire-golang-developers',
  go: 'hire-golang-developers',
  'go (golang)': 'hire-golang-developers',
  python: 'hire-python-developers',
  java: 'hire-spring-boot-developers',
  'java spring': 'hire-spring-boot-developers',
  'spring boot': 'hire-spring-boot-developers',
  fastapi: 'hire-python-developers',
  flask: 'hire-flask-developers',
  django: 'hire-django-developer',
  laravel: 'hire-laravel-developers',
  php: 'hire-php-web-developers',
  ruby: 'hire-ruby-on-rails-developers',
  'ruby on rails': 'hire-ruby-on-rails-developers',
  rust: 'hire-rust-developers',
  c: 'hire-c-developers',
  'c++': 'hire-c-developers',
  'c#': 'hire-net-developers',
  '.net': 'hire-net-developers',
  elixir: 'hire-elixir-developers',
  codeigniter: 'hire-codeigniter-developers',
  symfony: 'hire-symfony-developers',
  yii2: 'hire-yii2-developers',
  cakephp: 'hire-cakephp-developers',
  grpc: 'hire-api-developers',
  'grpc / protobuf': 'hire-api-developers',
  kafka: 'hire-big-data-developers',
  redis: 'hire-cloud-application-developers',

  // Mobile
  flutter: 'hire-cross-platform-mobile-app-developers',
  'react native': 'hire-cross-platform-mobile-app-developers',
  'react native animated api': 'hire-cross-platform-mobile-app-developers',
  expo: 'hire-cross-platform-mobile-app-developers',
  'expo router': 'hire-cross-platform-mobile-app-developers',
  'expo sdk 54': 'hire-cross-platform-mobile-app-developers',
  nativewind: 'hire-cross-platform-mobile-app-developers',
  'nativewind (tailwind css)': 'hire-cross-platform-mobile-app-developers',
  swift: 'hire-swift-developers',
  'swift (ios)': 'hire-swift-developers',
  ios: 'hire-swift-developers',
  kotlin: 'hire-kotlin-programmer',
  'modern android': 'hire-kotlin-programmer',
  android: 'hire-kotlin-programmer',
  xamarin: 'hire-xamarin-developers',
  ionic: 'hire-ionic-app-developers',
  sqlite: 'hire-mobile-app-developers',
  'sqlite / realm': 'hire-mobile-app-developers',
  firebase: 'hire-mobile-app-developers',
  'firebase auth': 'hire-mobile-app-developers',
  zustand: 'hire-react-developers',

  // Cloud & DevOps
  aws: 'hire-aws-developers',
  'amazon aws': 'hire-aws-developers',
  'google cloud': 'hire-google-cloud-developers',
  gcp: 'hire-google-cloud-developers',
  'cloud functions': 'hire-google-cloud-developers',
  'cloud run': 'hire-google-cloud-developers',
  azure: 'hire-azure-developers',
  docker: 'hire-devops-engineers',
  kubernetes: 'hire-devops-engineers',
  terraform: 'hire-devops-engineers',
  'github actions': 'hire-devops-engineers',
  cloudflare: 'hire-cloud-application-developers',
  datadog: 'hire-devops-engineers',
  'datadog / apm': 'hire-devops-engineers',
  devops: 'hire-devops-engineers',
  grafana: 'hire-devops-engineers',
  vercel: 'hire-next-js-developers',

  // AI & Big Data
  openai: 'hire-ai-prompt-experts',
  'openai / claude': 'hire-ai-prompt-experts',
  claude: 'hire-ai-prompt-experts',
  langchain: 'hire-ai-developers',
  pinecone: 'hire-ai-ml-consulting-experts',
  'pinecone / qdrant': 'hire-ai-ml-consulting-experts',
  pytorch: 'hire-machine-learning-developers',
  tensorflow: 'hire-machine-learning-developers',
  bigquery: 'hire-big-data-developers',
  'bigquery / snowflake': 'hire-big-data-developers',
  snowflake: 'hire-big-data-developers',
  spark: 'hire-big-data-architects',
  'apache spark': 'hire-big-data-architects',
  'power bi': 'hire-power-bi-developers',

  // Databases & Backend APIs
  postgresql: 'hire-api-developers',
  postgres: 'hire-api-developers',
  mysql: 'hire-api-developers',
  mongodb: 'hire-mongodb-developers',
  clickhouse: 'hire-big-data-developers',
  dynamodb: 'hire-aws-developers',
  elasticsearch: 'hire-big-data-developers',
  hibernate: 'hire-hibernate-developers',
  timescaledb: 'hire-big-data-developers',
  algolia: 'hire-api-developers',
  hasura: 'hire-api-developers',
  keycloak: 'hire-api-developers',
  twilio: 'hire-api-developers',
  'twilio sms': 'hire-api-developers',
  'social apis': 'hire-api-developers',
  mqtt: 'hire-iot-developers',
  nestjs: 'hire-mern-stack-developers',

  // FinTech, Payments & Security
  'm-pesa': 'hire-fintech-developers',
  'm-pesa api': 'hire-fintech-developers',
  stripe: 'hire-fintech-developers',
  'biometric auth': 'hire-fintech-developers',
  encryption: 'hire-fintech-developers',
  fintech: 'hire-fintech-developers',

  // CMS / E-commerce / Other
  wordpress: 'hire-wordpress-specialists',
  shopify: 'hire-shopify-experts',
  magento: 'hire-magento-developers',
  drupal: 'hire-drupal-developers',
  joomla: 'hire-joomla-developers',
  unity: 'hire-unity-developers',
  'unreal engine': 'hire-unreal-engine-developers',
  ethereum: 'hire-ethereum-developer',
  solidity: 'hire-ethereum-developer',
  blockchain: 'hire-crypto-wallet-developers',
  saas: 'hire-saas-developers',
  gis: 'hire-gis-developers',
  mapbox: 'hire-gis-developers',
  servicenow: 'hire-servicenow-consulting-experts',
  quickbooks: 'hire-quickbooks-experts',
  salesforce: 'hire-remote-salesforce-developers',
  sap: 'hire-sap-developers',
};

/**
 * Returns the SEO-friendly hire slug for a given technology name, or null if not found.
 */
export function getTechHireSlug(techName: string): string | null {
  if (!techName) return null;
  const key = techName.trim().toLowerCase();
  if (TECH_TO_HIRE_SLUG[key]) {
    return TECH_TO_HIRE_SLUG[key];
  }

  // Check substring match
  for (const [mappedKey, slug] of Object.entries(TECH_TO_HIRE_SLUG)) {
    if (key.includes(mappedKey) || (mappedKey.length >= 4 && mappedKey.includes(key))) {
      return slug;
    }
  }

  return 'hire-web-developers';
}

/**
 * Constructs a geo-responsive link to the hire listing.
 * Example:
 *   getTechHireHref('React', 'us') => '/us/hire-react-developers'
 *   getTechHireHref('React') => '/hire-react-developers'
 */
export function getTechHireHref(techName: string, region?: 'us' | 'uk' | string): string {
  const slug = getTechHireSlug(techName) || 'hire-web-developers';
  const prefix = region === 'us' ? '/us' : region === 'uk' ? '/uk' : '';
  return `${prefix}/${slug}`;
}
