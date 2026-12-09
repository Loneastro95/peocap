import { lazy, Suspense } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Routes, Route, Link } from "react-router-dom";
import { describe, test, expect, vi, beforeEach } from "vitest";
import RouteFocusManager from "./RouteFocusManager";

// Mirrors the real App.jsx: route targets are lazy-loaded behind Suspense,
// so the new <main id="main"> does not exist in the DOM the instant the
// route/pathname changes — it only appears once the chunk "loads".
function delayedLazy(element, ms) {
  return lazy(
    () =>
      new Promise((resolve) => {
        setTimeout(() => resolve({ default: () => element }), ms);
      }),
  );
}

const LazyHome = delayedLazy(<main id="main">Home content</main>, 0);
const LazyContact = delayedLazy(<main id="main">Contact content</main>, 20);

function Harness() {
  return (
    <MemoryRouter initialEntries={["/"]}>
      <RouteFocusManager />
      <nav>
        <Link to="/contact">Contact</Link>
      </nav>
      <Suspense fallback={<p>Loading…</p>}>
        <Routes>
          <Route path="/" element={<LazyHome />} />
          <Route path="/contact" element={<LazyContact />} />
        </Routes>
      </Suspense>
    </MemoryRouter>
  );
}

describe("RouteFocusManager", () => {
  beforeEach(() => {
    window.scrollTo = vi.fn();
  });

  test("does not steal focus or scroll on initial render", () => {
    render(<Harness />);
    expect(window.scrollTo).not.toHaveBeenCalled();
  });

  test("scrolls to top and moves focus to the main landmark after a client-side route change", async () => {
    const user = userEvent.setup();
    render(<Harness />);

    await user.click(screen.getByRole("link", { name: "Contact" }));

    expect(await screen.findByText("Contact content")).toBeInTheDocument();
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, left: 0, behavior: "instant" });
    expect(document.activeElement).toBe(document.getElementById("main"));
  });
});
