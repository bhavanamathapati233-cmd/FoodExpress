const API_URL = "http://127.0.0.1:8000/api";

export const getFoods = async () => {
  try {
    const response = await fetch(`${API_URL}/foods/`);

    if (!response.ok) {
      throw new Error("Failed to fetch foods");
    }

    return await response.json();
  } catch (error) {
    console.error("Error:", error);
    return [];
  }
};