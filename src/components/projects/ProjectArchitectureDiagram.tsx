import type { ProjectArchitecture } from '@/types';

interface DiagramNode {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub: string;
  accent?: boolean;
}

interface DiagramLink {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  label?: string;
}

const DIAGRAM_CONFIGS: Record<
  ProjectArchitecture['diagramType'],
  { nodes: DiagramNode[]; links: DiagramLink[] }
> = {
  timelogger: {
    nodes: [
      { x: 24, y: 26, w: 170, h: 56, title: 'Swing Desktop UI', sub: 'Chronograph · Analytics · Tray', accent: true },
      { x: 24, y: 122, w: 170, h: 56, title: 'Local WebServer', sub: 'JDK HttpServer /api/*' },
      { x: 254, y: 26, w: 184, h: 56, title: 'StorageService', sub: 'sessions.log · active.state' },
      { x: 254, y: 122, w: 184, h: 56, title: 'CalculatorEngine', sub: 'BigDecimal Postfix + JUnit 5' },
      { x: 498, y: 26, w: 158, h: 56, title: 'OpenRouter AI', sub: 'Async HttpClient Coach' },
      { x: 498, y: 122, w: 158, h: 56, title: 'Win32 C# Helpers', sub: 'Notifier · MediaController' },
    ],
    links: [
      { x1: 194, y1: 54, x2: 254, y2: 54, label: 'R/W' },
      { x1: 194, y1: 150, x2: 254, y2: 54 },
      { x1: 194, y1: 68, x2: 254, y2: 145 },
      { x1: 438, y1: 54, x2: 498, y2: 54, label: 'HTTPS' },
      { x1: 109, y1: 82, x2: 109, y2: 122 },
      { x1: 194, y1: 80, x2: 498, y2: 145 },
    ],
  },
  stride: {
    nodes: [
      { x: 24, y: 24, w: 165, h: 54, title: 'Customer Portal', sub: 'Booking · Checklists', accent: true },
      { x: 24, y: 124, w: 165, h: 54, title: 'Bank Dashboard', sub: 'Queues · Slot Capacity' },
      { x: 250, y: 74, w: 180, h: 58, title: 'Firebase Auth & Rules', sub: 'isBankEmployee() · uid guard', accent: true },
      { x: 490, y: 24, w: 165, h: 54, title: 'Cloud Firestore', sub: 'users · appointments' },
      { x: 490, y: 124, w: 165, h: 54, title: 'Genkit AI (/api/chat)', sub: 'Checklist-Grounded LLM' },
    ],
    links: [
      { x1: 189, y1: 51, x2: 250, y2: 96 },
      { x1: 189, y1: 151, x2: 250, y2: 108 },
      { x1: 430, y1: 96, x2: 490, y2: 51, label: 'RBAC' },
      { x1: 430, y1: 112, x2: 490, y2: 151 },
    ],
  },
  transfiles: {
    nodes: [
      { x: 24, y: 24, w: 168, h: 54, title: 'Legacy iOS 9.3.5', sub: 'ES5 + XMLHttpRequest', accent: true },
      { x: 24, y: 124, w: 168, h: 54, title: 'Phone / Smart TV', sub: 'LAN Browser UI' },
      { x: 252, y: 74, w: 176, h: 58, title: 'FastAPI Server', sub: 'SHA-256 PIN · HTTP 206', accent: true },
      { x: 488, y: 24, w: 168, h: 54, title: 'Windows Drives', sub: 'psutil + Protected Paths' },
      { x: 488, y: 124, w: 168, h: 54, title: 'Media / PDF Stream', sub: 'Byte-Range Chunking' },
    ],
    links: [
      { x1: 192, y1: 51, x2: 252, y2: 96, label: 'Wi-Fi' },
      { x1: 192, y1: 151, x2: 252, y2: 108 },
      { x1: 428, y1: 96, x2: 488, y2: 51 },
      { x1: 428, y1: 112, x2: 488, y2: 151, label: '206' },
    ],
  },
  ingress: {
    nodes: [
      { x: 24, y: 24, w: 170, h: 54, title: 'Admin Console', sub: 'XLSX Import · QR ZIP', accent: true },
      { x: 24, y: 124, w: 170, h: 54, title: 'Mobile /scan', sub: 'Html5Qrcode Direct API' },
      { x: 252, y: 74, w: 178, h: 58, title: 'Firestore Rules', sub: 'admin · scanner · single checkIn', accent: true },
      { x: 490, y: 74, w: 166, h: 58, title: 'Event Subcollections', sub: 'events/{id}/participants' },
    ],
    links: [
      { x1: 194, y1: 51, x2: 252, y2: 96 },
      { x1: 194, y1: 151, x2: 252, y2: 108 },
      { x1: 430, y1: 103, x2: 490, y2: 103, label: 'Guard' },
    ],
  },
  'complaint-platform': {
    nodes: [
      { x: 24, y: 24, w: 170, h: 54, title: 'Anonymous Intake', sub: 'No Login · /track/[id]', accent: true },
      { x: 24, y: 124, w: 170, h: 54, title: 'Committee / Triage', sub: '4-Role RBAC Dashboards' },
      { x: 252, y: 74, w: 178, h: 58, title: 'Next.js + Admin SDK', sub: 'Auth · RBAC · PDF Export', accent: true },
      { x: 490, y: 24, w: 166, h: 54, title: 'Firestore', sub: 'Submitted Field Guards' },
      { x: 490, y: 124, w: 166, h: 54, title: 'Supabase Storage', sub: '<=10MB Evidence Files' },
    ],
    links: [
      { x1: 194, y1: 51, x2: 252, y2: 96 },
      { x1: 194, y1: 151, x2: 252, y2: 108 },
      { x1: 430, y1: 96, x2: 490, y2: 51 },
      { x1: 430, y1: 112, x2: 490, y2: 151 },
    ],
  },
  campuscloud: {
    nodes: [
      { x: 24, y: 74, w: 168, h: 58, title: 'Local Portal UI', sub: 'Simulated Azure Sandbox', accent: true },
      { x: 250, y: 74, w: 180, h: 58, title: 'Express Server', sub: 'SSE Monitor · Auth Mock', accent: true },
      { x: 488, y: 24, w: 168, h: 54, title: 'SQLite3 (10k Rows)', sub: 'GTU Students · Courses' },
      { x: 488, y: 124, w: 168, h: 54, title: 'OpenRouter / Fallback', sub: 'Chat · NLP · Vision' },
    ],
    links: [
      { x1: 192, y1: 103, x2: 250, y2: 103, label: 'SSE' },
      { x1: 430, y1: 96, x2: 488, y2: 51 },
      { x1: 430, y1: 112, x2: 488, y2: 151 },
    ],
  },
  'image-enhancer': {
    nodes: [
      { x: 24, y: 74, w: 166, h: 58, title: 'Image URL Input', sub: 'Flask POST /convert', accent: true },
      { x: 248, y: 74, w: 182, h: 58, title: 'Pillow + OpenCV', sub: 'ImageStat · Laplacian Blur', accent: true },
      { x: 488, y: 74, w: 168, h: 58, title: 'Enhanced Export', sub: 'PNG · JPEG · WEBP · BMP' },
    ],
    links: [
      { x1: 190, y1: 103, x2: 248, y2: 103, label: 'MIME' },
      { x1: 430, y1: 103, x2: 488, y2: 103, label: 'PIL' },
    ],
  },
  'pds-pipeline': {
    nodes: [
      { x: 24, y: 74, w: 170, h: 58, title: 'Data Generators', sub: '10k Synthetic CSV Rows', accent: true },
      { x: 250, y: 74, w: 178, h: 58, title: 'Pandas Cleaning', sub: 'Mean/Mode Impute · EDA', accent: true },
      { x: 488, y: 74, w: 168, h: 58, title: 'Visualizations', sub: 'Matplotlib · Seaborn' },
    ],
    links: [
      { x1: 194, y1: 103, x2: 250, y2: 103 },
      { x1: 428, y1: 103, x2: 488, y2: 103 },
    ],
  },
  generic: {
    nodes: [
      { x: 24, y: 74, w: 168, h: 58, title: 'Client Interface', sub: 'User Workflows', accent: true },
      { x: 250, y: 74, w: 180, h: 58, title: 'Application Logic', sub: 'Validation & Routing', accent: true },
      { x: 488, y: 74, w: 168, h: 58, title: 'Data Persistence', sub: 'Structured Storage' },
    ],
    links: [
      { x1: 192, y1: 103, x2: 250, y2: 103 },
      { x1: 430, y1: 103, x2: 488, y2: 103 },
    ],
  },
};

