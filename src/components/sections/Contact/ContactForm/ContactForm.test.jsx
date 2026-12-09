import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, test, expect } from "vitest";
import ContactForm from "./ContactForm";

describe("ContactForm", () => {
  test("shows an accessible inline error for each empty required field on submit, and focuses the first one", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);

    await user.click(screen.getByRole("button", { name: "Submit" }));

    const firstNameInput = screen.getByLabelText("First name *");
    const firstNameError = screen.getByText("First name is required.");

    expect(firstNameError).toBeInTheDocument();
    expect(screen.getByText("Last name is required.")).toBeInTheDocument();
    expect(screen.getByText("Email is required.")).toBeInTheDocument();
    expect(screen.getByText("Message is required.")).toBeInTheDocument();

    expect(firstNameInput).toHaveAttribute("aria-invalid", "true");
    expect(firstNameInput).toHaveAttribute(
      "aria-describedby",
      firstNameError.id,
    );
    expect(firstNameInput).toHaveFocus();
  });

  test("rejects an invalid email instead of just an empty one", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);

    await user.type(screen.getByLabelText("First name *"), "Ada");
    await user.type(screen.getByLabelText("Last name *"), "Lovelace");
    await user.type(screen.getByLabelText("Email *"), "not-an-email");
    await user.type(screen.getByLabelText("Message *"), "Hello there");
    await user.click(screen.getByRole("button", { name: "Submit" }));

    expect(
      screen.getByText("Enter a valid email address."),
    ).toBeInTheDocument();
  });

  test("clears errors and shows the confirmation status once the form is valid", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);

    await user.click(screen.getByRole("button", { name: "Submit" }));
    expect(screen.getByText("First name is required.")).toBeInTheDocument();

    await user.type(screen.getByLabelText("First name *"), "Ada");
    await user.type(screen.getByLabelText("Last name *"), "Lovelace");
    await user.type(screen.getByLabelText("Email *"), "ada@example.com");
    await user.type(screen.getByLabelText("Message *"), "Hello there");
    await user.click(screen.getByRole("button", { name: "Submit" }));

    expect(
      screen.queryByText("First name is required."),
    ).not.toBeInTheDocument();
    expect(
      screen.getByText(/Opening your email app/),
    ).toBeInTheDocument();
  });
});
