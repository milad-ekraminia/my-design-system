import { Input } from "@/components/ui/input/Input";
import { Controller } from "react-hook-form";

export const CreateRankCbs = ({
  errors,
  control,
}: {
  errors: any;
  control: any;
}) => {
  return (
    <div className="notification-drawer-forms-cotainer__content-omp">
      <Controller
        name="cbsId"
        control={control}
        render={({ field }) => (
          <Input
            {...field}
            label="CBS ID"
            placeholder="CBS ID giriniz"
            value={field.value}
            onChange={(e: any) => field.onChange(e.target.value)}
            error={errors.cbsId?.message}
            required={true}
          />
        )}
      />
    </div>
  );
};
