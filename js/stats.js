/* === MODULE: CLASSIC MODE MATCH REPORTING (Uploads outcomes to Cloudflare D1) === */

const GlobalStats = (() => {
  function generateRoundId() {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      return crypto.randomUUID();
    }
    return 'rnd_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 12);
  }

  async function reportClassicRound({ roundId, mode, winner, playerIds, aiIds, duration }) {
    if (mode !== '1v1_classic' && mode !== '2v2_classic') return;
    if (winner !== 'player' && winner !== 'ai') return;

    const blue = Array.from(new Set((playerIds || []).filter(Boolean)));
    const red = Array.from(new Set((aiIds || []).filter(Boolean)));
    const expected = mode === '2v2_classic' ? 2 : 1;
    if (blue.length !== expected || red.length !== expected) return;

    try {
      await fetch('./api/report', {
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
    } catch (_) {
      // Silent failure: never interrupt gameplay if offline or running locally
    }
  }

  return {
    generateRoundId,
    reportClassicRound
  };
})();
