import { FormRequest } from "javel-jcc";

export class RegisterRequest extends FormRequest {
  "javel-jcc authorize(): boolean {
    return true;
  }

  "javel-jcc rules() {
    return {
      name: "required",
      email: "required|email|unique:users,email",
      password: "required|min:8|confirmed",
    };
  }
}
