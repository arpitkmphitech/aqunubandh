import React from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { ChevronDown } from "lucide-react";

const SelectFilter = ({
  value,
  handleOnChange,
  options,
  placeholder,
  name,
}) => {
  return (
    <div>
      <Select value={value} onValueChange={(e) => handleOnChange(name, e)}>
        <SelectTrigger
          postfix={<ChevronDown color="#7E808C" size={22} strokeWidth={2.5} />}
          className="w-fit bg-white focus:ring-0 focus:ring-offset-0 text-base font-normal border-[1px] text-grey border-light-gray rounded-[10px] shadow-none focus-visible:ring-0 p-[20px] flex items-center justify-between gap-10"
        >
          <SelectValue placeholder={placeholder ?? "Select"} />
        </SelectTrigger>
        <SelectContent className="rounded-[6px]">
          {options.map((item, i) => (
            <SelectItem
              key={i}
              className="text-grey font-medium"
              value={item.value}
            >
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};

export default SelectFilter;
