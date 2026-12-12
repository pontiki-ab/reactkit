// Problem is an RFC 9457 problem as gokit httpserver writes it. gokit sends an empty detail, instance or
// code as null. detail is a text for a log, so no app shows it.
export interface Problem {
  type: string;
  title: string;
  status: number;
  detail: string | null;
  instance: string | null;
  code?: string | null;
}

// ApiError is a failed API call. status is 0 when no answer arrived. problem is the body of the
// answer, when the API sent one.
export class ApiError extends Error {
  readonly status: number;
  readonly problem?: Problem;

  constructor(status: number, message: string, problem?: Problem) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.problem = problem;
  }
}

export async function readProblem(response: Response): Promise<Problem | undefined> {
  try {
    return (await response.json()) as Problem;
  } catch {
    return undefined;
  }
}
