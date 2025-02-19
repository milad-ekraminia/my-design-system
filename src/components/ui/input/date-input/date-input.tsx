import DatePicker from "react-multi-date-picker";
import InputIcon from "react-multi-date-picker/components/input_icon";
import TimePicker from "react-multi-date-picker/plugins/time_picker";
import "./date-input.scss";
import { AddCalenderSvg } from "@/assets/icons/add-calender-svg";
import { CalendarSvg } from "@/assets/icons/calendar-svg";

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
}) => {
  const periodTypeDataValue = hasAllOption
    ? parseInt(periodType)
    : parseInt(periodType) + 1;

  // change month to a for (month_${index})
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

  // create week day name in Turkie language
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
        maxDate={hasMax ? new Date() : undefined} // Limit to today
        value={getDateValue()}
        onChange={onChange}
        format={dateFormat}
        onlyMonthPicker={periodTypeDataValue == 3} // Show month picker for "month"
        onlyYearPicker={periodTypeDataValue == 4}
        plugins={
          periodTypeDataValue == 0 || periodTypeDataValue == 1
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
              <input placeholder="Tarih Seçiniz" onClick={openCalendar} value={value} />
              <CalendarSvg />
            </div>
          );
        }}
      />
    </div>
  );
};

export default DateInput;
