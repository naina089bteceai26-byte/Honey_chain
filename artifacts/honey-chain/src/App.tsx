import {
  useEffect,
  useMemo,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ErrorBoundary } from "@/components/error-boundary";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import {
  Activity,
  AlertTriangle,
  BarChart3,
  Beaker,
  Boxes,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronRight,
  CircleCheck,
  ClipboardCheck,
  CloudSun,
  Droplets,
  Factory,
  FileText,
  FlaskConical,
  HeartPulse,
  Hexagon,
  Home,
  Leaf,
  LifeBuoy,
  MapPin,
  Menu,
  Package,
  Pencil,
  Plus,
  QrCode,
  Search,
  Send,
  Settings2,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
  ScanLine,
  Sparkles,
  Thermometer,
  ThumbsUp,
  Timer,
  TrendingUp,
  Truck,
  UserRound,
  Users,
  Weight,
  X,
  type LucideIcon,
} from "lucide-react";
import { Link, Router as WouterRouter, useLocation } from "wouter";

const queryClient = new QueryClient();

type HiveStatus = "Healthy" | "Needs attention" | "Inspection due";
type Hive = {
  id: string;
  location: string;
  colony: string;
  status: HiveStatus;
  temperature: number;
  humidity: number;
  weight: number;
  battery: number;
  health: string;
  lastInspection: string;
};
type HarvestBatch = {
  batchId: string;
  hiveId: string;
  harvestDate: string;
  location: string;
  quantity: number;
  floralSource: string;
  stage: string;
  processingDetails: string;
  qualityResults: string;
  packaging: string;
  blockchainStatus: string;
};
type IndiaHoneyVariety = {
  region: string;
  variety: string;
  note: string;
  harvestWindow: string;
  typicalWeight: string;
  packSize: string;
  moisture: string;
};

type TimelineEvent = {
  label: string;
  date: string;
  description: string;
  status: string;
};

type CommunityPost = {
  author: string;
  role: string;
  body: string;
  likes: number;
  time: string;
};

type Alert = {
  severity: "High" | "Medium" | "Low";
  title: string;
  description: string;
  time: string;
};
const initialHives: Hive[] = [
  {
    id: "H-014",
    location: "Munnar · North slope",
    colony: "Apis cerana",
    status: "Healthy",
    temperature: 34.2,
    humidity: 61,
    weight: 42.8,
    battery: 88,
    health: "Strong brood pattern",
    lastInspection: "Today, 08:42",
  },
  {
    id: "H-009",
    location: "Munnar · Cardamom edge",
    colony: "Apis mellifera",
    status: "Needs attention",
    temperature: 37.6,
    humidity: 72,
    weight: 31.4,
    battery: 64,
    health: "Queen cells observed",
    lastInspection: "Yesterday, 16:10",
  },
  {
    id: "H-021",
    location: "Thekkady · Forest line",
    colony: "Apis cerana",
    status: "Inspection due",
    temperature: 33.8,
    humidity: 57,
    weight: 38.9,
    battery: 91,
    health: "No recent notes",
    lastInspection: "18 Jun, 10:24",
  },
  {
    id: "H-017",
    location: "Thekkady · Pepper grove",
    colony: "Apis mellifera",
    status: "Healthy",
    temperature: 35.1,
    humidity: 63,
    weight: 45.2,
    battery: 77,
    health: "High foraging activity",
    lastInspection: "19 Jun, 09:06",
  },
  {
    id: "H-004",
    location: "Wayanad · East field",
    colony: "Apis cerana",
    status: "Healthy",
    temperature: 34.7,
    humidity: 59,
    weight: 40.1,
    battery: 83,
    health: "Calm temperament",
    lastInspection: "19 Jun, 14:30",
  },
];

const initialBatches: HarvestBatch[] = [
  {
    batchId: "HC-26-0619-014",
    hiveId: "H-014",
    harvestDate: "19 Jun 2026",
    location: "Munnar · North slope",
    quantity: 18.6,
    floralSource: "Cardamom blossom",
    stage: "Quality cleared",
    processingDetails: "Cold extracted · 28°C",
    qualityResults: "Moisture 17.2% · HMF 3.8 mg/kg",
    packaging: "Glass jar · 250g",
    blockchainStatus: "Demo record · verification planned",
  },
  {
    batchId: "HC-26-0617-017",
    hiveId: "H-017",
    harvestDate: "17 Jun 2026",
    location: "Thekkady · Pepper grove",
    quantity: 22.4,
    floralSource: "Wild forest blend",
    stage: "In processing",
    processingDetails: "Settling tank 2 · 24h",
    qualityResults: "Lab sample pending",
    packaging: "Awaiting pack plan",
    blockchainStatus: "Demo record · verification planned",
  },
  {
    batchId: "HC-26-0608-004",
    hiveId: "H-004",
    harvestDate: "08 Jun 2026",
    location: "Wayanad · East field",
    quantity: 15.1,
    floralSource: "Cinnamon & coffee",
    stage: "Packed",
    processingDetails: "Cold extracted · 27°C",
    qualityResults: "Moisture 18.1% · HMF 4.2 mg/kg",
    packaging: "Glass jar · 500g",
    blockchainStatus: "Demo record · verification planned",
  },
];

const indiaHoneyVarieties: IndiaHoneyVariety[] = [
  {
    region: "Kerala",
    variety: "Cardamom blossom",
    note: "Bright, herbal, and softly spicy from the Western Ghats.",
    harvestWindow: "May–June 2026",
    typicalWeight: "18.6 kg",
    packSize: "250g jar",
    moisture: "17.2%",
  },
  {
    region: "West Bengal",
    variety: "Sundarbans mangrove",
    note: "Deep, mineral-rich notes shaped by coastal mangrove blooms.",
    harvestWindow: "April–June 2026",
    typicalWeight: "24.8 kg",
    packSize: "500g jar",
    moisture: "18.0%",
  },
  {
    region: "Himachal Pradesh",
    variety: "Wild Himalayan flower",
    note: "Floral and layered, gathered across high-altitude meadows.",
    harvestWindow: "June–August 2026",
    typicalWeight: "16.4 kg",
    packSize: "250g jar",
    moisture: "17.6%",
  },
  {
    region: "Rajasthan",
    variety: "Mustard field",
    note: "Warm, buttery sweetness with a clean finish.",
    harvestWindow: "March–April 2026",
    typicalWeight: "21.2 kg",
    packSize: "500g jar",
    moisture: "17.8%",
  },
  {
    region: "Madhya Pradesh",
    variety: "Jamun blossom",
    note: "Dark fruit notes with a gentle, lingering tang.",
    harvestWindow: "May–July 2026",
    typicalWeight: "19.5 kg",
    packSize: "250g jar",
    moisture: "18.1%",
  },
  {
    region: "Sikkim",
    variety: "Rhododendron bloom",
    note: "Delicate, aromatic honey from cool mountain forests.",
    harvestWindow: "April–June 2026",
    typicalWeight: "14.8 kg",
    packSize: "250g jar",
    moisture: "17.4%",
  },
];

const initialPosts: CommunityPost[] = [
  {
    author: "Ananya Menon",
    role: "Beekeeper · Wayanad",
    body: "The shade cloth adjustment worked — hive H-004 held 34°C through the afternoon. Sharing the setup with anyone working exposed fields.",
    likes: 18,
    time: "28 min ago",
  },
  {
    author: "Dr. Ravi Iyer",
    role: "Quality lab · Kochi",
    body: "A useful reminder for this week’s harvest: moisture readings change quickly in open buckets. Seal samples within 20 minutes of extraction.",
    likes: 31,
    time: "2 hr ago",
  },
  {
    author: "Kiran Shah",
    role: "Processor · Nilgiris",
    body: "Looking for a reliable source of single-floral cardamom honey for the July run. Batch notes and consistent moisture are essential.",
    likes: 12,
    time: "Yesterday",
  },
];

const alerts: Alert[] = [
  {
    severity: "High",
    title: "Hive H-009 is running warm",
    description:
      "Temperature is 2.6°C above the preferred range. Check ventilation at Cardamom edge.",
    time: "12 min ago",
  },
  {
    severity: "Medium",
    title: "Inspection due: H-021",
    description: "No inspection recorded in the last 48 hours.",
    time: "3 hr ago",
  },
  {
    severity: "Low",
    title: "H-017 sensor battery at 77%",
    description: "Plan a sensor swap during the next field visit.",
    time: "Yesterday",
  },
];

const timeline: TimelineEvent[] = [
  {
    label: "Harvest recorded",
    date: "19 Jun 2026 · 08:50",
    description: "18.6 kg collected from H-014 at the north slope.",
    status: "complete",
  },
  {
    label: "Transport logged",
    date: "19 Jun 2026 · 10:15",
    description: "Moved to Wildframe Foods processing room, Munnar.",
    status: "complete",
  },
  {
    label: "Extraction started",
    date: "19 Jun 2026 · 13:30",
    description: "Cold extraction recorded at 28°C. No additives.",
    status: "complete",
  },
  {
    label: "Lab result attached",
    date: "20 Jun 2026 · 09:10",
    description: "Moisture and HMF within the HiveEase quality guardrails.",
    status: "complete",
  },
  {
    label: "Packed for dispatch",
    date: "Planned · 21 Jun 2026",
    description: "Glass jar lot HC-26-0619-014, 250g format.",
    status: "planned",
  },
];

