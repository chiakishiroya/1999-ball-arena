const VALID_MODES = new Set(['1v1_classic', '2v2_classic']);
const VALID_WINNERS = new Set(['player', 'ai']);

const VALID_CHAR_IDS = new Set([
  'nautika', 'beryl', 'aknight', 'sotheby', 'druvis',
  'char37', 'lucy', 'isolde', 'rhiannon', 'charJ',
  'ulrich', 'corvus', 'semmelweis', 'greyblue', 'enigma',
  'mercuria', 'hedone', 'spathodea', 'kakania', 'hissabeth',
  'peshta', 'rubuska', 'charon', 'lorenz', 'voyager',
  'marianna', 'drake', 'marcus', 'chengheguang', 'aisling',
  'cooper', 'bozeti', 'charlie', 'liangyue', 'lusijian',
  'evelyn', 'jiuniangzi', 'dikke', 'twins', 'marsha',
  'recoleta', 'silver_eagle', 'narcissus', 'igor', 'medpocket',
  'moldir', 'nameless', 'echosong', 'bkornblume', 'sonetto'
]);

function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store'
    }
  });
}

function normalizeTeamIds(rawIds, expectedCount) {
  if (!Array.isArray(rawIds)) return null;
  const unique = [];
  const seen = new Set();
  for (const item of rawIds) {
    if (typeof item !== 'string' || !VALID_CHAR_IDS.has(item)) return null;
    if (!seen.has(item)) {
      seen.add(item);
      unique.push(item);
    }
  }
  return unique.length === expectedCount ? unique : null;
}

export async function onRequestPost(context) {
  const { request, env } = context;

  if (!env || !env.DB) {
    return jsonResponse({ ok: false, error: 'D1 database binding (DB) is not configured.' }, 503);
  }

  let body;
  try {
    body = await request.json();
  } catch (_) {
    return jsonResponse({ ok: false, error: 'Invalid JSON body.' }, 400);
  }

  const { roundId, mode, winner, playerIds, aiIds, duration } = body || {};

  if (typeof roundId !== 'string' || !/^[a-zA-Z0-9_-]{8,64}$/.test(roundId)) {
    return jsonResponse({ ok: false, error: 'Invalid roundId.' }, 400);
  }
  if (!VALID_MODES.has(mode)) {
    return jsonResponse({ ok: false, error: 'Only classic modes are recorded.' }, 400);
  }
  if (!VALID_WINNERS.has(winner)) {
    return jsonResponse({ ok: false, error: 'Invalid winner.' }, 400);
  }
  if (typeof duration !== 'number' || !Number.isFinite(duration) || duration < 0.5 || duration > 3600) {
    return jsonResponse({ ok: false, error: 'Invalid battle duration.' }, 400);
  }

  const teamSize = mode === '2v2_classic' ? 2 : 1;
  const blueIds = normalizeTeamIds(playerIds, teamSize);
  const redIds = normalizeTeamIds(aiIds, teamSize);
  if (!blueIds || !redIds) {
    return jsonResponse({ ok: false, error: 'Invalid character roster.' }, 400);
  }

  // Classic mode never puts the same character on both teams in one round
  for (const id of blueIds) {
    if (redIds.includes(id)) {
      return jsonResponse({ ok: false, error: 'Duplicate character across teams.' }, 400);
    }
  }

  try {
    // 1. Deduplicate by roundId
    const dedupRes = await env.DB.prepare(
      'INSERT OR IGNORE INTO reported_rounds (round_id, mode) VALUES (?, ?)'
    ).bind(roundId, mode).run();

    if (!dedupRes.meta || dedupRes.meta.changes === 0) {
      return jsonResponse({ ok: true, recorded: false, duplicate: true }, 200);
    }

    // 2. Atomically increment games & wins for BOTH blue (player) and red (AI) characters
    const upsertSql = `
      INSERT INTO char_stats (mode, char_id, games, wins, updated_at)
      VALUES (?, ?, 1, ?, unixepoch())
      ON CONFLICT(mode, char_id) DO UPDATE SET
        games = games + 1,
        wins = wins + excluded.wins,
        updated_at = unixepoch()
    `;

    const stmts = [];
    for (const charId of blueIds) {
      stmts.push(env.DB.prepare(upsertSql).bind(mode, charId, winner === 'player' ? 1 : 0));
    }
    for (const charId of redIds) {
      stmts.push(env.DB.prepare(upsertSql).bind(mode, charId, winner === 'ai' ? 1 : 0));
    }

    await env.DB.batch(stmts);
    return jsonResponse({ ok: true, recorded: true }, 200);
  } catch (err) {
    console.error(JSON.stringify({ event: 'report_error', mode, error: String(err) }));
    return jsonResponse({ ok: false, error: 'Failed to record match result.' }, 500);
  }
}