export default function ProjectArchitectureDiagram({
  type,
  title,
}: {
  type: ProjectArchitecture['diagramType'];
  title: string;
}) {
  const cfg = DIAGRAM_CONFIGS[type] ?? DIAGRAM_CONFIGS.generic;

  return (
    <div className="w-full overflow-x-auto rounded-lg border border-border bg-card p-4">
      <svg
        viewBox="0 0 680 206"
        className="h-auto w-full min-w-[540px]"
        role="img"
        aria-label={`${title} system architecture diagram`}
      >
        <defs>
          <marker
            id="arch-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" className="fill-primary/70" />
          </marker>
        </defs>

        {cfg.links.map((link, idx) => {
          const midX = (link.x1 + link.x2) / 2;
          const midY = (link.y1 + link.y2) / 2;
          return (
            <g key={idx}>
              <line
                x1={link.x1}
                y1={link.y1}
                x2={link.x2}
                y2={link.y2}
                stroke="currentColor"
                strokeWidth="1.5"
                strokeDasharray="4 3"
                className="text-muted-foreground/60"
                markerEnd="url(#arch-arrow)"
              />
              {link.label && (
                <text
                  x={midX}
                  y={midY - 6}
                  textAnchor="middle"
                  className="fill-muted-foreground font-mono text-[10px]"
                >
                  {link.label}
                </text>
              )}
            </g>
          );
        })}

        {cfg.nodes.map((node, idx) => (
          <g key={idx}>
            <rect
              x={node.x}
              y={node.y}
              width={node.w}
              height={node.h}
              rx={6}
              className={
                node.accent
                  ? 'fill-primary/10 stroke-primary'
                  : 'fill-background stroke-border'
              }
              strokeWidth="1.25"
            />
            <text
              x={node.x + node.w / 2}
              y={node.y + 24}
              textAnchor="middle"
              className="fill-foreground font-mono text-[12px] font-semibold"
            >
              {node.title}
            </text>
            <text
              x={node.x + node.w / 2}
              y={node.y + 41}
              textAnchor="middle"
              className="fill-muted-foreground font-sans text-[10px]"
            >
              {node.sub}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
