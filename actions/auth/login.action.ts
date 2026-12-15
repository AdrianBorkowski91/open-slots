"use server";

import { signIn } from "@/auth";

export async function loginAction(formData: FormData) {
  // const username = formData.get("username");
  // const password = formData.get("password");

  // await signIn("credentials", {
  //   email: formData.get("email"),
  //   password: formData.get("password"),
  //   redirectTo: "/events",
  // });

  await signIn("credentials", {
    email: "piotr.wisniewski@example.com",
    password: "Test123!",
    redirectTo: "/",
  });
}
