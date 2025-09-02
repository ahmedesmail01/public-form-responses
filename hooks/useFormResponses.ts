"use client";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/axios";
import type { FormResponsesApi, FormResponse } from "@/types/formResponses";

type Props = {
  slug: string;
};

export function useFormResponses({ slug }: Props) {
  return useQuery<
    { rows: FormResponse[]; totalItems: number; totalPages: number },
    Error
  >({
    queryKey: ["form-responses"],
    queryFn: async () => {
      const { data } = await api.get<FormResponsesApi>(
        `/form_responses/${slug}`
      );
      return {
        rows: data.data.formResponses,
        totalItems: data.data.totalItems,
        totalPages: data.data.totalPages,
      };
    },
    staleTime: 60_000,
  });
}
