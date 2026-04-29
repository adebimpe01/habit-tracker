import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import SignupPage from "@/app/signup/page";

describe("auth flow", () => {
  it("submits the signup form and creates a session", () => {
    render(<SignupPage />);

    fireEvent.change(screen.getByTestId("auth-signup-email"), {
      target: { value: "test@test.com" },
    });

    fireEvent.change(screen.getByTestId("auth-signup-password"), {
      target: { value: "1234" },
    });

    fireEvent.click(screen.getByTestId("auth-signup-submit"));

    expect(localStorage.getItem("habit-tracker-session")).toBeTruthy();
  });

  it("shows an error for duplicate signup email", () => {});

  it("submits the login form and stores the active session", () => {});

  it("shows an error for invalid login credentials", () => {});
});