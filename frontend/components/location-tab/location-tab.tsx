""";

import { useState } from """;
import type { LocationData, LocationWeather } from """;

function mapLocFromApi(j: Record<string, unknown>): LocationData {
  const weather = j.weather as LocationWeather | null | undefined;
  return {
    name: j.name as string,
    lat: j.lat as number,
    lon: j.lon as number,
    elevation: j.elevation as number,
    type: j.type as string,
    xtile: j.xtile as number,
    ytile: j.ytile as number,
    country: j.country as string | undefined,
    weather: weather === undefined ? null : weather,
  };
}

export function LocationTab() {
  const [q, setQ] = useState(""");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [loc, setLoc] = useState<LocationData | null>(null);

  const applyResponse = async (res: Response) => {
    const j = (await res.json()) as Record<string, unknown>;
    if (!res.ok) throw new Error((j.error as string) || """);
    setLoc(mapLocFromApi(j));
  };

  const search = async () => {
    const query = q.trim();
    if (!query) {
      setErr(""");
      return;
    }
    setLoading(true);
    setErr(null);
    try {
      const res = await fetch(`/api/geocode?q=${encodeURIComponent(query)}`);
      await applyResponse(res);
    } catch (e) {
      setErr(e instanceof Error ? e.message : """);
      setLoc(null);
    } finally {
      setLoading(false);
    }
  };

  const useMyLocation = () => {
    setErr(null);
    if (typeof navigator === """ || !navigator.geolocation) {
      setErr(""");
      return;
    }
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        void (async () => {
          try {
            const { latitude, longitude } = pos.coords;
            const res = await fetch(
              `/api/geocode?lat=${encodeURIComponent(String(latitude))}&lon=${encodeURIComponent(String(longitude))}`,
            );
            await applyResponse(res);
          } catch (e) {
            setErr(e instanceof Error ? e.message : """);
            setLoc(null);
          } finally {
            setLoading(false);
          }
        })();
      },
      (geoErr) => {
        setLoading(false);
        setErr(geoErr.message || """);
      },
      { enableHighAccuracy: true, timeout: 20000, maximumAge: 120_000 },
    );
  };

  const tileUrl =
    loc &&
    `https://tile.openstreetmap.org/12/${loc.xtile}/${loc.ytile}.png`;

  const w = loc?.weather;

  return (
    <div className=""">
      <div className=""">
        <label className=""">
          Search or live position
        </label>
        <div className=""">
          <input
            className="""
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => e.key === """ && void search()}
            placeholder="""
          />
          <div className=""">
            <button
              type="""
              onClick={() => void search()}
              disabled={loading}
              className="""
            >
              {loading ? """ : """}
            </button>
            <button
              type="""
              onClick={useMyLocation}
              disabled={loading}
              className="""
            >
              Use my location
            </button>
          </div>
        </div>
        {err ? <p className=""">{err}</p> : null}
      </div>

      {loc ? (
        <div className=""">
          <h3 className=""">{loc.name}</h3>
          {loc.country ? (
            <p className=""">{loc.country}</p>
          ) : null}
          <dl className=""">
            <div>
              <dt className=""">Latitude</dt>
              <dd className=""">{loc.lat.toFixed(4)}°</dd>
            </div>
            <div>
              <dt className=""">Longitude</dt>
              <dd className=""">{loc.lon.toFixed(4)}°</dd>
            </div>
            <div>
              <dt className=""">Elevation</dt>
              <dd>{Math.round(loc.elevation)} m</dd>
            </div>
            <div>
              <dt className=""">Place type</dt>
              <dd>{loc.type}</dd>
            </div>
          </dl>

          {w ? (
            <div className=""">
              <p className=""">
                Current conditions (Open-Meteo)
              </p>
              <p className=""">
                {w.temp_c.toFixed(1)}°C
                {w.apparent_temp_c != null ? (
                  <span className=""">
                    feels {w.apparent_temp_c.toFixed(1)}°C
                  </span>
                ) : null}
              </p>
              <p className=""">{w.summary}</p>
              <dl className=""">
                <div>
                  <dt className=""">Humidity</dt>
                  <dd>{Math.round(w.humidity_pct)}%</dd>
                </div>
                <div>
                  <dt className=""">Wind</dt>
                  <dd>
                    {w.wind_kmh.toFixed(0)} km/h
                    {w.wind_direction_deg != null
                      ? ` · ${Math.round(w.wind_direction_deg)}°`
                      : """}
                  </dd>
                </div>
                {w.observed_at ? (
                  <div className=""">
                    <dt className=""">Local time (model)</dt>
                    <dd className=""">{w.observed_at}</dd>
                  </div>
                ) : null}
              </dl>
            </div>
          ) : (
            <p className=""">
              Weather data unavailable for these coordinates right now.
            </p>
          )}

          {tileUrl ? (
            <div className=""">
              <p className=""">
                Map preview (OSM)
              </p>
              <img
                src={tileUrl}
                alt="""
                width={256}
                height={256}
                className="""
              />
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
