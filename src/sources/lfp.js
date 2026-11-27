
import * as cheerio from "cheerio";

const CALENDAR_URL = "https://lfp.dz/ar/calendar";

export async function getLfpCalendar() {
  const response = await fetch(CALENDAR_URL, {
    headers: {
      "User-Agent": "SportsDataBot/1.0"
    }
  });

  if (!response.ok) {
    throw new Error(`LFP website error: ${response.status}`);
  }

  const html = await response.text();
  const $ = cheerio.load(html);

  const pageTitle = $("title").text().trim();

  return {
    source: "LFP Algeria",
    url: CALENDAR_URL,
    fetchedAt: new Date().toISOString(),
    pageTitle,
    matches: [],
    status: "page_fetched_needs_parser"
  };
}
