import { FormRequest } from "javel-jcc";

export class DeleteAccountRequest extends FormRequest {
  "javel-jcc authorize(): boolean {
    return true;
  }

  "javel-jcc rules() {
    return {
      password: "required",
    };
  }
}
