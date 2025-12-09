export default async function handler(req, res) {
  const { query } = req;
  const userId = query.userId || "";
  const cursor = query.cursor || "";
  const itemsPerPage = query.itemsPerPage || "100";

  const targetUrl =
    "https://inventory.roblox.com/v1/users/" +
    userId +
    "/items/GamePass?limit=" +
    itemsPerPage +
    "&cursor=" +
    cursor;

  try {
    const response = await fetch(targetUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0",
        "Accept": "application/json"
      }
    });

    const data = await response.json();
    return res.status(200).json(data);
  } catch (e) {
    return res.status(500).json({ error: "Proxy Error", details: e.toString() });
  }
}
