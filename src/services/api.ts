// =============================================
// API Service - Feedback App
// =============================================
// Replace BASE_URL with your actual backend URL
// when you're ready to connect to a real server.

const BASE_URL = '/api'; // Change to e.g. 'https://your-api.com/api' for production

export type FeedbackPayload = {
  rating: number;
  category: string;
  comment: string;
  email: string;
};

export type FeedbackItem = {
  id: number;
  rating: number;
  category: string;
  comment: string;
  email: string;
  created_at: string;
};

// ---- User App Endpoints ----

/** Submit new feedback (called from FeedbackPage) */
export const submitFeedback = async (payload: FeedbackPayload): Promise<boolean> => {
  const res = await fetch(`${BASE_URL}/feedback`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return res.ok;
};

// ---- Admin Dashboard Endpoints ----

/** Fetch all feedback submissions (called from AdminPage) */
export const getAllFeedback = async (): Promise<FeedbackItem[]> => {
  const res = await fetch(`${BASE_URL}/feedback`);
  if (!res.ok) throw new Error('Failed to fetch feedback');
  return res.json();
};

/** Delete a single feedback item by ID */
export const deleteFeedback = async (id: number): Promise<boolean> => {
  const res = await fetch(`${BASE_URL}/feedback/${id}`, { method: 'DELETE' });
  return res.ok;
};
