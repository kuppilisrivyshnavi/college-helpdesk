import API from "./api";

export const submitQuestion = async (
  question
) => {
  return API.post("/api/questions", {
    question
  });
};