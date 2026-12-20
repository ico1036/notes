
(function() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  // Motion preference tracking (WCAG / Issue #2)
  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let prefersReducedMotion = motionQuery.matches;

  // Track visibility of blueprint canvases to suspend offscreen execution
  let isFig1Visible = false, isFig2Visible = false, isFig3Visible = false;
  let fig1Running = false, fig2Running = false, fig3Running = false;
  const c1 = document.getElementById('canvas-fig1');
  const ctx1 = c1.getContext('2d');
  const trails = [];
  let agentX = 20, agentY = 60, agentAngle = 0.2;

  function renderFig1(time, staticOnly) {
    if (!fig1Running && !prefersReducedMotion && !staticOnly) return;
    const nowTime = time || 1000;
    const cssW = c1.offsetWidth;
    const cssH = c1.offsetHeight;
    c1.width = cssW * dpr;
    c1.height = cssH * dpr;

    ctx1.save();
    ctx1.scale(dpr, dpr);
    ctx1.clearRect(0, 0, cssW, cssH);

    ctx1.strokeStyle = '#202328';
    ctx1.lineWidth = 1;
    for (let x = 0; x < cssW; x += 24) { ctx1.beginPath(); ctx1.moveTo(x, 0); ctx1.lineTo(x, cssH); ctx1.stroke(); }
    for (let y = 0; y < cssH; y += 24) { ctx1.beginPath(); ctx1.moveTo(0, y); ctx1.lineTo(cssW, y); ctx1.stroke(); }

    ctx1.beginPath();
    ctx1.strokeStyle = '#2d2d3d';
    ctx1.setLineDash([3, 3]);
    for (let x = 0; x < cssW; x += 4) {
      const y = cssH * 0.65 + Math.sin(x * 0.035 + nowTime * 0.002) * 12;
      if (x === 0) ctx1.moveTo(x, y); else ctx1.lineTo(x, y);
    }
    ctx1.stroke();
    ctx1.setLineDash([]);

    if (!prefersReducedMotion && !staticOnly) {
      if (trails.length < 70) trails.push({ x: agentX, y: agentY, alpha: 1.0 });
      for (let i = trails.length - 1; i >= 0; i--) {
        const t = trails[i];
        t.alpha *= 0.955;
        if (t.alpha < 0.02) { trails.splice(i, 1); continue; }
        ctx1.beginPath();
        ctx1.arc(t.x, t.y, 2.5 * t.alpha, 0, Math.PI * 2);
        ctx1.fillStyle = `rgba(232, 165, 130, ${t.alpha * 0.75})`;
        ctx1.fill();
      }

      if (trails.length > 2) {
        ctx1.beginPath();
        ctx1.moveTo(trails[0].x, trails[0].y);
        for (let i = 1; i < trails.length; i++) ctx1.lineTo(trails[i].x, trails[i].y);
        ctx1.strokeStyle = 'rgba(230, 240, 255, 0.4)';
        ctx1.lineWidth = 1.3;
        ctx1.stroke();
      }

      agentX += Math.cos(agentAngle) * 1.5;
      agentY += Math.sin(agentAngle) * 1.5;
      if (agentX > cssW + 10) agentX = -10;
      const targetY = cssH * 0.42 + Math.sin(agentX * 0.04 + nowTime * 0.003) * 22;
      agentAngle += (targetY - agentY) * 0.006;
    } else {
      // Static representative path
      ctx1.beginPath();
      ctx1.moveTo(20, cssH * 0.5);
      ctx1.bezierCurveTo(cssW * 0.35, cssH * 0.25, cssW * 0.65, cssH * 0.75, cssW - 20, cssH * 0.45);
      ctx1.strokeStyle = 'rgba(232, 165, 130, 0.5)';
      ctx1.lineWidth = 1.5;
      ctx1.stroke();
      agentX = cssW * 0.6;
      agentY = cssH * 0.55;
      agentAngle = 0.35;
    }

    ctx1.beginPath();
    ctx1.arc(agentX, agentY, 3.2, 0, Math.PI * 2);
    ctx1.fillStyle = '#ffffff';
    ctx1.shadowColor = '#dfac89';
    ctx1.shadowBlur = 8;
    ctx1.fill();
    ctx1.shadowBlur = 0;

    const sLen = 18;
    ctx1.strokeStyle = 'rgba(232, 165, 130, 0.6)';
    ctx1.beginPath();
    ctx1.moveTo(agentX, agentY);
    ctx1.lineTo(agentX + Math.cos(agentAngle - 0.35) * sLen, agentY + Math.sin(agentAngle - 0.35) * sLen);
    ctx1.moveTo(agentX, agentY);
    ctx1.lineTo(agentX + Math.cos(agentAngle + 0.35) * sLen, agentY + Math.sin(agentAngle + 0.35) * sLen);
    ctx1.stroke();

    ctx1.restore();
    if (!prefersReducedMotion && !staticOnly && isFig1Visible) {
      requestAnimationFrame(renderFig1);
    } else {
      fig1Running = false;
    }
  }

  // ------------------------------------------------------------
  // 3. BLUEPRINT 2: JEVWIKI AIR-GAPPED GRAPH (for Decision AI)
  // ------------------------------------------------------------
  const c2 = document.getElementById('canvas-fig2');
  const ctx2 = c2.getContext('2d');
  const graphNodes = [
    { name: "Jevwiki Core", x: 0.5, y: 0.5, r: 8, color: "#dfac89" },
    { name: "Local SLM", x: 0.22, y: 0.35, r: 5, color: "#ffffff" },
    { name: "Ontology", x: 0.78, y: 0.35, r: 5, color: "#ffffff" },
    { name: "Decision Gate", x: 0.8, y: 0.75, r: 5, color: "#a5b4fc" },
    { name: "Fat Skill", x: 0.22, y: 0.75, r: 5, color: "#a5b4fc" },
    { name: "AirGap 0$", x: 0.5, y: 0.82, r: 4, color: "#dfac89" }
  ];

  function renderFig2(time, staticOnly) {
    if (!fig2Running && !prefersReducedMotion && !staticOnly) return;
    const nowTime = time || 1000;
    const cssW = c2.offsetWidth;
    const cssH = c2.offsetHeight;
    c2.width = cssW * dpr;
    c2.height = cssH * dpr;

    ctx2.save();
    ctx2.scale(dpr, dpr);
    ctx2.clearRect(0, 0, cssW, cssH);

    ctx2.strokeStyle = '#202328';
    ctx2.lineWidth = 1;
    for (let x = 0; x < cssW; x += 24) { ctx2.beginPath(); ctx2.moveTo(x, 0); ctx2.lineTo(x, cssH); ctx2.stroke(); }
    for (let y = 0; y < cssH; y += 24) { ctx2.beginPath(); ctx2.moveTo(0, y); ctx2.lineTo(cssW, y); ctx2.stroke(); }

    ctx2.beginPath();
    ctx2.arc(cssW * 0.5, cssH * 0.52, cssH * 0.44, 0, Math.PI * 2);
    ctx2.strokeStyle = 'rgba(232, 165, 130, 0.25)';
    ctx2.setLineDash([4, 4]);
    ctx2.stroke();
    ctx2.setLineDash([]);

    const hub = { x: cssW * graphNodes[0].x, y: cssH * graphNodes[0].y };
    for (let i = 1; i < graphNodes.length; i++) {
      const target = { x: cssW * graphNodes[i].x, y: cssH * graphNodes[i].y };
      ctx2.beginPath();
      ctx2.moveTo(hub.x, hub.y);
      ctx2.lineTo(target.x, target.y);
      ctx2.strokeStyle = 'rgba(180, 210, 255, 0.3)';
      ctx2.lineWidth = 1.1;
      ctx2.stroke();

      const prog = (!prefersReducedMotion && !staticOnly) ? ((nowTime * 0.0012 + i * 0.25) % 1.0) : 0.5;
      const px = hub.x + (target.x - hub.x) * prog;
      const py = hub.y + (target.y - hub.y) * prog;
      ctx2.beginPath();
      ctx2.arc(px, py, 2.2, 0, Math.PI * 2);
      ctx2.fillStyle = '#ffffff';
      ctx2.shadowColor = '#dfac89';
      ctx2.shadowBlur = 8;
      ctx2.fill();
      ctx2.shadowBlur = 0;
    }

    for (let i = 0; i < graphNodes.length; i++) {
      const gn = graphNodes[i];
      const nx = cssW * gn.x;
      const ny = cssH * gn.y;
      ctx2.beginPath();
      ctx2.arc(nx, ny, gn.r, 0, Math.PI * 2);
      ctx2.fillStyle = gn.color;
      ctx2.fill();
      ctx2.font = '9.5px monospace';
      ctx2.fillStyle = '#cbd5e1'; /* high contrast 9.5px */
      ctx2.textAlign = 'center';
      ctx2.fillText(gn.name, nx, ny + gn.r + 11);
    }

    ctx2.restore();
    if (!prefersReducedMotion && !staticOnly && isFig2Visible) {
      requestAnimationFrame(renderFig2);
    } else {
      fig2Running = false;
    }
  }

  // ------------------------------------------------------------
  // 4. BLUEPRINT 3: QUANT SELF-IMPROVING ENGINE (for Quant)
  // ------------------------------------------------------------
  const c3 = document.getElementById('canvas-fig3');
  const ctx3 = c3.getContext('2d');

  function renderFig3(time, staticOnly) {
    if (!fig3Running && !prefersReducedMotion && !staticOnly) return;
    const nowTime = time || 1000;
    const cssW = c3.offsetWidth;
    const cssH = c3.offsetHeight;
    c3.width = cssW * dpr;
    c3.height = cssH * dpr;

    ctx3.save();
    ctx3.scale(dpr, dpr);
    ctx3.clearRect(0, 0, cssW, cssH);

    ctx3.strokeStyle = '#202328';
    ctx3.lineWidth = 1;
    for (let x = 0; x < cssW; x += 24) { ctx3.beginPath(); ctx3.moveTo(x, 0); ctx3.lineTo(x, cssH); ctx3.stroke(); }
    for (let y = 0; y < cssH; y += 24) { ctx3.beginPath(); ctx3.moveTo(0, y); ctx3.lineTo(cssW, y); ctx3.stroke(); }

    const startX = cssW * 0.12;
    const midX = cssW * 0.5;
    const endX = cssW * 0.88;
    const gateY = cssH * 0.45;

    ctx3.strokeStyle = '#323242';
    ctx3.strokeRect(startX - 22, gateY - 14, 44, 28);
    ctx3.font = '9px monospace';
    ctx3.fillStyle = '#f8fafc';
    ctx3.textAlign = 'center';
    ctx3.fillText("Alpha Hyp", startX, gateY + 3);

    ctx3.strokeStyle = '#dfac89';
    ctx3.strokeRect(midX - 28, gateY - 14, 56, 28);
    ctx3.fillStyle = '#dfac89';
    ctx3.fillText("Meta-Gate", midX, gateY + 3);

    ctx3.strokeStyle = '#f1f5f9';
    ctx3.strokeRect(endX - 24, gateY - 14, 48, 28);
    ctx3.fillStyle = '#ffffff';
    ctx3.fillText("Live Fund", endX, gateY + 3);

    ctx3.strokeStyle = '#6e6e78';
    ctx3.beginPath();
    ctx3.moveTo(startX + 22, gateY); ctx3.lineTo(midX - 28, gateY);
    ctx3.moveTo(midX + 28, gateY); ctx3.lineTo(endX - 24, gateY);
    ctx3.stroke();

    ctx3.beginPath();
    ctx3.setLineDash([3, 3]);
    ctx3.strokeStyle = 'rgba(232, 165, 130, 0.45)';
    ctx3.moveTo(endX, gateY + 14);
    ctx3.lineTo(endX, cssH * 0.82);
    ctx3.lineTo(startX, cssH * 0.82);
    ctx3.lineTo(startX, gateY + 14);
    ctx3.stroke();
    ctx3.setLineDash([]);

    const feedbackProgress = (!prefersReducedMotion && !staticOnly) ? ((nowTime * 0.0009) % 1.0) : 0.5;
    let fx, fy;
    if (feedbackProgress < 0.3) {
      fx = endX;
      fy = (gateY + 14) + (cssH * 0.82 - (gateY + 14)) * (feedbackProgress / 0.3);
    } else if (feedbackProgress < 0.8) {
      fx = endX - (endX - startX) * ((feedbackProgress - 0.3) / 0.5);
      fy = cssH * 0.82;
    } else {
      fx = startX;
      fy = (cssH * 0.82) - ((cssH * 0.82) - (gateY + 14)) * ((feedbackProgress - 0.8) / 0.2);
    }
    ctx3.beginPath();
    ctx3.arc(fx, fy, 2.5, 0, Math.PI * 2);
    ctx3.fillStyle = '#dfac89';
    ctx3.shadowColor = '#dfac89';
    ctx3.shadowBlur = 8;
    ctx3.fill();
    ctx3.shadowBlur = 0;

    ctx3.font = '8.5px monospace';
    ctx3.fillStyle = '#cbd5e1'; /* high contrast & readable font size */
    ctx3.fillText("Recursive Feedback Loop: Sharpe Re-Calibration", cssW * 0.5, cssH * 0.94);

    ctx3.restore();
    if (!prefersReducedMotion && !staticOnly && isFig3Visible) {
      requestAnimationFrame(renderFig3);
    } else {
      fig3Running = false;
    }
  }

  // ------------------------------------------------------------
  // 5. OBSERVER & ACCESSIBILITY ORCHESTRATION
  // ------------------------------------------------------------
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.target === c1) {
          isFig1Visible = entry.isIntersecting;
          if (isFig1Visible && !fig1Running && !prefersReducedMotion) {
            fig1Running = true;
            requestAnimationFrame(renderFig1);
          } else if (!isFig1Visible) {
            fig1Running = false;
          }
        } else if (entry.target === c2) {
          isFig2Visible = entry.isIntersecting;
          if (isFig2Visible && !fig2Running && !prefersReducedMotion) {
            fig2Running = true;
            requestAnimationFrame(renderFig2);
          } else if (!isFig2Visible) {
            fig2Running = false;
          }
        } else if (entry.target === c3) {
          isFig3Visible = entry.isIntersecting;
          if (isFig3Visible && !fig3Running && !prefersReducedMotion) {
            fig3Running = true;
            requestAnimationFrame(renderFig3);
          } else if (!isFig3Visible) {
            fig3Running = false;
          }
        }
      });
    }, { rootMargin: '80px' });
    if (c1) observer.observe(c1);
    if (c2) observer.observe(c2);
    if (c3) observer.observe(c3);
  } else {
    isFig1Visible = true; isFig2Visible = true; isFig3Visible = true;
  }

  function handleMotionChange(e) {
    prefersReducedMotion = e.matches;
    if (prefersReducedMotion) {
      fig1Running = false;
      fig2Running = false;
      fig3Running = false;
      renderFig1(0, true);
      renderFig2(0, true);
      renderFig3(0, true);
    } else {

      if (isFig1Visible && !fig1Running) {
        fig1Running = true;
        requestAnimationFrame(renderFig1);
      }
      if (isFig2Visible && !fig2Running) {
        fig2Running = true;
        requestAnimationFrame(renderFig2);
      }
      if (isFig3Visible && !fig3Running) {
        fig3Running = true;
        requestAnimationFrame(renderFig3);
      }
    }
  }

  if (motionQuery.addEventListener) {
    motionQuery.addEventListener('change', handleMotionChange);
  } else if (motionQuery.addListener) {
    motionQuery.addListener(handleMotionChange);
  }

  // Initial Boot
  if (prefersReducedMotion) {
    renderFig1(0, true);
    renderFig2(0, true);
    renderFig3(0, true);
  } else {
    if (isFig1Visible) { fig1Running = true; requestAnimationFrame(renderFig1); }
    if (isFig2Visible) { fig2Running = true; requestAnimationFrame(renderFig2); }
    if (isFig3Visible) { fig3Running = true; requestAnimationFrame(renderFig3); }
  }
})();