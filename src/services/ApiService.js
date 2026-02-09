import axios from "axios";

const API_BASE = "http://localhost:8000/api";

export const startInterview = (data) =>
  axios.post(`${API_BASE}/interview/start`, data);

export const nextQuestion = (data) =>
  axios.post(`${API_BASE}/interview/next`, data);
