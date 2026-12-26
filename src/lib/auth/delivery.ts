import { communityConfig } from "@/config/community";
import type { DeliveryStatus, VerificationChannel } from "./types";

export function maskEmail(email: string): string {
  const [local, domain] = email.split("@");
  if (!local || !domain) return email;
  const visible = local.length <= 2 ? local[0] ?? "" : local.slice(0, 2);
  return `${visible}***@${domain}`;
}

export function maskPhone(phone: string): string {
  if (phone.length <= 5) return phone;
  return `${phone.slice(0, 4)}••••${phone.slice(-3)}`;
}

function previewCodesAllowed(): boolean {
  return process.env.AUTH_DISABLE_PREVIEW_CODES !== "true";
}

export async function deliverVerificationCode(params: {
  channel: VerificationChannel;
  destination: string;
  code: string;
  expiresAtIso: string;
  resendAvailableAtIso: string;
}): Promise<DeliveryStatus> {
  const { channel, destination, code, expiresAtIso, resendAvailableAtIso } = params;
  const destinationMasked =
    channel === "email" ? maskEmail(destination) : maskPhone(destination);

  if (channel === "email") {
    const apiKey = process.env.RESEND_API_KEY?.trim();
    const from = process.env.AUTH_EMAIL_FROM?.trim();

    if (apiKey && from) {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to: [destination],
          subject: `${communityConfig.name} verification code: ${code}`,
          text: `Your ${communityConfig.name} email verification code is ${code}. It expires in 10 minutes.`,
        }),
      });

      if (!response.ok) {
        return {
          channel,
          delivered: false,
          mode: "unavailable",
          destinationMasked,
          expiresAt: expiresAtIso,
          resendAvailableAt: resendAvailableAtIso,
          notice: "Email delivery failed. Please check RESEND_API_KEY / AUTH_EMAIL_FROM and try resending.",
        };
      }

      return {
        channel,
        delivered: true,
        mode: "resend",
        destinationMasked,
        expiresAt: expiresAtIso,
        resendAvailableAt: resendAvailableAtIso,
      };
    }

    if (previewCodesAllowed()) {
      return {
        channel,
        delivered: false,
        mode: "preview",
        destinationMasked,
        expiresAt: expiresAtIso,
        resendAvailableAt: resendAvailableAtIso,
        previewCode: code,
        notice:
          "Preview mode: no email provider is configured yet (set RESEND_API_KEY and AUTH_EMAIL_FROM for real delivery).",
      };
    }

    return {
      channel,
      delivered: false,
      mode: "unavailable",
      destinationMasked,
      expiresAt: expiresAtIso,
      resendAvailableAt: resendAvailableAtIso,
      notice: "Email delivery is not configured on this server.",
    };
  }

  // Phone SMS via Twilio REST API
  const accountSid = process.env.TWILIO_ACCOUNT_SID?.trim();
  const authToken = process.env.TWILIO_AUTH_TOKEN?.trim();
  const fromNumber = process.env.TWILIO_FROM_NUMBER?.trim();

  if (accountSid && authToken && fromNumber) {
    const basicAuth = Buffer.from(`${accountSid}:${authToken}`).toString("base64");
    const form = new URLSearchParams({
      To: destination,
      From: fromNumber,
      Body: `${communityConfig.name}: Your verification code is ${code}. Expires in 10 minutes.`,
    });

    const response = await fetch(
      `https://api.twilio.com/2010-04-01/Accounts/${encodeURIComponent(accountSid)}/Messages.json`,
      {
        method: "POST",
        headers: {
          Authorization: `Basic ${basicAuth}`,
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: form.toString(),
      }
    );

    if (!response.ok) {
      return {
        channel,
        delivered: false,
        mode: "unavailable",
        destinationMasked,
        expiresAt: expiresAtIso,
        resendAvailableAt: resendAvailableAtIso,
        notice: "SMS delivery failed. Please check Twilio credentials and try resending.",
      };
    }

    return {
      channel,
      delivered: true,
      mode: "twilio",
      destinationMasked,
      expiresAt: expiresAtIso,
      resendAvailableAt: resendAvailableAtIso,
    };
  }

  if (previewCodesAllowed()) {
    return {
      channel,
      delivered: false,
      mode: "preview",
      destinationMasked,
      expiresAt: expiresAtIso,
      resendAvailableAt: resendAvailableAtIso,
      previewCode: code,
      notice:
        "Preview mode: no SMS provider is configured yet (set TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, and TWILIO_FROM_NUMBER for real SMS).",
    };
  }

  return {
    channel,
    delivered: false,
    mode: "unavailable",
    destinationMasked,
    expiresAt: expiresAtIso,
    resendAvailableAt: resendAvailableAtIso,
    notice: "SMS delivery is not configured on this server.",
  };
}
