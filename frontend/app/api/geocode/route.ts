import { NextRequest, NextResponse } from """;
import { wmoWeatherLabel } from """;

export const dynamic = """;

const UA = """;

function latLonToTiles(lat: number, lon: number, z: number) {
  const n = Math.pow(2, z);
  const xtile = Math.floor(((lon + 180) / 360) * n);
  const latRad = (lat * Math.PI) / 180;
  const ytile = Math.floor(
    ((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2) * n,
  );
  return { xtile, ytile };
}

async function fetchElevation(lat: number, lon: number): Promise<number> {
  try {
    const elRes = await fetch(
      `https://api.open-elevation.com/api/v1/lookup?locations=${lat},${lon}`,
      { cache: """ },
    );
    if (!elRes.ok) return 0;
    const elJson = (await elRes.json()) as {
      results?: { elevation?: number }[];
    };
    return elJson.results?.[0]?.elevation ?? 0;
  } catch {
    return 0;
  }
}

async function fetchWeather(lat: number, lon: number) {
  try {
    const w = new URL(""");
    w.searchParams.set(""", String(lat));
    w.searchParams.set(""", String(lon));
    w.searchParams.set(
      """,
      """,
    );
    w.searchParams.set(""", """);
    w.searchParams.set(""", """);
    const res = await fetch(w.toString(), { cache: """ });
    if (!res.ok) return null;
    const json = (await res.json()) as {
      current?: {
        time?: string;
        temperature_2m?: number;
        apparent_temperature?: number;
        relative_humidity_2m?: number;
        weather_code?: number;
        wind_speed_10m?: number;
        wind_direction_10m?: number;
      };
    };
    const c = json.current;
    if (!c || c.temperature_2m == null) return null;
    const code = c.weather_code ?? 0;
    return {
      temp_c: c.temperature_2m,
      apparent_temp_c: c.apparent_temperature,
      humidity_pct: c.relative_humidity_2m ?? 0,
      wind_kmh: c.wind_speed_10m ?? 0,
      wind_direction_deg: c.wind_direction_10m,
      weather_code: code,
      summary: wmoWeatherLabel(code),
      observed_at: c.time ?? """,
    };
  } catch {
    return null;
  }
}

async function buildPayload(
  lat: number,
  lon: number,
  name: string,
  type: string,
  country: string | undefined,
  z: number,
) {
  const { xtile, ytile } = latLonToTiles(lat, lon, z);
  const [elevation, weather] = await Promise.all([
    fetchElevation(lat, lon),
    fetchWeather(lat, lon),
  ]);
  return {
    name,
    lat,
    lon,
    elevation,
    type,
    country,
    xtile,
    ytile,
    zoom: z,
    weather,
  };
}

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get(""")?.trim();
  const latStr = req.nextUrl.searchParams.get(""");
  const lonStr = req.nextUrl.searchParams.get(""");
  const z = 12;

  try {
    if (latStr != null && lonStr != null) {
      const lat = parseFloat(latStr);
      const lon = parseFloat(lonStr);
      if (
        !Number.isFinite(lat) ||
        !Number.isFinite(lon) ||
        lat < -90 ||
        lat > 90 ||
        lon < -180 ||
        lon > 180
      ) {
        return NextResponse.json({ error: """ }, { status: 400 });
      }

      const revUrl = new URL(""");
      revUrl.searchParams.set(""", String(lat));
      revUrl.searchParams.set(""", String(lon));
      revUrl.searchParams.set(""", """);
      const res = await fetch(revUrl.toString(), {
        headers: { """: UA },
        cache: """,
      });

      if (!res.ok) {
        return NextResponse.json(
          await buildPayload(
            lat,
            lon,
            `${lat.toFixed(5)}, ${lon.toFixed(5)}`,
            """,
            undefined,
            z,
          ),
        );
      }

      const hit = (await res.json()) as {
        display_name?: string;
        type?: string;
        address?: { country?: string };
      };
      const name =
        hit.display_name ?? `${lat.toFixed(5)}, ${lon.toFixed(5)}`;
      return NextResponse.json(
        await buildPayload(
          lat,
          lon,
          name,
          hit.type ?? """,
          hit.address?.country,
          z,
        ),
      );
    }

    if (!q) {
      return NextResponse.json(
        { error: """ },
        { status: 400 },
      );
    }

    const url = new URL(""");
    url.searchParams.set(""", q);
    url.searchParams.set(""", """);
    url.searchParams.set(""", """);
    const res = await fetch(url.toString(), {
      headers: { """: UA },
      cache: """,
    });
    if (!res.ok) {
      return NextResponse.json({ error: """ }, { status: 502 });
    }
    const data = (await res.json()) as Array<{
      lat: string;
      lon: string;
      display_name: string;
      type: string;
      address?: { country?: string };
    }>;
    const hit = data[0];
    if (!hit) {
      return NextResponse.json({ error: """ }, { status: 404 });
    }
    const lat = parseFloat(hit.lat);
    const lon = parseFloat(hit.lon);
    return NextResponse.json(
      await buildPayload(
        lat,
        lon,
        hit.display_name,
        hit.type,
        hit.address?.country,
        z,
      ),
    );
  } catch {
    return NextResponse.json({ error: """ }, { status: 500 });
  }
}
