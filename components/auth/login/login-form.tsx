import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { loginAction } from "@/actions/auth/login.action";

export default function LoginForm() {
  return (
    <form action={loginAction} className="w-full">
      <Card className="relative mx-auto w-full max-w-[32rem] pt-0 border-0 rounded-none sm:my-2 sm:rounded-xl sm:border-2 sm:border-white sm:shadow-lg sm:shadow-purple-100">
        <div className="absolute" />
        <img
          src="/auth-illustration.webp"
          alt="Event cover"
          className="relative aspect-video w-full object-cover"
        />
        <CardHeader className="text-center">
          <CardTitle className={"text-2xl font-bold"} as="h1">
            Zaloguj się do OpenSlots
          </CardTitle>
          <CardDescription>
            Zarządzaj wydarzeniami i zapisami w jednym miejscu.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-y-2 my-2">
          <Field>
            <FieldLabel htmlFor="email">E-mail</FieldLabel>
            <Input name="email" id="email" />
          </Field>
          <Field>
            <FieldLabel htmlFor="password">Password</FieldLabel>
            <Input name="password" id="password" />
          </Field>
        </CardContent>
        <CardFooter>
          <Button type="submit" className="w-full">
            Zaloguj się
          </Button>
        </CardFooter>
      </Card>
    </form>
  );
}
