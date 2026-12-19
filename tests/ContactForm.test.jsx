import { it, expect, vi, afterEach, beforeEach } from "vitest";
import {
  render,
  screen,
  cleanup,
  fireEvent,
  waitFor,
} from "@testing-library/react";
import ContactForm from "../src/components/ContactForm";
import emailjs from "@emailjs/browser";
vi.mock("@emailjs/browser", () => ({ default: { send: vi.fn() } }));

beforeEach(() => {
  for (const key of ["SERVICE_ID", "TEMPLATE_ID", "PUBLIC_KEY"])
    vi.stubEnv("VITE_EMAILJS_" + key, key);
  render(<ContactForm />);
});
afterEach(() => {
  cleanup();
  vi.unstubAllEnvs();
  vi.resetAllMocks();
});

function submit(message = "Testing the form") {
  for (const [label, value] of Object.entries({
    Name: "Test",
    Email: "test@example.com",
    Message: message,
  })) {
    fireEvent.change(screen.getByLabelText(label), { target: { value } });
  }
  fireEvent.click(screen.getByRole("button"));
  return screen.getByLabelText("Message");
}
it("keeps drafts when delivery fails", async () => {
  emailjs.send.mockRejectedValueOnce(new Error("Offline"));
  const field = submit();
  await waitFor(() => expect(field.readOnly).toBe(false));
  expect(emailjs.send).toHaveBeenCalledOnce();
  expect(field.value).toBe("Testing the form");
});
it("locks the form until the request succeeds", async () => {
  let finish;
  emailjs.send.mockReturnValueOnce(
    new Promise((resolve) => {
      finish = resolve;
    }),
  );
  const field = submit();
  expect(screen.getByRole("button").disabled).toBe(true);
  expect(field.value).toBe("Testing the form");
  finish();
  await waitFor(() => expect(field.value).toBe(""));
});
it("requires meaningful message text", () => {
  submit("         hi");
  expect(emailjs.send).not.toHaveBeenCalled();
});
it("does not attempt delivery without configuration", () => {
  vi.stubEnv("VITE_EMAILJS_PUBLIC_KEY", "");
  expect(submit().value).toBe("Testing the form");
  expect(emailjs.send).not.toHaveBeenCalled();
});
