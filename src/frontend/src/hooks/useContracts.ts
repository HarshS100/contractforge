import { createActor } from "@/backend";
import type {
  Contract,
  ContractId,
  ContractStatus,
  CreateContractArgs,
  PlaceholderValue,
  SignContractArgs,
  Signature,
} from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

function mapStatus(raw: unknown): ContractStatus {
  if (typeof raw === "object" && raw !== null) {
    const key = Object.keys(raw as Record<string, unknown>)[0];
    if (key === "signed") return "signed";
  }
  return "draft";
}

function mapSignature(raw: unknown): Signature | null {
  if (Array.isArray(raw) && raw.length === 1) {
    const val = raw[0] as Record<string, unknown>;
    return {
      signerName: val.signerName as string,
      signedAt: val.signedAt as bigint,
    };
  }
  return null;
}

function mapContract(raw: Record<string, unknown>): Contract {
  return {
    id: raw.id as bigint,
    templateId: raw.templateId as bigint,
    templateName: raw.templateName as string,
    templateCategory: raw.templateCategory as string,
    owner: raw.owner as Contract["owner"],
    clientName: raw.clientName as string,
    placeholderValues: raw.placeholderValues as PlaceholderValue[],
    filledContent: raw.filledContent as string,
    status: mapStatus(raw.status),
    signature: mapSignature(raw.signature),
    createdAt: raw.createdAt as bigint,
    updatedAt: raw.updatedAt as bigint,
  };
}

export function useContracts() {
  const { actor, isFetching } = useActor(createActor);
  const qc = useQueryClient();

  const query = useQuery<Contract[]>({
    queryKey: ["contracts"],
    queryFn: async () => {
      if (!actor) return [];
      const result = await (
        actor as unknown as {
          getMyContracts: () => Promise<Record<string, unknown>[]>;
        }
      ).getMyContracts();
      return result.map(mapContract);
    },
    enabled: !!actor && !isFetching,
  });

  const createContract = useMutation({
    mutationFn: async (args: CreateContractArgs) => {
      if (!actor) throw new Error("Actor not ready");
      return (
        actor as unknown as {
          createContract: (a: CreateContractArgs) => Promise<unknown>;
        }
      ).createContract(args);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["contracts"] }),
  });

  const signContract = useMutation({
    mutationFn: async (args: SignContractArgs) => {
      if (!actor) throw new Error("Actor not ready");
      return (
        actor as unknown as {
          signContract: (a: SignContractArgs) => Promise<unknown>;
        }
      ).signContract(args);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["contracts"] }),
  });

  const deleteContract = useMutation({
    mutationFn: async (id: ContractId) => {
      if (!actor) throw new Error("Actor not ready");
      return (
        actor as unknown as {
          deleteContract: (id: ContractId) => Promise<unknown>;
        }
      ).deleteContract(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["contracts"] }),
  });

  const getContract = (id: ContractId) =>
    query.data?.find((c) => c.id === id) ?? null;

  return {
    ...query,
    createContract,
    signContract,
    deleteContract,
    getContract,
  };
}
