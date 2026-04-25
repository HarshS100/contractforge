import { createActor } from "@/backend";
import type {
  CreateTemplateArgs,
  Template,
  TemplateCategory,
  TemplateId,
  UpdateTemplateArgs,
} from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

// ─── Helpers to map backend variant objects to plain strings ─────────────────

function mapCategory(raw: unknown): TemplateCategory {
  if (typeof raw === "object" && raw !== null) {
    const key = Object.keys(raw as Record<string, unknown>)[0];
    if (key) return key as TemplateCategory;
  }
  return "custom";
}

function mapTemplate(raw: Record<string, unknown>): Template {
  return {
    id: raw.id as bigint,
    name: raw.name as string,
    body: raw.body as string,
    placeholders: raw.placeholders as string[],
    category: mapCategory(raw.category),
    isPreBuilt: raw.isPreBuilt as boolean,
    version: raw.version as bigint,
    createdAt: raw.createdAt as bigint,
    updatedAt: raw.updatedAt as bigint,
    createdBy: raw.createdBy as Template["createdBy"],
  };
}

export function useTemplates() {
  const { actor, isFetching } = useActor(createActor);
  const qc = useQueryClient();

  const query = useQuery<Template[]>({
    queryKey: ["templates"],
    queryFn: async () => {
      if (!actor) return [];
      const result = await (
        actor as unknown as {
          getAllTemplates: () => Promise<Record<string, unknown>[]>;
        }
      ).getAllTemplates();
      return result.map(mapTemplate);
    },
    enabled: !!actor && !isFetching,
  });

  const createTemplate = useMutation({
    mutationFn: async (args: CreateTemplateArgs) => {
      if (!actor) throw new Error("Actor not ready");
      return (
        actor as unknown as {
          createTemplate: (a: CreateTemplateArgs) => Promise<unknown>;
        }
      ).createTemplate(args);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["templates"] }),
  });

  const updateTemplate = useMutation({
    mutationFn: async (args: UpdateTemplateArgs) => {
      if (!actor) throw new Error("Actor not ready");
      return (
        actor as unknown as {
          updateTemplate: (a: UpdateTemplateArgs) => Promise<unknown>;
        }
      ).updateTemplate(args);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["templates"] }),
  });

  const deleteTemplate = useMutation({
    mutationFn: async (id: TemplateId) => {
      if (!actor) throw new Error("Actor not ready");
      return (
        actor as unknown as {
          deleteTemplate: (id: TemplateId) => Promise<unknown>;
        }
      ).deleteTemplate(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["templates"] }),
  });

  const getTemplate = (id: TemplateId) =>
    query.data?.find((t) => t.id === id) ?? null;

  return {
    ...query,
    createTemplate,
    updateTemplate,
    deleteTemplate,
    getTemplate,
  };
}
