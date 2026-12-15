
export async function GET(request) {
  const domain = process.env.MICROCMS_SERVICE_DOMAIN;
  const apiKey = process.env.MICROCMS_API_KEY;

  if (!domain || !apiKey) {
    return Response.json(
      { error: "MicroCMS is not configured on the server." },
      { status: 500 }
    );
  }

  let apiUrl;

  try {
    const serviceUrl = new URL(domain);

    if (serviceUrl.protocol !== "https:") {
      throw new Error("HTTPS is required");
    }

    apiUrl = new URL("/api/v1/news", serviceUrl);
    apiUrl.searchParams.set("limit", "9");
    apiUrl.searchParams.set("orders", "-date");
  } catch {
    return Response.json(
      { error: "MicroCMS service domain is invalid." },
      { status: 500 }
    );
  }

  try {
    const cmsResponse = await fetch(apiUrl, {
      headers: {
        "X-MICROCMS-API-KEY": apiKey
      }
    });

    if (!cmsResponse.ok) {
      console.error(
        "MicroCMS request failed:",
        cmsResponse.status
      );

      return Response.json(
        { error: "Unable to fetch announcements from MicroCMS." },
        { status: 502 }
      );
    }

    const data = await cmsResponse.json();

    return Response.json(data, {
      status: 200,
      headers: {
        "Cache-Control": "public, max-age=60",
        "X-Content-Type-Options": "nosniff"
      }
    });
  } catch (error) {
    console.error("MicroCMS request failed:", error.message);

    return Response.json(
      { error: "Unable to connect to MicroCMS." },
      { status: 502 }
    );
  }
}
