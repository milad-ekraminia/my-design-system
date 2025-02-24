import DatePicker from "react-multi-date-picker";
import TimePicker from "react-multi-date-picker/plugins/time_picker";
import "./date-input.scss";
import { CalendarSvg } from "@/assets/icons/calendar-svg";
import { ClockSvg } from "@/assets/icons/clock-svg";

const DateInput = ({
  periodType = "",
  dateFormat,
  label,
  minDate = new Date("1900-01-01"),
  value,
  name,
  onChange,
  hasAllOption = true,
  hasMax = false,
  disableDayPicker = false,
  hasTime = false,
  placeHolder = "Tarih seçiniz",
}: {
  periodType?: string;
  dateFormat?: string;
  label?: string;
  minDate?: Date;
  value?: Date | string;
  name?: string;
  onChange: (e: any) => void;
  hasAllOption?: boolean;
  hasMax?: boolean;
  disableDayPicker?: boolean;
  hasTime?: boolean;
  placeHolder?: string;
}) => {
  const periodTypeDataValue = hasAllOption
    ? parseInt(periodType)
    : parseInt(periodType) + 1;

  const months = [
    "Ocak",
    "Şubat",
    "Mart",
    "Nisan",
    "Mayıs",
    "Haziran",
    "Temmuz",
    "Ağustos",
    "Eylül",
    "Ekim",
    "Kasım",
    "Aralık",
  ];

  const weekDays = ["Paz", "Pzt", "Sal", "Çar", "Per", "Cum", "Cmt"];

  const getDateValue = () => {
    if (typeof value === "string" && value.includes("T")) {
      if (periodTypeDataValue === 1) {
        return new Date(new Date(value).setMinutes(0));
      }
      return new Date(value);
    }
    return value;
  };

  // If disableDayPicker is true, we want to show only time (hour and minute).
  const effectiveFormat = disableDayPicker ? "HH:mm" : dateFormat;

  return (
    <div className="date-input">
      {label && (
        <label htmlFor={name} className="date-input__label">
          {label}
        </label>
      )}
      <DatePicker
        className="test"
        disableDayPicker={disableDayPicker}
        months={months}
        weekDays={weekDays}
        minDate={minDate}
        maxDate={hasMax ? new Date() : undefined} // Limit to today if hasMax is true
        value={getDateValue()}
        onChange={onChange}
        format={effectiveFormat}
        plugins={
          disableDayPicker || hasTime
            ? [
                <TimePicker
                  key={"timePicker"}
                  position="bottom"
                  hideSeconds={true}
                  mStep={5}
                />,
              ]
            : []
        }
        render={(value, openCalendar) => {
          return (
            <div className="custom-date-input">
              <input
                placeholder={placeHolder}
                onClick={openCalendar}
                value={value}
              />
              {disableDayPicker ? <ClockSvg /> : <CalendarSvg />}
            </div>
          );
        }}
      />
    </div>
  );
};

export default DateInput;