const navItems: { href: string; label: string; icon: LucideIcon }[] = [
  { href: "/", label: "Overview", icon: Home },
  { href: "/hives", label: "My hives", icon: Hexagon },
  { href: "/batches", label: "Harvest batches", icon: Boxes },
  { href: "/monitoring", label: "Field monitoring", icon: Activity },
  { href: "/processor", label: "Processor desk", icon: Factory },
  { href: "/lab", label: "Lab & quality", icon: FlaskConical },
  { href: "/community", label: "Community", icon: Users },
  { href: "/verify", label: "Verify a batch", icon: ShieldCheck },
];

function useStoredState<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const stored = window.localStorage.getItem(key);
      return stored ? (JSON.parse(stored) as T) : initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* browser storage unavailable */
    }
  }, [key, value]);
  return [value, setValue] as const;
}

function migrateBatchesTo2026(batches: HarvestBatch[]) {
  return batches.map((batch) => ({
    ...batch,
    batchId: batch.batchId.replace(/^HC-25-/, "HC-26-"),
    harvestDate: batch.harvestDate.replaceAll("2025", "2026"),
  }));
}

function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-3" data-testid="brand-hive-ease">
      <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-white shadow-sm">
        <img
          src="/HiveEase.png"
          alt="HiveEase"
          className="h-9 w-9 object-contain"
        />
      </div>
      {!compact && (
        <div>
          <p className="font-display text-lg leading-none">HiveEase</p>
          <p className="mt-1 font-data text-[9px] uppercase tracking-[.16em] text-sidebar-foreground/55">
            Field to jar
          </p>
        </div>
      )}
    </div>
  );
}

function Badge({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: "good" | "warn" | "bad" | "neutral" | "accent";
}) {
  const tones = {
    good: "bg-emerald-100 text-emerald-800 border-emerald-200",
    warn: "bg-amber-100 text-amber-900 border-amber-200",
    bad: "bg-rose-100 text-rose-800 border-rose-200",
    accent: "bg-teal-100 text-teal-900 border-teal-200",
    neutral: "bg-muted text-muted-foreground border-border",
  };
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-[.09em] ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "outline";
}) {
  const styles = {
    primary:
      "bg-primary text-primary-foreground hover:bg-[hsl(35_92%_46%)] shadow-sm",
    secondary: "bg-secondary text-secondary-foreground hover:bg-accent",
    ghost: "text-muted-foreground hover:bg-muted hover:text-foreground",
    outline:
      "border border-border bg-card text-foreground hover:border-primary hover:bg-primary/5",
  };
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-3.5 py-2.5 text-sm font-bold transition-all duration-200 active:scale-[.98] disabled:pointer-events-none disabled:opacity-50 ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

function MetricCard({
  label,
  value,
  detail,
  icon: Icon,
  tone = "amber",
}: {
  label: string;
  value: string;
  detail: string;
  icon: LucideIcon;
  tone?: "amber" | "teal" | "coral" | "ink";
}) {
  const colors = {
    amber: "bg-primary/15 text-primary-foreground",
    teal: "bg-teal-100 text-teal-800",
    coral: "bg-rose-100 text-rose-800",
    ink: "bg-secondary text-secondary-foreground",
  };
  return (
    <div
      className="lift soft-shadow rounded-xl border border-card-border bg-card p-4"
      data-testid={`metric-${label.toLowerCase().replaceAll(" ", "-")}`}
    >
      <div className="flex items-start justify-between">
        <span
          className={`flex h-9 w-9 items-center justify-center rounded-lg ${colors[tone]}`}
        >
          <Icon size={17} />
        </span>
        <TrendingUp size={15} className="text-emerald-600" />
      </div>
      <p className="mt-4 text-xs font-semibold text-muted-foreground">
        {label}
      </p>
      <p className="mt-1 font-display text-3xl">{value}</p>
      <p className="mt-1 text-xs text-muted-foreground">{detail}</p>
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  detail,
  action,
}: {
  eyebrow?: string;
  title: string;
  detail?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-5 flex items-end justify-between gap-3">
      <div>
        {eyebrow && (
          <p className="font-data text-[10px] uppercase tracking-[.18em] text-primary">
            {eyebrow}
          </p>
        )}
        <h2 className="mt-1 font-display text-2xl text-foreground sm:text-3xl">
          {title}
        </h2>
        {detail && (
          <p className="mt-1 text-sm text-muted-foreground">{detail}</p>
        )}
      </div>
      {action}
    </div>
  );
}

function EmptyState({
  icon: Icon,
  title,
  detail,
  action,
}: {
  icon: LucideIcon;
  title: string;
  detail: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex min-h-56 flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/50 p-7 text-center">
      <Icon size={27} className="text-primary" />
      <h3 className="mt-3 font-display text-xl">{title}</h3>
      <p className="mt-1 max-w-sm text-sm text-muted-foreground">{detail}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

function HiveModal({
  editing,
  onClose,
  onSave,
}: {
  editing?: Hive;
  onClose: () => void;
  onSave: (hive: Hive) => void;
}) {
  const [form, setForm] = useState<Hive>(
    editing ?? {
      id: `H-${String(Math.floor(Math.random() * 89) + 10)}`,
      location: "",
      colony: "Apis cerana",
      status: "Healthy",
      temperature: 34,
      humidity: 60,
      weight: 30,
      battery: 100,
      health: "Newly registered",
      lastInspection: "Not inspected",
    },
  );
  const update = (key: keyof Hive, value: string) =>
    setForm((current) => ({
      ...current,
      [key]: ["temperature", "humidity", "weight", "battery"].includes(key)
        ? Number(value)
        : value,
    }));
  return (
    <Modal
      title={editing ? `Edit ${editing.id}` : "Register a hive"}
      onClose={onClose}
    >
      <form
        onSubmit={(event) => {
          event.preventDefault();
          onSave(form);
          onClose();
        }}
        className="space-y-4"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            label="Hive ID"
            value={form.id}
            onChange={(e) => update("id", e.target.value)}
            required
          />
          <Field
            label="Location"
            placeholder="e.g. Munnar · North slope"
            value={form.location}
            onChange={(e) => update("location", e.target.value)}
            required
          />
          <label className="block text-sm font-semibold">
            Colony type
            <select
              className="mt-1.5 w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm"
              value={form.colony}
              onChange={(e) => update("colony", e.target.value)}
            >
              <option>Apis cerana</option>
              <option>Apis mellifera</option>
            </select>
          </label>
          <label className="block text-sm font-semibold">
            Status
            <select
              className="mt-1.5 w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm"
              value={form.status}
              onChange={(e) => update("status", e.target.value)}
            >
              <option>Healthy</option>
              <option>Needs attention</option>
              <option>Inspection due</option>
            </select>
          </label>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <Field
            label="Temperature °C"
            type="number"
            value={form.temperature}
            onChange={(e) => update("temperature", e.target.value)}
          />
          <Field
            label="Humidity %"
            type="number"
            value={form.humidity}
            onChange={(e) => update("humidity", e.target.value)}
          />
          <Field
            label="Weight kg"
            type="number"
            value={form.weight}
            onChange={(e) => update("weight", e.target.value)}
          />
        </div>
        <div className="flex justify-end gap-2 border-t border-border pt-4">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit">
            <Check size={16} />
            Save hive
          </Button>
        </div>
      </form>
    </Modal>
  );
}

function BatchModal({
  hives,
  onClose,
  onSave,
}: {
  hives: Hive[];
  onClose: () => void;
  onSave: (batch: HarvestBatch) => void;
}) {
  const [form, setForm] = useState<HarvestBatch>({
    batchId: `HC-26-${new Date().toISOString().slice(5, 10).replace("-", "")}-${String(Math.floor(Math.random() * 80) + 10)}`,
    hiveId: hives[0]?.id ?? "",
    harvestDate: "20 Jun 2026",
    location: hives[0]?.location ?? "",
    quantity: 10,
    floralSource: "Cardamom blossom",
    stage: "Harvest recorded",
    processingDetails: "Pending processor intake",
    qualityResults: "Lab sample pending",
    packaging: "Awaiting pack plan",
    blockchainStatus: "Demo record · verification planned",
  });
  const update = (key: keyof HarvestBatch, value: string) =>
    setForm((current) => ({
      ...current,
      [key]: key === "quantity" ? Number(value) : value,
      ...(key === "hiveId"
        ? { location: hives.find((hive) => hive.id === value)?.location ?? "" }
        : {}),
    }));
  return (
    <Modal title="Create harvest batch" onClose={onClose}>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          onSave(form);
          onClose();
        }}
        className="space-y-4"
      >
        <div className="rounded-lg bg-primary/10 p-3 text-sm">
          <p className="font-data text-[10px] uppercase tracking-widest text-primary">
            Generated batch ID
          </p>
          <p className="mt-1 font-data font-bold">{form.batchId}</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm font-semibold">
            Source hive
            <select
              className="mt-1.5 w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm"
              value={form.hiveId}
              onChange={(e) => update("hiveId", e.target.value)}
            >
              {hives.map((hive) => (
                <option key={hive.id}>{hive.id}</option>
              ))}
            </select>
          </label>
          <Field
            label="Harvest date"
            value={form.harvestDate}
            onChange={(e) => update("harvestDate", e.target.value)}
            required
          />
          <Field
            label="Quantity (kg)"
            type="number"
            value={form.quantity}
            onChange={(e) => update("quantity", e.target.value)}
            required
          />
          <Field
            label="Floral source"
            value={form.floralSource}
            onChange={(e) => update("floralSource", e.target.value)}
            required
          />
        </div>
        <label className="block text-sm font-semibold">
          Field notes
          <textarea
            className="mt-1.5 min-h-20 w-full resize-y rounded-lg border border-input bg-background px-3 py-2.5 text-sm"
            value={form.processingDetails}
            onChange={(e) => update("processingDetails", e.target.value)}
          />
        </label>
        <div className="flex justify-end gap-2 border-t border-border pt-4">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit">
            <Plus size={16} />
            Create batch
          </Button>
        </div>
      </form>
    </Modal>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  required = false,
}: {
  label: string;
  value: string | number;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
}) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";

  return (
    <label className="block text-sm font-semibold">
      {label}

      <div className="relative mt-1.5">
        <input
          className="w-full rounded-lg border border-input bg-background px-3 py-2.5 pr-16 text-sm outline-none transition focus:border-primary"
          type={isPassword && showPassword ? "text" : type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((current) => !current)}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md px-2 py-1 text-xs font-semibold text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        )}
      </div>
    </label>
  );
}

