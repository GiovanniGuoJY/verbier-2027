// Editorial Long Poster Renderer: Grouped by Day, Distinct Cast Band, Bilingual Repertoire, Bottom 10-Day Calendar

window.PosterStudio = (() => {
  const PALETTES = {
    "ivory-editorial": {
      bgTop: "#FAF7F2",
      bgBottom: "#F1EAE0",
      glow1: "rgba(224, 72, 43, 0.08)",
      glow2: "rgba(54, 85, 214, 0.07)",
      glow3: "rgba(13, 148, 136, 0.07)",
      ink: "#14161F",
      inkSub: "#4B5162",
      inkMuted: "#7E8596",
      castBg: "rgba(20, 22, 31, 0.045)",
      castInk: "#2D3343",
      castTag: "#6E56CF",
      calEmptyBg: "rgba(20, 22, 31, 0.03)",
      calActiveBg: "#FFFFFF",
      hairline: "rgba(20, 22, 31, 0.11)",
      hairlineStrong: "rgba(20, 22, 31, 0.24)",
      venues: {
        grand: "#E0482B",
        chamber: "#0D9488",
        antuoshan: "#3655D6",
        tbc: "#D63384"
      },
      venuesSoft: {
        grand: "rgba(224, 72, 43, 0.12)",
        chamber: "rgba(13, 148, 136, 0.12)",
        antuoshan: "rgba(54, 85, 214, 0.12)",
        tbc: "rgba(214, 51, 132, 0.12)"
      }
    },
    "aurora-dark": {
      bgTop: "#090B12",
      bgBottom: "#14182B",
      glow1: "rgba(255, 107, 74, 0.20)",
      glow2: "rgba(124, 58, 237, 0.20)",
      glow3: "rgba(45, 212, 191, 0.15)",
      ink: "#F6F7FB",
      inkSub: "#BAC2D6",
      inkMuted: "#848DA4",
      castBg: "rgba(255, 255, 255, 0.065)",
      castInk: "#E2E6F3",
      castTag: "#A78BFA",
      calEmptyBg: "rgba(255, 255, 255, 0.03)",
      calActiveBg: "rgba(255, 255, 255, 0.08)",
      hairline: "rgba(255, 255, 255, 0.12)",
      hairlineStrong: "rgba(255, 255, 255, 0.26)",
      venues: {
        grand: "#FF6B4A",
        chamber: "#2DD4BF",
        antuoshan: "#748FFC",
        tbc: "#F472B6"
      },
      venuesSoft: {
        grand: "rgba(255, 107, 74, 0.18)",
        chamber: "rgba(45, 212, 191, 0.18)",
        antuoshan: "rgba(116, 143, 252, 0.18)",
        tbc: "rgba(244, 114, 182, 0.18)"
      }
    },
    "sunset-vibrant": {
      bgTop: "#201036",
      bgBottom: "#4A154B",
      glow1: "rgba(255, 119, 68, 0.30)",
      glow2: "rgba(236, 72, 153, 0.24)",
      glow3: "rgba(56, 189, 248, 0.20)",
      ink: "#FFFFFF",
      inkSub: "#F1DDF8",
      inkMuted: "#CAAAD9",
      castBg: "rgba(255, 255, 255, 0.09)",
      castInk: "#FAF0FF",
      castTag: "#FDE047",
      calEmptyBg: "rgba(255, 255, 255, 0.05)",
      calActiveBg: "rgba(255, 255, 255, 0.12)",
      hairline: "rgba(255, 255, 255, 0.16)",
      hairlineStrong: "rgba(255, 255, 255, 0.32)",
      venues: {
        grand: "#FF7E5F",
        chamber: "#38BDF8",
        antuoshan: "#A78BFA",
        tbc: "#F472B6"
      },
      venuesSoft: {
        grand: "rgba(255, 126, 95, 0.22)",
        chamber: "rgba(56, 189, 248, 0.22)",
        antuoshan: "rgba(167, 139, 250, 0.22)",
        tbc: "rgba(244, 114, 182, 0.22)"
      }
    }
  };

  function wrapText(ctx, text, maxWidth) {
    if (!text) return [];
    const chars = Array.from(text);
    const lines = [];
    let current = "";
    for (const ch of chars) {
      const test = current + ch;
      if (ctx.measureText(test).width > maxWidth && current.length > 0) {
        lines.push(current);
        current = ch;
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function layoutConcert(ctx, c, maxW, venues) {
    const venue = venues[c.venue];
    const blocks = [];
    let h = 0;

    // 1. Time + Venue Badge + Small Title
    blocks.push({
      type: "topRow",
      time: c.time,
      venueName: venue ? venue.zh : "",
      titleZh: c.titleZh
    });
    h += 44;

    // 2. Cast Band (distinct visual strip!)
    const castStr = c.artists.map(a => `${a.roleZh}·${a.zh}`).join("   ");
    ctx.font = "600 20px 'Noto Sans SC', Inter, sans-serif";
    const castLines = wrapText(ctx, castStr, maxW - 36);
    const castBoxH = 22 + castLines.length * 28 + 14;
    blocks.push({ type: "cast", lines: castLines, boxH: castBoxH });
    h += castBoxH + 20;

    // 3. Repertoire (airy, clear composer + work + subtle foreign title)
    c.program.forEach(p => {
      if (p.intermission) {
        blocks.push({ type: "intermission" });
        h += 32;
        return;
      }
      const zhLine = `${p.composerZh}：${p.workZh}${p.noteZh ? `（${p.noteZh}）` : ""}`;
      ctx.font = "600 22px 'Noto Sans SC', Inter, sans-serif";
      const zhWrapped = wrapText(ctx, zhLine, maxW - 24);

      const enLine = `${p.composerEn}: ${p.workEn}`;
      ctx.font = "400 17px Inter, 'Noto Sans SC', sans-serif";
      const enWrapped = wrapText(ctx, enLine, maxW - 24);

      blocks.push({ type: "work", zhWrapped, enWrapped });
      h += zhWrapped.length * 30 + enWrapped.length * 23 + 14;
    });

    // 4. Subtle footer info
    const infoText = `${c.durationZh}  ·  票价 ¥ ${c.prices}`;
    ctx.font = "400 17px 'Noto Sans SC', Inter, sans-serif";
    const infoLines = wrapText(ctx, infoText, maxW - 24);
    blocks.push({ type: "info", lines: infoLines });
    h += infoLines.length * 24 + 8;

    return { concert: c, blocks, height: h };
  }

  function drawBackground(ctx, w, h, pal) {
    const grad = ctx.createLinearGradient(0, 0, w * 0.3, h);
    grad.addColorStop(0, pal.bgTop);
    grad.addColorStop(1, pal.bgBottom);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    const orbs = [
      { x: w * 0.85, y: 180, r: 480, c: pal.glow1 },
      { x: w * 0.15, y: h * 0.45, r: 520, c: pal.glow2 },
      { x: w * 0.82, y: Math.max(h - 320, 420), r: 480, c: pal.glow3 }
    ];
    orbs.forEach(o => {
      const rg = ctx.createRadialGradient(o.x, o.y, 0, o.x, o.y, o.r);
      rg.addColorStop(0, o.c);
      rg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = rg;
      ctx.fillRect(0, 0, w, h);
    });

    const spec = ctx.createLinearGradient(0, 0, w, 0);
    spec.addColorStop(0, pal.venues.grand);
    spec.addColorStop(0.35, "#F59E0B");
    spec.addColorStop(0.68, pal.venues.chamber);
    spec.addColorStop(1, pal.venues.antuoshan);
    ctx.fillStyle = spec;
    ctx.fillRect(0, 0, w, 10);
  }

  function drawBottomCalendar(ctx, w, startY, pal, targetConcerts, days, venues) {
    const pad = 64;
    ctx.fillStyle = pal.ink;
    ctx.font = "700 28px 'Noto Sans SC', Inter, sans-serif";
    ctx.fillText("观演十日历 · 一眼看清出行日程", pad, startY + 24);

    const gridY = startY + 46;
    const cols = 5;
    const gap = 12;
    const cellW = (w - pad * 2 - gap * (cols - 1)) / cols;
    const cellH = 112;

    days.forEach((d, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const x = pad + col * (cellW + gap);
      const y = gridY + row * (cellH + gap);

      const dayConcerts = targetConcerts.filter(c => c.date === d.date);
      const hasConcert = dayConcerts.length > 0;

      ctx.fillStyle = hasConcert ? pal.calActiveBg : pal.calEmptyBg;
      roundRect(ctx, x, y, cellW, cellH, 12);
      ctx.fill();

      if (hasConcert) {
        ctx.strokeStyle = pal.hairline;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      // Day Label
      ctx.fillStyle = hasConcert ? pal.ink : pal.inkMuted;
      ctx.font = "700 21px Inter, 'Noto Sans SC', sans-serif";
      ctx.fillText(d.label, x + 12, y + 28);

      ctx.fillStyle = pal.inkMuted;
      ctx.font = "500 15px 'Noto Sans SC', sans-serif";
      ctx.fillText(`${d.weekdayZh} ${d.lunar.split(" ")[0]}`, x + 68, y + 27);

      // Selected Concerts Dots + Time
      let py = y + 52;
      dayConcerts.slice(0, 3).forEach(c => {
        const vc = pal.venues[c.venue] || pal.venues.grand;
        ctx.fillStyle = vc;
        ctx.beginPath();
        ctx.arc(x + 17, py - 5, 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = pal.ink;
        ctx.font = "600 16px Inter, 'Noto Sans SC', sans-serif";
        ctx.fillText(`${c.time} ${venues[c.venue].shortZh}`, x + 28, py);
        py += 22;
      });
      if (dayConcerts.length > 3) {
        ctx.fillStyle = pal.inkMuted;
        ctx.font = "500 14px 'Noto Sans SC', sans-serif";
        ctx.fillText(`+${dayConcerts.length - 3} 场`, x + 28, py - 2);
      }
    });

    return gridY + cellH * 2 + gap;
  }

  function render({ canvas, preset, style, targetConcerts, filterSummary, data }) {
    const w = 1080;
    const pad = 64;
    const innerW = w - pad * 2;
    const pal = PALETTES[style] || PALETTES["ivory-editorial"];
    const mCtx = canvas.getContext("2d");

    let titleZh = "2027 深圳韦尔比耶音乐周";
    let subtitle = `2027.02.09 – 02.18（正月初四至十三） · 共 ${targetConcerts.length} 场演出`;

    if (preset === "wishlist") {
      titleZh = "我的收藏 · 观演曲目单";
    } else if (filterSummary && filterSummary.zh !== "2027 深圳韦尔比耶音乐周") {
      titleZh = filterSummary.zh;
    }

    mCtx.font = "700 48px 'Noto Sans SC', Inter, sans-serif";
    const headerTitleLines = wrapText(mCtx, titleZh, innerW);
    const headerH = 90 + headerTitleLines.length * 60 + 58;

    // Group concerts by Day so we never repeat the same date!
    const dayGroups = [];
    data.days.forEach(d => {
      const list = targetConcerts.filter(c => c.date === d.date);
      if (list.length === 0) return;
      const concertLayouts = list.map(c => layoutConcert(mCtx, c, innerW - 18, data.venues));
      dayGroups.push({ day: d, concertLayouts });
    });

    let bodyH = 0;
    if (dayGroups.length === 0) {
      bodyH = 180;
    } else {
      dayGroups.forEach(g => {
        bodyH += 56; // Day header
        g.concertLayouts.forEach(cl => {
          bodyH += cl.height + 28;
        });
        bodyH += 18;
      });
    }

    const calSectionH = 310;
    const footerH = 96;
    const totalH = Math.max(920, headerH + bodyH + calSectionH + footerH);

    canvas.width = w;
    canvas.height = totalH;
    const ctx = canvas.getContext("2d");

    drawBackground(ctx, w, totalH, pal);

    // Header
    ctx.fillStyle = pal.venues.grand;
    ctx.font = "700 21px 'Noto Sans SC', Inter, sans-serif";
    ctx.fillText("2027 深圳韦尔比耶音乐周 · 分享长图", pad, 74);

    let y = 132;
    ctx.fillStyle = pal.ink;
    ctx.font = "700 48px 'Noto Sans SC', Inter, sans-serif";
    headerTitleLines.forEach(line => {
      ctx.fillText(line, pad, y);
      y += 60;
    });

    ctx.fillStyle = pal.inkMuted;
    ctx.font = "500 22px 'Noto Sans SC', Inter, sans-serif";
    ctx.fillText(subtitle, pad, y + 6);

    ctx.strokeStyle = pal.hairlineStrong;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(pad, y + 32);
    ctx.lineTo(w - pad, y + 32);
    ctx.stroke();

    let curY = headerH;

    if (dayGroups.length === 0) {
      ctx.fillStyle = pal.inkMuted;
      ctx.font = "600 26px 'Noto Sans SC', Inter, sans-serif";
      ctx.fillText("当前范围内暂无场次，请先在网页中筛选或点击 ☆ 收藏演出。", pad, curY + 70);
      curY += 180;
    } else {
      dayGroups.forEach(g => {
        // Day Header
        ctx.fillStyle = pal.ink;
        ctx.font = "700 32px 'Noto Sans SC', Inter, sans-serif";
        ctx.fillText(g.day.label, pad, curY + 30);

        ctx.fillStyle = pal.inkSub;
        ctx.font = "600 22px 'Noto Sans SC', sans-serif";
        ctx.fillText(`${g.day.weekdayZh} · ${g.day.lunar}`, pad + 88, curY + 29);

        ctx.strokeStyle = pal.hairlineStrong;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(pad, curY + 42);
        ctx.lineTo(w - pad, curY + 42);
        ctx.stroke();

        curY += 56;

        g.concertLayouts.forEach((cl, cIdx) => {
          const c = cl.concert;
          const vc = pal.venues[c.venue] || pal.venues.grand;
          const vSoft = pal.venuesSoft[c.venue] || pal.venuesSoft.grand;

          // Left venue color stripe
          ctx.fillStyle = vc;
          ctx.fillRect(pad, curY + 4, 5, cl.height - 8);

          let cy = curY;
          const x0 = pad + 20;

          cl.blocks.forEach(b => {
            if (b.type === "topRow") {
              // Bold Time
              ctx.fillStyle = pal.ink;
              ctx.font = "700 28px Inter, sans-serif";
              ctx.fillText(b.time, x0, cy + 28);
              const timeW = ctx.measureText(b.time).width;

              // Colored Venue Pill
              ctx.font = "700 18px 'Noto Sans SC', sans-serif";
              const vw = ctx.measureText(b.venueName).width + 22;
              ctx.fillStyle = vSoft;
              roundRect(ctx, x0 + timeW + 14, cy + 4, vw, 28, 14);
              ctx.fill();
              ctx.fillStyle = vc;
              ctx.fillText(b.venueName, x0 + timeW + 25, cy + 24);

              // Small muted title on the right / after pill if fits
              const titleX = x0 + timeW + 14 + vw + 14;
              const remW = w - pad - titleX;
              if (remW > 120) {
                ctx.fillStyle = pal.inkMuted;
                ctx.font = "500 18px 'Noto Sans SC', sans-serif";
                let t = b.titleZh;
                while (ctx.measureText(t).width > remW && t.length > 4) {
                  t = t.slice(0, -1);
                }
                if (t !== b.titleZh) t += "…";
                ctx.fillText(t, titleX, cy + 24);
              }
              cy += 44;
            } else if (b.type === "cast") {
              ctx.fillStyle = pal.castBg;
              roundRect(ctx, x0, cy, innerW - 20, b.boxH, 10);
              ctx.fill();

              ctx.fillStyle = pal.castTag;
              ctx.font = "700 15px Inter, 'Noto Sans SC', sans-serif";
              ctx.fillText("演出阵容", x0 + 16, cy + 22);

              ctx.fillStyle = pal.castInk;
              ctx.font = "600 20px 'Noto Sans SC', Inter, sans-serif";
              let ty = cy + 48;
              b.lines.forEach(line => {
                ctx.fillText(line, x0 + 16, ty);
                ty += 28;
              });
              cy += b.boxH + 20;
            } else if (b.type === "intermission") {
              ctx.fillStyle = pal.inkMuted;
              ctx.font = "600 16px 'Noto Sans SC', sans-serif";
              ctx.fillText("— 中场休息 —", x0, cy + 16);
              cy += 32;
            } else if (b.type === "work") {
              ctx.fillStyle = vc;
              ctx.beginPath();
              ctx.arc(x0 + 5, cy + 14, 3.5, 0, Math.PI * 2);
              ctx.fill();

              ctx.fillStyle = pal.ink;
              ctx.font = "600 22px 'Noto Sans SC', Inter, sans-serif";
              b.zhWrapped.forEach(line => {
                ctx.fillText(line, x0 + 18, cy + 20);
                cy += 30;
              });

              ctx.fillStyle = pal.inkMuted;
              ctx.font = "400 17px Inter, 'Noto Sans SC', sans-serif";
              b.enWrapped.forEach(line => {
                ctx.fillText(line, x0 + 18, cy + 16);
                cy += 23;
              });
              cy += 14;
            } else if (b.type === "info") {
              ctx.fillStyle = pal.inkMuted;
              ctx.font = "400 17px 'Noto Sans SC', Inter, sans-serif";
              b.lines.forEach(line => {
                ctx.fillText(line, x0, cy + 16);
                cy += 24;
              });
              cy += 8;
            }
          });

          curY += cl.height + 28;
          if (cIdx < g.concertLayouts.length - 1) {
            ctx.strokeStyle = pal.hairline;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(x0, curY - 14);
            ctx.lineTo(w - pad, curY - 14);
            ctx.stroke();
          }
        });
        curY += 18;
      });
    }

    // Bottom 10-Day Calendar Summary!
    drawBottomCalendar(ctx, w, curY, pal, targetConcerts, data.days, data.venues);

    // Footer
    const fy = totalH - 40;
    ctx.strokeStyle = pal.hairline;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(pad, fy - 30);
    ctx.lineTo(w - pad, fy - 30);
    ctx.stroke();

    const items = [
      { label: "演奏大厅", c: pal.venues.grand },
      { label: "小剧场", c: pal.venues.chamber },
      { label: "安托山7F", c: pal.venues.antuoshan },
      { label: "盲盒加场", c: pal.venues.tbc }
    ];
    let lx = pad;
    ctx.font = "600 19px 'Noto Sans SC', Inter, sans-serif";
    items.forEach(it => {
      ctx.fillStyle = it.c;
      ctx.beginPath();
      ctx.arc(lx + 6, fy - 6, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = pal.inkSub;
      ctx.fillText(it.label, lx + 18, fy);
      lx += ctx.measureText(it.label).width + 40;
    });

    ctx.fillStyle = pal.inkMuted;
    ctx.font = "600 18px 'Noto Sans SC', Inter, sans-serif";
    const brand = "2027 深圳韦尔比耶音乐周";
    ctx.fillText(brand, w - pad - ctx.measureText(brand).width, fy);
  }

  return { render };
})();
