import { u as useActor, a as useQuery, b as useMutation, c as createActor } from "./backend-lafBA97f.js";
import { u as useQueryClient } from "./index-82IopJSg.js";
function mapStatus(raw) {
  if (typeof raw === "object" && raw !== null) {
    const key = Object.keys(raw)[0];
    if (key === "signed") return "signed";
  }
  return "draft";
}
function mapSignature(raw) {
  if (Array.isArray(raw) && raw.length === 1) {
    const val = raw[0];
    return {
      signerName: val.signerName,
      signedAt: val.signedAt
    };
  }
  return null;
}
function mapContract(raw) {
  return {
    id: raw.id,
    templateId: raw.templateId,
    templateName: raw.templateName,
    templateCategory: raw.templateCategory,
    owner: raw.owner,
    clientName: raw.clientName,
    placeholderValues: raw.placeholderValues,
    filledContent: raw.filledContent,
    status: mapStatus(raw.status),
    signature: mapSignature(raw.signature),
    createdAt: raw.createdAt,
    updatedAt: raw.updatedAt
  };
}
function useContracts() {
  const { actor, isFetching } = useActor(createActor);
  const qc = useQueryClient();
  const query = useQuery({
    queryKey: ["contracts"],
    queryFn: async () => {
      if (!actor) return [];
      const result = await actor.getMyContracts();
      return result.map(mapContract);
    },
    enabled: !!actor && !isFetching
  });
  const createContract = useMutation({
    mutationFn: async (args) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.createContract(args);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["contracts"] })
  });
  const signContract = useMutation({
    mutationFn: async (args) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.signContract(args);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["contracts"] })
  });
  const deleteContract = useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteContract(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["contracts"] })
  });
  const getContract = (id) => {
    var _a;
    return ((_a = query.data) == null ? void 0 : _a.find((c) => c.id === id)) ?? null;
  };
  return {
    ...query,
    createContract,
    signContract,
    deleteContract,
    getContract
  };
}
export {
  useContracts as u
};
