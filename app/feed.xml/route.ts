export async function GET() {
  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Vaurdin</title>
    <link>https://vaurdin.in</link>
    <description>
      Latest technology from Vaurdin - Digital Solutions
    </description>
    <language>en</language>
    <copyright>
      Copyright © 2024 Vaurdin. All rights reserved.
    </copyright>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>

    <item>
      <title>Welcome to Vaurdin</title>
      <link>https://vaurdin.in</link>
      <description>
        Discover how Vaurdin transforms businesses through digital innovation.
      </description>
      <pubDate>${new Date().toUTCString()}</pubDate>
      <author>Vaurdin Team</author>
    </item>
  </channel>
</rss>`;

  return new Response(rss, {
    headers: {
      "Content-Type": "application/xml",
    },
  });
}