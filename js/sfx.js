/* === MODULE: CHARACTER-SPECIFIC PROCEDURAL WEB AUDIO SFX (All 50 Arcanists × 2+ Signature Cues) === */

(() => {
  if (typeof SFX === 'undefined') return;

  let cachedNoiseBuf = null;
  let cachedNoiseCtx = null;
  const lastPlayedMs = Object.create(null);

  function nowMs() {
    return (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
  }

  function getNoiseBuffer(c) {
    if (cachedNoiseBuf && cachedNoiseCtx === c) return cachedNoiseBuf;
    const len = Math.floor(c.sampleRate * 1.2);
    const buf = c.createBuffer(1, len, c.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    cachedNoiseBuf = buf;
    cachedNoiseCtx = c;
    return buf;
  }

  function makePrimitives(c, out, volScale) {
    const t0 = c.currentTime;

    function osc(f0, f1, dur, type = 'triangle', vol = 0.12, delay = 0, detune = 0) {
      const sv = Math.max(0.0002, vol * volScale);
      const t = t0 + delay;
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = type;
      if (detune) o.detune.setValueAtTime(detune, t);
      o.frequency.setValueAtTime(Math.max(20, f0), t);
      if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
      const atk = Math.min(0.012, dur * 0.25);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(sv, t + atk);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g);
      g.connect(out);
      o.start(t);
      o.stop(t + dur + 0.03);
    }

    function fm(car0, modHz, modDepth, dur, vol = 0.11, delay = 0, car1 = car0, carType = 'sine', modType = 'sine') {
      const sv = Math.max(0.0002, vol * volScale);
      const t = t0 + delay;
      const car = c.createOscillator();
      const mod = c.createOscillator();
      const modG = c.createGain();
      const g = c.createGain();
      car.type = carType;
      mod.type = modType;
      car.frequency.setValueAtTime(Math.max(25, car0), t);
      if (car1 !== car0) car.frequency.exponentialRampToValueAtTime(Math.max(25, car1), t + dur);
      mod.frequency.setValueAtTime(Math.max(10, modHz), t);
      modG.gain.setValueAtTime(modDepth, t);
      modG.gain.exponentialRampToValueAtTime(Math.max(1, modDepth * 0.12), t + dur);
      const atk = Math.min(0.008, dur * 0.2);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(sv, t + atk);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      mod.connect(modG);
      modG.connect(car.frequency);
      car.connect(g);
      g.connect(out);
      mod.start(t);
      car.start(t);
      mod.stop(t + dur + 0.03);
      car.stop(t + dur + 0.03);
    }

    function noise(dur, filterType = 'bandpass', f0 = 1200, f1 = f0, Q = 1.8, vol = 0.12, delay = 0) {
      const sv = Math.max(0.0002, vol * volScale);
      const t = t0 + delay;
      const src = c.createBufferSource();
      src.buffer = getNoiseBuffer(c);
      const flt = c.createBiquadFilter();
      flt.type = filterType;
      flt.Q.setValueAtTime(Q, t);
      flt.frequency.setValueAtTime(Math.max(40, f0), t);
      if (f1 !== f0) flt.frequency.exponentialRampToValueAtTime(Math.max(40, f1), t + dur);
      const g = c.createGain();
      const atk = Math.min(0.01, dur * 0.2);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(sv, t + atk);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      src.connect(flt);
      flt.connect(g);
      g.connect(out);
      src.start(t, Math.random() * 0.4, dur + 0.04);
      src.stop(t + dur + 0.04);
    }

    function chord(freqs, dur, type = 'triangle', vol = 0.075, delay = 0, stagger = 0.025) {
      freqs.forEach((f, idx) => osc(f, f * 1.003, dur, type, vol, delay + idx * stagger));
    }

    function jitter(base, pct = 0.04) {
      return base * (1 + (Math.random() * 2 - 1) * pct);
    }

    return { osc, fm, noise, chord, jitter };
  }

  // ---- All 50 Characters × 2-3 Bespoke Signature Cues ----
  const CHAR_BANK = {
    // 1. 诺蒂卡 (Nautika): 薪血光矛 & 升空齐射
    nautika: {
      spear(s) {
        s.fm(s.jitter(920), 1380, 420, 0.16, 0.11, 0, 520, 'triangle', 'sine');
        s.noise(0.11, 'highpass', 3200, 1400, 1.5, 0.08, 0);
        s.osc(1560, 780, 0.14, 'sine', 0.08, 0.02);
      },
      ascend(s) {
        s.chord([392, 493.88, 587.33, 783.99, 987.77], 0.42, 'sine', 0.06, 0, 0.035);
        s.noise(0.35, 'bandpass', 600, 2800, 2.2, 0.09, 0);
      },
      impact(s) {
        s.fm(s.jitter(640), 960, 540, 0.18, 0.10, 0, 220);
        s.osc(140, 48, 0.16, 'sine', 0.13, 0);
      }
    },

    // 2. 贝丽尔 (Beryl): 晶石凝聚 & 弹幕 & 在劫难逃法阵
    beryl: {
      gem(s) {
        const root = s.jitter(1180, 0.08);
        s.fm(root, root * 2.756, 380, 0.22, 0.085, 0, root * 1.02);
        s.osc(root * 1.5, root * 1.52, 0.16, 'sine', 0.06, 0.025);
      },
      rune(s) {
        s.chord([330, 440, 554.37, 659.25], 0.30, 'triangle', 0.065, 0, 0.02);
        s.fm(520, 1140, 620, 0.26, 0.11, 0.05, 180);
        s.noise(0.20, 'bandpass', 1800, 420, 1.4, 0.10, 0.05);
      }
    },

    // 3. 未锈铠 (A Knight): 蓄力铠甲共鸣 & 重剑斩击
    aknight: {
      charge(s) {
        s.fm(195, 510, 260, 0.24, 0.09, 0, 260, 'sawtooth', 'sine');
        s.noise(0.14, 'bandpass', 2400, 4200, 4.0, 0.06, 0.02);
      },
      cleave(s, opts) {
        const full = !!(opts && opts.full);
        s.fm(full ? 340 : 280, full ? 910 : 720, full ? 820 : 500, full ? 0.28 : 0.19, full ? 0.14 : 0.11, 0, 95, 'sawtooth', 'square');
        s.noise(full ? 0.22 : 0.14, 'bandpass', 2200, 520, 1.2, full ? 0.14 : 0.10, 0);
        s.osc(full ? 150 : 120, 42, 0.22, 'sine', full ? 0.16 : 0.11, 0.01);
      }
    },

    // 4. 苏芙比 (Sotheby): 药剂投掷 & 玻璃瓶爆裂冒泡
    sotheby: {
      toss(s) {
        s.osc(380, 740, 0.12, 'sine', 0.085, 0);
        s.osc(640, 920, 0.07, 'triangle', 0.06, 0.06);
      },
      shatter(s) {
        s.noise(0.16, 'highpass', 3600, 5200, 1.2, 0.12, 0);
        s.fm(2200, 3410, 900, 0.12, 0.08, 0, 1400);
        // Bubbling alchemy fizz
        s.osc(520, 780, 0.06, 'sine', 0.06, 0.05);
        s.osc(640, 980, 0.06, 'sine', 0.06, 0.10);
        s.osc(580, 860, 0.07, 'sine', 0.05, 0.15);
      }
    },

    // 5. 槲寄生 (Druvis III): 藤蔓延伸 & 森林缠绕眩晕
    druvis: {
      vine(s) {
        s.noise(0.24, 'bandpass', 520, 1650, 2.8, 0.10, 0);
        s.osc(210, 340, 0.18, 'triangle', 0.08, 0.02);
        s.osc(315, 420, 0.16, 'sine', 0.06, 0.06);
      },
      ensnare(s) {
        s.noise(0.10, 'bandpass', 950, 360, 2.2, 0.11, 0);
        s.chord([293.66, 369.99, 440, 587.33], 0.34, 'triangle', 0.065, 0.02, 0.03);
      }
    },

    // 6. 37: 几何小三角 & 巨型棱体
    char37: {
      prism(s) {
        const notes = [659.25, 783.99, 880, 1046.5, 1174.66];
        const n = notes[Math.floor(Math.random() * notes.length)];
        s.fm(n, n * 2.0, 160, 0.11, 0.075, 0, n * 1.01, 'sine', 'sine');
      },
      bigPrism(s) {
        s.chord([440, 554.37, 659.25, 880], 0.28, 'sine', 0.07, 0, 0.022);
        s.fm(660, 1320, 420, 0.26, 0.10, 0.01, 440);
      }
    },

    // 7. 露西 (Lucy): 蓄电/过载 & 闪电齐射
    lucy: {
      charge(s) {
        s.fm(360, 110, 240, 0.20, 0.09, 0, 720, 'sawtooth', 'square');
        s.noise(0.14, 'highpass', 2800, 4600, 2.0, 0.08, 0.02);
      },
      volley(s) {
        s.noise(0.18, 'bandpass', 3200, 900, 1.5, 0.13, 0);
        s.fm(s.jitter(880), 220, 520, 0.15, 0.11, 0, 320, 'square', 'sawtooth');
        s.fm(s.jitter(1120), 280, 440, 0.12, 0.09, 0.05, 420, 'square', 'sine');
      }
    },

    // 8. 伊索尔德 (Isolde): 缩圈开场 & 灼烧刺音
    isolde: {
      ring(s) {
        s.chord([220, 261.63, 329.63, 415.30], 0.45, 'triangle', 0.065, 0, 0.04);
        s.noise(0.28, 'bandpass', 400, 1400, 1.6, 0.09, 0.05);
      },
      scorch(s) {
        s.noise(0.12, 'bandpass', 2200, 1100, 2.4, 0.08, 0);
        s.fm(s.jitter(620), 19, 45, 0.14, 0.075, 0, 540, 'triangle', 'sine');
      }
    },

    // 9. 小瑞安侬 (Rhiannon): 凯尔特号角召唤 & 格林杜尔冲锋撞击
    rhiannon: {
      horn(s) {
        s.osc(392, 396, 0.16, 'triangle', 0.09, 0);
        s.osc(587.33, 594, 0.28, 'triangle', 0.10, 0.11);
        s.osc(293.66, 295, 0.28, 'sine', 0.08, 0.11);
      },
      charge(s) {
        s.osc(175, 62, 0.22, 'sawtooth', 0.12, 0);
        s.noise(0.20, 'lowpass', 900, 260, 1.4, 0.13, 0.02);
        s.fm(240, 120, 260, 0.18, 0.10, 0.04, 85);
      }
    },

    // 10. J (charJ): 举剑格挡 & 炽焰反斩
    charJ: {
      guard(s) {
        s.fm(480, 1340, 680, 0.20, 0.11, 0, 420, 'triangle', 'square');
        s.noise(0.12, 'bandpass', 2600, 1800, 3.0, 0.08, 0.02);
      },
      counter(s) {
        s.noise(0.24, 'bandpass', 900, 2400, 1.1, 0.14, 0);
        s.fm(310, 820, 760, 0.26, 0.14, 0.02, 90, 'sawtooth', 'square');
        s.osc(140, 44, 0.24, 'sine', 0.16, 0.02);
      }
    },

    // 11. 乌尔里希 (Ulrich): 架设炮台 & 电流射线
    ulrich: {
      deploy(s) {
        s.osc(260, 520, 0.09, 'square', 0.075, 0);
        s.fm(740, 1110, 240, 0.10, 0.085, 0.07, 680);
        s.noise(0.05, 'highpass', 3000, 2200, 2.0, 0.07, 0.07);
      },
      zap(s) {
        s.fm(s.jitter(1050), 310, 480, 0.11, 0.085, 0, 460, 'sawtooth', 'square');
        s.noise(0.07, 'highpass', 3600, 1800, 1.8, 0.07, 0);
      }
    },

    // 12. 告死鸟 (Corvus): 乌鸦电链锁敌 & 高压电击
    corvus: {
      tether(s) {
        s.fm(940, 210, 560, 0.22, 0.10, 0, 480, 'sawtooth', 'sine');
        s.noise(0.14, 'bandpass', 2400, 900, 3.0, 0.09, 0.02);
      },
      shock(s) {
        s.fm(s.jitter(760), 185, 620, 0.10, 0.09, 0, 280, 'square', 'sawtooth');
        s.noise(0.08, 'highpass', 3200, 1600, 1.6, 0.08, 0);
      }
    },

    // 13. 塞梅尔维斯 (Semmelweis): 血域脉动 & 血影扑击
    semmelweis: {
      drain(s) {
        s.osc(98, 52, 0.14, 'sine', 0.13, 0);
        s.osc(88, 48, 0.12, 'sine', 0.10, 0.13);
        s.osc(320, 260, 0.18, 'triangle', 0.05, 0.02);
      },
      lunge(s) {
        s.noise(0.18, 'bandpass', 700, 2600, 1.5, 0.12, 0);
        s.fm(420, 160, 420, 0.22, 0.12, 0.02, 120, 'sawtooth', 'sine');
        s.osc(150, 50, 0.18, 'sine', 0.14, 0.03);
      }
    },

    // 14. 灰调蓝 (Greyblue): 蓝色电球 & 环场火龙
    greyblue: {
      orb(s) {
        s.osc(s.jitter(680), 340, 0.09, 'triangle', 0.075, 0);
        s.fm(s.jitter(1120), 280, 220, 0.07, 0.06, 0, 620);
      },
      dragon(s) {
        s.noise(0.36, 'bandpass', 380, 1950, 1.2, 0.14, 0);
        s.osc(240, 480, 0.24, 'sawtooth', 0.09, 0);
        s.osc(360, 140, 0.22, 'sawtooth', 0.09, 0.16);
      }
    },

    // 15. 哑谜 (Enigma): 棱晶壁障 & 循环连锁闪电
    enigma: {
      barrier(s) {
        s.chord([523.25, 659.25, 987.77], 0.26, 'sine', 0.065, 0, 0.02);
        s.fm(440, 880, 210, 0.22, 0.08, 0, 520);
      },
      chain(s) {
        s.chord([659.25, 880, 1174.66, 1567.98], 0.14, 'square', 0.055, 0, 0.028);
        s.noise(0.16, 'highpass', 3000, 1400, 2.0, 0.09, 0);
      }
    },

    // 16. 环状水星 (Mercuria): 星体生成 & 星体碎裂
    mercuria: {
      orbit(s) {
        s.chord([783.99, 987.77, 1318.51], 0.24, 'sine', 0.055, 0, 0.03);
      },
      shatter(s) {
        s.fm(s.jitter(1480), 2220, 620, 0.16, 0.095, 0, 740);
        s.noise(0.12, 'highpass', 3800, 2000, 1.4, 0.09, 0);
      }
    },

    // 17. 赫多涅 (Hedone): 燃箭射出 & 全场引爆
    hedone: {
      arrow(s) {
        s.osc(290, 165, 0.08, 'triangle', 0.09, 0); // bowstring twang
        s.noise(0.14, 'bandpass', 2600, 950, 2.4, 0.10, 0.02);
      },
      detonate(s) {
        s.noise(0.32, 'lowpass', 1600, 240, 1.0, 0.16, 0);
        s.osc(165, 38, 0.28, 'sawtooth', 0.15, 0);
        s.fm(420, 190, 520, 0.22, 0.10, 0.03, 90);
      }
    },

    // 18. 可燃点 (Spathodea): 烈焰蓄拳 & 熔岩裂痕重击
    spathodea: {
      ignite(s) {
        s.noise(0.18, 'bandpass', 500, 1800, 1.4, 0.11, 0);
        s.osc(180, 390, 0.16, 'sawtooth', 0.09, 0);
      },
      fissure(s) {
        s.osc(135, 34, 0.30, 'sine', 0.18, 0);
        s.noise(0.28, 'lowpass', 1400, 220, 1.1, 0.16, 0);
        s.fm(260, 110, 480, 0.22, 0.12, 0.01, 70, 'sawtooth', 'square');
      }
    },

    // 19. 卡卡尼亚 (Kakania): 镜影分身 & 镜影换位
    kakania: {
      mirror(s) {
        s.fm(1320, 2640, 320, 0.24, 0.085, 0, 1380);
        s.chord([659.25, 987.77, 1479.98], 0.22, 'sine', 0.05, 0.02, 0.025);
      },
      swap(s) {
        s.noise(0.14, 'highpass', 3600, 5400, 1.5, 0.11, 0);
        s.fm(1760, 2940, 880, 0.20, 0.10, 0, 660);
        s.osc(520, 1240, 0.16, 'sine', 0.09, 0.04);
      }
    },

    // 20. 冷周六 (Hissabeth): 蛇嘶唤蛇 & 毒蛇咬合蜷缩
    hissabeth: {
      hiss(s) {
        s.noise(0.24, 'bandpass', 4200, 2600, 3.8, 0.11, 0);
        s.osc(320, 460, 0.16, 'triangle', 0.07, 0.02);
      },
      coil(s) {
        s.noise(0.10, 'bandpass', 3400, 1200, 2.2, 0.09, 0);
        s.osc(440, 170, 0.10, 'sawtooth', 0.085, 0);
      }
    },

    // 21. 佩施塔 (Peshta): 挥刀突刺 & 记伤回血
    peshta: {
      lunge(s) {
        s.noise(0.12, 'bandpass', 3400, 1100, 2.2, 0.12, 0);
        s.fm(s.jitter(920), 1650, 520, 0.12, 0.095, 0, 280, 'sawtooth', 'sine');
      },
      siphon(s) {
        s.chord([440, 554.37, 659.25, 880], 0.26, 'sine', 0.065, 0, 0.03);
        s.fm(1100, 2200, 240, 0.16, 0.07, 0.05, 1320);
      }
    },

    // 22. 野树莓 (Rubuska): 召唤影蝠 & 蝙蝠影域复生
    rubuska: {
      bats(s) {
        s.noise(0.08, 'bandpass', 1800, 3200, 2.0, 0.09, 0);
        s.noise(0.08, 'bandpass', 2000, 3400, 2.0, 0.08, 0.07);
        s.osc(1850, 1250, 0.07, 'sine', 0.07, 0.03);
        s.osc(2100, 1450, 0.07, 'sine', 0.06, 0.10);
      },
      revive(s) {
        s.chord([220, 261.63, 329.63, 440, 523.25], 0.45, 'sawtooth', 0.045, 0, 0.035);
        s.noise(0.32, 'bandpass', 900, 2800, 1.8, 0.11, 0);
        s.osc(160, 420, 0.35, 'triangle', 0.09, 0.04);
      }
    },

    // 23. 卡戎 (Charon): 拾取亡魂 & 冥河激光
    charon: {
      soul(s) {
        s.fm(660, 6.5, 24, 0.28, 0.08, 0, 880, 'sine', 'sine');
        s.noise(0.20, 'bandpass', 1200, 2200, 4.0, 0.06, 0);
      },
      beam(s) {
        s.osc(130, 195, 0.34, 'sawtooth', 0.11, 0);
        s.fm(390, 95, 380, 0.34, 0.11, 0.02, 260, 'square', 'sine');
        s.noise(0.28, 'bandpass', 900, 1800, 2.0, 0.09, 0.03);
      }
    },

    // 24. 洛伦兹蝴蝶 (Lorenz): 折射墙展开 & 光球折光分裂
    lorenz: {
      wall(s) {
        s.chord([587.33, 880, 1174.66, 1760], 0.28, 'sine', 0.055, 0, 0.025);
        s.noise(0.16, 'highpass', 3200, 4800, 2.2, 0.07, 0);
      },
      split(s) {
        const root = s.jitter(980, 0.06);
        s.chord([root, root * 1.25, root * 1.5, root * 2.0], 0.14, 'triangle', 0.055, 0, 0.018);
      }
    },

    // 25. 远旅 (Voyager): 投射星辰 & 星光连线横扫
    voyager: {
      star(s) {
        s.fm(s.jitter(1046.5), 1046.5 * 3, 180, 0.24, 0.08, 0, 1052);
        s.osc(1568, 1580, 0.18, 'sine', 0.05, 0.02);
      },
      constellation(s) {
        s.chord([523.25, 659.25, 783.99, 1046.5, 1318.5], 0.32, 'sine', 0.055, 0, 0.026);
        s.noise(0.20, 'highpass', 3400, 1800, 2.5, 0.06, 0);
      }
    },

    // 26. 玛丽安娜 (Marianna): 闪现蓄狙锁定 & 惊惧狙击枪响
    marianna: {
      charge(s) {
        s.osc(420, 1180, 0.24, 'sine', 0.085, 0);
        s.osc(110, 68, 0.14, 'sine', 0.11, 0);
      },
      snipe(s) {
        s.noise(0.18, 'bandpass', 2400, 520, 0.9, 0.18, 0);
        s.osc(210, 44, 0.20, 'sawtooth', 0.16, 0);
        s.fm(1680, 2420, 520, 0.16, 0.075, 0.04, 1280); // brass shell ping
      }
    },

    // 27. 德雷克 (Drake): 展开剑域 & 旋转大剑挥砍
    drake: {
      arena(s) {
        s.osc(150, 48, 0.26, 'sine', 0.16, 0);
        s.fm(380, 1060, 740, 0.32, 0.12, 0.01, 290, 'triangle', 'square');
        s.noise(0.16, 'bandpass', 1800, 600, 1.8, 0.11, 0);
      },
      spin(s) {
        s.noise(0.18, 'bandpass', 1400, 3200, 1.8, 0.11, 0);
        s.fm(s.jitter(520), 1240, 580, 0.15, 0.10, 0.01, 220, 'sawtooth', 'sine');
      }
    },

    // 28. 马库斯 (Marcus): 书页遗留 & 点亮提灯聚爆
    marcus: {
      page(s) {
        s.noise(0.09, 'bandpass', 2400, 4200, 2.2, 0.085, 0);
        s.osc(s.jitter(880), 1040, 0.08, 'sine', 0.05, 0.02);
      },
      lantern(s) {
        s.chord([440, 554.37, 659.25, 880], 0.30, 'triangle', 0.065, 0, 0.025);
        s.fm(620, 1240, 460, 0.26, 0.10, 0.04, 240);
        s.noise(0.18, 'bandpass', 1600, 480, 1.4, 0.10, 0.05);
      }
    },

    // 29. 程和光 (Chengheguang): 隐匿离场 & 对称连斩
    chengheguang: {
      vanish(s) {
        s.noise(0.22, 'bandpass', 2800, 700, 2.0, 0.10, 0);
        s.osc(880, 1318.5, 0.18, 'sine', 0.075, 0.02);
      },
      slash(s) {
        s.noise(0.10, 'highpass', 3200, 1500, 1.6, 0.12, 0);
        s.fm(s.jitter(1180), 2140, 680, 0.13, 0.10, 0, 360, 'sawtooth', 'sine');
      }
    },

    // 30. 爱丝琳 (Aisling): 法杖挥刺 & 爆裂法阵
    aisling: {
      staff(s) {
        s.noise(0.14, 'bandpass', 1600, 3400, 2.0, 0.10, 0);
        s.fm(s.jitter(760), 1520, 320, 0.16, 0.09, 0.01, 460);
      },
      blast(s) {
        s.chord([392, 493.88, 659.25, 783.99], 0.30, 'sine', 0.065, 0, 0.02);
        s.osc(150, 48, 0.22, 'sine', 0.14, 0.02);
        s.noise(0.20, 'bandpass', 2000, 500, 1.4, 0.11, 0.02);
      }
    },

    // 31. 库珀花环 (Cooper): 星光盾墙展开 & 拦截弹幕
    cooper: {
      shield(s) {
        s.chord([493.88, 659.25, 987.77], 0.30, 'triangle', 0.065, 0, 0.028);
        s.fm(580, 1160, 240, 0.24, 0.08, 0, 660);
      },
      block(s) {
        s.fm(s.jitter(1280), 1920, 380, 0.12, 0.095, 0, 1480);
        s.osc(840, 1120, 0.09, 'sine', 0.07, 0);
      }
    },

    // 32. 波泽蒂 (Bozeti): 拾取黏土 & 塑造泥像
    bozeti: {
      pickup(s) {
        s.osc(240, 420, 0.09, 'sine', 0.09, 0);
        s.noise(0.07, 'lowpass', 900, 420, 2.0, 0.08, 0);
      },
      golem(s) {
        s.osc(115, 42, 0.28, 'sine', 0.16, 0);
        s.noise(0.24, 'lowpass', 720, 180, 1.2, 0.14, 0);
        s.fm(180, 90, 240, 0.24, 0.10, 0.04, 110);
      }
    },

    // 33. 夏利 (Charlie): 召唤雷云 & 雷击天罚
    charlie: {
      cloud(s) {
        s.noise(0.32, 'lowpass', 520, 220, 1.0, 0.12, 0);
        s.osc(220, 330, 0.22, 'triangle', 0.07, 0.04);
      },
      bolt(s) {
        s.noise(0.26, 'bandpass', 2800, 320, 0.9, 0.16, 0);
        s.fm(s.jitter(960), 260, 740, 0.16, 0.12, 0, 180, 'sawtooth', 'square');
        s.osc(125, 36, 0.26, 'sine', 0.16, 0.02);
      }
    },

    // 34. 梁月 (Liangyue): 瞬影闪斩 & 穿透剑气
    liangyue: {
      blink(s) {
        s.noise(0.14, 'highpass', 2600, 4400, 1.8, 0.11, 0);
        s.fm(1040, 1820, 560, 0.16, 0.10, 0.01, 440);
      },
      wave(s) {
        s.noise(0.28, 'bandpass', 2200, 620, 1.3, 0.14, 0);
        s.fm(480, 1360, 720, 0.30, 0.13, 0, 160, 'sawtooth', 'sine');
        s.chord([587.33, 880, 1174.66], 0.24, 'triangle', 0.055, 0.02, 0.02);
      }
    },

    // 35. 鹭鸶剪 (Lusijian): 剪刀剪纸 & 巨大纸人斩击
    lusijian: {
      snip(s) {
        // Double crisp metallic scissors snip + paper flutter
        s.noise(0.045, 'highpass', 4200, 2600, 2.2, 0.11, 0);
        s.fm(2200, 3520, 640, 0.05, 0.08, 0, 1500);
        s.noise(0.05, 'highpass', 4400, 2400, 2.2, 0.11, 0.065);
        s.fm(2400, 3840, 640, 0.06, 0.08, 0.065, 1400);
      },
      giant(s) {
        s.noise(0.22, 'bandpass', 1400, 460, 1.4, 0.13, 0);
        s.osc(165, 54, 0.24, 'triangle', 0.15, 0);
        s.fm(420, 980, 520, 0.22, 0.11, 0.03, 150);
      }
    },

    // 36. 伊芙琳 (Evelyn): 脉络糖球 & 证据链真相法阵
    evelyn: {
      candy(s) {
        const f = s.jitter(920, 0.08);
        s.osc(f, f * 1.45, 0.09, 'sine', 0.09, 0);
        s.fm(f * 1.6, f * 2.4, 180, 0.09, 0.065, 0.03, f * 1.8);
      },
      truth(s) {
        s.chord([523.25, 659.25, 783.99, 1046.5], 0.34, 'triangle', 0.075, 0, 0.028);
        s.osc(150, 48, 0.22, 'sine', 0.14, 0.08);
        s.noise(0.20, 'bandpass', 2200, 600, 1.5, 0.11, 0.08);
      }
    },

    // 37. 曲娘 (Jiuniangzi): 饮酒积攒 & 酒坛碎裂
    jiuniangzi: {
      drink(s) {
        // Warm ceramic gourd glug-glug + pentatonic sparkle
        s.osc(310, 470, 0.07, 'sine', 0.09, 0);
        s.osc(350, 540, 0.07, 'sine', 0.09, 0.085);
        s.chord([523.25, 659.25, 783.99], 0.18, 'triangle', 0.05, 0.14, 0.025);
      },
      jar(s) {
        s.noise(0.18, 'bandpass', 2600, 680, 1.5, 0.13, 0);
        s.fm(640, 1120, 540, 0.15, 0.10, 0, 190);
        s.noise(0.14, 'bandpass', 1400, 2600, 2.0, 0.08, 0.05); // wine splash
      }
    },

    // 38. 帕米埃 (Dikke): 烈焰广域斩击 & 烈焰长距刺击
    dikke: {
      flameSlash(s) {
        s.noise(0.20, 'bandpass', 1200, 2600, 1.3, 0.12, 0);
        s.fm(360, 880, 560, 0.22, 0.11, 0, 140, 'sawtooth', 'sine');
        s.chord([587.33, 880], 0.20, 'sine', 0.05, 0.04, 0.02);
      },
      flameThrust(s) {
        s.noise(0.24, 'bandpass', 800, 3200, 1.6, 0.14, 0);
        s.fm(520, 1340, 740, 0.24, 0.13, 0, 180, 'sawtooth', 'square');
        s.osc(170, 52, 0.20, 'sine', 0.14, 0.02);
      }
    },

    // 39. 双生舞伶 (Twins): 单人舞技 & 双生合舞激光场
    twins: {
      solo(s) {
        s.chord([880, 1108.73, 1318.51], 0.18, 'sine', 0.06, 0, 0.022);
        s.noise(0.12, 'bandpass', 2400, 1200, 2.0, 0.08, 0.02);
      },
      duo(s) {
        s.chord([587.33, 739.99, 880, 1174.66, 1479.98], 0.36, 'triangle', 0.06, 0, 0.028);
        s.fm(660, 1320, 380, 0.32, 0.10, 0.04, 440);
      }
    },

    // 40. 玛尔莎 (Marsha): 教堂钟鸣 & 光波折返
    marsha: {
      bell(s) {
        // Authentic inharmonic FM bronze church bell
        s.fm(440, 440 * 2.41, 460, 0.48, 0.13, 0, 438, 'sine', 'sine');
        s.fm(880, 880 * 1.68, 220, 0.34, 0.075, 0.01, 876);
        s.osc(220, 218, 0.44, 'sine', 0.10, 0);
      },
      rebound(s) {
        s.fm(s.jitter(880), 880 * 2.41, 280, 0.20, 0.085, 0, 920);
      }
    },

    // 41. 虚构集 (Recoleta): 钢笔蓄矛/拾页 & 意象冲斩/齐射
    recoleta: {
      quill(s) {
        s.noise(0.06, 'highpass', 3800, 5200, 2.6, 0.08, 0);
        s.osc(s.jitter(1120, 0.08), 1460, 0.07, 'triangle', 0.065, 0.01);
      },
      charge(s) {
        s.noise(0.18, 'bandpass', 1800, 3600, 1.8, 0.12, 0);
        s.fm(620, 1240, 480, 0.20, 0.11, 0, 260, 'sawtooth', 'sine');
        s.osc(180, 62, 0.18, 'sine', 0.13, 0.02);
      }
    },

    // 42. 银装小春雀儿 (Silver Eagle): 发射黑洞后撤 & 奇点引爆
    silver_eagle: {
      launch(s) {
        s.noise(0.10, 'bandpass', 2800, 900, 1.4, 0.12, 0);
        s.osc(280, 64, 0.28, 'sine', 0.14, 0.02);
        s.fm(180, 42, 160, 0.26, 0.09, 0.02, 72);
      },
      collapse(s) {
        // Vacuum suck-in -> deep sub-bass singularity boom
        s.osc(70, 280, 0.11, 'sine', 0.10, 0);
        s.osc(160, 32, 0.34, 'sine', 0.19, 0.10);
        s.noise(0.28, 'lowpass', 1500, 180, 1.0, 0.15, 0.10);
        s.fm(340, 85, 520, 0.26, 0.10, 0.10, 58);
      }
    },

    // 43. 纳西索斯 (Narcissus): 潜入/现身水花 & 水镜涟漪
    narcissus: {
      dive(s) {
        s.noise(0.22, 'bandpass', 1800, 480, 1.5, 0.12, 0);
        s.osc(480, 180, 0.14, 'sine', 0.10, 0);
        s.osc(320, 680, 0.10, 'sine', 0.075, 0.09);
      },
      ripple(s) {
        s.chord([587.33, 783.99, 987.77, 1318.51], 0.34, 'sine', 0.06, 0, 0.032);
        s.fm(784, 1568, 140, 0.28, 0.065, 0.02, 790);
      }
    },

    // 44. 伊戈尔 (Igor): 拔刀标记坐标 & 火箭轰炸
    igor: {
      saber(s) {
        // Metallic cavalry saber draw + tactical radio lock beeps
        s.noise(0.14, 'highpass', 3400, 5600, 3.0, 0.10, 0);
        s.fm(1380, 2480, 620, 0.18, 0.10, 0, 920);
        s.osc(1600, 1600, 0.04, 'square', 0.06, 0.14);
        s.osc(2000, 2000, 0.05, 'square', 0.06, 0.21);
      },
      rocket(s) {
        s.noise(0.22, 'bandpass', 1600, 340, 1.0, 0.14, 0);
        s.osc(140, 38, 0.22, 'sawtooth', 0.14, 0.01);
      }
    },

    // 45. 兔毛手袋 (Medicine Pocket): 针管发射 & 弹射命中
    medpocket: {
      syringe(s) {
        s.noise(0.08, 'highpass', 3600, 1800, 2.2, 0.10, 0);
        s.osc(920, 1680, 0.08, 'triangle', 0.08, 0);
      },
      bounce(s) {
        s.osc(s.jitter(680), 1240, 0.10, 'sine', 0.09, 0);
        s.fm(1180, 1770, 260, 0.10, 0.07, 0.02, 860);
      }
    },

    // 46. 莫莉德尔 (Moldir): 武装直升机索敌 & 机炮连射
    moldir: {
      rotor(s) {
        s.noise(0.09, 'lowpass', 320, 180, 1.6, 0.10, 0);
        s.noise(0.09, 'lowpass', 320, 180, 1.6, 0.09, 0.09);
        s.osc(1480, 1480, 0.04, 'square', 0.05, 0.04);
      },
      minigun(s) {
        s.noise(0.055, 'bandpass', 2200, 750, 1.4, 0.10, 0);
        s.osc(s.jitter(220, 0.08), 75, 0.055, 'sawtooth', 0.09, 0);
      }
    },

    // 47. 无名者 (Nameless): 唤蛾振翅 & 空间撕裂自爆
    nameless: {
      moth(s) {
        s.noise(0.07, 'bandpass', 1900, 3200, 2.6, 0.085, 0);
        s.noise(0.07, 'bandpass', 2200, 3400, 2.6, 0.075, 0.06);
        s.fm(740, 11, 35, 0.18, 0.065, 0.01, 620);
      },
      rift(s) {
        s.fm(520, 145, 760, 0.26, 0.13, 0, 82, 'sawtooth', 'square');
        s.noise(0.24, 'bandpass', 3000, 360, 1.2, 0.14, 0);
        s.osc(145, 36, 0.24, 'sine', 0.16, 0.02);
      }
    },

    // 48. 回声谣 (Echosong): 治愈水滴 & 追踪手偶雨区
    echosong: {
      droplet(s) {
        const scale = [783.99, 880, 1046.5, 1174.66, 1318.51];
        const f = scale[Math.floor(Math.random() * scale.length)];
        s.osc(f * 0.72, f * 1.18, 0.08, 'sine', 0.065, 0);
      },
      puppet(s) {
        s.chord([659.25, 783.99, 987.77, 1318.51], 0.24, 'sine', 0.06, 0, 0.032);
        s.fm(1175, 2350, 180, 0.18, 0.065, 0.04, 1200);
      }
    },

    // 49. 柏林以东 (Bkornblume): 雷达声波扫描 & 高速贯穿追踪子弹
    bkornblume: {
      scan(s) {
        // Authentic wiretap/sonar ping + radio sweep
        s.osc(1520, 1520, 0.14, 'sine', 0.085, 0);
        s.osc(2280, 2280, 0.09, 'sine', 0.045, 0.02);
        s.noise(0.08, 'bandpass', 2600, 1800, 4.0, 0.05, 0);
      },
      bullet(s) {
        // Suppressed high-velocity sniper crack + tracking whistle
        s.noise(0.11, 'bandpass', 3000, 850, 1.2, 0.14, 0);
        s.osc(260, 62, 0.12, 'sawtooth', 0.12, 0);
        s.osc(1480, 740, 0.11, 'sine', 0.07, 0.02);
      }
    },

    // 50. 十四行诗 (Sonetto): 戒律诗域展开 & 定身文字戒律
    sonetto: {
      domain(s) {
        s.chord([392, 493.88, 587.33, 783.99, 1174.66], 0.40, 'triangle', 0.065, 0, 0.032);
        s.fm(587.33, 1174.66, 220, 0.34, 0.08, 0.04, 592);
      },
      verse(s) {
        s.fm(s.jitter(987.77), 1975.5, 260, 0.15, 0.085, 0, 1174.66);
        s.osc(659.25, 987.77, 0.11, 'sine', 0.065, 0.02);
      }
    }
  };

  // Per-cue minimum gap (ms) to keep rapid-fire skills crisp and never muddy
  const CUE_MIN_GAP = {
    'moldir:minigun': 110,
    'moldir:rotor': 550,
    'echosong:droplet': 170,
    'recoleta:quill': 65,
    'igor:rocket': 120,
    'isolde:scorch': 220,
    'corvus:shock': 200,
    'bkornblume:scan': 180,
    'marcus:page': 180,
    'char37:prism': 90,
    'greyblue:orb': 90,
    'lorenz:split': 90,
    'nautika:impact': 85,
    'default': 55
  };

  SFX.CHAR_BANK = CHAR_BANK;
  SFX._playChar = function playCharSfx(charId, cue, opts) {
    const bank = CHAR_BANK[charId];
    if (!bank || typeof bank[cue] !== 'function') return false;
    const key = `${charId}:${cue}`;
    const minGap = CUE_MIN_GAP[key] ?? CUE_MIN_GAP.default;
    const t = nowMs();
    if (lastPlayedMs[key] && (t - lastPlayedMs[key]) < minGap) return false;
    const c = SFX.getContext();
    const out = SFX.getOutput();
    if (!c || !out) return false;
    lastPlayedMs[key] = t;
    const prims = makePrimitives(c, out, SFX.volume);
    bank[cue](prims, opts);
    return true;
  };
})();
