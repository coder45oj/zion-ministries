// "use client";

// import { useForm } from "@formspree/react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { ArrowRight } from "lucide-react";
// import { useEffect, useRef } from "react";

const FooterForm = () => {
  //   const [state, handleSubmit] = useForm("xkgdvdwb");
  //   const formRef = useRef<HTMLFormElement>(null);
  //   const wasSubmittingRef = useRef(false);

  //   useEffect(() => {
  //     // Detect when submission finishes
  //     if (wasSubmittingRef.current && !state.submitting) {
  //       if (state.succeeded) {
  //         formRef.current?.reset();
  //         alert("Submitted successfully!");
  //       } else if (Array.isArray(state.errors) && state.errors.length > 0) {
  //         alert("Something went wrong.");
  //       }
  //     }

  //     wasSubmittingRef.current = state.submitting;
  //   }, [state.submitting, state.succeeded, state.errors]);

  return (
    <form>
      <div className="relative">
        <Input
          name="email"
          type="email"
          placeholder="Enter your email"
          required
          className="h-auto w-full max-w-sm rounded-4xl border-none! border-[#DADADA4D] bg-white px-2.5 py-3.5 shadow-none ring-0!"
        />

        <Button
          type="submit"
          size="icon-lg"
          // disabled={state.submitting}
          className="absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer rounded-full bg-linear-to-r from-[#393798] to-[#131232] text-base font-normal"
        >
          <ArrowRight />
        </Button>
      </div>
    </form>
  );
};

export default FooterForm;
