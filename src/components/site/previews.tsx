"use client";
import { useState, type ReactElement } from "react";
import { Alert } from "@/components/ui/alert";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { AnimatedMenu } from "@/components/ui/animated-menu";
import { BarChart } from "@/components/ui/bar-chart";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Button } from "@/components/ui/button";
import { LinkCard } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { CommandMenu } from "@/components/ui/command-menu";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { ContactForm } from "@/components/ui/contact-form";
import { DashboardWidget } from "@/components/ui/dashboard-widget";
import { DataTable } from "@/components/ui/data-table";
import { DatePicker } from "@/components/ui/date-picker";
import { Dialog } from "@/components/ui/dialog";
import { DonationDemo } from "@/components/ui/donation-demo";
import { Faq } from "@/components/ui/faq";
import { FeatureGrid } from "@/components/ui/feature-grid";
import { FileUpload } from "@/components/ui/file-upload";
import { FilterBar } from "@/components/ui/filter-bar";
import { FormField } from "@/components/ui/form-field";
import { Hero } from "@/components/ui/hero";
import { ImageGallery } from "@/components/ui/image-gallery";
import { Input } from "@/components/ui/input";
import { MobileNav } from "@/components/ui/mobile-nav";
import { MultiSelect } from "@/components/ui/multi-select";
import { Navbar } from "@/components/ui/navbar";
import { NotificationList } from "@/components/ui/notification-list";
import { PageTransition } from "@/components/ui/page-transition";
import { Pagination } from "@/components/ui/pagination";
import { PasswordInput } from "@/components/ui/password-input";
import { Progress } from "@/components/ui/progress";
import { RadioGroup } from "@/components/ui/radio-group";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { SearchField } from "@/components/ui/search-field";
import { Select } from "@/components/ui/select";
import { ServicesSection } from "@/components/ui/services-section";
import { Sidebar } from "@/components/ui/sidebar";
import { SiteFooter } from "@/components/ui/site-footer";
import { Skeleton, SkeletonCard } from "@/components/ui/skeleton";
import { EmptyState, ErrorState, SuccessState } from "@/components/ui/state-panel";
import { StatCard } from "@/components/ui/stat-card";
import { Switch } from "@/components/ui/switch";
import { Tabs } from "@/components/ui/tabs";
import { TeamDirectory } from "@/components/ui/team-directory";
import { Testimonials } from "@/components/ui/testimonials";
import { Timeline } from "@/components/ui/timeline";
import { ToastProvider, useToast } from "@/components/ui/toast";
import { VolunteerSignup } from "@/components/ui/volunteer-signup";
import type { Locale } from "@/lib/i18n";

const nav = [{ label: "Home", href: "#", current: true }, { label: "Programs", href: "#p" }, { label: "Get involved", href: "#g" }];
const rows = [
  { name: "Amara Okafor", city: "Quito", hours: 42, status: "Active" },
  { name: "Lucas Vera", city: "Cuenca", hours: 18, status: "Active" },
  { name: "Inés Salazar", city: "Loja", hours: 64, status: "Paused" },
  { name: "Tomás Rivera", city: "Quito", hours: 7, status: "New" },
  { name: "Noor Haddad", city: "Guayaquil", hours: 31, status: "Active" },
];
const bars = [{ label: "Mon", value: 12 }, { label: "Tue", value: 19 }, { label: "Wed", value: 8 }, { label: "Thu", value: 24 }, { label: "Fri", value: 17 }];

