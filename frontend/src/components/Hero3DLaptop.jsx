import React, { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';
import { RotateCcw, Sparkles } from 'lucide-react';

// Canvas roundRect polyfill for maximum cross-browser fidelity
if (typeof CanvasRenderingContext2D !== 'undefined' && !CanvasRenderingContext2D.prototype.roundRect) {
  CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h, radii) {
    if (!radii) radii = 0;
    if (typeof radii === 'number') radii = [radii, radii, radii, radii];
    const r = radii[0] || 0;
    this.moveTo(x + r, y);
    this.arcTo(x + w, y, x + w, y + h, r);
    this.arcTo(x + w, y + h, x, y + h, r);
    this.arcTo(x, y + h, x, y, r);
    this.arcTo(x, y, x + w, y, r);
    this.closePath();
    return this;
  };
}

/**
 * Creates a smooth rounded box geometry with beveled chamfers
 * for authentic Apple MacBook Pro-style unibody aluminum aesthetics.
 */
function createRoundedChassisGeometry(width, length, thickness, radius, bevel = 0.018) {
  const shape = new THREE.Shape();
  const hw = width / 2;
  const hl = length / 2;
  const r = Math.min(radius, hw, hl);

  shape.moveTo(-hw + r, -hl);
  shape.lineTo(hw - r, -hl);
  shape.quadraticCurveTo(hw, -hl, hw, -hl + r);
  shape.lineTo(hw, hl - r);
  shape.quadraticCurveTo(hw, hl, hw - r, hl);
  shape.lineTo(-hw + r, hl);
  shape.quadraticCurveTo(-hw, hl, -hw, hl - r);
  shape.lineTo(-hw, -hl + r);
  shape.quadraticCurveTo(-hw, -hl, -hw + r, -hl);

  const extrudeSettings = {
    depth: thickness,
    bevelEnabled: true,
    bevelSegments: 4,
    steps: 1,
    bevelSize: bevel,
    bevelThickness: bevel
  };

  const geo = new THREE.ExtrudeGeometry(shape, extrudeSettings);
  geo.center();
  return geo;
}

/**
 * Draws the "GIDEON.DEV – PERSONAL DEVELOPER WORKSPACE" inside the 3D laptop screen.
 * Features an authentic VS Code-inspired IDE with animated syntax-highlighted code typing,
 * file explorer, live portfolio preview card with animated analytics chart,
 * tech stack matrix, and interactive live terminal commands.
 */
