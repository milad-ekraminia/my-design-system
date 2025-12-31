import React, { useRef, useState, useMemo } from "react";
import DatePicker, { DateObject } from "react-multi-date-picker";
import TimePicker from "react-multi-date-picker/plugins/time_picker";
import type { Plugin } from "react-multi-date-picker";
import "./date-input.scss";

import { CalendarSvg } from "@/assets/icons/calendar-svg";
import { ClockSvg } from "@/assets/icons/clock-svg";

const FilterDateInput = ({
  periodType = "",
  dateFormat = "YYYY-MM-DD HH:mm",
  label,
  minDate = new Date("1900-01-01"),
  value,
  name,
  onChange,
  hasAllOption = true,
  hasMax = false,
  disableDayPicker = false,
  hasTime = true,
  placeHolder = "Tarih seçiniz",
  onlyMonthPicker,
  onlyYearPicker,
  range = false,
  calendarPosition = "bottom-left",
  error,
  hideSeconds = false,
  minuteStep = 5,
  disabled = false,
  hasClearBtn = false,
  required = false,
}: {
  periodType?: string;
  dateFormat?: string;
  label?: string;
  minDate?: Date;
  value?: Date | string | DateObject | DateObject[];
  name?: string;
  onChange: (value: any) => void;
  hasAllOption?: boolean;
  hasMax?: boolean;
  disableDayPicker?: boolean;
  hasTime?: boolean;
  onlyMonthPicker?: boolean;
  onlyYearPicker?: boolean;
  range?: boolean;
  hideSeconds?: boolean;
  placeHolder?: string;
  calendarPosition?: string;
  error?: string;
  minuteStep?: number;
  disabled?: boolean;
  hasClearBtn?: boolean;
  required?: boolean;
}) => {
  const pickerRef = useRef<any>(null);
  const [tempValue, setTempValue] = useState(value);

  const periodTypeDataValue = hasAllOption
    ? Number.parseInt(periodType)
    : Number.parseInt(periodType) + 1;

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
    if (typeof tempValue === "string" && tempValue.includes("T")) {
      if (periodTypeDataValue === 1) {
        return new Date(new Date(tempValue).setMinutes(0));
      }
      return new Date(tempValue);
    }
    return tempValue;
  };

  // ---------- FOOTER PLUGIN ----------
  const FooterPlugin: Plugin = useMemo(
    () =>
      ({
        position: "bottom",
        element: (
          <div className="date-picker-footer">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => pickerRef.current?.closeCalendar()}
            >
              Kapat
            </button>

            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                onChange(tempValue);
                pickerRef.current?.closeCalendar();
              }}
            >
              Uygula
            </button>
          </div>
        ),
        disabled: false,
      } as unknown as Plugin),
    [tempValue, onChange]
  );

  // Build plugins array - ensure proper structure and filter out any undefined
  const plugins = useMemo(() => {
    const pluginArray: (Plugin | React.ReactElement)[] = [];

    if (!onlyMonthPicker && !onlyYearPicker && (disableDayPicker || hasTime)) {
      pluginArray.push(
        <TimePicker
          key="time"
          position="bottom"
          hideSeconds={hideSeconds}
          mStep={minuteStep}
        />
      );
    }

    pluginArray.push(FooterPlugin);

    // Filter out any undefined/null values
    return pluginArray.filter((plugin) => plugin != null);
  }, [
    onlyMonthPicker,
    onlyYearPicker,
    disableDayPicker,
    hasTime,
    hideSeconds,
    minuteStep,
    FooterPlugin,
  ]);

  return (
    <div className="date-input">
      {label && (
        <label htmlFor={name} className="date-input__label">
          {label}
          {required && <span className="date-input__required">*</span>}
        </label>
      )}

      <DatePicker
        ref={pickerRef}
        months={months}
        weekDays={weekDays}
        minDate={minDate}
        maxDate={hasMax ? new Date() : undefined}
        value={getDateValue()}
        onChange={(date) => {
          setTempValue(
            date as Date | string | DateObject | DateObject[] | undefined
          );
        }}
        format={dateFormat}
        range={range}
        onlyMonthPicker={onlyMonthPicker}
        onlyYearPicker={onlyYearPicker}
        disableDayPicker={disableDayPicker}
        calendarPosition={calendarPosition}
        disabled={disabled}
        style={{ width: "100%" }}
        plugins={plugins}
        render={(value, openCalendar) => (
          <div className={`custom-date-input ${error ? "has-error" : ""}`}>
            <input
              placeholder={placeHolder}
              onClick={openCalendar}
              readOnly
              value={value}
              disabled={disabled}
            />

            {value && !disabled && hasClearBtn && (
              <button
                type="button"
                className="date-clear-button"
                onClick={(e) => {
                  e.stopPropagation();
                  setTempValue(undefined);
                  onChange(null);
                }}
              >
                ✕
              </button>
            )}

            {disableDayPicker ? <ClockSvg /> : <CalendarSvg />}
          </div>
        )}
      />

      {error && <p className="date-input__error">{error}</p>}
    </div>
  );
};

export default FilterDateInput;
