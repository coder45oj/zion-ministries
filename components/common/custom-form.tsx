import { Button } from "../ui/button";
import { FieldGroup, FieldSet } from "../ui/field";
import CustomInput from "./custom-input";
import { ArrowRight } from "lucide-react";

const CustomForm = () => {
  return (
    <form className="mx-auto max-w-4xl">
      <FieldSet>
        <FieldGroup>
          <FieldGroup className="grid md:grid-cols-2">
            <CustomInput
              name="firstName"
              type="text"
              placeholder="First Name"
            />
            <CustomInput name="lastName" type="text" placeholder="Last Name" />
          </FieldGroup>
          <CustomInput name="email" type="email" placeholder="Email" />
          <CustomInput
            name="phoneNumber"
            type="tel"
            placeholder="Phone Number"
          />
          <CustomInput
            name="prayerRequest"
            type="textarea"
            placeholder="Your prayer request"
          />
        </FieldGroup>

        <Button
          asChild
          type="submit"
          size="lg"
          className="inline-flex cursor-pointer items-center gap-2 self-center rounded-full bg-[#302E8F]! px-6 py-3 text-sm transition hover:opacity-90 sm:text-base"
        >
          <span>
            Submit
            <ArrowRight className="h-4 w-4" />
          </span>
        </Button>
      </FieldSet>
    </form>
  );
};

export default CustomForm;
