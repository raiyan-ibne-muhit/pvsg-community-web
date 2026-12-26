export type VerificationChannel = "email" | "phone";

export interface PublicUser {
  id: string;
  username: string;
  email: string;
  phoneNumber: string;
  name: string;
  dob: string;
  address: string;
  emailVerified: boolean;
  phoneVerified: boolean;
  isFullyVerified: boolean;
  joinedAt: string;
}

export interface DeliveryStatus {
  channel: VerificationChannel;
  delivered: boolean;
  mode: "resend" | "twilio" | "preview" | "unavailable";
  destinationMasked: string;
  expiresAt: string;
  resendAvailableAt: string;
  previewCode?: string;
  notice?: string;
}

export interface RegisterPayload {
  email: string;
  phoneNumber: string;
  password: string;
  username: string;
  name: string;
  dob: string;
  address: string;
}

export interface LoginPayload {
  identifier: string;
  password: string;
}

export type PersistenceMode = "preview-memory";

export interface AuthMeResponse {
  user: PublicUser | null;
  persistenceMode: PersistenceMode;
  databaseConfigured: boolean;
  pendingVerification?: {
    email?: DeliveryStatus;
    phone?: DeliveryStatus;
  };
}
