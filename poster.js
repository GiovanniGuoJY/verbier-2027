// High-Resolution Canvas Poster Renderer for Social Sharing (Xiaohongshu / WeChat / IG)

window.PosterStudio = (() => {
  const PALETTES = {
    "aurora-dark": {
      bgTop: "#090B12",
      bgBottom: "#14182B",
      glow1: "rgba(255, 107, 74, 0.28)",
      glow2: "rgba(124, 58, 237, 0.28)",
      glow3: "rgba(45, 212, 191, 0.22)",
      ink: "#F6F7FB",
      inkSub: "#B5BDD0",
      inkMuted: "#7E879E",
      hairline: "rgba(255, 255, 255, 0.14)",
      pillBg: "rgba(255, 255, 255, 0.08)",
      venues: {
        grand: "#FF6B4A",
        chamber: "#2DD4BF",
        antuoshan: "#748FFC",
        tbc: "#F472B6"
      }
    },
    "ivory-editorial": {
      bgTop: "#FAF6EE",
      bgBottom: "#F1EAE0",
      glow1: "rgba(224, 72, 43, 0.14)",
      glow2: "rgba(54, 85, 214, 0.12)",
      glow3: "rgba(13, 148, 136, 0.12)",
      ink: "#14161F",
      inkSub: "#454B5C",
      inkMuted: "#7A8091",
      hairline: "rgba(20, 22, 31, 0.14)",
      pillBg: "rgba(20, 22, 31, 0.06)",
      venues: {
        grand: "#E0482B",
        chamber: "#0D9488",
        antuoshan: "#3655D6",
        tbc: "#D63384"
      }
    },
    "sunset-vibrant": {
      bgTop: "#1F1135",
      bgBottom: "#4A154B",
      glow1: "rgba(255, 119, 68, 0.40)",
      glow2: "rgba(236, 72, 153, 0.34)",
      glow3: "rgba(56, 189, 248, 0.26)",
      ink: "#FFFFFF",
      inkSub: "#F1DDF8",
      inkMuted: "#C9A9D8",
      hairline: "rgba(255, 255, 255, 0.18)",
      pillBg: "rgba(255, 255, 255, 0.11)",
      venues: {
        grand: "#FF7E5F",
        chamber: "#38BDF8",
        antuoshan: "#A78BFA",
        tbc: "#F472B6"
      }
    }
  };

  function getDimensions(ratio) {
    if (ratio === "9:16") return { w: 1080, h: 1920 };
    if (ratio === "1:1") return { w: 1080, h: 1080 };
    return { w: 1080, h: 1440 }; // 3:4 default
  }

  function wrapText(ctx, text, maxWidth) {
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

  function drawBackground(ctx, w, h, pal) {
    const grad = ctx.createLinearGradient(0, 0, w * 0.4, h);
    grad.addColorStop(0, pal.bgTop);
    grad.addColorStop(1, pal.bgBottom);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Soft ambient acoustic orbs
    const orbs = [
      { x: w * 0.86, y: h * 0.12, r: w * 0.52, c: pal.glow1 },
      { x: w * 0.15, y: h * 0.45, r: w * 0.48, c: pal.glow2 },
      { x: w * 0.78, y: h * 0.86, r: w * 0.45, c: pal.glow3 }
    ];
    orbs.forEach(o => {
      const rg = ctx.createRadialGradient(o.x, o.y, 0, o.x, o.y, o.r);
      rg.addColorStop(0, o.c);
      rg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = rg;
      ctx.fillRect(0, 0, w, h);
    });

    // Subtle musical staff lines at top right
    ctx.strokeStyle = pal.hairline;
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 5; i++) {
      const y = 78 + i * 11;
      ctx.beginPath();
      ctx.moveTo(w * 0.62, y);
      ctx.lineTo(w - 56, y);
      ctx.stroke();
    }

    // Top spectrum accent bar
    const spec = ctx.createLinearGradient(0, 0, w, 0);
    spec.addColorStop(0, pal.venues.grand);
    spec.addColorStop(0.35, "#F59E0B");
    spec.addColorStop(0.68, pal.venues.chamber);
    spec.addColorStop(1, pal.venues.antuoshan);
    ctx.fillStyle = spec;
    ctx.fillRect(0, 0, w, 10);
  }

  function drawHeader(ctx, w, pal, titleZh, titleEn, subtitle) {
    const pad = 64;
    ctx.fillStyle = pal.venues.grand;
    ctx.font = "700 22px Inter, 'Noto Sans SC', sans-serif";
    ctx.fillText("2027 SHENZHEN VERBIER FESTIVAL · FEB 9–18", pad, 82);

    ctx.fillStyle = pal.ink;
    ctx.font = "700 54px 'Noto Sans SC', Inter, sans-serif";
    const lines = wrapText(ctx, titleZh, w - pad * 2);
    let y = 148;
    lines.slice(0, 2).forEach(line => {
      ctx.fillText(line, pad, y);
      y += 66;
    });

    ctx.fillStyle = pal.inkSub;
    ctx.font = "italic 600 30px 'Cormorant Garamond', Georgia, serif";
    ctx.fillText(titleEn, pad, y + 2);

    ctx.fillStyle = pal.inkMuted;
    ctx.font = "500 23px Inter, 'Noto Sans SC', sans-serif";
    ctx.fillText(subtitle, pad, y + 40);

    // Divider
    ctx.strokeStyle = pal.hairline;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(pad, y + 66);
    ctx.lineTo(w - pad, y + 66);
    ctx.stroke();

    return y + 96;
  }

  function drawFooter(ctx, w, h, pal) {
    const pad = 64;
    const fy = h - 54;
    ctx.strokeStyle = pal.hairline;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(pad, fy - 34);
    ctx.lineTo(w - pad, fy - 34);
    ctx.stroke();

    // Venue legend dots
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
    const bw = ctx.measureText(brand).width;
    ctx.fillText(brand, w - pad - bw, fy);
  }

  function renderOverviewGrid(ctx, w, h, pal, startY, concerts, days, venues) {
    const pad = 64;
    const footerTop = h - 105;
    const availH = footerTop - startY;
    const cols = 2;
    const rows = 5;
    const colGap = 32;
    const rowGap = 18;
    const colW = (w - pad * 2 - colGap) / cols;
    const rowH = (availH - rowGap * (rows - 1)) / rows;

    days.forEach((day, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = pad + col * (colW + colGap);
      const y = startY + row * (rowH + rowGap);

      // Day header
      ctx.fillStyle = pal.ink;
      ctx.font = "700 25px Inter, 'Noto Sans SC', sans-serif";
      ctx.fillText(`${day.label} ${day.weekdayZh}`, x, y + 24);

      ctx.fillStyle = pal.venues.grand;
      ctx.font = "600 18px 'Noto Sans SC', sans-serif";
      ctx.fillText(day.lunar, x + 132, y + 24);

      // Hairline under day
      ctx.strokeStyle = pal.hairline;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(x, y + 34);
      ctx.lineTo(x + colW, y + 34);
      ctx.stroke();

      const dayConcerts = concerts.filter(c => c.date === day.date);
      let cy = y + 58;
      const lineStep = Math.min(44, (rowH - 40) / Math.max(dayConcerts.length, 1));

      dayConcerts.forEach(c => {
        const vColor = pal.venues[c.venue] || pal.venues.grand;
        ctx.fillStyle = vColor;
        ctx.fillRect(x, cy - 15, 5, 22);

        ctx.fillStyle = pal.inkSub;
        ctx.font = "700 19px Inter, sans-serif";
        ctx.fillText(c.time, x + 14, cy + 2);

        ctx.fillStyle = pal.ink;
        ctx.font = "600 19px 'Noto Sans SC', Inter, sans-serif";
        const shortTitle = c.titleZh.length > 15 ? c.titleZh.slice(0, 14) + "…" : c.titleZh;
        ctx.fillText(shortTitle, x + 78, cy + 2);

        cy += lineStep;
      });
    });
  }

  function renderListPoster(ctx, w, h, pal, startY, concerts, days, venues) {
    const pad = 64;
    const footerTop = h - 105;
    const maxItems = h >= 1800 ? 12 : h >= 1350 ? 9 : 6;
    const list = concerts.slice(0, maxItems);
    const availH = footerTop - startY;
    const itemH = availH / Math.max(list.length, 1);

    list.forEach((c, idx) => {
      const y = startY + idx * itemH;
      const day = days.find(d => d.date === c.date);
      const venue = venues[c.venue];
      const vColor = pal.venues[c.venue] || pal.venues.grand;

      // Left color bar
      ctx.fillStyle = vColor;
      ctx.fillRect(pad, y + 4, 6, Math.max(itemH - 22, 46));

      // Date + Time + Venue
      ctx.fillStyle = vColor;
      ctx.font = "700 22px Inter, 'Noto Sans SC', sans-serif";
      const meta = `${day ? day.label + " " + day.weekdayZh : c.date} · ${c.time} · ${venue ? venue.shortZh : ""}`;
      ctx.fillText(meta, pad + 20, y + 24);

      // Bilingual Title
      ctx.fillStyle = pal.ink;
      ctx.font = "700 28px 'Noto Sans SC', Inter, sans-serif";
      const titleText = c.titleZh.length > 26 ? c.titleZh.slice(0, 25) + "…" : c.titleZh;
      ctx.fillText(titleText, pad + 20, y + 58);

      // Key Artists
      const artistStr = c.artists
        .filter(a => a.roleEn !== "Orchestra")
        .slice(0, 4)
        .map(a => `${a.zh} ${a.en}`)
        .join(" / ");
      ctx.fillStyle = pal.inkSub;
      ctx.font = "500 20px 'Noto Sans SC', Inter, sans-serif";
      const artistLines = wrapText(ctx, artistStr, w - pad * 2 - 24);
      ctx.fillText(artistLines[0] || "", pad + 20, y + 88);

      // Subtle hairline
      if (idx < list.length - 1) {
        ctx.strokeStyle = pal.hairline;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(pad + 20, y + itemH - 8);
        ctx.lineTo(w - pad, y + itemH - 8);
        ctx.stroke();
      }
    });

    if (concerts.length > maxItems) {
      ctx.fillStyle = pal.inkMuted;
      ctx.font = "600 20px 'Noto Sans SC', Inter, sans-serif";
      ctx.fillText(`+ 另有 ${concerts.length - maxItems} 场演出，详见网页完整版`, pad, footerTop - 12);
    }
  }

  function render({ canvas, preset, style, ratio, filteredConcerts, filterSummary, data }) {
    const { w, h } = getDimensions(ratio);
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    const pal = PALETTES[style] || PALETTES["aurora-dark"];

    drawBackground(ctx, w, h, pal);

    let titleZh = "2027 深圳韦尔比耶音乐周";
    let titleEn = "2027 Shenzhen Verbier Festival";
    let subtitle = "2027.02.09 – 02.18 · 深圳音乐厅 & 安托山公共文化中心";
    let targetConcerts = data.concerts;

    if (preset === "current") {
      targetConcerts = filteredConcerts;
      titleZh = filterSummary.zh || "精选演出日程";
      titleEn = filterSummary.en || "Curated Festival Schedule";
      subtitle = `共 ${targetConcerts.length} 场演出 · 2027.02.09 – 02.18`;
    } else if (preset === "overview") {
      titleZh = "十日全日程 · 时空全景图";
      titleEn = "10-Day Complete Festival Panorama";
      subtitle = "28场巅峰音乐会 · 正月初四至十三";
    } else if (preset === "piano") {
      targetConcerts = data.concerts.filter(c => c.tags.includes("钢琴"));
      titleZh = "钢琴大师巡礼";
      titleEn = "Piano Masters & Concertos";
      subtitle = `王羽佳 / 卢甘斯基 / 巴巴扬 / 德巴格等 · 共 ${targetConcerts.length} 场`;
    } else if (preset === "evening") {
      targetConcerts = data.concerts.filter(c => c.period === "evening");
      titleZh = "晚间黄金音乐会";
      titleEn = "Evening Gala & Symphonic Nights";
      subtitle = `19:30 / 20:00 深圳音乐厅演奏大厅 · 共 ${targetConcerts.length} 场`;
    } else if (preset === "intimate") {
      targetConcerts = data.concerts.filter(c => c.venue !== "grand");
      titleZh = "独奏与秘境专场";
      titleEn = "Intimate Recitals & Special Venues";
      subtitle = `小剧场 / 安托山7F / 情人节午夜场 · 共 ${targetConcerts.length} 场`;
    }

    const startY = drawHeader(ctx, w, pal, titleZh, titleEn, subtitle);

    if (preset === "overview") {
      renderOverviewGrid(ctx, w, h, pal, startY, data.concerts, data.days, data.venues);
    } else {
      renderListPoster(ctx, w, h, pal, startY, targetConcerts, data.days, data.venues);
    }

    drawFooter(ctx, w, h, pal);
  }

  return { render };
})();
