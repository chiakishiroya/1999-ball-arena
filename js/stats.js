/* === MODULE: GLOBAL WIN-RATE STATS (Classic Mode Reporting & Codex Stats) === */

const GlobalStats = (() => {
  const MIN_FETCH_GAP_MS = 10000;
  let data = {
    rounds: { '1v1_classic': 0, '2v2_classic': 0, all: 0 },
    stats: { '1v1_classic': {}, '2v2_classic': {} }
  };
  let loaded = false;
  let loading = false;
  let unavailable = false;
  let dirty = false;
  let lastFetchedAt = 0;
  let inflightPromise = null;

  const ui = {
    modeFilter: 'all',    // 'all' | '1v1_classic' | '2v2_classic'
    sortBy: 'default'     // 'default' | 'winrate' | 'games'
  };

  function generateRoundId() {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      return crypto.randomUUID();
    }
    return 'rnd_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 12);
  }

  function getCharStat(charId, mode = ui.modeFilter) {
    if (mode === '1v1_classic' || mode === '2v2_classic') {
      const rec = data.stats[mode] && data.stats[mode][charId];
      const games = rec ? Number(rec.games) || 0 : 0;
      const wins = rec ? Number(rec.wins) || 0 : 0;
      return { games, wins, winRate: games > 0 ? (wins / games) * 100 : null };
    }
    const r1 = data.stats['1v1_classic'] && data.stats['1v1_classic'][charId];
    const r2 = data.stats['2v2_classic'] && data.stats['2v2_classic'][charId];
    const games = (r1 ? Number(r1.games) || 0 : 0) + (r2 ? Number(r2.games) || 0 : 0);
    const wins = (r1 ? Number(r1.wins) || 0 : 0) + (r2 ? Number(r2.wins) || 0 : 0);
    return { games, wins, winRate: games > 0 ? (wins / games) * 100 : null };
  }

  function getRoundCount(mode = ui.modeFilter) {
    if (!data.rounds) return 0;
    return Number(data.rounds[mode]) || 0;
  }

  function applyLocalIncrement(mode, winner, playerIds, aiIds) {
    if (!data.stats[mode]) data.stats[mode] = {};
    const bump = (ids, isWin) => {
      for (const id of ids) {
        const cur = data.stats[mode][id] || { games: 0, wins: 0 };
        cur.games += 1;
        if (isWin) cur.wins += 1;
        data.stats[mode][id] = cur;
      }
    };
    bump(playerIds, winner === 'player');
    bump(aiIds, winner === 'ai');
    data.rounds[mode] = (Number(data.rounds[mode]) || 0) + 1;
    data.rounds.all = (Number(data.rounds['1v1_classic']) || 0) + (Number(data.rounds['2v2_classic']) || 0);
  }

  async function fetchStats(opts = {}) {
    const force = !!opts.force;
    const now = Date.now();
    if (!force && !dirty && loaded && now - lastFetchedAt < MIN_FETCH_GAP_MS) {
      return data;
    }
    if (inflightPromise) return inflightPromise;

    loading = true;
    if (typeof renderCodex === 'function' && typeof state !== 'undefined' && state.view === 'codex') {
      renderCodex();
    }

    const url = (force || dirty) ? '/api/stats?fresh=1' : '/api/stats';
    inflightPromise = fetch(url, { headers: { Accept: 'application/json' } })
      .then(async res => {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const json = await res.json();
        if (!json || !json.ok || !json.stats) throw new Error('Invalid stats payload');
        data = {
          rounds: json.rounds || { '1v1_classic': 0, '2v2_classic': 0, all: 0 },
          stats: {
            '1v1_classic': json.stats['1v1_classic'] || {},
            '2v2_classic': json.stats['2v2_classic'] || {}
          }
        };
        loaded = true;
        unavailable = false;
        dirty = false;
        lastFetchedAt = Date.now();
        return data;
      })
      .catch(() => {
        if (!loaded) unavailable = true;
        return null;
      })
      .finally(() => {
        loading = false;
        inflightPromise = null;
        if (typeof renderCodex === 'function' && typeof state !== 'undefined' && state.view === 'codex') {
          renderCodex();
        }
      });

    return inflightPromise;
  }

  async function reportClassicRound({ roundId, mode, winner, playerIds, aiIds, duration }) {
    if (mode !== '1v1_classic' && mode !== '2v2_classic') return;
    if (winner !== 'player' && winner !== 'ai') return;

    const blue = Array.from(new Set((playerIds || []).filter(Boolean)));
    const red = Array.from(new Set((aiIds || []).filter(Boolean)));
    const expected = mode === '2v2_classic' ? 2 : 1;
    if (blue.length !== expected || red.length !== expected) return;

    try {
      const res = await fetch('/api/report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        keepalive: true,
        body: JSON.stringify({
          roundId: roundId || generateRoundId(),
          mode,
          winner,
          playerIds: blue,
          aiIds: red,
          duration: Math.max(0.5, Number(duration) || 0.5)
        })
      });
      if (!res.ok) return;
      const json = await res.json();
      if (json && json.ok && json.recorded) {
        applyLocalIncrement(mode, winner, blue, red);
        loaded = true;
        unavailable = false;
        dirty = true;
      }
    } catch (_) {
      // Silent failure: never interrupt gameplay if offline or running from file://
    }
  }

  return {
    ui,
    generateRoundId,
    getCharStat,
    getRoundCount,
    fetchStats,
    reportClassicRound,
    get loaded() { return loaded; },
    get loading() { return loading; },
    get unavailable() { return unavailable; }
  };
})();
