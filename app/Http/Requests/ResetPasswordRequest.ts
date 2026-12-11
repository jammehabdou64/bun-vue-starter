import { FormRequest } from "javel-jcc";

export class ResetPasswordRequest extends FormRequest {
  "javel-jcc authorize(): boolean {
    return true;
  }

  "javel-jcc rules() {
    return {
      token: "required",
      email: "required|email",
      password: "required|min:8|confirmed",
    };
  }
}
