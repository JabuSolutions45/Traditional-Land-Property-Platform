"use client";

import {
  type ChangeEvent,
  type KeyboardEvent,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";

interface LocationSearchFormProps {
  defaultValue?: string;
  compact?: boolean;
}

interface LocationSuggestion {
  id: string;
  name: string;
  typeLabel: string;
  context: string;
  href: string;
}

function isSuggestion(value: unknown): value is LocationSuggestion {
  if (!value || typeof value !== "object") return false;
  const suggestion = value as Record<string, unknown>;
  return (
    typeof suggestion.id === "string" &&
    typeof suggestion.name === "string" &&
    typeof suggestion.typeLabel === "string" &&
    typeof suggestion.context === "string" &&
    typeof suggestion.href === "string" &&
    suggestion.href === `/properties?id=${encodeURIComponent(suggestion.id)}`
  );
}

function parseSuggestions(value: unknown): LocationSuggestion[] {
  if (!value || typeof value !== "object") return [];
  const suggestions = (value as Record<string, unknown>).suggestions;
  return Array.isArray(suggestions)
    ? suggestions.filter(isSuggestion).slice(0, 8)
    : [];
}

export function LocationSearchForm({
  defaultValue = "",
  compact = false,
}: LocationSearchFormProps) {
  const inputId = compact ? "home-location-query" : "location-query";
  const listboxId = useId();
  const showSuggestions = useRef(false);
  const [editedQuery, setEditedQuery] = useState<string | null>(null);
  const query = editedQuery ?? defaultValue;
  const suggestionQuery = editedQuery?.trim() ?? "";
  const [suggestions, setSuggestions] = useState<LocationSuggestion[]>([]);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (suggestionQuery.length < 2) return;

    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      try {
        const response = await fetch("/api/locations/suggestions", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ query: suggestionQuery }),
          signal: controller.signal,
        });
        if (controller.signal.aborted) return;
        if (!response.ok) {
          setSuggestions([]);
          return;
        }
        const nextSuggestions = parseSuggestions(await response.json());
        if (controller.signal.aborted) return;
        setSuggestions(nextSuggestions);
        setActiveIndex(-1);
        setIsOpen(showSuggestions.current && nextSuggestions.length > 0);
      } catch (error) {
        if (
          !controller.signal.aborted &&
          !(error instanceof DOMException && error.name === "AbortError")
        ) {
          setSuggestions([]);
        }
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    }, 250);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [suggestionQuery]);

  useEffect(() => {
    if (isOpen && activeIndex >= 0) {
      document
        .getElementById(`${listboxId}-option-${activeIndex}`)
        ?.scrollIntoView?.({ block: "nearest" });
    }
  }, [activeIndex, isOpen, listboxId]);

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const nextQuery = event.target.value;
    showSuggestions.current = true;
    setEditedQuery(nextQuery);
    if (nextQuery.trim() === suggestionQuery) {
      setIsOpen(suggestions.length > 0);
      return;
    }
    setSuggestions([]);
    setActiveIndex(-1);
    setIsOpen(false);
    setIsLoading(nextQuery.trim().length >= 2);
  }

  function submitSuggestion(suggestion: LocationSuggestion) {
    window.location.assign(suggestion.href);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Escape") {
      if (isOpen || isLoading) event.preventDefault();
      showSuggestions.current = false;
      setIsOpen(false);
      setActiveIndex(-1);
      return;
    }

    if (suggestions.length === 0) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setIsOpen(true);
      setActiveIndex((current) =>
        current >= suggestions.length - 1 ? 0 : current + 1,
      );
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setIsOpen(true);
      setActiveIndex((current) =>
        current <= 0 ? suggestions.length - 1 : current - 1,
      );
    } else if (event.key === "Enter" && isOpen && activeIndex >= 0) {
      event.preventDefault();
      const suggestion = suggestions[activeIndex];
      if (suggestion) submitSuggestion(suggestion);
    }
  }

  return (
    <form
      action="/properties"
      className={compact ? "location-search compact-search" : "location-search"}
      method="get"
      role="search"
    >
      <label htmlFor={inputId}>Search the national area directory</label>
      <div className="predictive-search">
        <div className="search-controls">
          <input
            aria-activedescendant={
              isOpen && activeIndex >= 0
                ? `${listboxId}-option-${activeIndex}`
                : undefined
            }
            aria-autocomplete="list"
            aria-describedby={`${inputId}-help`}
            aria-controls={isOpen ? listboxId : undefined}
            aria-expanded={isOpen}
            autoComplete="off"
            id={inputId}
            maxLength={80}
            minLength={2}
            name="q"
            onChange={handleChange}
            onFocus={() => {
              showSuggestions.current = true;
              setIsOpen(suggestions.length > 0);
            }}
            onBlur={() => {
              showSuggestions.current = false;
              setIsOpen(false);
              setActiveIndex(-1);
            }}
            onKeyDown={handleKeyDown}
            placeholder="Village, town, ward or municipality"
            required
            role="combobox"
            type="search"
            value={query}
          />
          <button className="button button-primary" type="submit">
            Search areas
          </button>
        </div>

        {isOpen ? (
          <ul
            aria-label="Suggested areas"
            className="location-suggestions"
            id={listboxId}
            role="listbox"
          >
            {suggestions.map((suggestion, index) => (
              <li
                aria-selected={index === activeIndex}
                className={index === activeIndex ? "active" : undefined}
                id={`${listboxId}-option-${index}`}
                key={suggestion.id}
                role="option"
                onPointerDown={(event) => event.preventDefault()}
                onClick={() => submitSuggestion(suggestion)}
              >
                <div className="suggestion-content">
                  <strong>{suggestion.name}</strong>
                  <span>{suggestion.typeLabel}</span>
                  {suggestion.context ? (
                    <small>{suggestion.context}</small>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
      <p aria-live="polite" className="search-help" id={`${inputId}-help`}>
        {isLoading
          ? "Finding matching areas…"
          : "Use public area names only. Try Giyani, Homu, Mhinga, Nkuzana or Diepsloot."}
      </p>
    </form>
  );
}
