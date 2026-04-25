import type { Principal } from "@icp-sdk/core/principal";

export type UserId = Principal;
export type Timestamp = bigint;
export type ContractId = bigint;
export type TemplateId = bigint;

export type UserRole = "freelancer" | "admin";

export type TemplateCategory =
  | "freelanceAgreement"
  | "nda"
  | "serviceAgreement"
  | "statementOfWork"
  | "custom";

export const TEMPLATE_CATEGORY_LABELS: Record<TemplateCategory, string> = {
  freelanceAgreement: "Freelance Agreement",
  nda: "NDA",
  serviceAgreement: "Service Agreement",
  statementOfWork: "Statement of Work",
  custom: "Custom",
};

export type ContractStatus = "draft" | "signed";

export interface PlaceholderValue {
  placeholder: string;
  value: string;
}

export interface Signature {
  signerName: string;
  signedAt: Timestamp;
}

export interface Template {
  id: TemplateId;
  name: string;
  body: string;
  placeholders: string[];
  category: TemplateCategory;
  isPreBuilt: boolean;
  version: bigint;
  createdAt: Timestamp;
  updatedAt: Timestamp;
  createdBy: UserId;
}

export interface CreateTemplateArgs {
  name: string;
  body: string;
  placeholders: string[];
  category: TemplateCategory;
}

export interface UpdateTemplateArgs {
  id: TemplateId;
  name: string;
  body: string;
  placeholders: string[];
  category: TemplateCategory;
}

export interface Contract {
  id: ContractId;
  templateId: TemplateId;
  templateName: string;
  templateCategory: string;
  owner: UserId;
  clientName: string;
  placeholderValues: PlaceholderValue[];
  filledContent: string;
  status: ContractStatus;
  signature: Signature | null;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface CreateContractArgs {
  templateId: TemplateId;
  clientName: string;
  placeholderValues: PlaceholderValue[];
}

export interface SignContractArgs {
  contractId: ContractId;
  signerName: string;
}
