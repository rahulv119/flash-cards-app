const BASE_URL =
  "https://flash-cards-app-b7aff-default-rtdb.firebaseio.com/user";

export async function fetchUsers() {
    try {
        const response = await fetch(`${BASE_URL}.json`);
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json(); 
        return data;
    } catch (error) {
        console.error("Failed to fetch users:", error);
        return null;
    }
}
export async function fetchCategory() {
    try {
        const response = await fetch(`${BASE_URL}/category`);
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json(); 
        return data;
    } catch (error) {
        console.error("Failed to fetch users:", error);
        return null;
    }
}
export async function postUser(newUser){
      try {
        const requestOptions = {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({...newUser,score:0})
        };
        const response = await fetch(`${BASE_URL}.json`, requestOptions);
        if (!response.ok) throw new Error("Failed to add user");
        const data = await response.json();
        return { id: data.name, ...newUser}; 
      } catch (err) {
        console.error("addUser error:", err);
        return null;
      }
    }
export async function postCategory(category){
      try {
        const requestOptions = {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify([...fetchCategory(),category])
        };
        const response = await fetch(`${BASE_URL}/category.json`, requestOptions);
        if (!response.ok) throw new Error("Failed to add category");
        const data = await response.json();
        return { id: data.name, ...newUser}; 
      } catch (err) {
        console.error("add category error:", err);
        return null;
      }
    }