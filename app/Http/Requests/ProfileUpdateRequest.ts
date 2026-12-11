import { Auth, FormRequest } from "javel-jcc";

export class ProfileUpdateRequest extends FormRequest {
  "javel-jcc authorize(): boolean {
    return true;
  }

  "javel-jcc async rules() {
    const user = await Auth.user(this);
    const id = user?.getAuthIdentifier() ?? "0";
    return {
      name: "required",
      email: `required|email|unique:users,email,${id},id`,
    };
  }
}
