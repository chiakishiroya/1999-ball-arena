function jsonResponse(payload, status = 200, cacheControl = 'public, max-age=15, s-maxage=15') {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': cacheControl
    }
  });
}

export async function onRequestGet(context) {
  const { request, env } = context;

  if (!env || !env.DB) {
    return jsonResponse(
      { ok: false, error: 'D1 database binding (DB) is not configured.' },
      503,
      'no-store'
    );
  }

  const url = new URL(request.url);
  const fresh = url.searchParams.get('fresh') === '1';

  try {
    const [statsRes, roundsRes] = await env.DB.batch([
      env.DB.prepare('SELECT mode, char_id, games, wins FROM char_stats'),
      env.DB.prepare('SELECT mode, COUNT(*) AS rounds FROM reported_rounds GROUP BY mode')
    ]);

    const stats = {
      '1v1_classic': {},
      '2v2_classic': {}
    };

    for (const row of statsRes.results || []) {
      if (!stats[row.mode]) continue;
      stats[row.mode][row.char_id] = {
        games: Number(row.games) || 0,
        wins: Number(row.wins) || 0
      };
    }

    const rounds = {
      '1v1_classic': 0,
      '2v2_classic': 0,
      all: 0
    };

    for (const row of roundsRes.results || []) {
      if (row.mode === '1v1_classic' || row.mode === '2v2_classic') {
        const count = Number(row.rounds) || 0;
        rounds[row.mode] = count;
        rounds.all += count;
      }
    }

    return jsonResponse(
      {
        ok: true,
        updatedAt: Math.floor(Date.now() / 1000),
        rounds,
        stats
      },
      200,
      fresh ? 'no-store' : 'public, max-age=15, s-maxage=15'
    );
  } catch (err) {
    console.error(JSON.stringify({ event: 'stats_error', error: String(err) }));
    return jsonResponse({ ok: false, error: 'Failed to load global stats.' }, 500, 'no-store');
  }
}
