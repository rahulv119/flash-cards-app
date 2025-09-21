const BASE_URL =
  "https://flash-cards-app-b7aff-default-rtdb.firebaseio.com/cards";

  export async function fetchUserCards(userId, category) {
  try {
    const response = await fetch(
      `${BASE_URL}.json?orderBy="userId"&equalTo="${userId}"`
    );

    if (!response.ok) throw new Error("Failed to fetch cards");

    const data = await response.json();
    if (!data) return [];

    const cards = Object.entries(data).map(([id, card]) => ({
      id,
      ...card,
    }));

    return category ? cards.filter((c) => c.category === category) : cards;
  } catch (err) {
    console.error("fetchUserCards error:", err);
    return [];
  }
}
export async function addCard(userId, category, question, answer) {
  try {
    const newCard = {
      userId,
      category,
      question,
      answer,
      favorite: false
    };

    const response = await fetch(`${BASE_URL}.json`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newCard),
    });

    if (!response.ok) throw new Error("Failed to add card");

    const data = await response.json();
    return { id: data.name, ...newCard }; 
  } catch (err) {
    console.error("addCard error:", err);
    return null;
  }
}

export async function updateCard(cardId, updates) {
  try {
    const response = await fetch(`${BASE_URL}/${cardId}.json`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updates),
    });

    if (!response.ok) throw new Error("Failed to update card");

    return await response.json();
  } catch (err) {
    console.error("updateCard error:", err);
    return null;
  }
}

export async function deleteCard(cardId) {
  try {
    const response = await fetch(`${BASE_URL}/${cardId}.json`, {
      method: "DELETE",
    });

    if (!response.ok) throw new Error("Failed to delete card");

    return true;
  } catch (err) {
    console.error("deleteCard error:", err);
    return false;
  }
}