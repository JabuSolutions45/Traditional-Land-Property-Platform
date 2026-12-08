import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { LocationSearchForm } from "@/components/location-search-form";

afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe("LocationSearchForm predictive suggestions", () => {
  it("does not look up suggestions for a prefilled results page", async () => {
    vi.useFakeTimers();
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    render(<LocationSearchForm defaultValue="Giyani" />);

    expect(screen.getByRole("combobox")).toHaveValue("Giyani");
    await act(() => vi.advanceTimersByTimeAsync(300));
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("keeps suggestions closed after Escape while a request is pending", async () => {
    vi.useFakeTimers();
    const response = Promise.withResolvers<Response>();
    const fetchMock = vi.fn().mockReturnValue(response.promise);
    vi.stubGlobal("fetch", fetchMock);
    render(<LocationSearchForm />);

    const input = screen.getByRole("combobox");
    fireEvent.change(input, { target: { value: "ng" } });
    await act(() => vi.advanceTimersByTimeAsync(250));
    expect(fetchMock).toHaveBeenCalledOnce();
    fireEvent.keyDown(input, { key: "Escape" });

    await act(async () => {
      response.resolve(
        Response.json({
          suggestions: [
            {
              id: "place:ngove",
              name: "Ngove",
              typeLabel: "Main place",
              context: "Limpopo",
              href: "/properties?id=place%3Angove",
            },
          ],
        }),
      );
    });
    expect(input).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();

    fireEvent.keyDown(input, { key: "ArrowDown" });
    expect(screen.getByRole("option")).toHaveTextContent("Ngove");
  });

  it("requests and presents accessible suggestions after two letters", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({
          suggestions: [
            {
              id: "place:ngove",
              name: "Ngove",
              typeLabel: "Main place",
              context: "Greater Giyani · Mopani · Limpopo",
              href: "/properties?id=place%3Angove",
            },
          ],
        }),
        { status: 200 },
      ),
    );
    vi.stubGlobal("fetch", fetchMock);
    render(<LocationSearchForm />);

    const input = screen.getByRole("combobox", {
      name: /search the national area directory/i,
    });
    act(() => input.focus());
    fireEvent.change(input, { target: { value: "ng" } });

    expect(
      await screen.findByRole("listbox", { name: "Suggested areas" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("option")).toHaveTextContent(
      "NgoveMain placeGreater Giyani · Mopani · Limpopo",
    );
    expect(
      screen.queryByRole("link", { name: /Ngove/ }),
    ).not.toBeInTheDocument();
    fireEvent.keyDown(input, { key: "ArrowDown" });
    expect(screen.getByRole("option")).toHaveAttribute("aria-selected", "true");
    expect(input).toHaveAttribute(
      "aria-activedescendant",
      screen.getByRole("option").id,
    );
    fireEvent.keyDown(input, { key: "Escape" });
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    expect(input).not.toHaveAttribute("aria-activedescendant");
    fireEvent.keyDown(input, { key: "ArrowDown" });
    expect(screen.getByRole("listbox")).toBeInTheDocument();
    act(() => input.blur());
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledWith(
      "/api/locations/suggestions",
      expect.objectContaining({
        method: "POST",
        body: JSON.stringify({ query: "ng" }),
        signal: expect.any(AbortSignal),
      }),
    );

    fireEvent.change(input, { target: { value: "ngo" } });
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("does not request suggestions for one letter", async () => {
    vi.useFakeTimers();
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    render(<LocationSearchForm />);

    fireEvent.change(
      screen.getByRole("combobox", {
        name: /search the national area directory/i,
      }),
      { target: { value: "n" } },
    );

    await act(() => vi.advanceTimersByTimeAsync(300));
    expect(fetchMock).not.toHaveBeenCalled();
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });
});
