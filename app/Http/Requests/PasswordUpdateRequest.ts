import { FormRequest } from "javel-jcc";

export class PasswordUpdateRequest extends FormRequest {
  "javel-jcc authorize(): boolean {
    return true;
  }

  "javel-jcc rules() {
    return {
      current_password: "required",
      password: "required|min:8|confirmed",
    };
  }
}
