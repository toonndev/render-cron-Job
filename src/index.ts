export interface Env {}

const URLS_TO_PING = [
  "https://be-mini-event-ticketing.onrender.com/health",
];

async function pingUrl(url: string): Promise<void> {
  try {
    const response = await fetch(url, {
      method: "GET",
      signal: AbortSignal.timeout(10_000),
    });
    console.log(`[ping] ${url} → ${response.status} ${response.statusText}`);
  } catch (error) {
    console.error(
      `[ping] ${url} → ERROR: ${error instanceof Error ? error.message : String(error)}`
    );
  }
}

export default {
  async scheduled(_controller: ScheduledController, _env: Env, ctx: ExecutionContext): Promise<void> {
    ctx.waitUntil(Promise.all(URLS_TO_PING.map(pingUrl)));
  },
} satisfies ExportedHandler<Env>;
