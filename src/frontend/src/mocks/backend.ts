import type { Principal } from "@icp-sdk/core/principal";
import type { backendInterface } from "../backend.d";
import {
  ContractStatus,
  TemplateCategory,
  UserRole,
  UserRole__1,
} from "../backend";

const fakeOwner = {
  toText: () => "aaaaa-aa",
  toString: () => "aaaaa-aa",
  toUint8Array: () => new Uint8Array(),
  toHex: () => "00",
  compareTo: () => "eq" as const,
  isAnonymous: () => false,
  isEqual: () => false,
  _isPrincipal: true as const,
} as unknown as Principal;

const now = BigInt(Date.now()) * BigInt(1_000_000);

const mockTemplates = [
  {
    id: BigInt(1),
    name: "Freelance Agreement",
    body: `This Freelance Agreement ("Agreement") is made between {{CLIENT_NAME}} ("Client") and {{FREELANCER_NAME}} ("Freelancer").\n\nThe Freelancer agrees to provide services described as: {{SERVICE_DESCRIPTION}}\n\nProject start date: {{START_DATE}}\nProject end date: {{END_DATE}}\n\nCompensation: {{RATE}} per hour.\n\nSigned by: {{SIGNATURE}}`,
    category: TemplateCategory.freelanceAgreement,
    isPreBuilt: true,
    placeholders: ["CLIENT_NAME", "FREELANCER_NAME", "SERVICE_DESCRIPTION", "START_DATE", "END_DATE", "RATE", "SIGNATURE"],
    version: BigInt(1),
    createdAt: now,
    updatedAt: now,
    createdBy: fakeOwner,
  },
  {
    id: BigInt(2),
    name: "Non-Disclosure Agreement",
    body: `This Non-Disclosure Agreement ("NDA") is entered into by {{PARTY_A}} and {{PARTY_B}} on {{DATE}}.\n\nBoth parties agree to keep confidential all proprietary information shared during: {{PROJECT_NAME}}\n\nThis agreement is valid for {{DURATION}} months.\n\nSigned by: {{SIGNATURE}}`,
    category: TemplateCategory.nda,
    isPreBuilt: true,
    placeholders: ["PARTY_A", "PARTY_B", "DATE", "PROJECT_NAME", "DURATION", "SIGNATURE"],
    version: BigInt(1),
    createdAt: now,
    updatedAt: now,
    createdBy: fakeOwner,
  },
  {
    id: BigInt(3),
    name: "Service Agreement",
    body: `SERVICE AGREEMENT\n\nThis Service Agreement is between {{CLIENT_NAME}} and {{PROVIDER_NAME}}.\n\nServices: {{SERVICE_DESCRIPTION}}\nDeliverables: {{DELIVERABLES}}\nTimeline: {{TIMELINE}}\nFee: {{FEE}}\n\nSigned: {{SIGNATURE}}`,
    category: TemplateCategory.serviceAgreement,
    isPreBuilt: true,
    placeholders: ["CLIENT_NAME", "PROVIDER_NAME", "SERVICE_DESCRIPTION", "DELIVERABLES", "TIMELINE", "FEE", "SIGNATURE"],
    version: BigInt(1),
    createdAt: now,
    updatedAt: now,
    createdBy: fakeOwner,
  },
  {
    id: BigInt(4),
    name: "Statement of Work",
    body: `STATEMENT OF WORK\n\nClient: {{CLIENT_NAME}}\nVendor: {{VENDOR_NAME}}\n\nProject: {{PROJECT_NAME}}\nScope: {{SCOPE}}\nMilestones: {{MILESTONES}}\nBudget: {{BUDGET}}\n\nApproved by: {{SIGNATURE}}`,
    category: TemplateCategory.statementOfWork,
    isPreBuilt: true,
    placeholders: ["CLIENT_NAME", "VENDOR_NAME", "PROJECT_NAME", "SCOPE", "MILESTONES", "BUDGET", "SIGNATURE"],
    version: BigInt(1),
    createdAt: now,
    updatedAt: now,
    createdBy: fakeOwner,
  },
  {
    id: BigInt(5),
    name: "Custom NDA Template",
    body: `CUSTOM NDA\n\nBetween: {{PARTY_A}} and {{PARTY_B}}\nPurpose: {{PURPOSE}}\n\nSigned: {{SIGNATURE}}`,
    category: TemplateCategory.custom,
    isPreBuilt: false,
    placeholders: ["PARTY_A", "PARTY_B", "PURPOSE", "SIGNATURE"],
    version: BigInt(1),
    createdAt: now,
    updatedAt: now,
    createdBy: fakeOwner,
  },
];

