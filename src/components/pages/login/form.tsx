import { LockSvg } from "@/assets/icons/lock-svg";
import { UserCircleSvg } from "@/assets/icons/user-circle-svg";
import { Button } from "@/components/ui/button/button";
import { Input } from "@/components/ui/input/Input";

import {
  loginInitialValues,
  loginInitialValuesTypes,
  loginResolver,
} from "@/validations/login-validation";

import { yupResolver } from "@hookform/resolvers/yup";
import { memo } from "react";
import { useForm } from "react-hook-form";

const MemoLoginForm = () => {
  const {
    handleSubmit,
    formState: { errors },
  } = useForm<loginInitialValuesTypes>({
    resolver: yupResolver(loginResolver),
    defaultValues: loginInitialValues,
  });

  const submitHandler = async (formData: loginInitialValuesTypes) => {
    console.log(formData);
  };

  return (
    <div className="dv-login__content-section__content__form">
      <h1 className="dv-login__content-section__content__form__title">
        AKILLI KESİNTİ YÖNETİM SİSTEMİ{" "}
      </h1>

      <form
        className="dv-login__content-section__content__form__box"
        onSubmit={handleSubmit(submitHandler)}
      >
        <Input
          label={"Kullanıcı Adı"}
          name="username"
          autoComplete="off"
          placeholder="Kullanıcı adınızı girin..."
          autoFocus
          error={errors.username?.message}
          leftIcon={<UserCircleSvg />}
        />
        <Input
          label={"Şifre"}
          name="password"
          type={"password"}
          autoComplete="off"
          error={errors.password?.message}
          leftIcon={<LockSvg />}
        />
        <Button variant="primary" type="submit">
          Giriş Yap
        </Button>
        <span className="forgot-password">Şifremi Unuttum</span>
      </form>
    </div>
  );
};

const LoginForm = memo(MemoLoginForm);

export default LoginForm;