function ToastDemo() { const toast = useToast(); return <Button onClick={() => toast("Saved (demo message)")}>Show toast</Button>; }
function DialogDemo({ confirm }: { confirm?: boolean }) {
  const [o, setO] = useState(false);
  return (<>
    <Button variant={confirm ? "danger" : "primary"} onClick={() => setO(true)}>{confirm ? "Delete record" : "Open dialog"}</Button>
    {confirm ? <ConfirmDialog open={o} danger title="Delete this record?" message="This demo does not delete anything." confirmLabel="Delete" onConfirm={() => setO(false)} onCancel={() => setO(false)} />
      : <Dialog open={o} onClose={() => setO(false)} title="Accessible dialog" footer={<Button onClick={() => setO(false)}>Close</Button>}><p>Focus is trapped here. Press Escape to close.</p></Dialog>}
  </>);
}
function Stateful<T>({ init, children }: { init: T; children: (v: T, set: (n: T) => void) => ReactElement }) { const [v, set] = useState(init); return children(v, set); }
function PaginationDemo() { const [p, setP] = useState(3); return <Pagination page={p} pages={12} onPage={setP} />; }
function TableDemo() { const [q, setQ] = useState(""); return (<div className="grid gap-3"><div className="max-w-xs"><SearchField label="Search volunteers" placeholder="Search…" value={q} onValueChange={setQ} /></div><DataTable caption="Volunteers" query={q} pageSize={4} columns={[{ key: "name", header: "Name" }, { key: "city", header: "City" }, { key: "hours", header: "Hours", numeric: true }, { key: "status", header: "Status" }]} rows={rows} /></div>); }
function NotifDemo() { const [n, setN] = useState([{ id: "1", title: "New volunteer registered", time: "5 min ago", unread: true }, { id: "2", title: "Report exported", time: "Yesterday", unread: false }]); return <NotificationList label="Notifications" items={n} onRead={(id) => setN((l) => l.map((x) => (x.id === id ? { ...x, unread: false } : x)))} />; }
function FilterDemo() { const [c, setC] = useState(""); const list = rows.filter((r) => !c || r.city === c); return <FilterBar label="Filter volunteers" onReset={() => setC("")} resultLabel={`${list.length} results`}><FormField label="City">{(p) => <Select id={p.id} value={c} onChange={(e) => setC(e.target.value)} placeholder="All cities" options={["Quito", "Cuenca", "Loja", "Guayaquil"].map((x) => ({ value: x, label: x }))} />}</FormField></FilterBar>; }

