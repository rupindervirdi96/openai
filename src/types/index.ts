/**
 * Application Type Definitions
 */

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface TextSubmission {
  id: string;
  text: string;
  timestamp: Date;
}
