"use client";
import React from "react";
import { Alert, Spin } from "antd";
import { useFormResponses } from "@/hooks/useFormResponses";
import FormResponsesTable from "@/components/FormResponsesTable";
import { useParams } from "next/navigation";

export default function FormResponsesPage() {
  const params = useParams();
  const { data, isLoading, isError, error } = useFormResponses({
    slug: params.slug as string,
  });

  if (isLoading) return <Spin />;
  if (isError) return <Alert type="error" message={error.message} showIcon />;

  return <FormResponsesTable data={data!.rows} />;
}
