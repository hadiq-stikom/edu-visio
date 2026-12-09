'use client';

import React from 'react';

interface Physics12IllustrationProps {
  id: string;
  title?: string;
  caption?: string;
}

function ChargeCircle({
  cx,
  cy,
  r = 18,
  sign,
  label,
  subLabel,
}: {
  cx: number;
  cy: number;
  r?: number;
  sign: '+' | '-' | '0';
  label: string;
  subLabel?: string;
}) {
  const fill =
    sign === '+' ? '#ef4444' : sign === '-' ? '#3b82f6' : '#9ca3af';
  const glow =
    sign === '+'
      ? 'rgba(239, 68, 68, 0.35)'
      : sign === '-'
      ? 'rgba(59, 130, 246, 0.35)'
      : 'rgba(156, 163, 175, 0.25)';

  return (
    <g>
      <circle cx={cx} cy={cy} r={r + 5} fill={glow} />
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill={fill}
        stroke="#ffffff"
        strokeWidth="2.5"
      />
      <text
        x={cx}
        y={cy + 5}
        fill="#ffffff"
        fontSize={r >= 24 ? 15 : 13}
        fontWeight="bold"
        textAnchor="middle"
      >
        {label}
      </text>
      {subLabel && (
        <text
          x={cx}
          y={cy + r + 16}
          fill="#cbd5e1"
          fontSize="11"
          fontWeight="600"
          textAnchor="middle"
        >
          {subLabel}
        </text>
      )}
    </g>
  );
}

function ForceArrow({
  x1,
  y1,
  x2,
  y2,
  color = '#f43f5e',
  label,
  labelX,
  labelY,
  strokeWidth = 3.5,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color?: string;
  label?: string;
  labelX?: number;
  labelY?: number;
  strokeWidth?: number;
}) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 1) return null;

  const ux = dx / len;
  const uy = dy / len;
  const headLen = Math.min(10, len * 0.55);
  const headHalf = 5;
  const baseX = x2 - ux * headLen;
  const baseY = y2 - uy * headLen;
  const px = -uy * headHalf;
  const py = ux * headHalf;

  return (
    <g>
      <line
        x1={x1}
        y1={y1}
        x2={baseX}
        y2={baseY}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <polygon
        points={`${x2},${y2} ${baseX + px},${baseY + py} ${baseX - px},${baseY - py}`}
        fill={color}
      />
      {label && (
        <text
          x={labelX ?? (x1 + x2) / 2}
          y={labelY ?? (y1 + y2) / 2 - 10}
          fill={color}
          fontSize="12"
          fontWeight="bold"
          textAnchor="middle"
        >
          {label}
        </text>
      )}
    </g>
  );
}

function DistanceBracket({
  x1,
  x2,
  y,
  label,
}: {
  x1: number;
  x2: number;
  y: number;
  label: string;
}) {
  const cx = (x1 + x2) / 2;
  return (
    <g>
      <line
        x1={x1}
        y1={y}
        x2={x2}
        y2={y}
        stroke="#94a3b8"
        strokeWidth="1.5"
        strokeDasharray="4,4"
      />
      <line x1={x1} y1={y - 5} x2={x1} y2={y + 5} stroke="#94a3b8" strokeWidth="1.5" />
      <line x1={x2} y1={y - 5} x2={x2} y2={y + 5} stroke="#94a3b8" strokeWidth="1.5" />
      <text
        x={cx}
        y={y + 16}
        fill="#cbd5e1"
        fontSize="11"
        fontWeight="600"
        textAnchor="middle"
      >
        {label}
      </text>
    </g>
  );
}