export const previews: Record<string, () => ReactElement> = {
  button: () => <div className="flex flex-wrap gap-3"><Button>Primary</Button><Button variant="secondary">Secondary</Button><Button variant="ghost">Ghost</Button><Button variant="danger">Danger</Button><Button loading>Saving</Button></div>,
  "form-field": () => <div className="grid max-w-sm gap-4"><FormField label="Email" hint="We never share it." required>{(p) => <Input id={p.id} aria-describedby={p.describedBy} type="email" />}</FormField><FormField label="Name" error="Name is required." required>{(p) => <Input id={p.id} aria-describedby={p.describedBy} aria-invalid={p.invalid} />}</FormField></div>,
  input: () => <div className="max-w-sm"><FormField label="Full name">{(p) => <Input id={p.id} placeholder="Ada Lovelace" />}</FormField></div>,
  "password-input": () => <div className="max-w-sm"><FormField label="Password">{(p) => <PasswordInput id={p.id} />}</FormField></div>,
  "search-field": () => <Stateful init="">{(v, s) => <div className="max-w-sm"><SearchField label="Search" placeholder="Search…" value={v} onValueChange={s} /></div>}</Stateful>,
  select: () => <div className="max-w-sm"><FormField label="Country">{(p) => <Select id={p.id} placeholder="Choose…" options={[{ value: "ec", label: "Ecuador" }, { value: "co", label: "Colombia" }, { value: "pe", label: "Peru" }]} />}</FormField></div>,
  "multi-select": () => <Stateful<string[]> init={["a"]}>{(v, s) => <MultiSelect legend="Interests" value={v} onChange={s} options={[{ value: "a", label: "Education" }, { value: "b", label: "Health" }, { value: "c", label: "Logistics" }]} />}</Stateful>,
  "date-picker": () => <FormField label="Event date">{(p) => <DatePicker id={p.id} />}</FormField>,
  "file-upload": () => <div className="max-w-md"><FileUpload label="Drop files or click to choose" hint="Max 5 MB each" /></div>,
  checkbox: () => <Checkbox label="I agree to the code of conduct" />,
  "radio-group": () => <Stateful init="m">{(v, s) => <RadioGroup legend="Frequency" name="freq" value={v} onChange={s} options={[{ value: "w", label: "Weekly" }, { value: "m", label: "Monthly" }]} />}</Stateful>,
  switch: () => <Stateful init={true}>{(v, s) => <Switch label="Email updates" checked={v} onChange={s} />}</Stateful>,
  navbar: () => <Navbar brand="Brand" items={nav} actions={<Button size="sm">Donate</Button>} />,
  sidebar: () => <Sidebar title="Dashboard" items={[{ label: "Overview", href: "#", current: true }, { label: "People", href: "#2" }, { label: "Reports", href: "#3" }]} />,
  breadcrumbs: () => <Breadcrumbs items={[{ label: "Home", href: "#" }, { label: "Programs", href: "#" }, { label: "Education" }]} />,
  tabs: () => <Tabs label="Sections" tabs={[{ id: "a", label: "Overview", content: <p>Overview content.</p> }, { id: "b", label: "Activity", content: <p>Activity content.</p> }, { id: "c", label: "Settings", content: <p>Settings content.</p> }]} />,
  pagination: () => <PaginationDemo />,
  dialog: () => <DialogDemo />,
  "confirm-dialog": () => <DialogDemo confirm />,
  "command-menu": () => <CommandMenu commands={[{ id: "h", label: "Go to Home", run: () => {} }, { id: "p", label: "Open Programs", hint: "P", run: () => {} }, { id: "s", label: "Settings", run: () => {} }]} />,
  "mobile-nav": () => <MobileNav items={nav} />,
  "data-table": () => <TableDemo />,
  "stat-card": () => <div className="grid gap-3 sm:grid-cols-2"><StatCard label="Families served" value="1,284" delta="6.2% vs last month" trend="up" /><StatCard label="Open requests" value="37" delta="4 more" trend="down" /></div>,
  "bar-chart": () => <div className="max-w-xl"><BarChart title="Visits this week" data={bars} /></div>,
  progress: () => <div className="grid max-w-md gap-4"><Progress label="Fundraising goal" value={68} /><Progress label="Training" value={25} /></div>,
  timeline: () => <Timeline label="Activity" items={[{ date: "Dec 2", title: "Supplies received", detail: "120 kits" }, { date: "Dec 4", title: "Route planned" }, { date: "Dec 6", title: "Delivered", detail: "3 communities" }]} />,
  "filter-bar": () => <FilterDemo />,
  "dashboard-widget": () => <div className="max-w-md"><DashboardWidget title="This week" action={<span className="text-sm text-muted">Demo</span>}><p className="font-display text-3xl font-bold">248</p><p className="text-muted">people reached</p></DashboardWidget></div>,
  "animated-counter": () => <AnimatedCounter to={12840} label="meals shared" suffix="+" />,
  alert: () => <div className="grid gap-3"><Alert kind="info" title="Heads up">Your session expires soon.</Alert><Alert kind="success" title="Saved" /><Alert kind="warning" title="Low stock">Water filters below 10 units.</Alert><Alert kind="danger" title="Upload failed">Try again.</Alert></div>,
  toast: () => <ToastProvider><ToastDemo /></ToastProvider>,
  skeleton: () => <div className="grid max-w-sm gap-3"><SkeletonCard /><Skeleton className="h-10 w-40" /></div>,
  "empty-state": () => <EmptyState title="No volunteers yet" action={<Button>Add volunteer</Button>}>Invite your first volunteer to get started.</EmptyState>,
  "error-state": () => <ErrorState title="We couldn’t load the data" action={<Button variant="secondary">Try again</Button>}>Check your connection and retry.</ErrorState>,
  "success-state": () => <SuccessState title="Report sent">The team will review it today.</SuccessState>,
  "notification-list": () => <NotifDemo />,
  "link-card": () => <div className="max-w-sm"><LinkCard href="#" title="Education program" meta="Program">Reading support for 200 children.</LinkCard></div>,
  "scroll-reveal": () => <ScrollReveal><p className="rounded-lg border border-line bg-surface p-6">I fade up when scrolled into view.</p></ScrollReveal>,
  "page-transition": () => <PageTransition><p className="rounded-lg border border-line bg-surface p-6">Enter transition (disabled under reduced motion).</p></PageTransition>,
  "image-gallery": () => <ImageGallery label="Gallery" items={[1, 2, 3].map((n) => ({ src: `data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'><rect width='400' height='300' fill='${["#0b5d4b", "#e8b02e", "#1f5a99"][n - 1]}'/><text x='200' y='160' font-size='42' text-anchor='middle' fill='white' font-family='Georgia'>Image ${n}</text></svg>`)}`, alt: `Placeholder image ${n}`, caption: `Placeholder ${n}` }))} />,
  "animated-menu": () => <AnimatedMenu label="Actions" items={[{ label: "Edit", href: "#e" }, { label: "Duplicate", href: "#d" }, { label: "Archive", href: "#a" }]} />,
  hero: () => <div className="rounded-lg border border-line bg-bg"><Hero as="h3" eyebrow="Community" title="Food for every table" lead="Weekly distributions with local volunteers." actions={<Button>Join us</Button>} /></div>,
  "feature-grid": () => <FeatureGrid heading="What we do" items={[{ title: "Deliver", text: "Weekly food kits." }, { title: "Teach", text: "Reading clubs." }, { title: "Care", text: "Health days." }]} />,
  "services-section": () => <ServicesSection heading="Services" items={[{ name: "Food support", text: "Weekly kits for families." }, { name: "Tutoring", text: "Free after-school help." }]} />,
  "team-directory": () => <TeamDirectory heading="Team (fictional)" searchLabel="Search team" members={[{ name: "Amara Okafor", role: "Coordinator", area: "Logistics" }, { name: "Lucas Vera", role: "Teacher", area: "Education" }, { name: "Noor Haddad", role: "Nurse", area: "Health" }]} />,
  testimonials: () => <Testimonials heading="Voices" fictionalNote="Fictional examples for demonstration." items={[{ quote: "The reading club changed my son’s year.", name: "Sample Parent", role: "Fictional" }, { quote: "Easy to volunteer on Saturdays.", name: "Sample Volunteer", role: "Fictional" }]} />,
  faq: () => <Faq heading="Questions" items={[{ q: "Is it free?", a: "Yes, MIT licensed." }, { q: "Can I change it?", a: "Yes, you own the copied code." }]} />,
  "contact-form": () => <ContactForm labels={{ name: "Name", email: "Email", message: "Message", send: "Send", required: "This field is required.", invalidEmail: "Enter a valid email.", sent: "Thanks! (demo — nothing was sent)" }} />,
  "site-footer": () => <SiteFooter brand="Brand" legal="© Demo. Synthetic content." columns={[{ title: "About", links: [{ label: "Mission", href: "#" }] }, { title: "Help", links: [{ label: "FAQ", href: "#" }] }, { title: "Legal", links: [{ label: "Privacy", href: "#" }] }]} />,
  "volunteer-signup": () => <VolunteerSignup heading="Volunteer areas" cta="Sign me up" thanks={(n) => `Thanks! ${n} area(s) selected (demo).`} areas={[{ value: "a", label: "Teaching" }, { value: "b", label: "Logistics" }, { value: "c", label: "Health" }]} />,
  "donation-demo": () => <DonationDemo legend="Choose an amount" amounts={[10, 25, 50]} cta="Donate" note="Demonstration only: no payment is processed." thanks={(a) => `Thank you! (${a}, simulated)`} />,
};
export type PreviewLocale = Locale;
