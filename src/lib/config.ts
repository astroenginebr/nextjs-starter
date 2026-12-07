export interface ServerConfig {
  apiUrl: string;
  apiKey: string;
  checkoutSlug: string;
  priceId: string;
  webhookSecret: string;
  demoUserId: string;
}

export function serverConfig(environment: NodeJS.ProcessEnv = process.env): ServerConfig {
  const values = {
    apiUrl: environment.ASTRO_API_URL,
    apiKey: environment.ASTRO_API_KEY,
    checkoutSlug: environment.ASTRO_CHECKOUT_SLUG,
    priceId: environment.ASTRO_PRICE_ID,
    webhookSecret: environment.ASTRO_WEBHOOK_SECRET,
    demoUserId: environment.DEMO_USER_ID,
  };
  for (const [name, value] of Object.entries(values)) {
    if (!value) throw new Error(`Missing required server configuration: ${name}`);
  }
  const url = new URL(values.apiUrl!);
  if (url.protocol !== "https:" && url.hostname !== "localhost") {
    throw new Error("ASTRO_API_URL must use HTTPS outside localhost.");
  }
  return values as ServerConfig;
}

