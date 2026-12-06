import { describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach } from "vitest";
import { Button } from "./button";
import { Tabs } from "./tabs";
import { Pagination } from "./pagination";
import { FormField } from "./form-field";
import { Input } from "./input";
import { Progress } from "./progress";
import { DataTable } from "./data-table";
import { Switch } from "./switch";
import { PasswordInput } from "./password-input";
import { StatCard } from "./stat-card";
import { cn } from "@/lib/cn";

afterEach(cleanup);

describe("cn", () => { it("drops falsy values", () => expect(cn("a", false, null, undefined, "b")).toBe("a b")); });

describe("Button", () => {
  it("is disabled and busy while loading", () => {
    render(<Button loading>Save</Button>);
    const b = screen.getByRole("button", { name: /save/i });
    expect(b).toBeDisabled();
    expect(b).toHaveAttribute("aria-busy", "true");
  });
  it("fires onClick", () => { const f = vi.fn(); render(<Button onClick={f}>Go</Button>); fireEvent.click(screen.getByText("Go")); expect(f).toHaveBeenCalledOnce(); });
});

describe("FormField", () => {
  it("links label, hint and error to the control", () => {
    render(<FormField label="Email" hint="Hint" error="Bad">{(p) => <Input id={p.id} aria-describedby={p.describedBy} aria-invalid={p.invalid} />}</FormField>);
    const input = screen.getByLabelText("Email");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input.getAttribute("aria-describedby")?.split(" ").length).toBe(2);
    expect(screen.getByRole("alert")).toHaveTextContent("Bad");
  });
});

describe("Tabs", () => {
  const tabs = [{ id: "a", label: "A", content: "pa" }, { id: "b", label: "B", content: "pb" }, { id: "c", label: "C", content: "pc" }];
  it("moves with arrow keys, Home and End and keeps one tab in the tab order", () => {
    render(<Tabs label="t" tabs={tabs} />);
    const [a, b, c] = screen.getAllByRole("tab");
    a.focus();
    fireEvent.keyDown(a, { key: "ArrowRight" }); expect(b).toHaveAttribute("aria-selected", "true"); expect(b).toHaveAttribute("tabindex", "0"); expect(a).toHaveAttribute("tabindex", "-1");
    fireEvent.keyDown(b, { key: "End" }); expect(c).toHaveAttribute("aria-selected", "true");
    fireEvent.keyDown(c, { key: "ArrowRight" }); expect(a).toHaveAttribute("aria-selected", "true");
    fireEvent.keyDown(a, { key: "ArrowLeft" }); expect(c).toHaveAttribute("aria-selected", "true");
  });
  it("shows only the selected panel", () => { render(<Tabs label="t" tabs={tabs} />); expect(screen.getByText("pa")).toBeVisible(); expect(screen.getByText("pb")).not.toBeVisible(); });
});

describe("Pagination", () => {
  it("marks current page and disables edges", () => {
    const f = vi.fn();
    render(<Pagination page={1} pages={5} onPage={f} />);
    expect(screen.getByRole("button", { name: "1" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("button", { name: "Previous" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Next" })); expect(f).toHaveBeenCalledWith(2);
  });
});

describe("Progress", () => { it("exposes value", () => { render(<Progress label="Goal" value={25} />); expect(screen.getByRole("progressbar", { name: "Goal" })).toHaveAttribute("aria-valuenow", "25"); }); });

describe("DataTable", () => {
  const rows = [{ n: "Bea", v: 2 }, { n: "Ana", v: 9 }, { n: "Cy", v: 5 }];
  const cols = [{ key: "n" as const, header: "Name" }, { key: "v" as const, header: "Value", numeric: true }];
  it("sorts ascending then descending and sets aria-sort", () => {
    render(<DataTable caption="t" columns={cols} rows={rows} />);
    fireEvent.click(screen.getByRole("button", { name: "Name" }));
    expect(screen.getAllByRole("row")[1]).toHaveTextContent("Ana");
    expect(screen.getByRole("columnheader", { name: /Name/ })).toHaveAttribute("aria-sort", "ascending");
    fireEvent.click(screen.getByRole("button", { name: /Name/ }));
    expect(screen.getAllByRole("row")[1]).toHaveTextContent("Cy");
  });
  it("filters by query and shows the empty message", () => {
    const { rerender } = render(<DataTable caption="t" columns={cols} rows={rows} query="an" />);
    expect(screen.getAllByRole("row")).toHaveLength(2);
    rerender(<DataTable caption="t" columns={cols} rows={rows} query="zzz" empty="Nothing" />);
    expect(screen.getByText("Nothing")).toBeInTheDocument();
  });
});

describe("Switch", () => { it("toggles", () => { const f = vi.fn(); render(<Switch label="Mail" checked={false} onChange={f} />); fireEvent.click(screen.getByRole("switch")); expect(f).toHaveBeenCalledWith(true); }); });
describe("PasswordInput", () => { it("toggles visibility", () => { render(<PasswordInput aria-label="pw" />); const i = screen.getByLabelText("pw"); expect(i).toHaveAttribute("type", "password"); fireEvent.click(screen.getByRole("button", { name: /show/i })); expect(i).toHaveAttribute("type", "text"); }); });
describe("StatCard", () => { it("states the trend in text", () => { render(<StatCard label="L" value="1" delta="5%" trend="up" />); expect(screen.getByText(/5%/).textContent).toContain("▲"); }); });