function drawDeveloperWorkspace(canvas, profile, hero, about, time = 0) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const W = canvas.width;
  const H = canvas.height;

  // -------------------------------------------------------------
  // 1. BASE CANVAS: Deep Charcoal & Violet Aesthetics (#0F0F14 & #181524)
  // -------------------------------------------------------------
  const bgGrad = ctx.createLinearGradient(0, 0, W, H);
  bgGrad.addColorStop(0, '#0D0E15');
  bgGrad.addColorStop(0.5, '#12111D');
  bgGrad.addColorStop(1, '#1A162B');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  // Subtle ambient radial glow orbs (Electric Violet & Lavender)
  const glow1 = ctx.createRadialGradient(W * 0.25, H * 0.35, 20, W * 0.25, H * 0.35, 900);
  glow1.addColorStop(0, 'rgba(139, 92, 246, 0.16)');
  glow1.addColorStop(1, 'rgba(139, 92, 246, 0)');
  ctx.fillStyle = glow1;
  ctx.fillRect(0, 0, W, H);

  const glow2 = ctx.createRadialGradient(W * 0.85, H * 0.75, 20, W * 0.85, H * 0.75, 800);
  glow2.addColorStop(0, 'rgba(101, 0, 245, 0.18)');
  glow2.addColorStop(1, 'rgba(101, 0, 245, 0)');
  ctx.fillStyle = glow2;
  ctx.fillRect(0, 0, W, H);

  // Subtle background dot matrix
  ctx.fillStyle = 'rgba(167, 139, 250, 0.06)';
  for (let gx = 36; gx < W; gx += 40) {
    for (let gy = 100; gy < H; gy += 40) {
      ctx.fillRect(gx, gy, 1.8, 1.8);
    }
  }

  // -------------------------------------------------------------
  // 2. TOP NAVIGATION BAR (y = 0 to 86)
  // -------------------------------------------------------------
  ctx.fillStyle = '#0B0B10';
  ctx.fillRect(0, 0, W, 86);
  ctx.fillStyle = '#2D2244';
  ctx.fillRect(0, 84, W, 2);

  // macOS Traffic Light Controls
  ctx.fillStyle = '#FF5F56';
  ctx.beginPath();
  ctx.arc(46, 42, 11, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#FFBD2E';
  ctx.beginPath();
  ctx.arc(78, 42, 11, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#27C93F';
  ctx.beginPath();
  ctx.arc(110, 42, 11, 0, Math.PI * 2);
  ctx.fill();

  // Gideon Raj Logo Monogram
  ctx.fillStyle = '#6500F5';
  ctx.beginPath();
  ctx.roundRect(148, 22, 38, 38, 10);
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 22px "Space Grotesk", sans-serif';
  ctx.fillText('G', 159, 49);

  // Brand Name & Workspace Title
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 24px "Space Grotesk", sans-serif';
  ctx.fillText('gideon.dev', 198, 48);

  ctx.fillStyle = '#A78BFA';
  ctx.font = '16px "JetBrains Mono", monospace';
  ctx.fillText('// personal workspace', 338, 47);

  // Navigation Tabs (Workspace, Projects, Tech Stack, Terminal)
  const tabs = [
    { name: 'Workspace', icon: '💻', active: true },
    { name: 'Projects', icon: '🚀', active: false },
    { name: 'Tech Stack', icon: '⚡', active: false },
    { name: 'Terminal', icon: '⌨️', active: false }
  ];

  let tabX = 700;
  tabs.forEach((t) => {
    ctx.font = 'bold 18px "Space Grotesk", sans-serif';
    const textW = ctx.measureText(`${t.icon} ${t.name}`).width;
    if (t.active) {
      ctx.fillStyle = 'rgba(101, 0, 245, 0.25)';
      ctx.strokeStyle = '#8B5CF6';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(tabX - 16, 20, textW + 32, 44, 22);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#FFFFFF';
      ctx.fillText(`${t.icon} ${t.name}`, tabX, 48);
    } else {
      ctx.fillStyle = '#A1A1AA';
      ctx.fillText(`${t.icon} ${t.name}`, tabX, 48);
    }
    tabX += textW + 50;
  });

  // Top Right Runtime Indicators
  const rightX = 2020;
  // Live Status Badge
  const pulseAlpha = 0.5 + 0.5 * Math.sin(time * 4);
  ctx.fillStyle = `rgba(52, 211, 153, ${0.15 + 0.10 * pulseAlpha})`;
  ctx.strokeStyle = '#34D399';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(rightX, 20, 185, 44, 22);
  ctx.fill();
  ctx.stroke();

  // Emerald pulsing dot
  ctx.fillStyle = '#34D399';
  ctx.beginPath();
  ctx.arc(rightX + 24, 42, 6, 0, Math.PI * 2);
  ctx.fill();

  ctx.font = 'bold 16px "JetBrains Mono", monospace';
  ctx.fillText('RUNTIME: READY', rightX + 38, 48);

  // HMR Latency Pill
  ctx.fillStyle = '#181524';
  ctx.strokeStyle = '#382B56';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.roundRect(rightX + 200, 20, 150, 44, 22);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#A78BFA';
  ctx.font = 'bold 15px "JetBrains Mono", monospace';
  ctx.fillText('⚡ HMR 12ms', rightX + 222, 48);

  // Active Git Branch
  ctx.fillStyle = '#D4D4D8';
  ctx.font = '15px "JetBrains Mono", monospace';
  ctx.fillText('⎇ main', rightX + 375, 48);

  // -------------------------------------------------------------
  // 3. MAIN WORKSPACE (y = 100 to y = 1170)
  // Split into:
  // - LEFT PANEL: Code Editor with File Explorer (x = 24 to 1500)
  // - RIGHT PANEL: Live Project Preview & Core Tech Stack (x = 1524 to 2536)
  // -------------------------------------------------------------

  // --- Active Tab Switching Animation (Cycle every 10 seconds) ---
  const activeLangIndex = Math.floor(time / 10) % 3; // 0 = React, 1 = PHP Laravel, 2 = Flutter/Dart
  const cycleTime = time % 10; // 0 to 10s

  // --- LEFT PANEL: VS CODE-INSPIRED CODE EDITOR ---
  const editorLeft = 24;
  const editorTop = 100;
  const editorWidth = 1480;
  const editorHeight = 1060;

  // Outer container
  ctx.fillStyle = '#0F0F16';
  ctx.strokeStyle = '#32254C';
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.roundRect(editorLeft, editorTop, editorWidth, editorHeight, 20);
  ctx.fill();
  ctx.stroke();

  // Leftmost Activity Bar (w = 60)
  const actBarW = 60;
  ctx.fillStyle = '#0A0A0F';
  ctx.beginPath();
  ctx.roundRect(editorLeft, editorTop, actBarW, editorHeight, [20, 0, 0, 20]);
  ctx.fill();

  // Mini Activity Bar Icons
  const actIcons = ['📁', '🔍', '⎇', '🐞', '🧩'];
  actIcons.forEach((icon, idx) => {
    const iy = editorTop + 35 + idx * 56;
    if (idx === 0) {
      // Active line
      ctx.fillStyle = '#8B5CF6';
      ctx.fillRect(editorLeft, iy - 16, 4, 32);
      ctx.fillStyle = '#FFFFFF';
    } else {
      ctx.fillStyle = '#71717A';
    }
    ctx.font = '20px monospace';
    ctx.fillText(icon, editorLeft + 18, iy + 6);
  });

  // File Explorer Sidebar (w = 260)
  const sideLeft = editorLeft + actBarW;
  const sideW = 260;
  ctx.fillStyle = '#12111A';
  ctx.fillRect(sideLeft, editorTop, sideW, editorHeight);
  ctx.fillStyle = '#2D2244';
  ctx.fillRect(sideLeft + sideW - 1, editorTop, 1, editorHeight);

  // File Explorer Title
  ctx.fillStyle = '#A78BFA';
  ctx.font = 'bold 15px "JetBrains Mono", monospace';
  ctx.fillText('EXPLORER: GIDEON-DEV', sideLeft + 20, editorTop + 36);

  // Project Folder Tree
  const fileTree = [
    { name: '▾ src', isDir: true, depth: 0 },
    { name: '▾ components', isDir: true, depth: 1 },
    { name: '⚛️ HeroWorkspace.jsx', isDir: false, depth: 2, fileTab: 0 },
    { name: '⚛️ ProjectCard.jsx', isDir: false, depth: 2 },
    { name: '▾ backend', isDir: true, depth: 1 },
    { name: '🐘 ProjectController.php', isDir: false, depth: 2, fileTab: 1 },
    { name: '🐘 router.php', isDir: false, depth: 2 },
    { name: '▾ mobile', isDir: true, depth: 1 },
    { name: '🎯 app_engine.dart', isDir: false, depth: 2, fileTab: 2 },
    { name: '▾ analytics', isDir: true, depth: 1 },
    { name: '🐍 risk_model.py', isDir: false, depth: 2 }
  ];

  fileTree.forEach((item, fIdx) => {
    const fy = editorTop + 76 + fIdx * 34;
    const fx = sideLeft + 18 + item.depth * 18;

    const isActiveFile = item.fileTab === activeLangIndex;
    if (isActiveFile) {
      ctx.fillStyle = 'rgba(139, 92, 246, 0.22)';
      ctx.fillRect(sideLeft + 4, fy - 20, sideW - 8, 28);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 14px "JetBrains Mono", monospace';
    } else {
      ctx.fillStyle = item.isDir ? '#E4E4E7' : '#A1A1AA';
      ctx.font = '14px "JetBrains Mono", monospace';
    }
    ctx.fillText(item.name, fx, fy);
  });

  // Sidebar Bottom Status Box
  ctx.fillStyle = '#181524';
  ctx.strokeStyle = '#32254C';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(sideLeft + 12, editorTop + editorHeight - 110, sideW - 24, 96, 12);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#34D399';
  ctx.font = 'bold 13px "JetBrains Mono", monospace';
  ctx.fillText('● 0 ERRORS • 0 WARN', sideLeft + 24, editorTop + editorHeight - 78);
  ctx.fillStyle = '#E4E4E7';
  ctx.fillText('⚡ Full-Stack Sync OK', sideLeft + 24, editorTop + editorHeight - 54);
  ctx.fillStyle = '#A1A1AA';
  ctx.fillText('Branch: main (Clean)', sideLeft + 24, editorTop + editorHeight - 30);

  // --- Code Editor Main Body (x = sideLeft + sideW) ---
  const codeLeft = sideLeft + sideW;
  const codeW = editorWidth - (actBarW + sideW);

  // Editor Tabs Header Bar (h = 48)
  const tabHeaderH = 48;
  ctx.fillStyle = '#0B0B10';
  ctx.fillRect(codeLeft, editorTop, codeW, tabHeaderH);
  ctx.fillStyle = '#2D2244';
  ctx.fillRect(codeLeft, editorTop + tabHeaderH - 1, codeW, 1);

  const editorTabs = [
    { title: '⚛️ HeroWorkspace.jsx', tabIdx: 0 },
    { title: '🐘 ProjectController.php', tabIdx: 1 },
    { title: '🎯 app_engine.dart', tabIdx: 2 }
  ];

  let eTabX = codeLeft;
  editorTabs.forEach((tab) => {
    const isTabActive = tab.tabIdx === activeLangIndex;
    const tabItemW = 270;

    if (isTabActive) {
      ctx.fillStyle = '#151322';
      ctx.fillRect(eTabX, editorTop, tabItemW, tabHeaderH);
      ctx.fillStyle = '#8B5CF6';
      ctx.fillRect(eTabX, editorTop, tabItemW, 3.5); // Top active violet line

      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 15px "JetBrains Mono", monospace';
    } else {
      ctx.fillStyle = '#0E0E14';
      ctx.fillRect(eTabX, editorTop, tabItemW, tabHeaderH);
      ctx.fillStyle = '#71717A';
      ctx.font = '14px "JetBrains Mono", monospace';
    }

    ctx.fillText(tab.title, eTabX + 24, editorTop + 30);
    ctx.fillStyle = '#2D2244';
    ctx.fillRect(eTabX + tabItemW - 1, editorTop, 1, tabHeaderH);
    eTabX += tabItemW;
  });

  // Editor Breadcrumbs Bar (h = 34)
  const breadcrumbH = 34;
  ctx.fillStyle = '#100E1A';
  ctx.fillRect(codeLeft, editorTop + tabHeaderH, codeW, breadcrumbH);
  ctx.fillStyle = '#2D2244';
  ctx.fillRect(codeLeft, editorTop + tabHeaderH + breadcrumbH - 1, codeW, 1);

  ctx.fillStyle = '#A1A1AA';
  ctx.font = '13px "JetBrains Mono", monospace';
  const breadcrumbPath =
    activeLangIndex === 0
      ? 'src > components > HeroWorkspace.jsx > DeveloperPortfolio'
      : activeLangIndex === 1
      ? 'backend > controllers > ProjectController.php > getFeaturedWorks'
      : 'mobile > lib > app_engine.dart > GideonMobileWorkspace';
  ctx.fillText(breadcrumbPath, codeLeft + 20, editorTop + tabHeaderH + 22);

  // Line Numbers Gutter (w = 60)
  const gutterW = 60;
  const codeBodyTop = editorTop + tabHeaderH + breadcrumbH;
  ctx.fillStyle = '#0D0D14';
  ctx.fillRect(codeLeft, codeBodyTop, gutterW, editorHeight - (tabHeaderH + breadcrumbH));
  ctx.fillStyle = '#2D2244';
  ctx.fillRect(codeLeft + gutterW - 1, codeBodyTop, 1, editorHeight - (tabHeaderH + breadcrumbH));

  // --- Real Code Snippets with Syntax Tokens ---
  const reactCodeLines = [
    [ { t: 'import', c: 'kw' }, { t: ' React, { useState, useEffect } ', c: 'plain' }, { t: 'from', c: 'kw' }, { t: " 'react'", c: 'str' }, { t: ';', c: 'sym' } ],
    [ { t: 'import', c: 'kw' }, { t: ' { CoreEngine, MySQLPool } ', c: 'plain' }, { t: 'from', c: 'kw' }, { t: " '@gideon/systems'", c: 'str' }, { t: ';', c: 'sym' } ],
    [ { t: '// GIDEON RAJ - Interactive Full-Stack Portfolio Engine', c: 'com' } ],
    [ { t: 'export', c: 'kw' }, { t: ' const', c: 'kw' }, { t: ' DeveloperPortfolio', c: 'fn' }, { t: ' = ({', c: 'sym' }, { t: " developer = 'Gideon Raj'", c: 'str' }, { t: ' }) => {', c: 'sym' } ],
    [ { t: '  const', c: 'kw' }, { t: ' [status, setStatus] = ', c: 'plain' }, { t: 'useState', c: 'fn' }, { t: '(', c: 'sym' }, { t: "'OPEN FOR OPPORTUNITIES'", c: 'str' }, { t: ');', c: 'sym' } ],
    [ { t: '  const', c: 'kw' }, { t: " stack = ['React', 'PHP', 'Laravel', 'MySQL', 'Flutter', 'Python'];", c: 'plain' } ],
    [ { t: '', c: 'plain' } ],
    [ { t: '  return (', c: 'kw' } ],
    [ { t: '    <', c: 'sym' }, { t: 'WorkspaceContainer', c: 'tag' }, { t: ' runtime=', c: 'attr' }, { t: "'production'", c: 'str' }, { t: ' latency=', c: 'attr' }, { t: "'12ms'", c: 'str' }, { t: '>', c: 'sym' } ],
    [ { t: '      <', c: 'sym' }, { t: 'Hero3DLaptop', c: 'tag' }, { t: ' developer=', c: 'attr' }, { t: '{developer}', c: 'plain' }, { t: ' status=', c: 'attr' }, { t: '{status}', c: 'plain' }, { t: ' />', c: 'sym' } ],
    [ { t: '      <', c: 'sym' }, { t: 'EngineeringPipeline', c: 'tag' }, { t: ' client=', c: 'attr' }, { t: "'React 19 + Vite'", c: 'str' }, { t: ' api=', c: 'attr' }, { t: "'PHP 8.2 MVC'", c: 'str' }, { t: ' />', c: 'sym' } ],
    [ { t: '      <', c: 'sym' }, { t: 'DatabaseEngine', c: 'tag' }, { t: ' engine=', c: 'attr' }, { t: "'MySQL 8 PDO'", c: 'str' }, { t: ' security=', c: 'attr' }, { t: "'ACID Safe'", c: 'str' }, { t: ' />', c: 'sym' } ],
    [ { t: '      <', c: 'sym' }, { t: 'DataAnalytics', c: 'tag' }, { t: ' model=', c: 'attr' }, { t: "'Tata iQ Risk Model'", c: 'str' }, { t: ' accuracy=', c: 'attr' }, { t: "'98.4%'", c: 'str' }, { t: ' />', c: 'sym' } ],
    [ { t: '      <', c: 'sym' }, { t: 'MobileApps', c: 'tag' }, { t: ' framework=', c: 'attr' }, { t: "'Flutter + Dart'", c: 'str' }, { t: ' status=', c: 'attr' }, { t: "'Active'", c: 'str' }, { t: ' />', c: 'sym' } ],
    [ { t: '    </', c: 'sym' }, { t: 'WorkspaceContainer', c: 'tag' }, { t: '>', c: 'sym' } ],
    [ { t: '  );', c: 'sym' } ],
    [ { t: '};', c: 'sym' } ]
  ];

  const phpCodeLines = [
    [ { t: '<?php', c: 'kw' } ],
    [ { t: 'namespace', c: 'kw' }, { t: ' App\\Controllers;', c: 'plain' } ],
    [ { t: 'use', c: 'kw' }, { t: ' App\\Models\\Project;', c: 'plain' } ],
    [ { t: 'use', c: 'kw' }, { t: ' App\\Database\\PDOConnection;', c: 'plain' } ],
    [ { t: '// Core PHP 8.2 MVC Architecture & RESTful API Gateway', c: 'com' } ],
    [ { t: 'class', c: 'kw' }, { t: ' ProjectController', c: 'fn' }, { t: ' extends', c: 'kw' }, { t: ' BaseController {', c: 'sym' } ],
    [ { t: '    public', c: 'kw' }, { t: ' function', c: 'kw' }, { t: ' getFeaturedWorks', c: 'fn' }, { t: '(): ', c: 'sym' }, { t: 'JsonResponse', c: 'tag' }, { t: ' {', c: 'sym' } ],
    [ { t: '        $db = PDOConnection::getInstance()->getConnection();', c: 'plain' } ],
    [ { t: '        $stmt = $db->prepare(', c: 'plain' }, { t: '"SELECT * FROM projects WHERE featured = 1"', c: 'str' }, { t: ');', c: 'sym' } ],
    [ { t: '        $stmt->execute();', c: 'plain' } ],
    [ { t: '        $projects = $stmt->fetchAll(PDO::FETCH_ASSOC);', c: 'plain' } ],
    [ { t: '        return Response::json([', c: 'plain' } ],
    [ { t: "            'status' => 200,", c: 'str' } ],
    [ { t: "            'author' => 'Dakkumalla Gideon Raj',", c: 'str' } ],
    [ { t: "            'stack'  => ['PHP 8.2', 'Laravel', 'MySQL 8', 'React 19'],", c: 'plain' } ],
    [ { t: "            'data'   => $projects", c: 'plain' } ],
    [ { t: '        ]);', c: 'sym' } ],
    [ { t: '    }', c: 'sym' } ],
    [ { t: '}', c: 'sym' } ]
  ];

  const dartCodeLines = [
    [ { t: 'import', c: 'kw' }, { t: " 'package:flutter/material.dart'", c: 'str' }, { t: ';', c: 'sym' } ],
    [ { t: 'import', c: 'kw' }, { t: " 'package:gideon_dev/models/project.dart'", c: 'str' }, { t: ';', c: 'sym' } ],
    [ { t: '// Cross-Platform Mobile Applications in Flutter & Dart', c: 'com' } ],
    [ { t: 'class', c: 'kw' }, { t: ' GideonPortfolioApp', c: 'fn' }, { t: ' extends', c: 'kw' }, { t: ' StatefulWidget {', c: 'sym' } ],
    [ { t: '  final', c: 'kw' }, { t: ' String developer = ', c: 'plain' }, { t: '"Dakkumalla Gideon Raj"', c: 'str' }, { t: ';', c: 'sym' } ],
    [ { t: '  final', c: 'kw' }, { t: ' List<String> technologies = [', c: 'plain' }, { t: '"Flutter"', c: 'str' }, { t: ', ', c: 'sym' }, { t: '"Dart"', c: 'str' }, { t: ', ', c: 'sym' }, { t: '"REST APIs"', c: 'str' }, { t: '];', c: 'sym' } ],
    [ { t: '  @override', c: 'kw' } ],
    [ { t: '  Widget build(BuildContext context) {', c: 'fn' } ],
    [ { t: '    return ReactiveScaffold(', c: 'tag' } ],
    [ { t: "      title: Text('Gideon Raj • Mobile Workspace'),", c: 'plain' } ],
    [ { t: '      theme: AppTheme.charcoalYellow,', c: 'plain' } ],
    [ { t: '      body: LivePortfolioFeed(fps: 60),', c: 'plain' } ],
    [ { t: '    );', c: 'sym' } ],
    [ { t: '  }', c: 'sym' } ],
    [ { t: '}', c: 'sym' } ]
  ];

  const currentLines =
    activeLangIndex === 0
      ? reactCodeLines
      : activeLangIndex === 1
      ? phpCodeLines
      : dartCodeLines;

  // Typing animation: calculate characters typed based on cycleTime
  const charsPerSecond = 55;
  const maxCharsToType = Math.floor(cycleTime * charsPerSecond);
  let totalCharsRendered = 0;
  let cursorX = codeLeft + gutterW + 20;
  let cursorY = codeBodyTop + 36;

  currentLines.forEach((lineTokens, lIdx) => {
    const lineY = codeBodyTop + 36 + lIdx * 38;

    // Line Number in gutter
    ctx.fillStyle = '#687282';
    ctx.font = '16px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText(String(lIdx + 1), codeLeft + gutterW - 14, lineY);
    ctx.textAlign = 'left';

    // Render Tokens on this line
    let curX = codeLeft + gutterW + 20;

    for (let tIdx = 0; tIdx < lineTokens.length; tIdx++) {
      const tok = lineTokens[tIdx];
      const remainingBudget = maxCharsToType - totalCharsRendered;
      if (remainingBudget <= 0) break;

      const textToShow = tok.t.substring(0, remainingBudget);
      totalCharsRendered += textToShow.length;

      // Syntax color mapping (Deep Violet & Lavender High-Contrast Palette)
      if (tok.c === 'kw') ctx.fillStyle = '#C084FC';       // Lavender purple keyword
      else if (tok.c === 'str') ctx.fillStyle = '#34D399'; // Crisp mint green string
      else if (tok.c === 'fn') ctx.fillStyle = '#A78BFA';  // Electric violet function
      else if (tok.c === 'tag') ctx.fillStyle = '#FFFFFF'; // Clean white component tag
      else if (tok.c === 'attr') ctx.fillStyle = '#93C5FD';// Sky blue attribute
      else if (tok.c === 'com') ctx.fillStyle = '#71717A'; // Slate comment
      else if (tok.c === 'sym') ctx.fillStyle = '#D4D4D8'; // Symbol
      else ctx.fillStyle = '#F4F4F5';                      // Plain text

      ctx.font = '18px "JetBrains Mono", monospace';
      ctx.fillText(textToShow, curX, lineY);

      curX += ctx.measureText(textToShow).width;
      cursorX = curX;
      cursorY = lineY;

      if (remainingBudget < tok.t.length) break;
    }
  });

  // Blinking Code Typing Cursor |
  const showCursor = Math.sin(time * 8) > -0.2;
  if (showCursor && totalCharsRendered < 800) {
    ctx.fillStyle = '#A78BFA';
    ctx.fillRect(cursorX + 2, cursorY - 18, 3.5, 22);
  }

  // -------------------------------------------------------------
  // 4. RIGHT PANEL: LIVE PROJECT PREVIEW & TECH STACK
  // (x = 1528, w = 1008, y = 100, h = 1060)
  // -------------------------------------------------------------
  const rightPanelX = 1528;
  const rightPanelW = 1008;

  // --- CARD A: LIVE PROJECT PREVIEW (y = 100, h = 570) ---
  const prevCardY = 100;
  const prevCardH = 570;

  ctx.fillStyle = '#0F0F16';
  ctx.strokeStyle = '#32254C';
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.roundRect(rightPanelX, prevCardY, rightPanelW, prevCardH, 20);
  ctx.fill();
  ctx.stroke();

  // Browser Address Header
  ctx.fillStyle = '#0B0B10';
  ctx.beginPath();
  ctx.roundRect(rightPanelX, prevCardY, rightPanelW, 52, [20, 20, 0, 0]);
  ctx.fill();
  ctx.fillStyle = '#2D2244';
  ctx.fillRect(rightPanelX, prevCardY + 50, rightPanelW, 2);

  // Address Bar
  ctx.fillStyle = '#151322';
  ctx.strokeStyle = '#32254C';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.roundRect(rightPanelX + 24, prevCardY + 10, 680, 32, 16);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#A78BFA';
  ctx.font = '13px monospace';
  ctx.fillText('🔒 https://gideonraj.com/preview/featured-project', rightPanelX + 44, prevCardY + 31);

  // Live status badge on address bar
  ctx.fillStyle = 'rgba(52, 211, 153, 0.15)';
  ctx.strokeStyle = '#34D399';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.roundRect(rightPanelX + 720, prevCardY + 10, 160, 32, 16);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#34D399';
  ctx.font = 'bold 13px "JetBrains Mono", monospace';
  ctx.fillText('● PREVIEW LIVE', rightPanelX + 740, prevCardY + 31);

  // Preview Interactive Graphic / Mini Dashboard Screen (h = 240)
  const graphY = prevCardY + 68;
  const graphH = 240;
  const graphW = rightPanelW - 48;
  const graphX = rightPanelX + 24;

  ctx.fillStyle = '#0C0C12';
  ctx.strokeStyle = '#2D2244';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(graphX, graphY, graphW, graphH, 16);
  ctx.fill();
  ctx.stroke();

  // Draw Animated Data Analytics / AI Risk Chart Curve
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(graphX, graphY, graphW, graphH, 16);
  ctx.clip();

  // Ambient chart glow (Electric Violet)
  const chartGlow = ctx.createLinearGradient(graphX, graphY, graphX, graphY + graphH);
  chartGlow.addColorStop(0, 'rgba(139, 92, 246, 0.35)');
  chartGlow.addColorStop(1, 'rgba(101, 0, 245, 0.02)');

  // Dynamic Bezier Curve Points
  const pts = [
    { x: graphX + 20, y: graphY + 190 },
    { x: graphX + 160, y: graphY + 170 + Math.sin(time * 2 + 1) * 15 },
    { x: graphX + 320, y: graphY + 110 + Math.cos(time * 2.5) * 18 },
    { x: graphX + 480, y: graphY + 130 + Math.sin(time * 1.8 + 2) * 14 },
    { x: graphX + 640, y: graphY + 70 + Math.cos(time * 2) * 16 },
    { x: graphX + 800, y: graphY + 90 + Math.sin(time * 2.2) * 12 },
    { x: graphX + graphW - 20, y: graphY + 50 + Math.sin(time * 3) * 10 }
  ];

  // Draw filled area under curve
  ctx.beginPath();
  ctx.moveTo(pts[0].x, graphY + graphH);
  ctx.lineTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i++) {
    const prev = pts[i - 1];
    const curr = pts[i];
    const cpx = (prev.x + curr.x) / 2;
    ctx.quadraticCurveTo(prev.x, prev.y, cpx, (prev.y + curr.y) / 2);
  }
  ctx.lineTo(pts[pts.length - 1].x, pts[pts.length - 1].y);
  ctx.lineTo(pts[pts.length - 1].x, graphY + graphH);
  ctx.closePath();
  ctx.fillStyle = chartGlow;
  ctx.fill();

  // Draw Glowing Curve Stroke in Electric Violet
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i++) {
    const prev = pts[i - 1];
    const curr = pts[i];
    const cpx = (prev.x + curr.x) / 2;
    ctx.quadraticCurveTo(prev.x, prev.y, cpx, (prev.y + curr.y) / 2);
  }
  ctx.lineTo(pts[pts.length - 1].x, pts[pts.length - 1].y);
  ctx.strokeStyle = '#A78BFA';
  ctx.lineWidth = 3.5;
  ctx.stroke();

  // Floating metric cards inside chart
  ctx.fillStyle = 'rgba(21, 19, 34, 0.90)';
  ctx.strokeStyle = '#382B56';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.roundRect(graphX + 24, graphY + 20, 240, 52, 10);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#A78BFA';
  ctx.font = 'bold 18px "JetBrains Mono", monospace';
  ctx.fillText('98.4% ROC-AUC', graphX + 38, graphY + 44);
  ctx.fillStyle = '#E4E4E7';
  ctx.font = '12px "JetBrains Mono", monospace';
  ctx.fillText('Tata iQ Risk Model', graphX + 38, graphY + 62);

  // Metric Card 2
  ctx.fillStyle = 'rgba(21, 19, 34, 0.90)';
  ctx.strokeStyle = '#382B56';
  ctx.beginPath();
  ctx.roundRect(graphX + 280, graphY + 20, 220, 52, 10);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#34D399';
  ctx.font = 'bold 18px "JetBrains Mono", monospace';
  ctx.fillText('14ms LATENCY', graphX + 296, graphY + 44);
  ctx.fillStyle = '#E4E4E7';
  ctx.font = '12px "JetBrains Mono", monospace';
  ctx.fillText('Core PHP 8.2 MVC', graphX + 296, graphY + 62);

  ctx.restore();

  // Project Info Text (Below chart in preview card)
  const infoY = graphY + graphH + 28;

  // Category Tag
  ctx.fillStyle = 'rgba(101, 0, 245, 0.20)';
  ctx.strokeStyle = '#8B5CF6';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.roundRect(rightPanelX + 24, infoY, 260, 32, 16);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#A78BFA';
  ctx.font = 'bold 13px "JetBrains Mono", monospace';
  ctx.fillText('CASE STUDY #01 • AI & DATA', rightPanelX + 38, infoY + 21);

  // Project Title
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 28px "Space Grotesk", sans-serif';
  ctx.fillText('AI Delinquency Risk Analytics', rightPanelX + 24, infoY + 68);

  // Subtitle
  ctx.fillStyle = '#C4B5FD';
  ctx.font = 'bold 16px "Space Grotesk", sans-serif';
  ctx.fillText('Tata iQ Virtual Industry Simulation • Financial Modeling Pipeline', rightPanelX + 24, infoY + 96);

  // Description
  ctx.fillStyle = '#D4D4D8';
  ctx.font = '15px "Inter", sans-serif';
  ctx.fillText('Predictive credit delinquency model engineered with Python, Pandas, EDA,', rightPanelX + 24, infoY + 126);
  ctx.fillText('React client interface, and high-performance Core PHP backend services.', rightPanelX + 24, infoY + 150);

  // Action Button & Verification Pill
  ctx.fillStyle = '#6500F5';
  ctx.beginPath();
  ctx.roundRect(rightPanelX + 24, infoY + 172, 220, 48, 16);
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 16px "Space Grotesk", sans-serif';
  ctx.fillText('View Case Study →', rightPanelX + 50, infoY + 202);

  ctx.fillStyle = 'rgba(139, 92, 246, 0.15)';
  ctx.strokeStyle = '#8B5CF6';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(rightPanelX + 260, infoY + 172, 290, 48, 16);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#C4B5FD';
  ctx.font = 'bold 14px "JetBrains Mono", monospace';
  ctx.fillText('● 100% Parameterized & Safe', rightPanelX + 280, infoY + 202);

  // --- CARD B: CORE ENGINEERING TECH STACK (y = 690, h = 470) ---
  const stackCardY = 690;
  const stackCardH = 470;

  ctx.fillStyle = '#0F0F16';
  ctx.strokeStyle = '#32254C';
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.roundRect(rightPanelX, stackCardY, rightPanelW, stackCardH, 20);
  ctx.fill();
  ctx.stroke();

  // Stack Header
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 22px "Space Grotesk", sans-serif';
  ctx.fillText('CORE ENGINEERING TECH STACK', rightPanelX + 28, stackCardY + 40);

  ctx.fillStyle = '#A78BFA';
  ctx.font = '14px "JetBrains Mono", monospace';
  ctx.fillText('Actual Verified Production Technologies & Frameworks', rightPanelX + 28, stackCardY + 64);

  // 12 Real Technologies
  const techArsenal = [
    { name: 'React.js', role: 'Virtual DOM & State', color: '#61DAFB' },
    { name: 'Vite', role: 'Fast Build Tool', color: '#A78BFA' },
    { name: 'JavaScript', role: 'ES6+ Full-Stack', color: '#F7DF1E' },
    { name: 'HTML & CSS', role: 'Responsive Design', color: '#E44D26' },
    { name: 'PHP', role: 'Core 8.2 MVC', color: '#8892BF' },
    { name: 'Laravel', role: 'Web API Framework', color: '#FF2D20' },
    { name: 'MySQL', role: 'PDO ACID Safe', color: '#4479A1' },
    { name: 'Flutter', role: 'Mobile Framework', color: '#02569B' },
    { name: 'Dart', role: 'Reactive UI Engine', color: '#0175C2' },
    { name: 'Python', role: 'Data Analytics & EDA', color: '#3776AB' },
    { name: 'AWS', role: 'Cloud Deployment', color: '#FF9900' },
    { name: 'Git & Tools', role: 'Version Control', color: '#F05032' }
  ];

  const cols = 3;
  const tCardW = (rightPanelW - 56 - (cols - 1) * 16) / cols;
  const tCardH = 82;

  techArsenal.forEach((tech, idx) => {
    const colIdx = idx % cols;
    const rowIdx = Math.floor(idx / cols);

    const tx = rightPanelX + 28 + colIdx * (tCardW + 16);
    const ty = stackCardY + 90 + rowIdx * (tCardH + 12);

    ctx.fillStyle = '#151322';
    ctx.strokeStyle = '#2D2244';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.roundRect(tx, ty, tCardW, tCardH, 14);
    ctx.fill();
    ctx.stroke();

    // Tech Color Glowing Dot
    ctx.fillStyle = tech.color;
    ctx.beginPath();
    ctx.arc(tx + 22, ty + 28, 6, 0, Math.PI * 2);
    ctx.fill();

    // Tech Name
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 18px "Space Grotesk", sans-serif';
    ctx.fillText(tech.name, tx + 38, ty + 34);

    // Tech Role / Domain
    ctx.fillStyle = '#A1A1AA';
    ctx.font = '13px "JetBrains Mono", monospace';
    ctx.fillText(tech.role, tx + 20, ty + 62);
  });

  // -------------------------------------------------------------
  // 5. BOTTOM PANEL: INTERACTIVE TERMINAL
  // (x = 24, w = 2512, y = 1184, h = 380)
  // -------------------------------------------------------------
  const termX = 24;
  const termY = 1184;
  const termW = 2512;
  const termH = 380;

  // Terminal Container
  ctx.fillStyle = '#0B0B10';
  ctx.strokeStyle = '#32254C';
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.roundRect(termX, termY, termW, termH, 20);
  ctx.fill();
  ctx.stroke();

  // Terminal Tab Bar Header (h = 44)
  ctx.fillStyle = '#0F0F16';
  ctx.beginPath();
  ctx.roundRect(termX, termY, termW, 44, [20, 20, 0, 0]);
  ctx.fill();
  ctx.fillStyle = '#2D2244';
  ctx.fillRect(termX, termY + 42, termW, 2);

  // Terminal Tabs
  const termTabs = [
    { title: 'TERMINAL (bash)', active: true },
    { title: 'OUTPUT', active: false },
    { title: 'DEBUG CONSOLE', active: false },
    { title: 'PORTS (5173, 8000, 3306)', active: false, accent: '#34D399' }
  ];

  let tTabX = termX + 24;
  termTabs.forEach((tt) => {
    ctx.font = 'bold 14px "JetBrains Mono", monospace';
    const tw = ctx.measureText(tt.title).width;

    if (tt.active) {
      ctx.fillStyle = '#181524';
      ctx.fillRect(tTabX - 12, termY, tw + 24, 42);
      ctx.fillStyle = '#8B5CF6';
      ctx.fillRect(tTabX - 12, termY + 39, tw + 24, 3); // Underline
      ctx.fillStyle = '#C4B5FD';
    } else {
      ctx.fillStyle = tt.accent || '#71717A';
    }

    ctx.fillText(tt.title, tTabX, termY + 27);
    tTabX += tw + 40;
  });

  // Right system status inside terminal header
  ctx.fillStyle = '#A1A1AA';
  ctx.font = '13px "JetBrains Mono", monospace';
  ctx.fillText('node v20.11 • php 8.2.12 (cli) • mysql 8.0 • XAMPP Apache 2.4', termX + termW - 560, termY + 27);

  // Terminal Command Execution Lines
  const termLines = [
    { prompt: 'gideon@workspace:~/portfolio $ ', cmd: 'npm run dev', out: '  VITE v6.4.6  ready in 220 ms   ➜  Local: http://localhost:5173/   ➜  Network: use --host' },
    { prompt: 'gideon@workspace:~/portfolio $ ', cmd: 'php -S 127.0.0.1:8000 backend/router.php', out: '  [PHP 8.2 MVC] Development server online on http://127.0.0.1:8000 • RESTful API Active' },
    { prompt: 'gideon@workspace:~/portfolio $ ', cmd: 'mysql -u root -p portfolio --execute="SELECT \'DATABASE HEALTH: 100% OK\';"', out: '  [MySQL 8.0] Connected to `portfolio` DB via PDO Prepared Statements • ACID Safe • 0 Vulnerabilities' },
    { prompt: 'gideon@workspace:~/portfolio $ ', cmd: 'python3 risk_model.py --verify', out: '  [Tata iQ Simulation] ROC-AUC: 0.984 • Financial Modeling Stratification: VERIFIED' }
  ];

  let termLineY = termY + 76;
  termLines.forEach((tl) => {
    // Prompt in Electric Violet
    ctx.fillStyle = '#A78BFA';
    ctx.font = 'bold 16px "JetBrains Mono", monospace';
    ctx.fillText(tl.prompt, termX + 28, termLineY);

    const promptW = ctx.measureText(tl.prompt).width;

    // Command in White
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(tl.cmd, termX + 28 + promptW, termLineY);

    // Command Output
    termLineY += 28;
    ctx.fillStyle = '#D4D4D8';
    ctx.font = '15px "JetBrains Mono", monospace';
    ctx.fillText(tl.out, termX + 28, termLineY);

    termLineY += 34;
  });

  // Active Terminal Prompt Line with Animated Blinking Block Cursor
  ctx.fillStyle = '#A78BFA';
  ctx.font = 'bold 16px "JetBrains Mono", monospace';
  const activePrompt = 'gideon@workspace:~/portfolio $ git status';
  ctx.fillText(activePrompt, termX + 28, termLineY);

  const apW = ctx.measureText(activePrompt).width;
  ctx.fillStyle = '#34D399';
  ctx.font = '15px "JetBrains Mono", monospace';
  ctx.fillText('  (On branch main • Clean working tree)', termX + 28 + apW, termLineY);

  // Blinking violet terminal cursor ▋
  if (Math.sin(time * 6) > 0) {
    const totalW = apW + ctx.measureText('  (On branch main • Clean working tree)').width;
    ctx.fillStyle = '#8B5CF6';
    ctx.fillRect(termX + 34 + totalW, termLineY - 14, 10, 18);
  }

  // -------------------------------------------------------------
  // 6. BOTTOM STATUS STRIP (y = 1576 to 1600)
  // -------------------------------------------------------------
  ctx.fillStyle = '#08080C';
  ctx.fillRect(0, 1576, W, 24);

  ctx.fillStyle = '#71717A';
  ctx.font = 'bold 12px "JetBrains Mono", monospace';
  ctx.fillText('UTF-8 • React 19 • Vite • PHP 8.2 • MySQL 8 • Prettier • ESLint', 28, 1593);
  ctx.fillText('Ln 18, Col 42 • Spaces: 2 • Zero-Trust Security Audited • 100% Responsive', W - 620, 1593);
}

