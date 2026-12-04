export function NetworkTopologyDiagram() {
  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200 bg-[#0F172A] p-4 sm:p-6">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
        <span className="font-semibold text-white">
          Diagrama Esquemático — Topología Estrella Extendida Jerárquica (Brisas del Golf)
        </span>
        <span className="font-[family-name:var(--font-mono)] text-[#06B6D4]">
          1 MDF (42U) → 1,200 m Fibra OM4 → 20 IDFs (12U)
        </span>
      </div>

      <svg
        viewBox="0 0 880 310"
        className="h-auto min-w-[680px] w-full"
        role="img"
        aria-label="Diagrama de topología de red jerárquica de Grupo Nova: Firewall Fortinet FortiGate 60F conectado al MDF Rack 42U con Switch Core L3 10G, servidor HPE ProLiant, NVR Uniview y UPS Forza 6000VA, unido por 1200 metros de fibra OM4 redundante a 20 cuartos IDF 12U con switches Huawei PoE+ y UPS Tripp Lite 1500VA"
      >
        {/* Background subtle grid */}
        <defs>
          <pattern
            id="topo-grid"
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="#1E293B"
              strokeWidth="0.7"
            />
          </pattern>
        </defs>
        <rect width="880" height="310" rx="8" fill="url(#topo-grid)" />

        {/* Connection lines: Perimeter -> Core */}
        <line x1="178" y1="88" x2="232" y2="88" stroke="#06B6D4" strokeWidth="2.5" />

        {/* Redundant OM4 Fiber Trunk Core -> 3 IDF groups */}
        <path
          d="M 440 162 L 440 194 L 150 194 L 150 218"
          fill="none"
          stroke="#06B6D4"
          strokeWidth="2.5"
        />
        <path
          d="M 448 162 L 448 188 L 158 188 L 158 218"
          fill="none"
          stroke="#0E7490"
          strokeWidth="1.5"
          strokeDasharray="4 3"
        />

        <line x1="440" y1="162" x2="440" y2="218" stroke="#06B6D4" strokeWidth="2.5" />
        <line
          x1="448"
          y1="162"
          x2="448"
          y2="218"
          stroke="#0E7490"
          strokeWidth="1.5"
          strokeDasharray="4 3"
        />

        <path
          d="M 440 194 L 730 194 L 730 218"
          fill="none"
          stroke="#06B6D4"
          strokeWidth="2.5"
        />
        <path
          d="M 448 188 L 738 188 L 738 218"
          fill="none"
          stroke="#0E7490"
          strokeWidth="1.5"
          strokeDasharray="4 3"
        />

        {/* Core -> Local Data Center Servers & NVR */}
        <line x1="652" y1="88" x2="696" y2="88" stroke="#38BDF8" strokeWidth="2" />

        {/* Node 1: Perimeter Security */}
        <g transform="translate(24, 38)">
          <rect
            width="154"
            height="100"
            rx="8"
            fill="#1B365D"
            stroke="#06B6D4"
            strokeWidth="1.5"
          />
          <text x="14" y="24" fill="#06B6D4" fontSize="10" fontFamily="IBM Plex Mono, monospace" fontWeight="600">
            PERÍMETRO UTM
          </text>
          <text x="14" y="45" fill="#FFFFFF" fontSize="12.5" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700">
            FortiGate 60F
          </text>
          <text x="14" y="65" fill="#CBD5E1" fontSize="10" fontFamily="DM Sans, sans-serif">
            IPS / DPI · VPN IPsec/SSL
          </text>
          <text x="14" y="82" fill="#94A3B8" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
            Políticas 5 VLANs
          </text>
        </g>

        {/* Node 2: MDF Principal Rack 42U */}
        <g transform="translate(232, 24)">
          <rect
            width="420"
            height="138"
            rx="8"
            fill="#132238"
            stroke="#38BDF8"
            strokeWidth="1.8"
          />
          <text x="16" y="24" fill="#06B6D4" fontSize="10.5" fontFamily="IBM Plex Mono, monospace" fontWeight="600">
            CUARTO PRINCIPAL MDF · RACK 42U (ANSI/TIA-942 · TIERRA &lt; 5 Ω)
          </text>

          {/* Core L3 box */}
          <rect x="16" y="38" width="186" height="44" rx="5" fill="#1B365D" stroke="#334155" />
          <text x="26" y="56" fill="#FFFFFF" fontSize="11.5" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700">
            Switch Core L3 10G
          </text>
          <text x="26" y="72" fill="#94A3B8" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
            Routing Inter-VLAN · QoS
          </text>

          {/* UPS MDF box */}
          <rect x="214" y="38" width="190" height="44" rx="5" fill="#1B365D" stroke="#334155" />
          <text x="224" y="56" fill="#FFFFFF" fontSize="11.5" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700">
            UPS Forza 6000VA
          </text>
          <text x="224" y="72" fill="#94A3B8" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
            Respaldo Online + 46 Tomas
          </text>

          {/* Patch panels & Fiber tray */}
          <rect x="16" y="92" width="388" height="32" rx="5" fill="#0F172A" stroke="#0E7490" />
          <text x="26" y="112" fill="#E2E8F0" fontSize="10" fontFamily="IBM Plex Mono, monospace">
            Bandeja Fibra OM4 10G Redundante (1,200 m) · Etiquetado ANSI/TIA-606
          </text>
        </g>

        {/* Node 3: Servers & NVR */}
        <g transform="translate(696, 32)">
          <rect
            width="160"
            height="112"
            rx="8"
            fill="#1B365D"
            stroke="#38BDF8"
            strokeWidth="1.4"
          />
          <text x="12" y="22" fill="#06B6D4" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" fontWeight="600">
            CÓMPUTO &amp; CCTV
          </text>
          <text x="12" y="42" fill="#FFFFFF" fontSize="11.5" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700">
            HPE DL360 Gen10+
          </text>
          <text x="12" y="58" fill="#CBD5E1" fontSize="9.5" fontFamily="DM Sans, sans-serif">
            Servicios internos AD/DNS
          </text>
          <line x1="12" y1="68" x2="148" y2="68" stroke="#334155" />
          <text x="12" y="84" fill="#FFFFFF" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700">
            NVR Uniview 64ch
          </text>
          <text x="12" y="99" fill="#94A3B8" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
            32 TB WD Purple · VLAN 30
          </text>
        </g>

        {/* Fiber Label Pill */}
        <rect x="334" y="178" width="212" height="22" rx="4" fill="#0F172A" stroke="#06B6D4" />
        <text x="440" y="193" textAnchor="middle" fill="#06B6D4" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" fontWeight="600">
          BACKBONE FIBRA OM4 REDUNDANTE
        </text>

        {/* IDF Group 1 */}
        <g transform="translate(24, 218)">
          <rect width="256" height="72" rx="7" fill="#132238" stroke="#334155" strokeWidth="1.4" />
          <text x="14" y="21" fill="#06B6D4" fontSize="10" fontFamily="IBM Plex Mono, monospace" fontWeight="600">
            IDFs NIVELES 1–4 (GABINETES 12U)
          </text>
          <text x="14" y="40" fill="#FFFFFF" fontSize="11.5" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700">
            Huawei S220-24P4X PoE+ · Tripp Lite 1500VA
          </text>
          <text x="14" y="57" fill="#94A3B8" fontSize="9.5" fontFamily="DM Sans, sans-serif">
            Lobby, Recepción, Oficinas y Control Acceso
          </text>
        </g>

        {/* IDF Group 2 */}
        <g transform="translate(312, 218)">
          <rect width="256" height="72" rx="7" fill="#132238" stroke="#334155" strokeWidth="1.4" />
          <text x="14" y="21" fill="#06B6D4" fontSize="10" fontFamily="IBM Plex Mono, monospace" fontWeight="600">
            IDFs NIVELES 5–8 (GABINETES 12U)
          </text>
          <text x="14" y="40" fill="#FFFFFF" fontSize="11.5" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700">
            490 Enlaces Cat 6A · 350 Datos + 80 VoIP
          </text>
          <text x="14" y="57" fill="#94A3B8" fontSize="9.5" fontFamily="DM Sans, sans-serif">
            40 Oficinas Corporativas · HPE AP25 Wi-Fi 6
          </text>
        </g>

        {/* IDF Group 3 */}
        <g transform="translate(600, 218)">
          <rect width="256" height="72" rx="7" fill="#132238" stroke="#334155" strokeWidth="1.4" />
          <text x="14" y="21" fill="#06B6D4" fontSize="10" fontFamily="IBM Plex Mono, monospace" fontWeight="600">
            NIVELES 9–10 · SALA CONFERENCIAS &amp; ROOF-TOP
          </text>
          <text x="14" y="40" fill="#FFFFFF" fontSize="11.5" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700">
            Ubiquiti U6 Mesh Pro IP67 + 60 CCTV PoE
          </text>
          <text x="14" y="57" fill="#94A3B8" fontSize="9.5" fontFamily="DM Sans, sans-serif">
            Cobertura exterior IP67 y VLAN 40 Guest
          </text>
        </g>
      </svg>
    </div>
  );
}
