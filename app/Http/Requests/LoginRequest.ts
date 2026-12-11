import { FormRequest } from "javel-jcc";

export class LoginRequest extends FormRequest {
  "javel-jcc authorize(): boolean {
    return true;
  }

  "javel-jcc rules() {
    return {
      email: "required|email",
      password: "required",
    };
  }
}
