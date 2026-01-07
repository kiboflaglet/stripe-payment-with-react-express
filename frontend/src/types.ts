export type ServiceResponse<T> = {
  success: boolean;
  responseObject: T;
  statusCode: number;
  message: string | null;
};

export const ORDER_STATUSES = {
  draft: { value: "Draft" },
  pending: { value: "Payment pending" },
  paid: { value: "Payment success" },
  failed: { value: "Payment failed" },
} as const;

export type Order = {
  id: number;
  total: number;
  status: keyof typeof ORDER_STATUSES;
  createdAt: string;
};
