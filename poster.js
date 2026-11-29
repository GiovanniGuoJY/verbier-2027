// Dynamic Infinite-Height Long Poster Renderer (Complete Repertoire & Bilingual Support)

window.PosterStudio = (() => {
  const PALETTES = {
    "ivory-editorial": {
      bgTop: "#FAF7F2",
      bgBottom: "#F2ECE1",
      glow1: "rgba(224, 72, 43, 0.10)",
      glow2: "rgba(54, 85, 214, 0.09)",
      glow3: "rgba(13, 148, 136, 0.09)",
      ink: "#14161F",
      inkSub: "#454B5C",
      inkMuted: "#767D8F",
      hairline: "rgba(20, 22, 31, 0.13)",
      venues: {
        grand: "#E0482B",
        chamber: "#0D9488",
        antuoshan: "#3655D6",
        tbc: "#D63384"
      }
    },
    "aurora-dark": {
      bgTop: "#090B12",
      bgBottom: "#14182B",
      glow1: "rgba(255, 107, 74, 0.24)",
      glow2: "rgba(124, 58, 237, 0.24)",
      glow3: "rgba(45, 212, 191, 0.18)",
      ink: "#F6F7FB",
      inkSub: "#B8C0D4",
      inkMuted: "#848DA4",
      hairline: "rgba(255, 255, 255, 0.14)",
      venues: {
        grand: "#FF6B4A",
        chamber: "#2DD4BF",
        antuoshan: "#748FFC",
        tbc: "#F472B6"
      }
    },
    "sunset-vibrant": {
      bgTop: "#201036",
      bgBottom: "#4A154B",
      glow1: "rgba(255, 119, 68, 0.34)",
      glow2: "rgba(236, 72, 153, 0.28)",
      glow3: "rgba(56, 189, 248, 0.22)",
      ink: "#FFFFFF",
      inkSub: "#F1DDF8",
      inkMuted: "#CAAAD9",
      hairline: "rgba(255, 255, 255, 0.18)",
      venues: {
        grand: "#FF7E5F",
        chamber: "#38BDF8",
        antuoshan: "#A78BFA",
        tbc: "#F472B6"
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

  function layoutConcert(ctx, c, maxTextW, days, venues) {
    const day = days.find(d => d.date === c.date);
    const venue = venues[c.venue];
    const blocks = [];
    let h = 0;

    // 1. Primary Meta: Date + Time + Venue (Prominent!)
    const metaText = `${day ? `${day.label} ${day.weekdayZh} (${day.lunar.split(" ")[0]})` : c.date}  ·  ${c.time}  ·  ${venue ? venue.zh : ""}`;
    ctx.font = "700 28px 'Noto Sans SC', Inter, sans-serif";
    const metaLines = wrapText(ctx, metaText, maxTextW);
    blocks.push({ type: "meta", lines: metaLines, lineH: 38 });
    h += metaLines.length * 38 + 4;

    // 2. Concert Title (Smaller, secondary, wrapped completely!)
    const titleText = `${c.titleZh} · ${c.titleEn}`;
    ctx.font = "500 20px 'Noto Sans SC', Inter, sans-serif";
    const titleLines = wrapText(ctx, titleText, maxTextW);
    blocks.push({ type: "title", lines: titleLines, lineH: 28 });
    h += titleLines.length * 28 + 8;

    // 3. Artists (Wrapped completely)
    const artistText = c.artists
      .map(a => `${a.roleZh}：${a.zh}`)
      .join("  /  ");
    ctx.font = "600 21px 'Noto Sans SC', Inter, sans-serif";
    const artistLines = wrapText(ctx, artistText, maxTextW);
    blocks.push({ type: "artists", lines: artistLines, lineH: 30 });
    h += artistLines.length * 30 + 12;

    // 4. Complete Repertoire (Every single piece, wrapped completely!)
    c.program.forEach(p => {
      if (p.intermission) {
        blocks.push({ type: "intermission" });
        h += 28;
        return;
      }
      const zhLine = `• ${p.composerZh}：${p.workZh}${p.noteZh ? `（${p.noteZh}）` : ""}`;
      ctx.font = "500 22px 'Noto Sans SC', Inter, sans-serif";
      const zhWrapped = wrapText(ctx, zhLine, maxTextW - 10);

      const enLine = `  ${p.composerEn}: ${p.workEn}`;
      ctx.font = "400 18px Inter, 'Noto Sans SC', sans-serif";
      const enWrapped = wrapText(ctx, enLine, maxTextW - 14);

      blocks.push({ type: "work", zhWrapped, enWrapped });
      h += zhWrapped.length * 30 + enWrapped.length * 24 + 8;
    });

    // 5. Prices & Duration (Small muted footer line)
    const infoLine = `${c.durationZh}  ·  票价 ¥ ${c.prices}`;
    ctx.font = "400 18px 'Noto Sans SC', Inter, sans-serif";
    const infoLines = wrapText(ctx, infoLine, maxTextW);
    blocks.push({ type: "info", lines: infoLines, lineH: 25 });
    h += infoLines.length * 25 + 10;

    return { concert: c, blocks, height: h };
  }

  function drawBackground(ctx, w, h, pal) {
    const grad = ctx.createLinearGradient(0, 0, w * 0.3, h);
    grad.addColorStop(0, pal.bgTop);
    grad.addColorStop(1, pal.bgBottom);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Ambient soft glows spaced cleanly
    const orbs = [
      { x: w * 0.85, y: 180, r: 520, c: pal.glow1 },
      { x: w * 0.15, y: h * 0.5, r: 560, c: pal.glow2 },
      { x: w * 0.80, y: Math.max(h - 260, 400), r: 500, c: pal.glow3 }
    ];
    orbs.forEach(o => {
      const rg = ctx.createRadialGradient(o.x, o.y, 0, o.x, o.y, o.r);
      rg.addColorStop(0, o.c);
      rg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = rg;
      ctx.fillRect(0, 0, w, h);
    });

    // Top spectrum accent bar
    const spec = ctx.createLinearGradient(0, 0, w, 0);
    spec.addColorStop(0, pal.venues.grand);
    spec.addColorStop(0.35, "#F59E0B");
    spec.addColorStop(0.68, pal.venues.chamber);
    spec.addColorStop(1, pal.venues.antuoshan);
    ctx.fillStyle = spec;
    ctx.fillRect(0, 0, w, 10);
  }

  function render({ canvas, preset, style, targetConcerts, filterSummary, data }) {
    const w = 1080;
    const pad = 64;
    const textIndent = 24;
    const maxTextW = w - pad * 2 - textIndent;
    const pal = PALETTES[style] || PALETTES["ivory-editorial"];

    // Measure context
    const mCtx = canvas.getContext("2d");

    let titleZh = "2027 深圳韦尔比耶音乐周";
    let titleEn = "2027 Shenzhen Verbier Festival";
    let subtitle = `2027.02.09 – 02.18 · 共 ${targetConcerts.length} 场演出`;

    if (preset === "wishlist") {
      titleZh = "我的观演清单 · 选定场次";
      titleEn = "My Selected Verbier Festival Programme";
      subtitle = `共 ${targetConcerts.length} 场演出 · 2027.02.09 – 02.18`;
    } else if (filterSummary && filterSummary.zh !== "2027 深圳韦尔比耶音乐周") {
      titleZh = filterSummary.zh;
      titleEn = filterSummary.en;
    }

    // Measure header
    mCtx.font = "700 48px 'Noto Sans SC', Inter, sans-serif";
    const headerTitleLines = wrapText(mCtx, titleZh, w - pad * 2);
    const headerH = 92 + headerTitleLines.length * 60 + 92;

    // Measure all concerts
    const layouts = targetConcerts.map(c => layoutConcert(mCtx, c, maxTextW, data.days, data.venues));
    const gapBetweenConcerts = 36;
    const bodyH = layouts.length > 0
      ? layouts.reduce((sum, l) => sum + l.height + gapBetweenConcerts, 0)
      : 260;
    const footerH = 110;
    const totalH = Math.max(900, headerH + bodyH + footerH);

    // Resize canvas for exact fit (infinite long poster!)
    canvas.width = w;
    canvas.height = totalH;
    const ctx = canvas.getContext("2d");

    drawBackground(ctx, w, totalH, pal);

    // Draw Header
    ctx.fillStyle = pal.venues.grand;
    ctx.font = "700 22px Inter, 'Noto Sans SC', sans-serif";
    ctx.fillText("2027 SHENZHEN VERBIER FESTIVAL · FEB 9–18", pad, 76);

    let y = 136;
    ctx.fillStyle = pal.ink;
    ctx.font = "700 48px 'Noto Sans SC', Inter, sans-serif";
    headerTitleLines.forEach(line => {
      ctx.fillText(line, pad, y);
      y += 60;
    });

    ctx.fillStyle = pal.inkSub;
    ctx.font = "italic 600 28px Georgia, 'Noto Sans SC', serif";
    ctx.fillText(titleEn, pad, y);

    ctx.fillStyle = pal.inkMuted;
    ctx.font = "500 22px Inter, 'Noto Sans SC', sans-serif";
    ctx.fillText(subtitle, pad, y + 36);

    ctx.strokeStyle = pal.hairline;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(pad, y + 60);
    ctx.lineTo(w - pad, y + 60);
    ctx.stroke();

    let curY = headerH;

    if (layouts.length === 0) {
      ctx.fillStyle = pal.inkMuted;
      ctx.font = "600 28px 'Noto Sans SC', Inter, sans-serif";
      ctx.fillText("当前视图暂无场次（可先点击演出右上角 ☆ 收藏场次）", pad, curY + 80);
    } else {
      layouts.forEach((layout, idx) => {
        const vColor = pal.venues[layout.concert.venue] || pal.venues.grand;

        // Left venue accent bar spanning the entire concert height
        ctx.fillStyle = vColor;
        ctx.fillRect(pad, curY + 4, 6, Math.max(layout.height - 14, 40));

        let by = curY + 26;
        layout.blocks.forEach(b => {
          if (b.type === "meta") {
            ctx.fillStyle = vColor;
            ctx.font = "700 28px 'Noto Sans SC', Inter, sans-serif";
            b.lines.forEach(line => {
              ctx.fillText(line, pad + textIndent, by);
              by += b.lineH;
            });
            by += 4;
          } else if (b.type === "title") {
            ctx.fillStyle = pal.inkMuted;
            ctx.font = "500 20px 'Noto Sans SC', Inter, sans-serif";
            b.lines.forEach(line => {
              ctx.fillText(line, pad + textIndent, by);
              by += b.lineH;
            });
            by += 8;
          } else if (b.type === "artists") {
            ctx.fillStyle = pal.ink;
            ctx.font = "600 21px 'Noto Sans SC', Inter, sans-serif";
            b.lines.forEach(line => {
              ctx.fillText(line, pad + textIndent, by);
              by += b.lineH;
            });
            by += 12;
          } else if (b.type === "intermission") {
            ctx.fillStyle = pal.inkMuted;
            ctx.font = "600 17px Inter, 'Noto Sans SC', sans-serif";
            ctx.fillText("———  中场休息 · INTERMISSION  ———", pad + textIndent, by);
            by += 28;
          } else if (b.type === "work") {
            ctx.fillStyle = pal.ink;
            ctx.font = "500 22px 'Noto Sans SC', Inter, sans-serif";
            b.zhWrapped.forEach(line => {
              ctx.fillText(line, pad + textIndent, by);
              by += 30;
            });
            ctx.fillStyle = pal.inkSub;
            ctx.font = "400 18px Inter, 'Noto Sans SC', sans-serif";
            b.enWrapped.forEach(line => {
              ctx.fillText(line, pad + textIndent, by);
              by += 24;
            });
            by += 8;
          } else if (b.type === "info") {
            ctx.fillStyle = pal.inkMuted;
            ctx.font = "400 18px 'Noto Sans SC', Inter, sans-serif";
            b.lines.forEach(line => {
              ctx.fillText(line, pad + textIndent, by);
              by += b.lineH;
            });
            by += 10;
          }
        });

        curY += layout.height + gapBetweenConcerts;

        if (idx < layouts.length - 1) {
          ctx.strokeStyle = pal.hairline;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(pad, curY - gapBetweenConcerts / 2);
          ctx.lineTo(w - pad, curY - gapBetweenConcerts / 2);
          ctx.stroke();
        }
      });
    }

    // Footer
    const fy = totalH - 48;
    ctx.strokeStyle = pal.hairline;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(pad, fy - 34);
    ctx.lineTo(w - pad, fy - 34);
    ctx.stroke();

    const items = [
      { label: "演奏大厅", c: pal.venues.grand },
      { label: "小剧场", c: pal.venues.chamber },
      { label: "安托山7F", c: pal.venues.antuoshan },
      { label: "盲盒加场", c: pal.venues.tbc }
    ];
    let lx = pad;
    ctx.font = "600 20px 'Noto Sans SC', Inter, sans-serif";
    items.forEach(it => {
      ctx.fillStyle = it.c;
      ctx.beginPath();
      ctx.arc(lx + 6, fy - 7, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = pal.inkSub;
      ctx.fillText(it.label, lx + 20, fy);
      lx += ctx.measureText(it.label).width + 44;
    });

    ctx.fillStyle = pal.inkMuted;
    ctx.font = "600 19px Inter, sans-serif";
    const brand = "VERBIER · SHENZHEN 2027";
    ctx.fillText(brand, w - pad - ctx.measureText(brand).width, fy);
  }

  return { render };
})();
