"use server";

// Handles the enquiry form (Contact section and the pop-up).
//
// Enquiries are forwarded as JSON to the URL in ENQUIRY_WEBHOOK_URL (for example a CRM,
// Power Automate or Zapier endpoint). Keep that URL in the hosting environment, never in code.
// Personal data is never logged here, in line with UAE PDPL data-minimisation.

const ROLES = { buyer: "Buyer / Investor", broker: "Broker / Agent" };
const INTENTS = { register: "Register interest", brochure: "Brochure request" };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[0-9\s()-]{7,20}$/;

function text(formData, name, max) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function submitEnquiry(prevState, formData) {
  // Honeypot: real visitors never see or fill this field.
  if (text(formData, "company", 100)) {
    return { status: "success" };
  }

  const values = {
    firstName: text(formData, "firstName", 80),
    lastName: text(formData, "lastName", 80),
    role: text(formData, "role", 20),
    phone: text(formData, "phone", 25),
    email: text(formData, "email", 254),
    message: text(formData, "message", 2000),
    consent: formData.get("consent") === "on",
    intent: text(formData, "intent", 20),
  };

  const errors = {};
  if (!values.firstName) errors.firstName = "Please enter your first name.";
  if (!values.lastName) errors.lastName = "Please enter your last name.";
  if (!ROLES[values.role]) errors.role = "Please choose one option.";
  if (!PHONE_RE.test(values.phone) || values.phone.replace(/\D/g, "").length < 7) {
    errors.phone = "Please enter a valid phone number.";
  }
  if (!EMAIL_RE.test(values.email)) errors.email = "Please enter a valid email address.";
  if (!values.consent) errors.consent = "Please confirm you agree to be contacted.";

  if (Object.keys(errors).length > 0) {
    return { status: "invalid", errors };
  }

  const webhook = process.env.ENQUIRY_WEBHOOK_URL;
  if (!webhook) {
    return {
      status: "error",
      message:
        "Online enquiries are not connected yet. Please email info@hausen.ae or call +971 4 564 6387.",
    };
  }

  try {
    const response = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: INTENTS[values.intent] ?? INTENTS.register,
        firstName: values.firstName,
        lastName: values.lastName,
        role: ROLES[values.role],
        phone: values.phone,
        email: values.email,
        message: values.message,
        consent: true,
        submittedAt: new Date().toISOString(),
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) throw new Error(`Webhook responded ${response.status}`);
  } catch {
    return {
      status: "error",
      message:
        "Sorry, we could not send your enquiry. Please try again or email info@hausen.ae.",
    };
  }

  return { status: "success" };
}