export const Hero3DLaptop = ({ profile, hero, about }) => {
  const mountRef = useRef(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Detect WebGL capability
    const hasWebGL = (() => {
      try {
        const c = document.createElement('canvas');
        return !!(window.WebGLRenderingContext && (c.getContext('webgl') || c.getContext('experimental-webgl')));
      } catch (e) {
        return false;
      }
    })();

    if (!hasWebGL) {
      setIsLoaded(true);
      return;
    }

    // 1. Scene, Camera, Renderer (100% Transparent WebGL Canvas)
    const scene = new THREE.Scene();
    const width = container.clientWidth || 700;
    const height = container.clientHeight || 600;

    // Camera framed with 35%+ breathing room: whole device, screen, keyboard and base 100% visible, zero clipping
    const aspect = width / height;
    const baseFov = aspect < 1.0 ? Math.min(52, 36 / (aspect * 0.92)) : 36;
    const camera = new THREE.PerspectiveCamera(baseFov, aspect, 0.1, 100);
    camera.position.set(0, 0.70, 7.5);
    camera.lookAt(0, 0.55, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
      premultipliedAlpha: false
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2.0));
    renderer.setClearColor(0x000000, 0); // 100% transparent clear color
    renderer.shadowMap.enabled = false;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;

    renderer.domElement.style.background = 'transparent';
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.outline = 'none';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.overflow = 'visible';
    container.appendChild(renderer.domElement);

    // 2. High-End Neutral Studio Lighting (Pure Clean Whites & Silver Rim - Zero Yellow/Bronze tint)
    const ambientLight = new THREE.AmbientLight(0xFFFFFF, 2.0);
    scene.add(ambientLight);

    // Front-Right Key Light (Clean White Studio Light)
    const keyLight = new THREE.DirectionalLight(0xFFFFFF, 2.6);
    keyLight.position.set(4.5, 5.0, 5.0);
    scene.add(keyLight);

    // Front-Left Fill Light (Cool Crisp Studio Light)
    const fillLight = new THREE.DirectionalLight(0xF1F5F9, 1.8);
    fillLight.position.set(-4.5, 3.5, 4.5);
    scene.add(fillLight);

    // Top-Rear Rim Light (Subtle Cool Edge Lighting outlining anodized chamfers)
    const rimLight = new THREE.DirectionalLight(0xE2E8F0, 1.6);
    rimLight.position.set(0, 6.0, -4.5);
    scene.add(rimLight);

    // Side Accent Rim
    const sideRim = new THREE.DirectionalLight(0xCBD5E1, 1.2);
    sideRim.position.set(4.0, 2.5, -2.5);
    scene.add(sideRim);

    // Bottom Bounce Light (Subtle cool shadow fill)
    const bottomBounce = new THREE.PointLight(0x3B3D4A, 1.0, 8);
    bottomBounce.position.set(0, -1.2, 2.8);
    scene.add(bottomBounce);

    // 3. Build Procedural High-Detail 3D Laptop Group
    const laptopGroup = new THREE.Group();
    scene.add(laptopGroup);

    // Materials: Authentic Space Black / Matte Obsidian Anodized Aluminum
    const chassisMaterial = new THREE.MeshStandardMaterial({
      color: 0x0C0C0F, // Deep Space Black unibody
      metalness: 0.55,
      roughness: 0.40,
      envMapIntensity: 0.6
    });

    // Dark Inner Keyboard Well (Jet Black Recessed Cavity)
    const wellMaterial = new THREE.MeshStandardMaterial({
      color: 0x050507,
      metalness: 0.15,
      roughness: 0.95
    });

    // Chiclet Keycaps Material (Sculpted Dark Keycaps with Beveled Contrast)
    const keyMaterial = new THREE.MeshStandardMaterial({
      color: 0x222228,
      metalness: 0.35,
      roughness: 0.28
    });

    // Keyboard Underglow (Crisp Violet-White Backlight Shining Between Key Gutters)
    const backlightMaterial = new THREE.MeshBasicMaterial({
      color: 0xDDD6FE,
      transparent: true,
      opacity: 0.85
    });

    // Frosted Glass Trackpad Material
    const trackpadMaterial = new THREE.MeshStandardMaterial({
      color: 0x141418,
      metalness: 0.40,
      roughness: 0.28
    });

    // Display Glass Bezel
    const bezelMaterial = new THREE.MeshStandardMaterial({
      color: 0x070709,
      metalness: 0.70,
      roughness: 0.15
    });

    // 4. 2K Retina Screen Texture (2560 x 1600)
    const screenCanvas = document.createElement('canvas');
    screenCanvas.width = 2560;
    screenCanvas.height = 1600;
    drawDeveloperWorkspace(screenCanvas, profile, hero, about, 0);

    const screenTexture = new THREE.CanvasTexture(screenCanvas);
    screenTexture.generateMipmaps = true;
    screenTexture.minFilter = THREE.LinearMipmapLinearFilter;
    screenTexture.magFilter = THREE.LinearFilter;
    screenTexture.anisotropy = 16;

    // Trigger re-render when fonts are loaded
    if (document.fonts) {
      document.fonts.ready.then(() => {
        drawDeveloperWorkspace(screenCanvas, profile, hero, about, 0);
        screenTexture.needsUpdate = true;
      });
    }

    const screenMaterial = new THREE.MeshBasicMaterial({
      map: screenTexture,
      toneMapped: false,
      side: THREE.DoubleSide
    });

    // ==========================================
    // --- 1. BASE CHASSIS (Sleek Modern Unibody) ---
    // ==========================================
    const baseWidth = 4.0;
    const baseDepth = 2.65;
    const baseHeight = 0.085; // Slim, modern ultrabook profile

    // Rounded & Beveled Base Mesh
    const baseGeo = createRoundedChassisGeometry(baseWidth, baseDepth, baseHeight, 0.14, 0.016);
    baseGeo.rotateX(-Math.PI / 2);
    const baseMesh = new THREE.Mesh(baseGeo, chassisMaterial);
    baseMesh.position.set(0, -baseHeight / 2, 0);
    laptopGroup.add(baseMesh);

    // Front Thumb Scoop / Opener Notch
    const notchGeo = new THREE.BoxGeometry(0.65, 0.02, 0.035);
    const notchMat = new THREE.MeshStandardMaterial({ color: 0x160C26, roughness: 0.7 });
    const notch = new THREE.Mesh(notchGeo, notchMat);
    notch.position.set(0, 0.005, baseDepth / 2 - 0.014);
    laptopGroup.add(notch);

    // Rubber Feet on Chassis Underside
    const footGeo = new THREE.CylinderGeometry(0.09, 0.09, 0.015, 16);
    const footMat = new THREE.MeshStandardMaterial({ color: 0x120820, roughness: 0.95 });
    const footPositions = [
      [-baseWidth / 2 + 0.32, -baseHeight - 0.008, -baseDepth / 2 + 0.32],
      [baseWidth / 2 - 0.32, -baseHeight - 0.008, -baseDepth / 2 + 0.32],
      [-baseWidth / 2 + 0.32, -baseHeight - 0.008, baseDepth / 2 - 0.32],
      [baseWidth / 2 - 0.32, -baseHeight - 0.008, baseDepth / 2 - 0.32]
    ];
    footPositions.forEach(([fx, fy, fz]) => {
      const foot = new THREE.Mesh(footGeo, footMat);
      foot.position.set(fx, fy, fz);
      laptopGroup.add(foot);
    });

    // Keyboard Well (Deep Recessed Jet Black Bed)
    const wellWidth = 3.35;
    const wellDepth = 1.48;
    const wellHeight = 0.020;
    const wellGeo = new THREE.BoxGeometry(wellWidth, wellHeight, wellDepth);
    const wellMesh = new THREE.Mesh(wellGeo, wellMaterial);
    wellMesh.position.set(0, 0.002, -0.34);
    laptopGroup.add(wellMesh);

    // Speaker Grilles on Left & Right of Keyboard (MacBook Pro style)
    const speakerWidth = 0.22;
    const speakerHeight = 0.006;
    const speakerDepth = wellDepth;
    const speakerGeo = new THREE.BoxGeometry(speakerWidth, speakerHeight, speakerDepth);
    const speakerMat = new THREE.MeshStandardMaterial({ color: 0x08080A, roughness: 0.90 });

    const leftSpeaker = new THREE.Mesh(speakerGeo, speakerMat);
    leftSpeaker.position.set(-wellWidth / 2 - speakerWidth / 2 - 0.08, 0.004, -0.34);
    laptopGroup.add(leftSpeaker);

    const rightSpeaker = new THREE.Mesh(speakerGeo, speakerMat);
    rightSpeaker.position.set(wellWidth / 2 + speakerWidth / 2 + 0.08, 0.004, -0.34);
    laptopGroup.add(rightSpeaker);

    // Keyboard Backlight Underglow (Clean Violet-White Backlight Shining in Key Gutters)
    const backplateGeo = new THREE.PlaneGeometry(wellWidth - 0.05, wellDepth - 0.05);
    const backplate = new THREE.Mesh(backplateGeo, backlightMaterial);
    backplate.rotation.x = -Math.PI / 2;
    backplate.position.set(0, 0.006, -0.34);
    laptopGroup.add(backplate);

    // Procedural Chiclet Keycaps - Distinct 3D Keys with High-Contrast Edges
    const keyRows = 5;
    const keyCols = 14;
    const keyW = 0.188;
    const keyD = 0.188;
    const keyH = 0.036; // Raised 3D chiclet height for clear visibility
    const keyGap = 0.038;

    const keyGeo = new THREE.BoxGeometry(keyW, keyH, keyD);
    const keyEdgeGeo = new THREE.EdgesGeometry(keyGeo);
    const keyEdgeMat = new THREE.LineBasicMaterial({
      color: 0x484856, // Crisp key border highlight
      linewidth: 1
    });

    const keysGroup = new THREE.Group();

    for (let r = 0; r < keyRows; r++) {
      for (let c = 0; c < keyCols; c++) {
        // Spacebar gap on bottom row
        if (r === keyRows - 1 && c >= 4 && c <= 8) continue;

        const kx = (c - (keyCols - 1) / 2) * (keyW + keyGap);
        const kz = (r - (keyRows - 1) / 2) * (keyD + keyGap) - 0.34;

        const key = new THREE.Mesh(keyGeo, keyMaterial);
        key.position.set(kx, 0.022, kz);
        keysGroup.add(key);

        const wire = new THREE.LineSegments(keyEdgeGeo, keyEdgeMat);
        wire.position.set(kx, 0.022, kz);
        keysGroup.add(wire);
      }
    }

    // Spacebar with crisp edge outline
    const spacebarGeo = new THREE.BoxGeometry(1.22, keyH, keyD);
    const spacebarEdgeGeo = new THREE.EdgesGeometry(spacebarGeo);
    const spacebarKz = ((keyRows - 1) - (keyRows - 1) / 2) * (keyD + keyGap) - 0.34;

    const spacebar = new THREE.Mesh(spacebarGeo, keyMaterial);
    spacebar.position.set(0, 0.022, spacebarKz);
    keysGroup.add(spacebar);

    const spacebarWire = new THREE.LineSegments(spacebarEdgeGeo, keyEdgeMat);
    spacebarWire.position.set(0, 0.022, spacebarKz);
    keysGroup.add(spacebarWire);

    laptopGroup.add(keysGroup);

    // Trackpad with Precision Glass Border
    const trackpadGeo = new THREE.BoxGeometry(1.36, 0.007, 0.90);
    const trackpad = new THREE.Mesh(trackpadGeo, trackpadMaterial);
    trackpad.position.set(0, 0.005, 0.74);
    laptopGroup.add(trackpad);

    // Trackpad Fine Outline Accent (Subtle Metallic Border)
    const trackpadLineGeo = new THREE.PlaneGeometry(1.38, 0.92);
    const trackpadLineMat = new THREE.MeshBasicMaterial({ color: 0x33333E, transparent: true, opacity: 0.55 });
    const trackpadLine = new THREE.Mesh(trackpadLineGeo, trackpadLineMat);
    trackpadLine.rotation.x = -Math.PI / 2;
    trackpadLine.position.set(0, 0.006, 0.74);
    laptopGroup.add(trackpadLine);

    // ==========================================
    // --- 2. HINGE MECHANISM ---
    // ==========================================
    const hingeGeo = new THREE.CylinderGeometry(0.055, 0.055, 3.6, 24);
    const hinge = new THREE.Mesh(hingeGeo, chassisMaterial);
    hinge.rotation.z = Math.PI / 2;
    hinge.position.set(0, 0.025, -baseDepth / 2);
    laptopGroup.add(hinge);

    // ==========================================
    // --- 3. SCREEN / LID ASSEMBLY (UPRIGHT & OPEN) ---
    // ==========================================
    const lidGroup = new THREE.Group();
    lidGroup.position.set(0, 0.025, -baseDepth / 2);

    // Authentic upright open angle (~106° relative to base, perfectly facing the viewer)
    const openAngle = THREE.MathUtils.degToRad(-16);
    lidGroup.rotation.x = openAngle;

    const lidWidth = 4.0;
    const lidHeight = 2.62;
    const lidThick = 0.055;

    // Rounded & Beveled Lid Back Cover (Placed behind z = 0 so it never occludes screen)
    const lidBackGeo = createRoundedChassisGeometry(lidWidth, lidHeight, lidThick, 0.14, 0.015);
    const lidBack = new THREE.Mesh(lidBackGeo, chassisMaterial);
    lidBack.position.set(0, lidHeight / 2, -0.045);
    lidGroup.add(lidBack);

    // Stealth Dark-Silver Monogram on Back of Lid
    const emblemGeo = new THREE.CylinderGeometry(0.16, 0.16, 0.01, 32);
    const emblemMat = new THREE.MeshBasicMaterial({ color: 0x2A2A34 });
    const emblem = new THREE.Mesh(emblemGeo, emblemMat);
    emblem.rotation.x = Math.PI / 2;
    emblem.position.set(0, lidHeight / 2, -0.088);
    lidGroup.add(emblem);

    // Display Glass Bezel (Front frame of lid)
    const bezelGeo = new THREE.BoxGeometry(lidWidth * 0.985, lidHeight * 0.985, 0.004);
    const bezel = new THREE.Mesh(bezelGeo, bezelMaterial);
    bezel.position.set(0, lidHeight / 2, 0.002);
    lidGroup.add(bezel);

    // ACTUAL VISIBLE SCREEN PLANE (Displays the developer workspace UI with 100% clarity)
    const screenWidth = 3.82;
    const screenHeight = 2.40;
    const screenGeo = new THREE.PlaneGeometry(screenWidth, screenHeight);
    const screenMesh = new THREE.Mesh(screenGeo, screenMaterial);
    screenMesh.position.set(0, lidHeight / 2 - 0.035, 0.008);
    screenMesh.renderOrder = 2;
    lidGroup.add(screenMesh);

    // Webcam Dot
    const camGeo = new THREE.CircleGeometry(0.018, 16);
    const camMat = new THREE.MeshBasicMaterial({ color: 0x050508 });
    const cam = new THREE.Mesh(camGeo, camMat);
    cam.position.set(0, lidHeight - 0.07, 0.010);
    cam.renderOrder = 4;
    lidGroup.add(cam);

    laptopGroup.add(lidGroup);

    // ==========================================
    // --- 4. SEAMLESS SOFT CONTACT SHADOW ---
    // ==========================================
    // Feathered gradient on a transparent rectangular plane (zero geometric ring/elliptical line)
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 512;
    shadowCanvas.height = 512;
    const sCtx = shadowCanvas.getContext('2d');
    if (sCtx) {
      sCtx.clearRect(0, 0, 512, 512);
      const grad = sCtx.createRadialGradient(256, 256, 10, 256, 256, 180);
      grad.addColorStop(0, 'rgba(10, 10, 15, 0.42)');
      grad.addColorStop(0.35, 'rgba(18, 18, 26, 0.18)');
      grad.addColorStop(0.65, 'rgba(30, 26, 44, 0.03)');
      grad.addColorStop(0.85, 'rgba(0, 0, 0, 0)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      sCtx.fillStyle = grad;
      sCtx.fillRect(0, 0, 512, 512);
    }
    const shadowTexture = new THREE.CanvasTexture(shadowCanvas);
    const shadowGeo = new THREE.PlaneGeometry(3.8, 2.6);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTexture,
      transparent: true,
      opacity: 0.60,
      depthWrite: false
    });
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.set(0, -0.92, 0);
    scene.add(shadowPlane);

    // ==========================================
    // --- 5. INITIAL POSTURE & ANIMATION ENGINE ---
    // ==========================================
    // Scaled at 0.80 for a commanding presence with generous 35%+ margins (zero clipping)
    laptopGroup.scale.set(0.80, 0.80, 0.80);
    laptopGroup.position.set(0, 0.04, 0);
    laptopGroup.rotation.x = THREE.MathUtils.degToRad(12);
    laptopGroup.rotation.y = THREE.MathUtils.degToRad(-10);

    // Physics state
    const state = {
      rotX: THREE.MathUtils.degToRad(12),
      rotY: THREE.MathUtils.degToRad(-10),
      rotZ: 0,
      posY: 0.04,
      targetRotX: THREE.MathUtils.degToRad(12),
      targetRotY: THREE.MathUtils.degToRad(-10),
      targetRotZ: 0,
      targetPosY: 0.04
    };

    // Mouse & Touch Tracking Coordinates
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let isDragging = false;
    let prevMousePos = { x: 0, y: 0 };
    let userRotationOffset = { x: 0, y: 0 };

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const clientX = e.clientX ?? e.touches?.[0]?.clientX ?? 0;
      const clientY = e.clientY ?? e.touches?.[0]?.clientY ?? 0;

      const x = ((clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((clientY - rect.top) / rect.height) * 2 - 1);
      mouse.targetX = Math.max(-1, Math.min(1, x));
      mouse.targetY = Math.max(-1, Math.min(1, y));

      if (isDragging) {
        const deltaX = clientX - prevMousePos.x;
        const deltaY = clientY - prevMousePos.y;
        userRotationOffset.y = Math.max(-0.6, Math.min(0.6, userRotationOffset.y + deltaX * 0.005));
        userRotationOffset.x = Math.max(-0.20, Math.min(0.20, userRotationOffset.x + deltaY * 0.003));
        prevMousePos = { x: clientX, y: clientY };
      }
    };

    const handleMouseLeave = () => {
      mouse.targetX = 0;
      mouse.targetY = 0;
    };

    const handleMouseDown = (e) => {
      isDragging = true;
      const clientX = e.clientX ?? e.touches?.[0]?.clientX ?? 0;
      const clientY = e.clientY ?? e.touches?.[0]?.clientY ?? 0;
      prevMousePos = { x: clientX, y: clientY };
    };

    const handleMouseUp = () => {
      isDragging = false;
    };

    container.addEventListener('mousedown', handleMouseDown);
    container.addEventListener('touchstart', handleMouseDown, { passive: true });
    container.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('touchend', handleMouseUp);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('touchmove', handleMouseMove, { passive: true });

    // Window Resize Handler - Ensures full visibility on 1920px, 1440px, 1024px, 768px, and 390px
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 700;
      const h = container.clientHeight || 600;
      const a = w / h;
      camera.aspect = a;
      if (a < 1.0) {
        camera.fov = Math.min(52, 36 / (a * 0.92));
      } else {
        camera.fov = 36;
      }
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    setIsLoaded(true);

    // 6. Animation Loop (Smooth Floating Showcase Arc, Zero Stutter, Always Front-Facing)
    let animationFrameId;
    let lastScreenDrawTime = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsedTime = clock.getElapsedTime();
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      // Live animated developer workspace screen updates (~12.5 FPS for typing & terminal, lightweight & responsive)
      if (elapsedTime - lastScreenDrawTime > 0.08) {
        lastScreenDrawTime = elapsedTime;
        drawDeveloperWorkspace(screenCanvas, profile, hero, about, elapsedTime);
        screenTexture.needsUpdate = true;
      }

      // Smooth mouse lerping with frame-rate independent damping
      const mouseDamping = 1.0 - Math.exp(-5.0 * delta);
      mouse.x += (mouse.targetX - mouse.x) * mouseDamping;
      mouse.y += (mouse.targetY - mouse.y) * mouseDamping;

      // When user is not dragging, userRotationOffset smoothly springs back to center
      if (!isDragging) {
        userRotationOffset.y *= Math.exp(-2.2 * delta);
        userRotationOffset.x *= Math.exp(-2.8 * delta);
      }

      // Elegant showcase oscillation: sweeps gently between -16° and +14°
      // ensuring the screen and keyboard remain proudly visible, readable, and stunning at all times!
      const idleOscillationY = prefersReducedMotion ? 0 : Math.sin(elapsedTime * 0.65) * 0.24;
      const floatY = prefersReducedMotion
        ? 0
        : Math.sin(elapsedTime * 1.35) * 0.032 + Math.cos(elapsedTime * 0.75) * 0.010;
      const autoTiltX = prefersReducedMotion ? 0 : Math.cos(elapsedTime * 0.6) * 0.012;

      // Calculate target physics
      state.targetRotY = idleOscillationY + userRotationOffset.y + mouse.x * 0.12;
      state.targetRotX = THREE.MathUtils.degToRad(12) + autoTiltX + userRotationOffset.x - mouse.y * 0.07;
      state.targetRotZ = -mouse.x * 0.018;
      state.targetPosY = 0.02 + floatY;

      // Exponential damping for identical smoothness on 60Hz, 120Hz, and 144Hz
      const rotDamping = 1.0 - Math.exp(-6.5 * delta);
      state.rotX += (state.targetRotX - state.rotX) * rotDamping;
      state.rotY += (state.targetRotY - state.rotY) * rotDamping;
      state.rotZ += (state.targetRotZ - state.rotZ) * rotDamping;
      state.posY += (state.targetPosY - state.posY) * rotDamping;

      laptopGroup.rotation.x = state.rotX;
      laptopGroup.rotation.y = state.rotY;
      laptopGroup.rotation.z = state.rotZ;
      laptopGroup.position.set(0, state.posY, 0);

      // Contact shadow dynamic breathing
      const shadowScale = 1 - floatY * 0.32;
      shadowPlane.scale.set(shadowScale, shadowScale, shadowScale);

      renderer.render(scene, camera);
    };

    animate();

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      container.removeEventListener('mousedown', handleMouseDown);
      container.removeEventListener('touchstart', handleMouseDown);
      container.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchend', handleMouseUp);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      screenTexture.dispose();
      shadowTexture.dispose();
    };
  }, [profile, hero, about]);

  return (
    <div
      ref={mountRef}
      className="relative w-full h-full min-h-[480px] sm:min-h-[540px] md:min-h-[600px] lg:min-h-[660px] flex items-center justify-center select-none cursor-grab active:cursor-grabbing bg-transparent overflow-visible"
    >
      {/* Loading state indicator */}
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-transparent z-10">
          <div className="flex flex-col items-center gap-3">
            <div className="w-10 h-10 rounded-full border-2 border-[#8B5CF6] border-t-transparent animate-spin" />
            <span className="text-xs font-mono font-bold text-[#6500F5]">
              Rendering 3D Workstation Experience...
            </span>
          </div>
        </div>
      )}

      {/* Floating 3D Interaction Badge */}
      <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#181524]/95 text-[#E4E4E7] backdrop-blur-md border border-[#382B56] shadow-subtle text-[11px] font-mono">
          <RotateCcw className="w-3.5 h-3.5 text-[#A78BFA] animate-spin-slow" />
          <span className="hidden sm:inline">Drag to inspect • Move cursor to tilt 3D perspective</span>
          <span className="sm:hidden">Drag to inspect 3D workstation</span>
        </div>
      </div>
    </div>
  );
};
