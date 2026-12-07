const SLACK_API_URL = "https://slack.com/api/chat.postMessage";
const ORDER_ALERTS_CHANNEL = "#order-alerts";

export interface SlackMessageResult {
  ok: boolean;
  error?: string;
}

export async function sendSlackMessage(
  text: string,
  channel: string = ORDER_ALERTS_CHANNEL,
): Promise<SlackMessageResult> {
  const token = process.env.SLACK_BOT_TOKEN;
  if (!token) {
    throw new Error("SLACK_BOT_TOKEN environment variable is not set");
  }

  const response = await fetch(SLACK_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ channel, text }),
  });

  const result = (await response.json()) as SlackMessageResult;
  if (!result.ok) {
    throw new Error(`Slack API error: ${result.error}`);
  }

  return result;
}
