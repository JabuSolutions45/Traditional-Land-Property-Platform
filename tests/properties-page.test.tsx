import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { searchLocations } from "@/lib/locations/search";
import PropertiesPage from "@/app/properties/page";

afterEach(cleanup);

describe("PropertiesPage", () => {
  it("renders a sourced national location result", async () => {
    render(
      await PropertiesPage({
        searchParams: Promise.resolve({ q: "Nkuzana" }),
      }),
    );

    expect(
      screen.getByRole("heading", { name: "Nkuzana" }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Makhado · Vhembe · Limpopo/i)).toBeInTheDocument();
    expect(screen.getByText(/2011 ward 8/i)).toBeInTheDocument();
    expect(
      screen.getAllByText(/historical Census 2011 geography/i).length,
    ).toBeGreaterThan(0);
  });

  it("shows exactly the selected source record", async () => {
    const match = searchLocations("Nkuzana").find((item) => item.name === "Nkuzana");
    expect(match).toBeDefined();
    render(await PropertiesPage({ searchParams: Promise.resolve({ id: match!.id, q: "Giyani" }) }));
    expect(screen.getByRole("heading", { name: "Selected area" })).toBeInTheDocument();
    expect(screen.getByText(`Source record: ${match!.id}`)).toBeInTheDocument();
    expect(screen.getAllByText(/Source record:/)).toHaveLength(1);
  });

  it("rejects an unknown source identifier without guessing", async () => {
    render(await PropertiesPage({ searchParams: Promise.resolve({ id: "missing-record", q: "Giyani" }) }));
    expect(screen.getByRole("heading", { name: "Area record not found" })).toBeInTheDocument();
    expect(screen.queryByText(/Source record:/)).not.toBeInTheDocument();
  });

  it("explains when the selected historical place has no ward", async () => {
    render(
      await PropertiesPage({
        searchParams: Promise.resolve({ id: "stats-sa-2011:main-place:961012" }),
      }),
    );
    expect(screen.getByRole("heading", { name: "Mamaila" })).toBeInTheDocument();
    expect(
      screen.getByText("Historical ward unavailable in this 2011 record."),
    ).toBeInTheDocument();
    expect(screen.queryByText(/^2011 ward \d+$/i)).not.toBeInTheDocument();
  });

  it("does not guess a ward for a known data gap", async () => {
    render(
      await PropertiesPage({
        searchParams: Promise.resolve({ q: "Siyandhani" }),
      }),
    );

    expect(
      screen.getByRole("heading", { name: /Siyandani.*Siyandhani/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/No location is guessed/i)).toBeInTheDocument();
  });
});
