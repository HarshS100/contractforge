import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Timestamp = bigint;
export interface CreateTemplateArgs {
    body: string;
    name: string;
    category: TemplateCategory;
    placeholders: Array<string>;
}
export type TemplateId = bigint;
export type ContractId = bigint;
export interface CreateContractArgs {
    clientName: string;
    templateId: TemplateId;
    placeholderValues: Array<PlaceholderValue>;
}
export interface Template {
    id: TemplateId;
    body: string;
    name: string;
    createdAt: Timestamp;
    createdBy: UserId;
    version: bigint;
    updatedAt: Timestamp;
    category: TemplateCategory;
    isPreBuilt: boolean;
    placeholders: Array<string>;
}
export type UserId = Principal;
export interface UpdateTemplateArgs {
    id: TemplateId;
    body: string;
    name: string;
    category: TemplateCategory;
    placeholders: Array<string>;
}
export interface Signature {
    signerName: string;
    signedAt: Timestamp;
}
export interface Contract {
    id: ContractId;
    status: ContractStatus;
    signature?: Signature;
    clientName: string;
    owner: UserId;
    templateId: TemplateId;
    createdAt: Timestamp;
    placeholderValues: Array<PlaceholderValue>;
    templateName: string;
    updatedAt: Timestamp;
    filledContent: string;
    templateCategory: string;
}
export interface SignContractArgs {
    signerName: string;
    contractId: ContractId;
}
export interface PlaceholderValue {
    value: string;
    placeholder: string;
}
export enum ContractStatus {
    signed = "signed",
    draft = "draft"
}
export enum TemplateCategory {
    nda = "nda",
    custom = "custom",
    statementOfWork = "statementOfWork",
    freelanceAgreement = "freelanceAgreement",
    serviceAgreement = "serviceAgreement"
}
export enum UserRole {
    admin = "admin",
    freelancer = "freelancer"
}
export enum UserRole__1 {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole__1): Promise<void>;
    createContract(args: CreateContractArgs): Promise<Contract>;
    createTemplate(args: CreateTemplateArgs): Promise<Template>;
    deleteContract(id: ContractId): Promise<boolean>;
    deleteTemplate(id: TemplateId): Promise<boolean>;
    extractPlaceholders(body: string): Promise<Array<string>>;
    getCallerUserRole(): Promise<UserRole__1>;
    getContract(id: ContractId): Promise<Contract | null>;
    getTemplate(id: TemplateId): Promise<Template | null>;
    getUserRole(): Promise<UserRole>;
    isCallerAdmin(): Promise<boolean>;
    listMyContracts(): Promise<Array<Contract>>;
    listTemplates(): Promise<Array<Template>>;
    setUserRole(role: UserRole): Promise<void>;
    signContract(args: SignContractArgs): Promise<Contract>;
    updateTemplate(args: UpdateTemplateArgs): Promise<Template>;
}
