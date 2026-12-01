// SubDropRSS - Extract YouTube Channel ID & Filtered RSS Feeds
(async () => {
  const html = await (await fetch(location.href)).text();

  // Extract 24-character Channel ID (works on channel pages & video watch pages)
  const idMatch = html.match(/"(?:externalId|channelId)":"(UC[\w-]{22})"/);
  if (!idMatch) {
    alert("Channel ID not found. Make sure you are on a channel or video page.");
    return;
  }

  // Extract Channel Name
  const nameMatch =
    html.match(/"channelMetadataRenderer":\{"title":"([^"]+)"/) ||
    html.match(/"ownerChannelName":"([^"]+)"/) ||
    html.match(/"author":"([^"]+)"/) ||
    html.match(/<meta property="og:title" content="([^"]+)"/);

  const channelName = nameMatch
    ? nameMatch[1].replace(/\\u0026/g, "&")
    : "Unknown Channel";
  const channelId = idMatch[1];
  const baseId = channelId.slice(2);  
  const feedBase = "https://" + "www.youtube.com" + "/feeds/videos.xml?";  

  const sections = [
    [
      "Channel",
      [
        ["Channel Name", channelName],
        ["Channel ID", channelId],
      ],
    ],
    [
      "RSS Feeds",
      [
        ["All Content (UC)", `${feedBase}channel_id=${channelId}`],
        ["Long-Form Videos (UULF)", `${feedBase}playlist_id=UULF${baseId}`],
        ["Shorts Only (UUSH)", `${feedBase}playlist_id=UUSH${baseId}`],
      ],
    ],
  ];

  // Remove any existing popup
  document.getElementById("yt-rss-box")?.remove();

  // Build container (Trusted Types & CSP safe)
  const box = document.createElement("div");
  box.id = "yt-rss-box";
  Object.assign(box.style, {
    position: "fixed",
    top: "20px",
    right: "20px",
    zIndex: "99999",
    background: "#181818",
    color: "#fff",
    padding: "16px",
    borderRadius: "12px",
    border: "1px solid #333",
    boxShadow: "0 8px 24px rgba(0,0,0,0.6)",
    fontFamily: "system-ui, sans-serif",
    width: "450px",
    fontSize: "13px",
  });

  // Cleanup handler for Close button & Escape key
  const cleanup = () => {
    box.remove();
    document.removeEventListener("keydown", onKey);
  };
  const onKey = (e) => {
    if (e.key === "Escape") cleanup();
  };
  document.addEventListener("keydown", onKey);

  // Header
  const hdr = document.createElement("div");
  Object.assign(hdr.style, {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "12px",
  });

  const title = document.createElement("strong");
  title.textContent = "SubDropRSS";
  title.style.fontSize = "15px";

  const close = document.createElement("button");
  close.textContent = "×";
  Object.assign(close.style, {
    background: "none",
    border: "none",
    color: "#aaa",
    fontSize: "20px",
    cursor: "pointer",
  });
  close.onclick = cleanup;

  hdr.append(title, close);
  box.append(hdr);

  // Render Sections & Copy Rows
  sections.forEach(([secTitle, items], idx) => {
    const secHdr = document.createElement("div");
    secHdr.textContent = secTitle;
    Object.assign(secHdr.style, {
      fontSize: "12px",
      fontWeight: "700",
      color: "#3ea6ff",
      textTransform: "uppercase",
      letterSpacing: "0.5px",
      marginTop: idx ? "14px" : "4px",
      marginBottom: "8px",
      paddingBottom: "4px",
      borderBottom: "1px solid #2e2e2e",
    });
    box.append(secHdr);

    items.forEach(([label, val]) => {
      const wrap = document.createElement("div");
      wrap.style.marginBottom = "10px";

      const l = document.createElement("div");
      l.textContent = label;
      Object.assign(l.style, {
        color: "#aaa",
        fontSize: "11px",
        marginBottom: "4px",
      });

      const row = document.createElement("div");
      Object.assign(row.style, {
        display: "flex",
        gap: "6px",
      });

      const inp = document.createElement("input");
      inp.readOnly = true;
      inp.value = val;
      Object.assign(inp.style, {
        flex: "1",
        background: "#262626",
        color: "#fff",
        border: "1px solid #444",
        borderRadius: "6px",
        padding: "6px 8px",
        fontSize: "12px",
      });

      const btn = document.createElement("button");
      btn.textContent = "Copy";
      Object.assign(btn.style, {
        background: "#3ea6ff",
        color: "#000",
        border: "none",
        borderRadius: "6px",
        padding: "6px 12px",
        fontWeight: "600",
        cursor: "pointer",
      });
      btn.onclick = () => {
        navigator.clipboard.writeText(val);
        btn.textContent = "Copied!";
        setTimeout(() => (btn.textContent = "Copy"), 1500);
      };

      row.append(inp, btn);
      wrap.append(l, row);
      box.append(wrap);
    });
  });

  document.body.append(box);
})();
