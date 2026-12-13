"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import { ConfirmDialog } from "@/components/common/confirm-dialog";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  languageOptions,
  profileSchema,
  type ProfileFormValues,
} from "@/lib/validations/profile";

const defaultValues: ProfileFormValues = {
  name: "Hong Gildong",
  email: "user@example.com",
  language: "ko",
  bio: "",
  marketingEmails: false,
};

// 저장 API 호출 자리 (예시: 지연 후 성공)
async function saveProfile(values: ProfileFormValues): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 800));
  console.info("저장된 값", values);
}

// React Hook Form + Zod 기반 프로필 설정 폼 예시
export function ProfileForm() {
  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues,
  });

  const onSubmit = async (values: ProfileFormValues) => {
    try {
      await saveProfile(values);
      form.reset(values);
      toast.success("프로필이 저장되었습니다.");
    } catch (error) {
      console.error(error);
      toast.error("저장 중 오류가 발생했습니다. 다시 시도해 주세요.");
    }
  };

  const { isSubmitting, isDirty } = form.formState;

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
      <FieldGroup>
        <Controller
          name="name"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="name">이름</FieldLabel>
              <Input id="name" aria-invalid={fieldState.invalid} {...field} />
              <FieldError errors={[fieldState.error]} />
            </Field>
          )}
        />

        <Controller
          name="email"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="email">이메일</FieldLabel>
              <Input
                id="email"
                type="email"
                aria-invalid={fieldState.invalid}
                {...field}
              />
              <FieldError errors={[fieldState.error]} />
            </Field>
          )}
        />

        <Controller
          name="language"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="language">언어</FieldLabel>
              <Select
                items={languageOptions}
                value={field.value}
                onValueChange={(value) => {
                  if (value) field.onChange(value);
                }}
              >
                <SelectTrigger
                  id="language"
                  className="w-full sm:w-60"
                  aria-invalid={fieldState.invalid}
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {languageOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FieldError errors={[fieldState.error]} />
            </Field>
          )}
        />

        <Controller
          name="bio"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="bio">소개</FieldLabel>
              <Textarea
                id="bio"
                rows={4}
                placeholder="자신을 간단히 소개해 주세요."
                aria-invalid={fieldState.invalid}
                {...field}
              />
              <FieldDescription>{field.value.length}/160자</FieldDescription>
              <FieldError errors={[fieldState.error]} />
            </Field>
          )}
        />

        <Controller
          name="marketingEmails"
          control={form.control}
          render={({ field }) => (
            <Field orientation="horizontal">
              <FieldContent>
                <FieldLabel htmlFor="marketingEmails">
                  마케팅 이메일 수신
                </FieldLabel>
                <FieldDescription>
                  새 기능과 업데이트 소식을 이메일로 받습니다.
                </FieldDescription>
              </FieldContent>
              <Switch
                id="marketingEmails"
                checked={field.value}
                onCheckedChange={field.onChange}
              />
            </Field>
          )}
        />

        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <ConfirmDialog
            trigger={
              <Button type="button" variant="outline" disabled={!isDirty}>
                초기화
              </Button>
            }
            title="변경 사항을 초기화할까요?"
            description="저장하지 않은 입력 내용이 모두 사라집니다."
            confirmText="초기화"
            destructive
            onConfirm={() => form.reset()}
          />
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting && (
              <Loader2 className="animate-spin" data-icon="inline-start" />
            )}
            저장
          </Button>
        </div>
      </FieldGroup>
    </form>
  );
}
