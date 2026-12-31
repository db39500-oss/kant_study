"use server";

import { pool } from "@/lib/db";
import { isValidMemberId } from "@/lib/members";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { DatabaseError } from "pg";

export async function createMember(
  prev: string,
  formData: FormData,
): Promise<string> {
  const email = formData.get("email");
  const name = formData.get("name");
  const password = formData.get("password");
  const passwordConfirm = formData.get("passwordConfirm");

  if (
    typeof email !== "string" ||
    typeof name !== "string" ||
    typeof password !== "string" ||
    typeof passwordConfirm !== "string"
  ) {
    return "형식에 맞지 않습니다. 입력값을 다시 확인해주세요.";
  }

  if (password !== passwordConfirm) {
    return "비밀번호가 일치하지 않습니다.";
  }

  try {
    await pool.query(
      "INSERT INTO public.members (email, name, password) VALUES ($1, $2, $3)",
      [email, name, password],
    );
  } catch (error) {
    if (error instanceof DatabaseError && error.code === "23505") {
      return "이미 등록된 이메일입니다";
    }

    console.log(error);
    return "회원가입 중 오류가 발생하였습니다.";
  }
  revalidatePath("/members");
  redirect("/members");
}

export async function updateMember(
  prev: string,
  formData: FormData,
): Promise<string> {
  const id = Number(formData.get("id"));
  const email = formData.get("email");
  const name = formData.get("name");

  if (!isValidMemberId(id)) {
    return "잘못된 회원 번호입니다";
  }

  if (typeof email !== "string") {
    return "잘못된 이메일 주소입니다";
  }

  if (typeof name !== "string") {
    return "잘못된 이름 입니다";
  }
}