function renderDiagram(id: string): React.ReactNode {
  switch (id) {
    case 'coulomb-analogy':
      return (
        <svg viewBox="0 0 640 245" className="w-full h-auto">
          <rect x="0" y="0" width="640" height="245" rx="14" fill="#0f172a" />
          <text x="320" y="24" fill="#e2e8f0" fontSize="13" fontWeight="bold" textAnchor="middle">
            Menggandakan Jarak (r → 2r) Memperkecil Gaya Menjadi ¼ Kalinya
          </text>

          {/* Row 1: Distance r */}
          <rect x="18" y="38" width="604" height="86" rx="12" fill="#1e293b" stroke="#334155" />
          <text x="34" y="60" fill="#38bdf8" fontSize="11" fontWeight="bold">
            KONDISI AWAL (Jarak = r)
          </text>
          <ChargeCircle cx={135} cy={82} r={16} sign="+" label="+q₁" />
          <ChargeCircle cx={255} cy={82} r={16} sign="-" label="-q₂" />
          <ForceArrow x1={155} y1={82} x2={192} y2={82} label="F" labelY={71} />
          <ForceArrow x1={235} y1={82} x2={198} y2={82} label="F" labelY={71} />
          <DistanceBracket x1={135} x2={255} y={106} label="r" />

          {/* Force Meter 100% */}
          <text x="380" y="64" fill="#cbd5e1" fontSize="11" fontWeight="bold">
            Kekuatan Gaya: 100% (1 F)
          </text>
          {[0, 1, 2, 3].map((idx) => (
            <rect
              key={idx}
              x={380 + idx * 54}
              y={74}
              width="48"
              height="24"
              rx="6"
              fill="#f43f5e"
            />
          ))}

          {/* Row 2: Distance 2r */}
          <rect x="18" y="138" width="604" height="92" rx="12" fill="#1e293b" stroke="#334155" />
          <text x="34" y="158" fill="#fbbf24" fontSize="11" fontWeight="bold">
            JARAK 2× LIPAT (Jarak = 2r)
          </text>
          <ChargeCircle cx={75} cy={184} r={16} sign="+" label="+q₁" />
          <ChargeCircle cx={315} cy={184} r={16} sign="-" label="-q₂" />
          <ForceArrow x1={95} y1={184} x2={112} y2={184} label="¼F" labelX={106} labelY={173} strokeWidth={2.5} />
          <ForceArrow x1={295} y1={184} x2={278} y2={184} label="¼F" labelX={284} labelY={173} strokeWidth={2.5} />
          <DistanceBracket x1={75} x2={315} y={210} label="2r (dua kali lebih jauh)" />

          {/* Force Meter 25% */}
          <text x="380" y="164" fill="#fbbf24" fontSize="11" fontWeight="bold">
            Kekuatan Gaya: 25% (¼ F)
          </text>
          {[0, 1, 2, 3].map((idx) => (
            <rect
              key={idx}
              x={380 + idx * 54}
              y={174}
              width="48"
              height="24"
              rx="6"
              fill={idx === 0 ? '#f43f5e' : '#334155'}
              stroke={idx === 0 ? 'none' : '#475569'}
            />
          ))}
          <text x="488" y="216" fill="#94a3b8" fontSize="10.5" textAnchor="middle">
            F_baru = 1 / 2² = ¼ F awal
          </text>
        </svg>
      );

    case 'coulomb-action-reaction':
      return (
        <svg viewBox="0 0 640 315" className="w-full h-auto">
          <rect x="0" y="0" width="640" height="315" rx="14" fill="#0f172a" />

          {/* Panel 1: Like charges */}
          <rect x="16" y="14" width="608" height="86" rx="12" fill="#1e293b" stroke="#334155" />
          <text x="30" y="34" fill="#fda4af" fontSize="11.5" fontWeight="bold">
            1. MUATAN SEJENIS (+ dengan +) atau (- dengan -) → SALING TOLAK-MENOLAK
          </text>
          <ForceArrow x1={120} y1={66} x2={65} y2={66} label="F₁₂" labelY={55} />
          <ChargeCircle cx={142} cy={66} r={16} sign="+" label="+" />
          <ChargeCircle cx={218} cy={66} r={16} sign="+" label="+" />
          <ForceArrow x1={240} y1={66} x2={295} y2={66} label="F₂₁" labelY={55} />

          <line x1="330" y1="42" x2="330" y2="90" stroke="#334155" strokeWidth="1.5" />

          <ForceArrow x1={405} y1={66} x2={350} y2={66} label="F₁₂" labelY={55} />
          <ChargeCircle cx={427} cy={66} r={16} sign="-" label="-" />
          <ChargeCircle cx={503} cy={66} r={16} sign="-" label="-" />
          <ForceArrow x1={525} y1={66} x2={580} y2={66} label="F₂₁" labelY={55} />

          {/* Panel 2: Opposite charges */}
          <rect x="16" y="112" width="608" height="86" rx="12" fill="#1e293b" stroke="#334155" />
          <text x="30" y="132" fill="#7dd3fc" fontSize="11.5" fontWeight="bold">
            2. MUATAN BERLAWANAN JENIS (+ dengan -) → SALING TARIK-MENARIK
          </text>
          <ChargeCircle cx={165} cy={164} r={17} sign="+" label="+q₁" />
          <ForceArrow x1={188} y1={164} x2={252} y2={164} label="F₁₂" labelY={153} />
          <ForceArrow x1={352} y1={164} x2={288} y2={164} label="F₂₁" labelY={153} />
          <ChargeCircle cx={375} cy={164} r={17} sign="-" label="-q₂" />
          <text x="505" y="160" fill="#cbd5e1" fontSize="11" textAnchor="middle">
            Arah gaya selalu menuju
          </text>
          <text x="505" y="176" fill="#cbd5e1" fontSize="11" textAnchor="middle">
            pusat muatan lawannya
          </text>

          {/* Panel 3: Unequal magnitudes, equal forces */}
          <rect x="16" y="210" width="608" height="92" rx="12" fill="#1e293b" stroke="#10b981" strokeWidth="1.5" />
          <text x="30" y="230" fill="#6ee7b7" fontSize="11.5" fontWeight="bold">
            3. MUATAN BEDA BESAR (+1 μC vs -3 μC) → PANJANG PANAH GAYA TETAP SAMA!
          </text>
          <ChargeCircle cx={125} cy={266} r={14} sign="+" label="+1" />
          <ForceArrow x1={144} y1={266} x2={224} y2={266} label="F₁₂ (80 px)" labelY={254} />
          <ForceArrow x1={386} y1={266} x2={306} y2={266} label="F₂₁ (80 px)" labelY={254} />
          <ChargeCircle cx={420} cy={266} r={26} sign="-" label="-3" />

          <rect x="468" y="242" width="142" height="46" rx="8" fill="#064e3b" stroke="#10b981" />
          <text x="539" y="261" fill="#a7f3d0" fontSize="12" fontWeight="bold" textAnchor="middle">
            |F₁₂| = |F₂₁|
          </text>
          <text x="539" y="278" fill="#d1fae5" fontSize="10" textAnchor="middle">
            Hukum III Newton
          </text>
        </svg>
      );

    case 'coulomb-inverse-square':
      return (
        <svg viewBox="0 0 640 265" className="w-full h-auto">
          <rect x="0" y="0" width="640" height="265" rx="14" fill="#0f172a" />
          <text x="320" y="24" fill="#e2e8f0" fontSize="13" fontWeight="bold" textAnchor="middle">
            Grafik Peluruhan Gaya Listrik terhadap Jarak (Hukum Kuadrat Terbalik 1/r²)
          </text>

          {/* Plot grid */}
          <g transform="translate(65, 42)">
            {/* Axes */}
            <line x1="0" y1="0" x2="0" y2="180" stroke="#94a3b8" strokeWidth="2" />
            <line x1="0" y1="180" x2="320" y2="180" stroke="#94a3b8" strokeWidth="2" />

            {/* Horizontal grid lines (F0 = y:20, 0.5F0 = y:100, 0.25F0 = y:140, 1/9 F0 = y:162) */}
            <line x1="0" y1="20" x2="310" y2="20" stroke="#334155" strokeDasharray="4,4" />
            <line x1="0" y1="100" x2="310" y2="100" stroke="#334155" strokeDasharray="4,4" />
            <line x1="0" y1="140" x2="310" y2="140" stroke="#334155" strokeDasharray="4,4" />

            {/* Y labels */}
            <text x="-8" y="24" fill="#cbd5e1" fontSize="11" fontWeight="bold" textAnchor="end">F₀</text>
            <text x="-8" y="104" fill="#64748b" fontSize="10" textAnchor="end">½ F₀</text>
            <text x="-8" y="144" fill="#fbbf24" fontSize="11" fontWeight="bold" textAnchor="end">¼ F₀</text>
            <text x="-8" y="184" fill="#94a3b8" fontSize="10" textAnchor="end">0</text>
            <text x="-40" y="95" fill="#e2e8f0" fontSize="11" fontWeight="bold" transform="rotate(-90 -40 95)" textAnchor="middle">
              Gaya (F)
            </text>

            {/* X ticks: 1r=60, 2r=140, 3r=220, 4r=300 */}
            <text x="60" y="198" fill="#cbd5e1" fontSize="11" fontWeight="bold" textAnchor="middle">1r</text>
            <text x="140" y="198" fill="#fbbf24" fontSize="11" fontWeight="bold" textAnchor="middle">2r</text>
            <text x="220" y="198" fill="#cbd5e1" fontSize="11" fontWeight="bold" textAnchor="middle">3r</text>
            <text x="300" y="198" fill="#cbd5e1" fontSize="11" fontWeight="bold" textAnchor="middle">4r</text>
            <text x="160" y="216" fill="#e2e8f0" fontSize="11" fontWeight="bold" textAnchor="middle">
              Jarak Antar Muatan (r)
            </text>

            {/* Wrong linear inverse comparison (1/r) */}
            <path
              d="M 60 20 Q 115 80 140 100 T 300 140"
              fill="none"
              stroke="#64748b"
              strokeWidth="2"
              strokeDasharray="5,5"
            />
            <text x="200" y="92" fill="#94a3b8" fontSize="10">
              Kurva 1/r (Bukan Coulomb)
            </text>

            {/* True inverse-square curve 1/r^2: (1,20) (1.5, 108.9) (2, 140) (3, 162.2) (4, 170) */}
            <path
              d="M 60 20 C 82 92, 110 125, 140 140 C 172 155, 220 164, 300 170"
              fill="none"
              stroke="#f43f5e"
              strokeWidth="3.5"
            />

            {/* Vertical projections & dots */}
            <line x1="60" y1="20" x2="60" y2="180" stroke="#475569" strokeDasharray="3,3" />
            <line x1="140" y1="140" x2="140" y2="180" stroke="#fbbf24" strokeDasharray="3,3" />
            <line x1="220" y1="162" x2="220" y2="180" stroke="#475569" strokeDasharray="3,3" />

            <circle cx="60" cy="20" r="5" fill="#f43f5e" stroke="#fff" strokeWidth="1.5" />
            <circle cx="140" cy="140" r="5.5" fill="#fbbf24" stroke="#fff" strokeWidth="1.5" />
            <circle cx="220" cy="162" r="5" fill="#f43f5e" stroke="#fff" strokeWidth="1.5" />
            <circle cx="300" cy="170" r="4.5" fill="#f43f5e" stroke="#fff" strokeWidth="1.5" />

            <text x="155" y="133" fill="#fbbf24" fontSize="11" fontWeight="bold">
              (2r, ¼ F₀)
            </text>
          </g>

          {/* Right summary box */}
          <rect x="415" y="44" width="206" height="196" rx="12" fill="#1e293b" stroke="#334155" />
          <text x="518" y="68" fill="#f8fafc" fontSize="12" fontWeight="bold" textAnchor="middle">
            Pola Cepat 1 / r²
          </text>
          <text x="432" y="96" fill="#cbd5e1" fontSize="11.5">• Jarak 1r  →</text>
          <text x="530" y="96" fill="#fb7185" fontSize="11.5" fontWeight="bold">1,00 F₀</text>
          <text x="432" y="126" fill="#cbd5e1" fontSize="11.5">• Jarak 2r  →</text>
          <text x="530" y="126" fill="#fbbf24" fontSize="11.5" fontWeight="bold">¼ F₀ (0,25)</text>
          <text x="432" y="156" fill="#cbd5e1" fontSize="11.5">• Jarak 3r  →</text>
          <text x="530" y="156" fill="#fb7185" fontSize="11.5" fontWeight="bold">1/9 F₀ (0,11)</text>
          <text x="432" y="186" fill="#cbd5e1" fontSize="11.5">• Jarak ½r →</text>
          <text x="530" y="186" fill="#34d399" fontSize="11.5" fontWeight="bold">4× F₀ (Melonjak!)</text>
          <rect x="428" y="202" width="180" height="26" rx="6" fill="#0f172a" />
          <text x="518" y="219" fill="#94a3b8" fontSize="10" textAnchor="middle">
            Semakin dekat → gaya naik kuadratik
          </text>
        </svg>
      );

    case 'coulomb-superposition':
      return (
        <svg viewBox="0 0 640 275" className="w-full h-auto">
          <rect x="0" y="0" width="640" height="275" rx="14" fill="#0f172a" />

          {/* Left Panel: Collinear */}
          <rect x="14" y="14" width="300" height="247" rx="12" fill="#1e293b" stroke="#334155" />
          <text x="164" y="36" fill="#e2e8f0" fontSize="12" fontWeight="bold" textAnchor="middle">
            A. Muatan Segaris (Tinjau q₂)
          </text>
          <line x1="30" y1="108" x2="298" y2="108" stroke="#475569" strokeDasharray="4,4" />
          <ChargeCircle cx={58} cy={108} r={16} sign="+" label="+q₁" />
          <ChargeCircle cx={155} cy={108} r={16} sign="+" label="+q₂" />
          <ChargeCircle cx={268} cy={108} r={16} sign="-" label="-q₃" />

          {/* Vectors on q2 */}
          <ForceArrow x1={174} y1={94} x2={220} y2={94} color="#fb7185" label="F₂₁ (tolak →)" labelX={197} labelY={82} strokeWidth={3} />
          <ForceArrow x1={174} y1={122} x2={228} y2={122} color="#38bdf8" label="F₂₃ (tarik →)" labelX={201} labelY={140} strokeWidth={3} />

          {/* Resultant bar */}
          <rect x="30" y="164" width="268" height="82" rx="10" fill="#0f172a" stroke="#10b981" strokeOpacity="0.6" />
          <text x="164" y="184" fill="#6ee7b7" fontSize="11" fontWeight="bold" textAnchor="middle">
            Resultan pada q₂ (Searah ke Kanan):
          </text>
          <ForceArrow x1={60} y1={206} x2={265} y2={206} color="#10b981" label="F_total = F₂₁ + F₂₃" labelY={198} strokeWidth={4} />
          <text x="164" y="232" fill="#94a3b8" fontSize="10" textAnchor="middle">
            Searah dijumlahkan; berlawanan dikurangkan
          </text>

          {/* Right Panel: Angle theta */}
          <rect x="326" y="14" width="300" height="247" rx="12" fill="#1e293b" stroke="#334155" />
          <text x="476" y="36" fill="#e2e8f0" fontSize="12" fontWeight="bold" textAnchor="middle">
            B. Membentuk Sudut θ (Jajaran Genjang)
          </text>

          {/* Parallelogram origin at (375, 190) */}
          <line x1="485" y1="190" x2="535" y2="105" stroke="#64748b" strokeWidth="1.5" strokeDasharray="4,4" />
          <line x1="425" y1="105" x2="535" y2="105" stroke="#64748b" strokeWidth="1.5" strokeDasharray="4,4" />

          {/* Angle arc */}
          <path d="M 412 190 A 37 37 0 0 0 395 158" fill="none" stroke="#fbbf24" strokeWidth="2" />
          <text x="421" y="172" fill="#fbbf24" fontSize="12" fontWeight="bold">θ</text>

          <ForceArrow x1={375} y1={190} x2={485} y2={190} color="#fb7185" label="F₁" labelX={435} labelY={206} strokeWidth={3} />
          <ForceArrow x1={375} y1={190} x2={425} y2={105} color="#38bdf8" label="F₂" labelX={388} labelY={142} strokeWidth={3} />
          <ForceArrow x1={375} y1={190} x2={535} y2={105} color="#10b981" label="F_total" labelX={475} labelY={134} strokeWidth={4} />
          <ChargeCircle cx={375} cy={190} r={14} sign="+" label="q" />

          <rect x="342" y="218" width="268" height="30" rx="8" fill="#0f172a" />
          <text x="476" y="237" fill="#6ee7b7" fontSize="11" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
            F_total = √(F₁² + F₂² + 2F₁F₂ cos θ)
          </text>
        </svg>
      );

    case 'coulomb-medium':
      return (
        <svg viewBox="0 0 640 240" className="w-full h-auto">
          <rect x="0" y="0" width="640" height="240" rx="14" fill="#0f172a" />
          <text x="320" y="24" fill="#e2e8f0" fontSize="13" fontWeight="bold" textAnchor="middle">
            Pengaruh Medium Dielektrik (εᵣ): Polarisasi Melemahkan Gaya Listrik
          </text>

          {/* Left: Vacuum */}
          <rect x="18" y="40" width="292" height="184" rx="12" fill="#1e293b" stroke="#334155" />
          <text x="164" y="62" fill="#f8fafc" fontSize="12" fontWeight="bold" textAnchor="middle">
            Di Ruang Hampa / Udara (εᵣ = 1)
          </text>
          <ChargeCircle cx={75} cy={125} r={18} sign="+" label="+q₁" />
          <ChargeCircle cx={253} cy={125} r={18} sign="-" label="-q₂" />
          <ForceArrow x1={96} y1={125} x2={156} y2={125} label="F_udara (Penuh)" labelX={130} labelY={108} />
          <ForceArrow x1={232} y1={125} x2={172} y2={125} label="F_udara" labelX={202} labelY={148} />
          <text x="164" y="205" fill="#94a3b8" fontSize="11" textAnchor="middle">
            Tidak ada partikel penghalang antar muatan
          </text>

          {/* Right: Dielectric Medium */}
          <rect x="330" y="40" width="292" height="184" rx="12" fill="#0c4a6e" fillOpacity="0.45" stroke="#0284c7" />
          <text x="476" y="62" fill="#7dd3fc" fontSize="12" fontWeight="bold" textAnchor="middle">
            Di Dalam Medium Dielektrik (εᵣ &gt; 1)
          </text>

          {/* Polarized dipole molecules between charges */}
          {[96, 152].map((yPos) => (
            <g key={yPos} transform={`translate(476, ${yPos})`}>
              <rect x="-24" y="-8" width="48" height="16" rx="8" fill="#1e293b" stroke="#38bdf8" strokeWidth="1" />
              <circle cx="-12" cy="0" r="5" fill="#3b82f6" />
              <text x="-12" y="3" fill="#fff" fontSize="8" fontWeight="bold" textAnchor="middle">-</text>
              <circle cx="12" cy="0" r="5" fill="#ef4444" />
              <text x="12" y="3" fill="#fff" fontSize="8" fontWeight="bold" textAnchor="middle">+</text>
            </g>
          ))}

          <ChargeCircle cx={385} cy={125} r={18} sign="+" label="+q₁" />
          <ChargeCircle cx={567} cy={125} r={18} sign="-" label="-q₂" />
          <ForceArrow x1={406} y1={125} x2={434} y2={125} label="F_med" labelX={422} labelY={108} strokeWidth={3} />
          <ForceArrow x1={546} y1={125} x2={518} y2={125} label="F_med" labelX={530} labelY={148} strokeWidth={3} />

          <rect x="348" y="182" width="256" height="30" rx="8" fill="#0f172a" />
          <text x="476" y="201" fill="#38bdf8" fontSize="11.5" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
            F_medium = F_udara / εᵣ  (&lt; F_udara)
          </text>
        </svg>
      );

    case 'coulomb-example-1':
      return (
        <svg viewBox="0 0 600 155" className="w-full h-auto">
          <rect x="0" y="0" width="600" height="155" rx="12" fill="#0f172a" />
          <text x="300" y="22" fill="#cbd5e1" fontSize="11.5" fontWeight="bold" textAnchor="middle">
            Sketsa Soal 1: Dua Muatan Berlawanan Jenis pada Jarak 3 cm
          </text>
          <ChargeCircle cx={155} cy={78} r={20} sign="+" label="+4 μC" subLabel="q₁" />
          <ChargeCircle cx={445} cy={78} r={20} sign="-" label="-6 μC" subLabel="q₂" />
          <ForceArrow x1={180} y1={78} x2={265} y2={78} label="F = 240 N (menarik)" labelX={224} labelY={65} />
          <ForceArrow x1={420} y1={78} x2={335} y2={78} label="F = 240 N (menarik)" labelX={376} labelY={65} />
          <DistanceBracket x1={155} x2={445} y={122} label="r = 3 cm = 0,03 m" />
        </svg>
      );

    case 'coulomb-example-2':
      return (
        <svg viewBox="0 0 600 205" className="w-full h-auto">
          <rect x="0" y="0" width="600" height="205" rx="12" fill="#0f172a" />
          <text x="300" y="22" fill="#cbd5e1" fontSize="11.5" fontWeight="bold" textAnchor="middle">
            Sketsa Soal 2: Arah Gaya F₂₁ dan F₂₃ pada Muatan Uji q₂ (+4 μC)
          </text>

          {/* Coordinate axis */}
          <line x1="45" y1="95" x2="555" y2="95" stroke="#475569" strokeWidth="2" />
          <text x="80" y="138" fill="#94a3b8" fontSize="10" textAnchor="middle">x = 0 cm</text>
          <text x="230" y="138" fill="#fbbf24" fontSize="10" fontWeight="bold" textAnchor="middle">x = 20 cm (Ditinjau)</text>
          <text x="500" y="138" fill="#94a3b8" fontSize="10" textAnchor="middle">x = 60 cm</text>

          {/* Highlight ring around q2 */}
          <circle cx="230" cy="95" r="27" fill="none" stroke="#fbbf24" strokeWidth="1.5" strokeDasharray="4,3" />

          <ChargeCircle cx={80} cy={95} r={17} sign="+" label="+2μC" />
          <ChargeCircle cx={230} cy={95} r={18} sign="+" label="+4μC" />
          <ChargeCircle cx={500} cy={95} r={20} sign="-" label="-8μC" />

          {/* Force vectors on q2 */}
          <ForceArrow x1={252} y1={78} x2={328} y2={78} color="#fb7185" label="F₂₁ = 1,8 N →" labelX={292} labelY={66} strokeWidth={3} />
          <ForceArrow x1={252} y1={112} x2={328} y2={112} color="#38bdf8" label="F₂₃ = 1,8 N →" labelX={292} labelY={127} strokeWidth={3} />

          <DistanceBracket x1={80} x2={230} y={160} label="r₁₂ = 20 cm (0,2 m)" />
          <DistanceBracket x1={230} x2={500} y={160} label="r₂₃ = 40 cm (0,4 m)" />
        </svg>
      );

    default:
      return null;
  }
}

export default function Physics12Illustration({
  id,
  title,
  caption,
}: Physics12IllustrationProps) {
  const diagram = renderDiagram(id);
  if (!diagram) return null;

  return (
    <figure className="my-3 rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-slate-950/95 p-3 sm:p-4 shadow-sm overflow-hidden">
      {title && (
        <figcaption className="text-xs font-bold uppercase tracking-wider text-sky-300 mb-2 px-1">
          Ilustrasi Visual: {title}
        </figcaption>
      )}
      <div className="w-full overflow-hidden rounded-xl">{diagram}</div>
      {caption && (
        <figcaption className="mt-2.5 px-1 text-xs text-slate-300 leading-relaxed">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
