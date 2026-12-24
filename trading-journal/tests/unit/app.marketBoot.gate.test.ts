/** `bootMarketWithApp`: behind the account requirement the exchange is contacted with the app, never from the login page. */
import { beforeEach, describe, expect, it, vi } from "vitest";

const m = vi.hoisted(() => ({ gate: true, stored: false, callback: false, start: vi.fn() }));
vi.mock("@/market", () => ({ startMarket: m.start, stopMarket: vi.fn(), setPeriod: vi.fn(), setSymbol: vi.fn() }));
vi.mock("@/cloud/gate", () => ({ gateApplies: () => m.gate }));
vi.mock("@/cloud/hint", () => ({ hasStoredSession: () => m.stored, hasAuthCallback: () => m.callback }));

import { bootMarketWithApp } from "@/app/marketBoot";
import { useCloudSession } from "@/cloud/session";

beforeEach(() => {
  Object.assign(m, { gate: true, stored: false, callback: false });
  m.start.mockClear();
  useCloudSession.setState({ phase: "idle" });
});

describe("bootMarketWithApp", () => {
  it("a signed-out visitor: nothing until the sign-in, then exactly once", () => {
    bootMarketWithApp();
    useCloudSession.setState({ phase: "signedOut" });
    expect(m.start).not.toHaveBeenCalled();
    useCloudSession.setState({ phase: "signedIn" });
    expect(m.start).toHaveBeenCalledTimes(1);
    useCloudSession.setState({ phase: "signedOut" });
    useCloudSession.setState({ phase: "signedIn" });
    expect(m.start).toHaveBeenCalledTimes(1);
  });

  it.each([["no account requirement", { gate: false }], ["a stored login", { stored: true }], ["a mail link", { callback: true }]] as const)("%s: at once", (_n, s) => {
    Object.assign(m, s);
    bootMarketWithApp();
    expect(m.start).toHaveBeenCalledTimes(1);
  });
});