const mockContracts = [
  {
    id: BigInt(101),
    templateId: BigInt(1),
    templateName: "Freelance Agreement",
    templateCategory: "freelanceAgreement",
    owner: fakeOwner,
    clientName: "Acme Corp",
    placeholderValues: [
      { placeholder: "CLIENT_NAME", value: "Acme Corp" },
      { placeholder: "FREELANCER_NAME", value: "Jane Developer" },
      { placeholder: "SERVICE_DESCRIPTION", value: "Frontend Development" },
      { placeholder: "START_DATE", value: "2026-04-01" },
      { placeholder: "END_DATE", value: "2026-06-30" },
      { placeholder: "RATE", value: "$120" },
      { placeholder: "SIGNATURE", value: "Jane Developer" },
    ],
    filledContent: `This Freelance Agreement is made between Acme Corp ("Client") and Jane Developer ("Freelancer"). The Freelancer agrees to provide Frontend Development services. Project: 2026-04-01 to 2026-06-30. Rate: $120/hr. Signed: Jane Developer`,
    status: ContractStatus.signed,
    signature: {
      signerName: "Jane Developer",
      signedAt: now - BigInt(86400) * BigInt(1_000_000_000),
    },
    createdAt: now - BigInt(7 * 86400) * BigInt(1_000_000_000),
    updatedAt: now - BigInt(86400) * BigInt(1_000_000_000),
  },
  {
    id: BigInt(102),
    templateId: BigInt(2),
    templateName: "Non-Disclosure Agreement",
    templateCategory: "nda",
    owner: fakeOwner,
    clientName: "Beta Startup",
    placeholderValues: [
      { placeholder: "PARTY_A", value: "Beta Startup" },
      { placeholder: "PARTY_B", value: "Jane Developer" },
      { placeholder: "DATE", value: "2026-04-10" },
      { placeholder: "PROJECT_NAME", value: "Project Phoenix" },
      { placeholder: "DURATION", value: "12" },
      { placeholder: "SIGNATURE", value: "" },
    ],
    filledContent: `NDA between Beta Startup and Jane Developer dated 2026-04-10 covering Project Phoenix for 12 months.`,
    status: ContractStatus.draft,
    signature: undefined,
    createdAt: now - BigInt(2 * 86400) * BigInt(1_000_000_000),
    updatedAt: now - BigInt(86400) * BigInt(1_000_000_000),
  },
  {
    id: BigInt(103),
    templateId: BigInt(3),
    templateName: "Service Agreement",
    templateCategory: "serviceAgreement",
    owner: fakeOwner,
    clientName: "Gamma Inc",
    placeholderValues: [
      { placeholder: "CLIENT_NAME", value: "Gamma Inc" },
      { placeholder: "PROVIDER_NAME", value: "Jane Developer" },
      { placeholder: "SERVICE_DESCRIPTION", value: "API Integration" },
      { placeholder: "DELIVERABLES", value: "REST API endpoints" },
      { placeholder: "TIMELINE", value: "30 days" },
      { placeholder: "FEE", value: "$5,000" },
      { placeholder: "SIGNATURE", value: "Jane Developer" },
    ],
    filledContent: `Service Agreement between Gamma Inc and Jane Developer for API Integration. Fee: $5,000. Timeline: 30 days. Signed: Jane Developer`,
    status: ContractStatus.signed,
    signature: {
      signerName: "Jane Developer",
      signedAt: now - BigInt(3 * 86400) * BigInt(1_000_000_000),
    },
    createdAt: now - BigInt(10 * 86400) * BigInt(1_000_000_000),
    updatedAt: now - BigInt(3 * 86400) * BigInt(1_000_000_000),
  },
];

export const mockBackend: backendInterface = {
  assignCallerUserRole: async () => undefined,

  createContract: async (args) => {
    const template = mockTemplates.find((t) => t.id === args.templateId) ?? mockTemplates[0];
    return {
      id: BigInt(Math.floor(Math.random() * 9000) + 1000),
      templateId: args.templateId,
      templateName: template.name,
      templateCategory: template.category,
      owner: fakeOwner,
      clientName: args.clientName,
      placeholderValues: args.placeholderValues,
      filledContent: `Contract for ${args.clientName} based on ${template.name}`,
      status: ContractStatus.draft,
      signature: undefined,
      createdAt: BigInt(Date.now()) * BigInt(1_000_000),
      updatedAt: BigInt(Date.now()) * BigInt(1_000_000),
    };
  },

  createTemplate: async (args) => {
    return {
      id: BigInt(Math.floor(Math.random() * 9000) + 1000),
      name: args.name,
      body: args.body,
      category: args.category,
      isPreBuilt: false,
      placeholders: args.placeholders,
      version: BigInt(1),
      createdAt: BigInt(Date.now()) * BigInt(1_000_000),
      updatedAt: BigInt(Date.now()) * BigInt(1_000_000),
      createdBy: fakeOwner,
    };
  },

  deleteContract: async () => true,

  deleteTemplate: async () => true,

  extractPlaceholders: async (body) => {
    const matches = body.match(/\{\{([A-Z_]+)\}\}/g) ?? [];
    return matches.map((m) => m.replace(/[{}]/g, ""));
  },

  getCallerUserRole: async () => UserRole__1.user,

  getContract: async (id) => {
    return mockContracts.find((c) => c.id === id) ?? null;
  },

  getTemplate: async (id) => {
    return mockTemplates.find((t) => t.id === id) ?? null;
  },

  getUserRole: async () => UserRole.freelancer,

  isCallerAdmin: async () => false,

  listMyContracts: async () => mockContracts,

  listTemplates: async () => mockTemplates,

  setUserRole: async () => undefined,

  signContract: async (args) => {
    const contract = mockContracts.find((c) => c.id === args.contractId);
    if (!contract) throw new Error("Contract not found");
    return {
      ...contract,
      status: ContractStatus.signed,
      signature: {
        signerName: args.signerName,
        signedAt: BigInt(Date.now()) * BigInt(1_000_000),
      },
      updatedAt: BigInt(Date.now()) * BigInt(1_000_000),
    };
  },

  updateTemplate: async (args) => {
    const template = mockTemplates.find((t) => t.id === args.id) ?? mockTemplates[0];
    return {
      ...template,
      name: args.name,
      body: args.body,
      category: args.category,
      placeholders: args.placeholders,
      version: template.version + BigInt(1),
      updatedAt: BigInt(Date.now()) * BigInt(1_000_000),
    };
  },
};
