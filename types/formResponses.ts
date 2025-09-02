export type Answer = {
  id: string;
  question: string; // e.g. "name", "email", "phone", "country", "country_code", "العمر"
  answer: string | null;
};

export type Attendance = {
  date: string | null;
  event_id: string | null;
  form_response_id: string | null;
};

export type FormResponse = {
  id: string;
  form_id: string;
  has_attended_zoom: boolean;
  seat: number | null;
  updated_at: string; // ISO
  created_at: string; // ISO
  deleted_at: string | null;
  answers: Answer[];
  attendance: Attendance[];
};

export type FormResponsesApi = {
  status: "success" | "error";
  data: {
    formResponses: FormResponse[];
    totalItems: number;
    totalPages: number;
  };
};

// Helper to read an answer value by the question key
export const getAnswer = (row: FormResponse, key: string) =>
  row.answers.find((a) => a.question === key)?.answer ?? "";
