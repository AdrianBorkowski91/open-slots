"use server";

export async function loginAction(formData: FormData) {
  const username = formData.get("username");
  const password = formData.get("password");

  // Walidacja
  // Wywołanie mechanizmu uwierzytelniania
}
