import api from "./api";

export const getHealth = async () => {
  const response = await api.get("/health");
  return response.data;
};

export const generatePrediction = async (input) => {
  const response = await api.post("/predict", {
    input,
  });

  return response.data;
};