function Modal({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  return (
    <div
      className="fixed inset-0 z-40 flex items-end justify-center bg-foreground/35 p-0 backdrop-blur-sm sm:items-center sm:p-5"
      role="presentation"
    >
      <div
        className="animate-appear max-h-[92dvh] w-full overflow-y-auto rounded-t-2xl border border-border bg-card p-5 shadow-2xl sm:max-w-xl sm:rounded-2xl sm:p-7"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <div className="mb-5 flex items-center justify-between">
          <h2 id="modal-title" className="font-display text-2xl">
            {title}
          </h2>
          <button
            data-testid="button-close-modal"
            aria-label="Close dialog"
            onClick={onClose}
            className="rounded-full p-2 text-muted-foreground hover:bg-muted"
          >
            <X size={18} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

function AuthScreen({ onAuthenticated }: { onAuthenticated: () => void }) {
  const [mode, setMode] = useState<"signin" | "register">("signin");
  const [name, setName] = useState("");
  const [userName, setUserName] = useStoredState<string>(
    "honey-chain-user-name",
    "Naina"
  );
  const [email, setEmail] = useState("asha@aranya.coop");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [authSuccess, setAuthSuccess] = useState("");
  const submit = (event: FormEvent) => {
    event.preventDefault();setAuthError("");

    if (password.trim().length < 6) {
      setAuthError("Password must be at least 6 characters.");
      return;
    }
    if (email.trim() && password.trim() && (mode === "signin" || name.trim())) {
      if (mode === "register") {
        setUserName(name.trim());
        setAuthSuccess("Account created successfully!");
        setTimeout(() => onAuthenticated(), 700);
      
      } else {
        onAuthenticated();
      }
    }
  };
  return (
    <div className="texture flex min-h-[100dvh] items-center justify-center px-4 py-8 sm:px-6">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-2xl border border-border bg-card shadow-2xl lg:grid-cols-[.9fr_1.1fr]">
        <div className="relative hidden overflow-hidden bg-sidebar p-10 text-sidebar-foreground lg:block">
          <div className="hive-pattern absolute inset-0 opacity-45" />
          <div className="relative flex h-full min-h-[520px] flex-col">
            <BrandMark />
            <div className="mt-auto max-w-sm">
              <Badge tone="accent">
                <ShieldCheck size={12} />
                Field to jar
              </Badge>
              <h1 className="mt-5 font-display text-5xl leading-[1.02]">
                Every jar has a place it began.
              </h1>
              <p className="mt-5 text-sm leading-relaxed text-sidebar-foreground/65">
                Keep hives healthy, harvest notes honest, and the journey from
                flower to family easy to verify.
              </p>
            </div>
          </div>
        </div>
        <div className="p-6 sm:p-10">
          <div className="lg:hidden">
            <BrandMark />
          </div>

          <div className="mt-10 max-w-md lg:mt-6">
            <div className="mb-6 flex items-center gap-3">
              <img
                src="/HiveEase.png"
                alt="HiveEase"
                className="h-14 w-14 rounded-xl object-contain"
              />
              <div>
                <p className="font-display text-2xl font-semibold">HiveEase</p>
                <p className="font-data text-[10px] uppercase tracking-[.16em] text-muted-foreground">
                  Field to jar
                </p>
              </div>
            </div>
            <p className="font-data text-[10px] uppercase tracking-[.18em] text-primary">
              Workspace access
            </p>
            <h2 className="mt-2 font-display text-4xl">
              {mode === "signin" ? "Welcome back." : "Start your field record."}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {mode === "signin"
                ? "Sign in to continue to your hives, harvests and field signals."
                : "Create a beekeeper profile for the HiveEase demo workspace."}
            </p>
            <div className="mt-6 grid grid-cols-2 rounded-xl bg-muted p-1">
              <button
                type="button"
                onClick={() => {
                  setMode("signin");
                  setAuthError("");
                  setAuthSuccess("");
                }}
                className={`rounded-lg px-4 py-2.5 text-sm font-semibold transition ${
                  mode === "signin"
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground"
                }`}
              >
                Sign in
              </button>

              <button
                type="button"
                onClick={() => {
                  setMode("register");
                  setAuthError("");
                  setAuthSuccess("");
                }}
                className={`rounded-lg px-4 py-2.5 text-sm font-semibold transition ${
                  mode === "register"
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground"
                }`}
              >
                Create account
              </button>
            </div>
            <form className="mt-8 space-y-4" onSubmit={submit}>
              {mode === "register" && (
                <Field
                  label="Full name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="e.g. Naina"
                  required
                />
              )}
              <Field
                label="Email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
              <Field
                label="Password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter any demo password"
                required
              />
              {mode === "signin" && (
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 text-xs text-muted-foreground">
                    <input
                      type="checkbox"
                      className="h-4 w-4 rounded border-input accent-primary"
                    />
                    Remember me
                  </label>

                  <button
                    type="button"
                    onClick={() => alert("Password reset is a demo feature.")}
                    className="text-xs font-semibold text-primary hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>
              )}
              {authSuccess && (
                <p className="text-xs font-medium text-green-600">
                  {authSuccess}
                </p>
              )}
              
              {authError && (
                <p className="text-xs font-medium text-destructive">
                  {authError}
                </p>
              )}
              <Button
                type="submit"
                className="mt-2 w-full"
                data-testid="button-auth-submit"
              >
                <ShieldCheck size={16} />
                {mode === "signin"
                  ? "Enter workspace"
                  : "Create beekeeper profile"}
              </Button>
            </form>
            <div className="mt-6 flex items-center justify-between gap-3 border-t border-border pt-5 text-xs">
              <span className="text-muted-foreground">
                {mode === "signin"
                  ? "New to HiveEase?"
                  : "Already have a profile?"}
              </span>
              <button
                type="button"
                className="font-bold text-teal-700 underline-offset-4 hover:underline"
                onClick={() =>
                  setMode(mode === "signin" ? "register" : "signin")
                }
                data-testid="button-toggle-auth-mode"
              >
                {mode === "signin"
                  ? "Register as beekeeper"
                  : "Sign in instead"}
              </button>
            </div>
            <p className="mt-6 rounded-lg bg-muted p-3 text-[11px] leading-relaxed text-muted-foreground">
              <ShieldAlert size={14} className="mr-1 inline text-primary" />
              This is a local demo access screen. Account verification and
              server-side sessions will be connected in the next version.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Layout({
  children,
  onSignOut,
  userName,
}: {
  children: ReactNode;
  onSignOut: () => void;
  userName: string;
}) {
  const [location, setLocation] = useLocation();
  const [mobileMenu, setMobileMenu] = useState(false);
  const [workspaceOpen, setWorkspaceOpen] = useState(false);
  const [workspace, setWorkspace] = useState("Aranya Co-op");
  const current =
    navItems.find((item) => item.href === location)?.label ?? "Overview";
  return (
    <div className="texture min-h-[100dvh] md:flex">
      <aside
        className={`fixed inset-y-0 left-0 z-30 flex w-[252px] flex-col bg-sidebar px-4 py-5 text-sidebar-foreground transition-transform duration-300 md:translate-x-0 ${mobileMenu ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex items-center justify-between px-2">
          <BrandMark />
          <button
            className="rounded-lg p-2 text-sidebar-foreground/60 hover:bg-sidebar-accent md:hidden"
            aria-label="Close navigation"
            onClick={() => setMobileMenu(false)}
          >
            <X size={18} />
          </button>
        </div>
        <div className="mt-9 px-2">
          <p className="font-data text-[9px] uppercase tracking-[.2em] text-sidebar-foreground/45">
            Workspace
          </p>
          <div className="relative mt-2">
            <button
              type="button"
              onClick={() => setWorkspaceOpen((open) => !open)}
              className="flex items-center text-sm font-semibold hover:text-sidebar-foreground"
            >
              {workspace}
              <span className="ml-1 text-sidebar-foreground/40">⌄</span>
            </button>

            {workspaceOpen && (
              <div className="absolute left-0 top-8 z-50 w-48 rounded-lg border border-sidebar-border bg-sidebar p-1 shadow-lg">
                {["Aranya Co-op", "Hive Ease Demo", "Honey Collective"].map(
                  (item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => {
                        setWorkspace(item);
                        setWorkspaceOpen(false);
                      }}
                      className="w-full rounded-md px-3 py-2 text-left text-xs font-medium hover:bg-sidebar-accent"
                    >
                      {item}
                    </button>
                  ),
                )}
              </div>
            )}
          </div>
        </div>
        <nav className="mt-5 flex-1 space-y-1" aria-label="Main navigation">
          {navItems.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setMobileMenu(false)}
              data-testid={`link-nav-${label.toLowerCase().replaceAll(" ", "-")}`}
              className={`group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${location === href ? "bg-sidebar-primary font-bold text-sidebar-primary-foreground" : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"}`}
            >
              <Icon size={17} strokeWidth={location === href ? 2.5 : 1.8} />
              <span>{label}</span>
              {href === "/verify" && (
                <span className="ml-auto rounded bg-sidebar-foreground/10 px-1.5 py-0.5 font-data text-[9px]">
                  QR
                </span>
              )}
            </Link>
          ))}
        </nav>
        <div className="rounded-xl border border-sidebar-border bg-sidebar-accent/60 p-3">
          <div className="flex items-center gap-2">
            <CloudSun size={16} className="text-primary" />
            <span className="text-xs font-bold">Munnar field kit</span>
          </div>
          <p className="mt-2 text-[11px] leading-relaxed text-sidebar-foreground/60">
            Last synced 2 min ago · Works offline
          </p>
          <div className="mt-3 h-1 rounded-full bg-sidebar-foreground/10">
            <div className="h-1 w-[88%] rounded-full bg-primary" />
          </div>
        </div>
        <div className="mt-4 flex items-center gap-3 border-t border-sidebar-border pt-4">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-extrabold text-primary-foreground">
            N
          </div>
          <div className="min-w-0">
            <p className="truncate text-xs font-bold">{userName}</p>
            <p className="truncate text-[10px] text-sidebar-foreground/50">
              Field lead
            </p>
          </div>
          <button
            type="button"
            className="ml-auto rounded-md p-1.5 text-sidebar-foreground/45 hover:bg-sidebar-accent hover:text-sidebar-foreground"
            aria-label="Sign out"
            onClick={onSignOut}
          >
            <Settings2 size={15} />
          </button>
        </div>
      </aside>
      {mobileMenu && (
        <button
          className="fixed inset-0 z-20 bg-foreground/30 md:hidden"
          aria-label="Close navigation overlay"
          onClick={() => setMobileMenu(false)}
        />
      )}
      <div className="min-w-0 flex-1 md:pl-[252px]">
        <header className="sticky top-0 z-10 flex h-[70px] items-center justify-between border-b border-border bg-background/90 px-4 backdrop-blur-md sm:px-7">
          <div className="flex items-center gap-3">
            <button
              className="rounded-lg p-2 hover:bg-muted md:hidden"
              aria-label="Open navigation"
              onClick={() => setMobileMenu(true)}
            >
              <Menu size={21} />
            </button>
            <div className="md:hidden">
              <BrandMark compact />
            </div>
            <div className="hidden md:block">
              <p className="font-data text-[9px] uppercase tracking-[.2em] text-muted-foreground">
                Field operations / {current}
              </p>
              <p className="mt-1 text-sm font-bold">
                Tuesday, 25 August 2026{" "}
                <span className="ml-1 font-normal text-muted-foreground">
                  · Kerala
                </span>
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
            <div className="hidden items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs text-muted-foreground sm:flex">
              <CloudSun size={14} className="text-primary" /> 28°C · Partly
              cloudy
            </div>
            <button
              aria-label="View alerts"
              data-testid="button-alerts"
              className="relative rounded-lg p-2 text-muted-foreground hover:bg-muted"
            >
              <AlertTriangle size={18} />
              <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-rose-500" />
            </button>
            <div className="hidden h-8 w-px bg-border sm:block" />
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-xs font-extrabold text-secondary-foreground">
              N
            </div>
          </div>
        </header>
        <main className="mx-auto max-w-[1480px] px-4 py-7 sm:px-7 lg:px-10">
          {children}
        </main>
      </div>
    </div>
  );
}

function Overview({
  hives,
  batches,
  onNewHive,
  onNewBatch,
  setLocation,
}: {
  hives: Hive[];
  batches: HarvestBatch[];
  onNewHive: () => void;
  onNewBatch: () => void;
  setLocation: (path: string) => void;
}) {
  const attention = hives.filter((hive) => hive.status !== "Healthy").length;
  return (
    <div className="animate-appear space-y-8">
      <div className="relative overflow-hidden rounded-2xl bg-sidebar p-6 text-sidebar-foreground shadow-lg sm:p-8">
        <div className="hive-pattern absolute inset-0 opacity-50" />
        <div className="relative max-w-2xl">
          <Badge tone="accent">
            <Sparkles size={11} /> Thursday field brief
          </Badge>

          <h1 className="mt-4 max-w-xl font-display text-4xl leading-[1.05] sm:text-5xl">
            Good honey starts with a{" "}
            <em className="text-primary">good record.</em>
          </h1>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-sidebar-foreground/65">
            You have {attention} hive{attention === 1 ? "" : "s"} that need a
            closer look today. Keep the field notes honest and every jar can
            tell its story.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <Button onClick={onNewBatch}>
              <Plus size={16} />
              Record harvest
            </Button>
            <Button variant="secondary" onClick={onNewHive}>
              <Hexagon size={16} />
              Add hive
            </Button>
          </div>
        </div>
        <div className="absolute -right-4 -top-12 hidden h-64 w-64 rounded-full border-[28px] border-primary/20 sm:block" />
        <div className="absolute bottom-5 right-10 hidden h-20 w-20 rounded-full border border-primary/40 sm:block" />
      </div>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <MetricCard
          label="Active hives"
          value={String(hives.length)}
          detail={`${hives.filter((h) => h.status === "Healthy").length} reporting healthy`}
          icon={Hexagon}
          tone="amber"
        />
        <MetricCard
          label="Honey this season"
          value="164.8 kg"
          detail="+12.4 kg vs last week"
          icon={Weight}
          tone="teal"
        />
        <MetricCard
          label="Batches in chain"
          value={String(batches.length + 4)}
          detail="3 need an update"
          icon={Boxes}
          tone="coral"
        />
        <MetricCard
          label="Traceability"
          value="96%"
          detail="Records complete"
          icon={ShieldCheck}
          tone="ink"
        />
      </div>
      <div className="grid gap-6 xl:grid-cols-[1.35fr_.65fr]">
        <section className="rounded-xl border border-card-border bg-card p-5 sm:p-6">
          <SectionHeading
            eyebrow="Live field board"
            title="Hive pulse"
            detail="Latest readings from your connected field sensors."
            action={
              <Link
                href="/hives"
                className="inline-flex items-center gap-1 text-xs font-bold text-teal-700 hover:text-primary"
                data-testid="link-view-all-hives"
              >
                View all <ChevronRight size={14} />
              </Link>
            }
          />
          <div className="space-y-2">
            {hives.slice(0, 4).map((hive) => (
              <HiveRow key={hive.id} hive={hive} />
            ))}
          </div>
        </section>
        <section className="rounded-xl border border-card-border bg-card p-5 sm:p-6">
          <SectionHeading
            eyebrow="Needs your eyes"
            title="Field alerts"
            action={<Badge tone="bad">{alerts.length} open</Badge>}
          />
          <div className="space-y-4">
            {alerts.map((alert) => (
              <AlertRow key={alert.title} alert={alert} />
            ))}
          </div>
          <Button
            variant="outline"
            className="mt-5 w-full"
            onClick={() => setLocation("/monitoring")}
          >
            Open monitoring desk <ChevronRight size={15} />
          </Button>
        </section>
      </div>
      <div className="grid gap-6 lg:grid-cols-[.8fr_1.2fr]">
        <section className="rounded-xl border border-card-border bg-card p-5 sm:p-6">
          <SectionHeading
            eyebrow="Forecast"
            title="Yield outlook"
            detail="Model estimate based on hive weight and bloom notes."
          />
          <div className="flex items-end gap-5">
            <div>
              <p className="font-display text-5xl">
                182<span className="text-2xl">kg</span>
              </p>
              <p className="mt-1 text-xs text-emerald-700">
                Likely harvest by 30 Jun
              </p>
            </div>
            <div className="mb-1 h-16 flex-1">
              <div className="flex h-full items-end gap-1.5">
                {[38, 43, 36, 52, 59, 67, 73, 81, 88, 95].map(
                  (height, index) => (
                    <div
                      key={index}
                      className={`flex-1 rounded-t-sm ${index > 6 ? "bg-primary" : "bg-accent"}`}
                      style={{ height: `${height}%` }}
                    />
                  ),
                )}
              </div>
            </div>
          </div>
          <div className="mt-5 flex items-center justify-between border-t border-border pt-4 text-xs">
            <span className="text-muted-foreground">Confidence window</span>
            <span className="font-bold">± 14.6 kg</span>
          </div>
        </section>
        <section className="rounded-xl border border-card-border bg-card p-5 sm:p-6">
          <SectionHeading
            eyebrow="Latest movement"
            title="Batch journey"
            detail="Your most recently updated records."
            action={
              <Link
                href="/batches"
                className="text-xs font-bold text-teal-700"
                data-testid="link-view-all-batches"
              >
                See all batches
              </Link>
            }
          />
          <div className="space-y-3">
            {batches.slice(0, 3).map((batch) => (
              <div
                key={batch.batchId}
                className="lift flex items-center justify-between rounded-lg border border-border p-3"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
                    <Package size={17} />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-data text-xs font-bold">
                      {batch.batchId}
                    </p>
                    <p className="mt-1 truncate text-xs text-muted-foreground">
                      {batch.floralSource} · {batch.quantity} kg
                    </p>
                  </div>
                </div>
                <Badge tone={batch.stage === "Packed" ? "good" : "warn"}>
                  {batch.stage}
                </Badge>
              </div>
            ))}
          </div>
        </section>
      </div>
      {/* System Standards & Security */}
      <section className="rounded-2xl border border-border bg-card p-5 shadow-sm">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
            <ShieldCheck size={20} />
          </div>

          <div>
            <h2 className="font-display text-xl font-semibold">
              System Standards & Security
            </h2>

            <p className="mt-1 text-sm text-muted-foreground">
              Standards and security practices supporting trusted honey
              traceability and beekeeping telemetry.
            </p>
          </div>
        </div>

        <div className="mt-5 grid gap-3 md:grid-cols-2">
          <div className="rounded-xl border border-border p-4">
            <p className="text-sm font-bold">Asset Tokenization</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Ethereum ERC-1155 Multi-Token Standard
            </p>
            <Badge tone="warn">Proposed architecture</Badge>
          </div>

          <div className="rounded-xl border border-border p-4">
            <p className="text-sm font-bold">IoT Telemetry</p>
            <p className="mt-1 text-xs text-muted-foreground">
              OASIS MQTT Version 5.0 for low-bandwidth telemetry
            </p>
            <Badge tone="good">Protocol standard</Badge>
          </div>
          <div className="rounded-xl border border-border p-4">
            <p className="text-sm font-bold">API Security</p>
            <p className="mt-1 text-xs text-muted-foreground">
              OWASP Top 10 API Security Risks
            </p>
            <Badge tone="good">Security guidance</Badge>
          </div>

          <div className="rounded-xl border border-border p-4">
            <p className="text-sm font-bold">Data Integrity</p>
            <p className="mt-1 text-xs text-muted-foreground">
              ISO/IEC 27001 information security framework
            </p>
            <Badge tone="good">Security framework</Badge>
          </div>
        </div>
      </section>
    </div>
  );
}

function HiveRow({
  hive,
  onEdit,
}: {
  hive: Hive;
  onEdit?: (hive: Hive) => void;
}) {
  const tone =
    hive.status === "Healthy"
      ? "good"
      : hive.status === "Needs attention"
        ? "bad"
        : "warn";
  return (
    <div
      className="group flex items-center gap-3 rounded-lg border border-transparent p-2 transition hover:border-border hover:bg-muted/50"
      data-testid={`row-hive-${hive.id}`}
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
        <Hexagon size={18} />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <p className="font-data text-xs font-bold">{hive.id}</p>
          <Badge tone={tone}>{hive.status}</Badge>
        </div>
        <p className="mt-1 truncate text-xs text-muted-foreground">
          {hive.location}
        </p>
      </div>
      <div className="hidden items-center gap-4 text-right sm:flex">
        <div>
          <p className="font-data text-sm">{hive.temperature}°</p>
          <p className="text-[10px] text-muted-foreground">temp</p>
        </div>
        <div>
          <p className="font-data text-sm">{hive.weight} kg</p>
          <p className="text-[10px] text-muted-foreground">weight</p>
        </div>
      </div>
      {onEdit && (
        <button
          className="rounded-md p-2 text-muted-foreground opacity-0 transition hover:bg-muted group-hover:opacity-100"
          aria-label={`Edit ${hive.id}`}
          data-testid={`button-edit-hive-${hive.id}`}
          onClick={() => onEdit(hive)}
        >
          <Pencil size={15} />
        </button>
      )}
    </div>
  );
}

function AlertRow({ alert }: { alert: Alert }) {
  return (
    <div
      className="flex gap-3"
      data-testid={`alert-${alert.title.toLowerCase().replaceAll(" ", "-")}`}
    >
      <div
        className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${alert.severity === "High" ? "bg-rose-100 text-rose-700" : alert.severity === "Medium" ? "bg-amber-100 text-amber-800" : "bg-secondary text-secondary-foreground"}`}
      >
        <AlertTriangle size={14} />
      </div>
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <p className="text-xs font-bold">{alert.title}</p>
          <span className="text-[10px] text-muted-foreground">
            {alert.time}
          </span>
        </div>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
          {alert.description}
        </p>
      </div>
    </div>
  );
}

function HivesPage({
  hives,
  onAdd,
  onEdit,
}: {
  hives: Hive[];
  onAdd: () => void;
  onEdit: (hive: Hive) => void;
}) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const visible = hives.filter(
    (hive) =>
      (filter === "All" || hive.status === filter) &&
      `${hive.id} ${hive.location} ${hive.colony}`
        .toLowerCase()
        .includes(search.toLowerCase()),
  );
  return (
    <div className="animate-appear space-y-6">
      <SectionHeading
        eyebrow="Field inventory"
        title="My hives"
        detail="A living view of every colony in your care."
        action={
          <Button onClick={onAdd}>
            <Plus size={16} />
            Register hive
          </Button>
        }
      />
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={16}
            className="absolute left-3 top-3 text-muted-foreground"
          />
          <input
            data-testid="input-search-hives"
            aria-label="Search hives"
            className="w-full rounded-lg border border-input bg-card py-2.5 pl-9 pr-3 text-sm outline-none focus:border-primary"
            placeholder="Search by ID, location or colony"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-2 overflow-x-auto">
          {["All", "Healthy", "Needs attention", "Inspection due"].map(
            (item) => (
              <button
                data-testid={`button-filter-${item.toLowerCase().replaceAll(" ", "-")}`}
                key={item}
                onClick={() => setFilter(item)}
                className={`whitespace-nowrap rounded-lg border px-3 py-2 text-xs font-bold transition ${filter === item ? "border-primary bg-primary/15 text-foreground" : "border-border bg-card text-muted-foreground hover:border-primary"}`}
              >
                {item}
              </button>
            ),
          )}
        </div>
      </div>
      <div className="grid gap-3">
        {visible.length ? (
          visible.map((hive) => (
            <div
              key={hive.id}
              className="rounded-xl border border-card-border bg-card p-3 sm:p-4"
            >
              <HiveRow hive={hive} onEdit={onEdit} />
              <div className="mt-3 grid grid-cols-2 gap-2 border-t border-border pt-3 sm:grid-cols-4">
                <SmallReading
                  icon={Thermometer}
                  value={`${hive.temperature}°C`}
                  label="Temperature"
                />
                <SmallReading
                  icon={Droplets}
                  value={`${hive.humidity}%`}
                  label="Humidity"
                />
                <SmallReading
                  icon={Weight}
                  value={`${hive.weight} kg`}
                  label="Hive weight"
                />
                <SmallReading
                  icon={HeartPulse}
                  value={hive.health}
                  label="Colony health"
                />
              </div>
            </div>
          ))
        ) : (
          <EmptyState
            icon={Search}
            title="No hives match"
            detail="Try another location, hive ID or status filter."
            action={
              <Button
                variant="outline"
                onClick={() => {
                  setSearch("");
                  setFilter("All");
                }}
              >
                Clear filters
              </Button>
            }
          />
        )}
      </div>
    </div>
  );
}

function SmallReading({
  icon: Icon,
  value,
  label,
}: {
  icon: LucideIcon;
  value: string;
  label: string;
}) {
  return (
    <div className="flex items-center gap-2 rounded-lg bg-muted/60 p-2">
      <Icon size={14} className="shrink-0 text-primary" />
      <div className="min-w-0">
        <p className="truncate text-xs font-bold">{value}</p>
        <p className="truncate text-[10px] text-muted-foreground">{label}</p>
      </div>
    </div>
  );
}

function BatchesPage({
  batches,
  hives,
  onAdd,
}: {
  batches: HarvestBatch[];
  hives: Hive[];
  onAdd: () => void;
}) {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<HarvestBatch | null>(null);
  const visible = batches.filter((batch) =>
    `${batch.batchId} ${batch.floralSource} ${batch.location}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );
  return (
    <div className="animate-appear space-y-6">
      <SectionHeading
        eyebrow="Chain of custody"
        title="Harvest batches"
        detail="From comb to container, with the record always attached."
        action={
          <Button onClick={onAdd}>
            <Plus size={16} />
            Create batch
          </Button>
        }
      />
      <div className="relative max-w-xl">
        <Search
          size={16}
          className="absolute left-3 top-3 text-muted-foreground"
        />
        <input
          data-testid="input-search-batches"
          aria-label="Search harvest batches"
          className="w-full rounded-lg border border-input bg-card py-2.5 pl-9 pr-3 text-sm outline-none focus:border-primary"
          placeholder="Search batch ID, floral source or place"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      {visible.length ? (
        <div className="grid gap-3">
          {visible.map((batch) => (
            <button
              key={batch.batchId}
              data-testid={`card-batch-${batch.batchId}`}
              onClick={() => setSelected(batch)}
              className="lift w-full rounded-xl border border-card-border bg-card p-4 text-left sm:p-5"
            >
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
                    <Package size={20} />
                  </div>
                  <div>
                    <p className="font-data text-sm font-bold">
                      {batch.batchId}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {batch.floralSource} · {batch.location}
                    </p>
                  </div>
                </div>
                <Badge
                  tone={
                    batch.stage === "Packed" ||
                    batch.stage === "Quality cleared"
                      ? "good"
                      : "warn"
                  }
                >
                  {batch.stage}
                </Badge>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3 border-t border-border pt-3 sm:grid-cols-4">
                <SmallReading
                  icon={CalendarDays}
                  value={batch.harvestDate}
                  label="Harvested"
                />
                <SmallReading
                  icon={Weight}
                  value={`${batch.quantity} kg`}
                  label="Quantity"
                />
                <SmallReading
                  icon={ShieldCheck}
                  value="Demo status"
                  label="Blockchain"
                />
                <SmallReading
                  icon={Truck}
                  value={batch.packaging.split(" · ")[0]}
                  label="Packaging"
                />
              </div>
            </button>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={Boxes}
          title="No batches yet"
          detail="Create your first harvest record to start a traceable journey."
          action={
            <Button onClick={onAdd}>
              <Plus size={16} />
              Create harvest batch
            </Button>
          }
        />
      )}
      {selected && (
        <BatchDetail
          batch={selected}
          hives={hives}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  );
}

function BatchDetail({
  batch,
  hives,
  onClose,
}: {
  batch: HarvestBatch;
  hives: Hive[];
  onClose: () => void;
}) {
  const hive = hives.find((item) => item.id === batch.hiveId);
  return (
    <Modal title={batch.batchId} onClose={onClose}>
      <div className="space-y-5">
        <div className="flex flex-wrap gap-2">
          <Badge tone="good">
            <CircleCheck size={12} />
            Trace complete to date
          </Badge>
          <Badge tone="warn">Blockchain planned</Badge>
          <div className="rounded-2xl border bg-muted/30 p-4 text-center">
            <p className="text-sm font-bold">Batch verification QR</p>
            <div className="mx-auto mt-3 h-40 w-40 rounded-xl bg-white p-2 shadow">
              <img
                src={`https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(
                  `${window.location.origin}/verify?batch=${batch.batchId}`,
                )}`}
                alt={`QR code for ${batch.batchId}`}
                className="h-full w-full object-contain"
              />
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              Scan to verify {batch.batchId}
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <SmallReading
            icon={Hexagon}
            value={batch.hiveId}
            label="Source hive"
          />
          <SmallReading
            icon={MapPin}
            value={hive?.location ?? batch.location}
            label="Origin"
          />
          <SmallReading
            icon={Weight}
            value={`${batch.quantity} kg`}
            label="Harvest quantity"
          />
          <SmallReading
            icon={Leaf}
            value={batch.floralSource}
            label="Floral source"
          />
        </div>
        <div>
          <p className="font-data text-[10px] uppercase tracking-widest text-muted-foreground">
            Journey timeline
          </p>
          <div className="mt-3 space-y-0">
            {timeline.map((event, index) => (
              <div
                key={event.label}
                className="relative flex gap-3 pb-5 last:pb-0"
              >
                <div
                  className={`relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 ${event.status === "complete" ? "border-teal-600 bg-teal-100 text-teal-700" : "border-border bg-muted text-muted-foreground"}`}
                >
                  {event.status === "complete" ? (
                    <Check size={12} />
                  ) : (
                    <Timer size={11} />
                  )}
                </div>
                {index < timeline.length - 1 && (
                  <div className="absolute left-3 top-6 h-full w-px bg-border" />
                )}
                <div>
                  <p className="text-sm font-bold">{event.label}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {event.date}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {event.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-lg border border-dashed border-primary/40 bg-primary/5 p-3 text-xs leading-relaxed text-muted-foreground">
          <ShieldAlert size={15} className="mb-1 text-primary" />
          Blockchain anchoring is in{" "}
          <strong className="text-foreground">demo status</strong>. The local
          record is saved in this browser; on-chain verification is planned for
          a future release.
        </div>
      </div>
    </Modal>
  );
}

function MonitoringPage({ hives }: { hives: Hive[] }) {
  const [range, setRange] = useState("24 hours");
  return (
    <div className="animate-appear space-y-6">
      <SectionHeading
        eyebrow="Sensors & signals"
        title="Field monitoring"
        detail="Know what your colonies are telling you before you open the lid."
        action={
          <select
            aria-label="Monitoring time range"
            data-testid="select-monitoring-range"
            className="rounded-lg border border-border bg-card px-3 py-2 text-xs font-bold"
            value={range}
            onChange={(e) => setRange(e.target.value)}
          >
            <option>24 hours</option>
            <option>7 days</option>
            <option>30 days</option>
          </select>
        }
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <MetricCard
          label="Avg. hive temperature"
          value="35.1°C"
          detail="Within field guardrail"
          icon={Thermometer}
          tone="amber"
        />
        <MetricCard
          label="Foraging activity"
          value="82 / 100"
          detail="Strong since 06:20"
          icon={Activity}
          tone="teal"
        />
        <MetricCard
          label="Sensors online"
          value="4 / 5"
          detail="H-021 needs inspection"
          icon={CloudSun}
          tone="ink"
        />
      </div>
      <div className="grid gap-6 lg:grid-cols-[1.35fr_.65fr]">
        <section className="rounded-xl border border-card-border bg-card p-5 sm:p-6">
          <SectionHeading
            eyebrow={`Temperature / ${range}`}
            title="A steady field"
            detail="Healthy colonies tend to hold a narrow internal range."
          />
          <div className="relative h-52 border-b border-l border-border">
            <div className="absolute inset-x-0 top-0 border-t border-dashed border-border" />
            <div className="absolute inset-x-0 top-1/2 border-t border-dashed border-border" />
            <div className="absolute bottom-0 left-3 top-0 w-px bg-transparent" />
            <svg
              viewBox="0 0 700 190"
              preserveAspectRatio="none"
              className="h-full w-full overflow-visible"
            >
              <path
                d="M0 125 C42 120 52 100 84 108 S140 145 175 104 S220 88 260 95 S314 112 346 78 S400 64 430 91 S487 124 520 78 S565 69 600 52 S657 48 700 39"
                fill="none"
                stroke="hsl(35 92% 52%)"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <path
                d="M0 145 C42 140 52 126 84 132 S140 154 175 128 S220 118 260 124 S314 137 346 110 S400 100 430 120 S487 143 520 112 S565 101 600 92 S657 87 700 81"
                fill="none"
                stroke="hsl(166 44% 38% / .65)"
                strokeWidth="3"
                strokeDasharray="6 8"
              />
            </svg>
            <div className="absolute -bottom-6 inset-x-0 flex justify-between px-1 font-data text-[9px] text-muted-foreground">
              <span>06:00</span>
              <span>12:00</span>
              <span>18:00</span>
              <span>Now</span>
            </div>
          </div>
          <div className="mt-10 flex gap-5 text-xs">
            <span className="flex items-center gap-2">
              <i className="h-2 w-5 rounded-full bg-primary" />
              H-014
            </span>
            <span className="flex items-center gap-2">
              <i className="h-0.5 w-5 border-t-2 border-dashed border-teal-700" />
              H-017
            </span>
          </div>
        </section>
        <section className="rounded-xl border border-card-border bg-card p-5 sm:p-6">
          <SectionHeading
            eyebrow="Action queue"
            title="Alerts"
            detail="Prioritized by the field team."
          />
          <div className="space-y-4">
            {alerts.map((alert) => (
              <AlertRow key={alert.title} alert={alert} />
            ))}
          </div>
        </section>
      </div>
      <section className="rounded-xl border border-card-border bg-card p-5 sm:p-6">
        <SectionHeading eyebrow="Sensor health" title="Connected hives" />
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {hives.slice(0, 4).map((hive) => (
            <div key={hive.id} className="rounded-lg border border-border p-3">
              <div className="flex justify-between">
                <p className="font-data text-xs font-bold">{hive.id}</p>
                <span
                  className={`h-2 w-2 rounded-full ${hive.battery > 70 ? "bg-emerald-500" : "bg-amber-500"}`}
                />
              </div>
              <div className="mt-3 flex justify-between text-xs">
                <span className="text-muted-foreground">Battery</span>
                <span className="font-bold">{hive.battery}%</span>
              </div>
              <div className="mt-2 h-1 rounded-full bg-muted">
                <div
                  className={`h-1 rounded-full ${hive.battery > 70 ? "bg-teal-600" : "bg-primary"}`}
                  style={{ width: `${hive.battery}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function ProcessorPage({
  batches,
  onUpdate,
}: {
  batches: HarvestBatch[];
  onUpdate: (batch: HarvestBatch) => void;
}) {
  const updateStage = (batch: HarvestBatch, stage: string) =>
    onUpdate({ ...batch, stage });
  return (
    <div className="animate-appear space-y-6">
      <SectionHeading
        eyebrow="Partner workspace"
        title="Processor desk"
        detail="Keep every handoff visible from extraction to dispatch."
        action={
          <Badge tone="accent">
            <Factory size={12} />
            Wildframe Foods
          </Badge>
        }
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <MetricCard
          label="Awaiting intake"
          value="2"
          detail="Next handoff today"
          icon={Truck}
          tone="amber"
        />
        <MetricCard
          label="In processing"
          value={String(
            batches.filter((b) => b.stage === "In processing").length + 1,
          )}
          detail="Average 18 hours"
          icon={Factory}
          tone="teal"
        />
        <MetricCard
          label="Packed this month"
          value="38"
          detail="+8 vs May"
          icon={Package}
          tone="ink"
        />
      </div>
      <section className="rounded-xl border border-card-border bg-card p-5 sm:p-6">
        <SectionHeading
          eyebrow="Work queue"
          title="Processing stages"
          detail="Update a stage to keep the consumer journey current."
        />
        <div className="grid gap-3">
          {batches.map((batch) => (
            <div
              key={batch.batchId}
              className="rounded-lg border border-border p-4"
            >
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                  <p className="font-data text-xs font-bold">{batch.batchId}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {batch.quantity} kg · {batch.floralSource}
                  </p>
                </div>
                <select
                  aria-label={`Update stage for ${batch.batchId}`}
                  data-testid={`select-stage-${batch.batchId}`}
                  className="rounded-lg border border-border bg-background px-3 py-2 text-xs font-bold"
                  value={batch.stage}
                  onChange={(e) => updateStage(batch, e.target.value)}
                >
                  <option>Harvest recorded</option>
                  <option>In processing</option>
                  <option>Quality cleared</option>
                  <option>Packed</option>
                </select>
              </div>
              <div className="mt-4 flex gap-1">
                {[
                  "Harvest recorded",
                  "In processing",
                  "Quality cleared",
                  "Packed",
                ].map((stage) => (
                  <div
                    key={stage}
                    className={`h-1.5 flex-1 rounded-full ${["Harvest recorded", "In processing", "Quality cleared", "Packed"].indexOf(batch.stage) >= ["Harvest recorded", "In processing", "Quality cleared", "Packed"].indexOf(stage) ? "bg-primary" : "bg-muted"}`}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      <div className="rounded-xl border border-dashed border-primary/40 bg-primary/5 p-4 text-sm text-muted-foreground">
        <ShieldAlert size={17} className="mr-2 inline text-primary" />
        Processor updates are saved locally for this demo. Blockchain
        transaction signing is{" "}
        <strong className="text-foreground">planned</strong>, not simulated.
      </div>
    </div>
  );
}

function LabPage({
  batches,
  onUpdate,
}: {
  batches: HarvestBatch[];
  onUpdate: (batch: HarvestBatch) => void;
}) {
  const [selected, setSelected] = useState(batches[0]?.batchId ?? "");
  const batch = batches.find((item) => item.batchId === selected);
  const [moisture, setMoisture] = useState("17.4");
  const [hmf, setHmf] = useState("4.1");
  const [saved, setSaved] = useState(false);
  const save = (event: FormEvent) => {
    event.preventDefault();
    if (!batch) return;
    onUpdate({
      ...batch,
      qualityResults: `Moisture ${moisture}% · HMF ${hmf} mg/kg`,
      stage: "Quality cleared",
    });
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2200);
  };
  return (
    <div className="animate-appear space-y-6">
      <SectionHeading
        eyebrow="Quality desk"
        title="Lab & quality"
        detail="Attach clear, human-readable results to a batch."
        action={
          <Badge tone="good">
            <CircleCheck size={12} />
            Method set: FSSAI guardrails
          </Badge>
        }
      />
      <div className="grid gap-6 lg:grid-cols-[.8fr_1.2fr]">
        <section className="rounded-xl border border-card-border bg-card p-5 sm:p-6">
          <SectionHeading eyebrow="Sample queue" title="Choose a sample" />
          <div className="space-y-2">
            {batches.map((item) => (
              <button
                key={item.batchId}
                onClick={() => setSelected(item.batchId)}
                data-testid={`button-select-sample-${item.batchId}`}
                className={`w-full rounded-lg border p-3 text-left transition ${selected === item.batchId ? "border-primary bg-primary/10" : "border-border hover:border-primary/50"}`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-data text-xs font-bold">
                    {item.batchId}
                  </span>
                  <span
                    className={`h-2 w-2 rounded-full ${item.qualityResults.includes("pending") ? "bg-primary" : "bg-emerald-500"}`}
                  />
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  {item.floralSource} · {item.quantity} kg
                </p>
              </button>
            ))}
          </div>
        </section>
        <section className="rounded-xl border border-card-border bg-card p-5 sm:p-6">
          <SectionHeading
            eyebrow="Result entry"
            title={batch?.batchId ?? "No sample selected"}
            detail={batch?.location}
          />
          <form onSubmit={save} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                label="Moisture (%)"
                type="number"
                value={moisture}
                onChange={(e) => setMoisture(e.target.value)}
              />
              <Field
                label="HMF (mg/kg)"
                type="number"
                value={hmf}
                onChange={(e) => setHmf(e.target.value)}
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-lg bg-emerald-50 p-3 text-center">
                <p className="font-data text-[10px] uppercase text-emerald-700">
                  Moisture limit
                </p>
                <p className="mt-1 text-sm font-bold text-emerald-900">
                  &lt; 20%
                </p>
              </div>
              <div className="rounded-lg bg-emerald-50 p-3 text-center">
                <p className="font-data text-[10px] uppercase text-emerald-700">
                  HMF limit
                </p>
                <p className="mt-1 text-sm font-bold text-emerald-900">
                  &lt; 40 mg/kg
                </p>
              </div>
              <div className="rounded-lg bg-secondary p-3 text-center">
                <p className="font-data text-[10px] uppercase text-secondary-foreground">
                  Result
                </p>
                <p className="mt-1 text-sm font-bold text-secondary-foreground">
                  Pass
                </p>
              </div>
            </div>
            <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-border p-3 text-sm">
              <input
                type="checkbox"
                defaultChecked
                className="mt-0.5 accent-[hsl(var(--primary))]"
              />
              <span>
                <strong>Confirm lab method</strong>
                <span className="mt-0.5 block text-xs text-muted-foreground">
                  I have reviewed the sample and readings against current
                  quality guardrails.
                </span>
              </span>
            </label>
            <Button type="submit" className="w-full">
              <FlaskConical size={16} />
              {saved ? "Result saved locally" : "Save quality result"}
            </Button>
          </form>
        </section>
      </div>
    </div>
  );
}

function CommunityPage() {
  const [posts, setPosts] = useStoredState<CommunityPost[]>(
    "honey-chain-posts",
    initialPosts,
  );
  const [body, setBody] = useState("");
  const [liked, setLiked] = useState<string[]>([]);
  const publish = (event: FormEvent) => {
    event.preventDefault();
    if (!body.trim()) return;
    setPosts([
      {
        author: "Naina",
        role: "Field lead · Aranya Co-op",
        body: body.trim(),
        likes: 0,
        time: "Just now",
      },
      ...posts,
    ]);
    setBody("");
  };
  return (
    <div className="animate-appear space-y-6">
      <SectionHeading
        eyebrow="Learn in the open"
        title="Community"
        detail="Practical notes from people caring for bees, honey and the work between."
        action={
          <Badge tone="accent">
            <Users size={12} />
            124 field members
          </Badge>
        }
      />
      <div className="grid gap-6 lg:grid-cols-[1.25fr_.75fr]">
        <div className="space-y-4">
          <form
            onSubmit={publish}
            className="rounded-xl border border-card-border bg-card p-4"
          >
            <label className="text-sm font-bold" htmlFor="community-note">
              Share a field note
            </label>
            <textarea
              id="community-note"
              data-testid="input-community-post"
              className="mt-3 min-h-20 w-full resize-y rounded-lg border border-input bg-background p-3 text-sm outline-none focus:border-primary"
              placeholder="What did you notice today?"
              value={body}
              onChange={(e) => setBody(e.target.value)}
            />
            <div className="mt-3 flex justify-end">
              <Button type="submit" disabled={!body.trim()}>
                <Send size={15} />
                Publish note
              </Button>
            </div>
          </form>
          {posts.map((post, index) => (
            <article
              key={`${post.author}-${index}`}
              className="rounded-xl border border-card-border bg-card p-4 sm:p-5"
            >
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-extrabold text-secondary-foreground">
                  {post.author
                    .split(" ")
                    .map((part) => part[0])
                    .join("")}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <p className="text-sm font-bold">{post.author}</p>
                    <span className="text-[11px] text-muted-foreground">
                      {post.role}
                    </span>
                    <span className="ml-auto text-[11px] text-muted-foreground">
                      {post.time}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-foreground/80">
                    {post.body}
                  </p>
                  <button
                    data-testid={`button-like-post-${index}`}
                    onClick={() => {
                      if (!liked.includes(post.author)) {
                        setLiked([...liked, post.author]);
                        setPosts(
                          posts.map((item) =>
                            item.author === post.author
                              ? { ...item, likes: item.likes + 1 }
                              : item,
                          ),
                        );
                      }
                    }}
                    className={`mt-4 inline-flex items-center gap-1.5 rounded-md px-2 py-1.5 text-xs font-bold ${liked.includes(post.author) ? "bg-primary/15 text-foreground" : "text-muted-foreground hover:bg-muted"}`}
                  >
                    <ThumbsUp size={13} />
                    {post.likes} useful
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
        <aside className="space-y-4">
          <div className="rounded-xl bg-sidebar p-5 text-sidebar-foreground">
            <p className="font-data text-[10px] uppercase tracking-[.18em] text-primary">
              Field note
            </p>
            <h3 className="mt-3 font-display text-2xl">
              Small observations compound.
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-sidebar-foreground/65">
              The best hive records are not long. They are specific enough that
              the next person can make a better decision.
            </p>
            <div className="mt-5 flex items-center gap-2 text-xs text-sidebar-foreground/60">
              <ClipboardCheck size={15} className="text-primary" />
              Share what the sensors cannot.
            </div>
          </div>
          <div className="rounded-xl border border-card-border bg-card p-5">
            <p className="font-data text-[10px] uppercase tracking-widest text-primary">
              Popular this week
            </p>
            <div className="mt-4 space-y-4">
              {[
                "Managing heat in exposed apiaries",
                "A clean sample is a useful sample",
                "Cardamom bloom notes · June",
              ].map((topic, index) => (
                <div key={topic} className="flex gap-3">
                  <span className="font-display text-xl text-primary/60">
                    0{index + 1}
                  </span>
                  <p className="text-sm font-bold leading-snug">{topic}</p>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function IndiaHoneyVarieties() {
  return (
    <section className="mx-auto max-w-4xl rounded-2xl border border-card-border bg-card p-5 sm:p-7">
      <SectionHeading
        eyebrow="India in every drop"
        title="Explore honey varieties across India"
        detail="Every verified batch keeps its floral source and region visible, from Himalayan blooms to coastal forests."
      />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {indiaHoneyVarieties.map((item) => (
          <article
            key={item.region}
            className="rounded-xl border border-border bg-background p-4 transition hover:-translate-y-0.5 hover:border-primary/60"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-data text-[10px] uppercase tracking-[.14em] text-primary">
                {item.region}
              </span>
              <MapPin size={15} className="text-muted-foreground" />
            </div>
            <h3 className="mt-3 font-display text-xl">{item.variety}</h3>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              {item.note}
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2 border-t border-border pt-3 text-xs">
              <div>
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                  Typical batch
                </p>
                <p className="mt-1 font-data font-bold">{item.typicalWeight}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                  Moisture
                </p>
                <p className="mt-1 font-data font-bold">{item.moisture}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                  Harvest window
                </p>
                <p className="mt-1 font-semibold">{item.harvestWindow}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                  Pack format
                </p>
                <p className="mt-1 font-semibold">{item.packSize}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function VerifyPage({ batches }: { batches: HarvestBatch[] }) {
  const [query, setQuery] = useState("");
  const [verified, setVerified] = useState<HarvestBatch | null>(null);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    const batchId = new URLSearchParams(window.location.search).get("batch");
    if (!batchId) return;

    const match = batches.find(
      (batch) => batch.batchId.toLowerCase() === batchId.toLowerCase(),
    );

    if (match) {
      setQuery(match.batchId);
      setVerified(match);
      setSearched(true);
    }
  }, [batches]);
  const verify = (event: FormEvent) => {
    event.preventDefault();
    const match =
      batches.find(
        (batch) => batch.batchId.toLowerCase() === query.trim().toLowerCase(),
      ) ?? batches.find((batch) => batch.batchId.includes(query.trim()));
    setVerified(match ?? null);
    setSearched(true);
  };
  return (
    <div className="animate-appear space-y-7">
      <div className="mx-auto max-w-3xl text-center">
        <Badge tone="accent">
          <QrCode size={12} />
          Consumer view
        </Badge>
        <h1 className="mt-4 font-display text-4xl sm:text-5xl">
          Know your honey.
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
          Scan a jar code or enter the batch ID to see where the honey came
          from, how it was handled and what the lab found.
        </p>
        <form onSubmit={verify} className="mx-auto mt-7 flex max-w-xl gap-2">
          <input
            data-testid="input-verify-batch"
            aria-label="Batch ID to verify"
            className="min-w-0 flex-1 rounded-lg border border-input bg-card px-3 py-3 font-data text-sm outline-none focus:border-primary"
            placeholder="e.g. HC-26-0619-014"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <Button type="submit">
            <Search size={16} />
            Verify
          </Button>
        </form>
        <p className="mt-3 text-[11px] text-muted-foreground">
          Try the demo record{" "}
          <button
            type="button"
            className="font-data font-bold text-teal-700 underline"
            onClick={() => setQuery(batches[0]?.batchId ?? "")}
          >
            {batches[0]?.batchId}
          </button>
        </p>
      </div>
      <div className="mx-auto grid max-w-4xl gap-6 lg:grid-cols-[.75fr_1.25fr]">
        <div className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-card-border bg-card p-6 text-center soft-shadow">
          <div className="hive-pattern flex h-44 w-44 items-center justify-center rounded-2xl border-4 border-primary/40 bg-primary/10">
            <div className="flex h-32 w-32 items-center justify-center rounded-xl bg-white p-2 shadow">
              <img
                src={`https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(
                  `${window.location.origin}/verify?batch=${batches[0]?.batchId ?? ""}`,
                )}`}
                alt={`QR code for ${batches[0]?.batchId ?? "honey batch"}`}
                className="h-full w-full object-contain"
              />
            </div>
          </div>
          <p className="mt-4 text-xs font-bold">Scan to verify this batch</p>
          <p className="mt-1 text-[11px] text-muted-foreground">
            Trace your honey from hive to jar.
          </p>
        </div>
        {verified ? (
          <div className="rounded-2xl border border-card-border bg-card p-5 sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <Badge tone="good">
                  <CircleCheck size={12} />
                  Batch found
                </Badge>
                <h2 className="mt-3 font-data text-xl font-bold">
                  {verified.batchId}
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {verified.floralSource} · {verified.location}
                </p>
              </div>
              <ShieldCheck size={30} className="text-teal-700" />
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <SmallReading
                icon={CalendarDays}
                value={verified.harvestDate}
                label="Harvest date"
              />
              <SmallReading
                icon={Weight}
                value={`${verified.quantity} kg`}
                label="Harvest quantity"
              />
              <SmallReading
                icon={Leaf}
                value={verified.floralSource}
                label="Floral source"
              />
              <SmallReading
                icon={FlaskConical}
                value={verified.qualityResults.split(" · ")[0]}
                label="Quality result"
              />
            </div>
            <div className="mt-6 border-t border-border pt-5">
              <p className="font-data text-[10px] uppercase tracking-widest text-muted-foreground">
                Journey so far
              </p>
              <div className="mt-3 space-y-3">
                {timeline.slice(0, 4).map((event) => (
                  <div
                    key={event.label}
                    className="flex items-center gap-3 text-sm"
                  >
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-teal-100 text-teal-700">
                      <Check size={12} />
                    </span>
                    <span className="font-semibold">{event.label}</span>
                    <span className="ml-auto hidden text-xs text-muted-foreground sm:block">
                      {event.date.split(" · ")[0]}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-5 rounded-lg bg-muted p-3 text-xs leading-relaxed text-muted-foreground">
              <ShieldAlert size={14} className="mr-1 inline text-primary" />
              This is a local demo record. Blockchain verification is{" "}
              <strong className="text-foreground">planned</strong>, not
              represented as a live transaction.
            </div>
          </div>
        ) : (
          <div className="flex min-h-72 items-center justify-center rounded-2xl border border-dashed border-border bg-card/50 p-6 text-center">
            {searched ? (
              <div>
                <ShieldAlert size={28} className="mx-auto text-primary" />
                <h2 className="mt-3 font-display text-2xl">No record found</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Check the batch ID printed near the jar label and try again.
                </p>
              </div>
            ) : (
              <div>
                <ScanLine size={28} className="mx-auto text-muted-foreground" />
                <h2 className="mt-3 font-display text-2xl">
                  Your journey will appear here
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Enter a Hive Ease batch ID to begin.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function AppShell() {
  const [location, setLocation] = useLocation();
  const [session, setSession] = useStoredState<boolean>(
    "honey-chain-session",
    false,
  );
  const [userName, setUserName] = useStoredState<string>(
    "honey-chain-user-name",
    "Naina"
  );
  const [hives, setHives] = useStoredState<Hive[]>(
    "honey-chain-hives",
    initialHives,
  );
  const [batches, setBatches] = useStoredState<HarvestBatch[]>(
    "honey-chain-batches",
    initialBatches,
  );
  useEffect(() => {
    setBatches((current) => migrateBatchesTo2026(current));
  }, [setBatches]);useEffect(() => {
    if (session) {
      const savedName = window.localStorage.getItem("honey-chain-user-name");

      if (savedName) {
        setUserName(JSON.parse(savedName));
      }
    }
  }, [session, setUserName]);
  const [modal, setModal] = useState<"hive" | "batch" | null>(null);
  const [editingHive, setEditingHive] = useState<Hive | undefined>();
  const saveHive = (hive: Hive) =>
    setHives((current) =>
      current.some((item) => item.id === hive.id)
        ? current.map((item) => (item.id === hive.id ? hive : item))
        : [hive, ...current],
    );
  const saveBatch = (batch: HarvestBatch) =>
    setBatches((current) => [batch, ...current]);
  const updateBatch = (batch: HarvestBatch) =>
    setBatches((current) =>
      current.map((item) => (item.batchId === batch.batchId ? batch : item)),
    );
  const openEdit = (hive: Hive) => {
    setEditingHive(hive);
    setModal("hive");
  };
  const page =
    location === "/hives" ? (
      <HivesPage
        hives={hives}
        onAdd={() => {
          setEditingHive(undefined);
          setModal("hive");
        }}
        onEdit={openEdit}
      />
    ) : location === "/batches" ? (
      <BatchesPage
        batches={batches}
        hives={hives}
        onAdd={() => setModal("batch")}
      />
    ) : location === "/monitoring" ? (
      <MonitoringPage hives={hives} />
    ) : location === "/processor" ? (
      <ProcessorPage batches={batches} onUpdate={updateBatch} />
    ) : location === "/lab" ? (
      <LabPage batches={batches} onUpdate={updateBatch} />
    ) : location === "/community" ? (
      <CommunityPage />
    ) : location === "/verify" ? (
      <div className="space-y-8">
        <VerifyPage batches={batches} />
        <IndiaHoneyVarieties />
      </div>
    ) : (
      <Overview
        hives={hives}
        batches={batches}
        onNewHive={() => {
          setEditingHive(undefined);
          setModal("hive");
        }}
        onNewBatch={() => setModal("batch")}
        setLocation={setLocation}
      />
    );
  if (!session) return <AuthScreen onAuthenticated={() => setSession(true)} />;
  return (
    <Layout
      onSignOut={() => setSession(false)}
      userName={userName}
    >
      {page}
      {modal === "hive" && (
        <HiveModal
          editing={editingHive}
          onClose={() => setModal(null)}
          onSave={saveHive}
        />
      )}
      {modal === "batch" && (
        <BatchModal
          hives={hives}
          onClose={() => setModal(null)}
          onSave={saveBatch}
        />
      )}
    </Layout>
  );
}

function Router() {
  return (
    <ErrorBoundary resetKey={window.location.pathname}>
      <AppShell />
    </ErrorBoundary>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
