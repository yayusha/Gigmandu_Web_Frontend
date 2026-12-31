import { IsEmail, IsIn, IsNotEmpty, Matches, ValidateBy } from "class-validator";

export class RegisterDto {
  @IsNotEmpty({ message: "Enter your full name" })
  name: string;

  @IsEmail({}, { message: "Enter a valid email address" })
  email: string;

  @Matches(/^9[78]\d{8}$/, { message: "Enter a 10 digit mobile number starting with 97 or 98" })
  phone: string;

  @Matches(/^(?=.*[A-Za-z])(?=.*\d).{8,}$/, { message: "Use 8 or more characters with a letter and a number" })
  password: string;

  @ValidateBy({
    name: "matchesPassword",
    validator: {
      validate: (value, args) => value === (args?.object as RegisterDto).password,
      defaultMessage: () => "Passwords do not match",
    },
  })
  @IsNotEmpty({ message: "Type your password again" })
  confirmPassword: string;
    @IsIn(["seeker", "employer"], { message: "Choose how you will use GigMandu" })
  role: string;

  @IsNotEmpty({ message: "Enter your location" })
  location: string;
}