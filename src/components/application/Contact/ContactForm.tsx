"use client";

import InputComponent from "@/components/shared/FormComponents/InputComponent";
import TextareaComponent from "@/components/shared/FormComponents/TextareaComponent";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { actionSubmitContact } from "@/server/contact/submit";
import { contactSchema, type TContactForm } from "@/validation/contact";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

const ContactForm = () => {
  const t = useTranslations();

  const [isPending, startTransition] = useTransition();

  const form = useForm<TContactForm>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      propertyType: "",
      phone: "",
      message: "",
    },
  });

  const onSubmit = (data: TContactForm) => {
    startTransition(async () => {
      const res = await actionSubmitContact(data);
      if (res.success) {
        toast.success(t(res.message));
        form.reset();
      } else {
        toast.error(t(res.message));
      }
    });
  };

  return (
    <div className="flex-1 p-6 rounded-2xl shadow-2xl bg-card px-4 py-10 md:p-20">
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="grid gap-6"
          noValidate
        >
          <div className="grid md:grid-cols-2 gap-4">
            <InputComponent
              control={form.control}
              name="name"
              placeholder={t("forms.placeholders.contact.name")}
            />
            <InputComponent
              control={form.control}
              name="email"
              placeholder={t("forms.placeholders.contact.email")}
              type="email"
            />
            <InputComponent
              control={form.control}
              name="propertyType"
              placeholder={t("forms.placeholders.contact.propertyType")}
              type="text"
            />
            <InputComponent
              control={form.control}
              name="phone"
              placeholder={t("forms.placeholders.contact.phone")}
              type="tel"
            />
          </div>
          <TextareaComponent
            control={form.control}
            name="message"
            placeholder={t("forms.placeholders.contact.message")}
          />
          <Button size={"lg"} type="submit" className={"w-fit"} disabled={isPending}>
            {isPending ? t("shared.actions.loading") : t("forms.actions.send")}
          </Button>
        </form>
      </Form>
    </div>
  );
};

export default ContactForm;
