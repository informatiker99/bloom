import { motion } from "framer-motion";
import React, { useRef, useState } from "react";
import Icon from "./icon";
import UseClickOutside from "@/hooks/useClickOutside";

type SelectProps = {
  options: { label: string; value: string | number }[];
  onSelect: (value: string | number) => void;
  caption?: string;
};

const CustomSelect = ({ options, onSelect, caption }: SelectProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedValue, setSelectedValue] = useState<string | number>("");
  const [content, setContent] = useState("");

  const handleSelect = (value: string | number) => {
    const selectedOption = options.find((item) => item.value === value);

    if (selectedOption) {
      setSelectedValue(selectedOption.label); // Set the button content to the selected label
      onSelect(value);
      setIsOpen(false);
    }
  };
  const selectRef = useRef(null);
  UseClickOutside(selectRef, () => setIsOpen(false));
  
  return (
    <div className="relative flex flex-col w-[200px]  text-sm" ref={selectRef}>
      {caption && <label className="text-sm ">{caption}</label>}
      <button
        className="flex justify-between items-center w-full py-2 pl-2 pr-2  text-gray-900 bg-white border border-gray-300  text-start "
        onClick={() => setIsOpen(!isOpen)}
      >
        {selectedValue || "Select a Coffee"}
        <Icon name={isOpen ? "chevron-down" : "chevron-left"}></Icon>
      </button>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.05 }}
          className="absolute left-0 w-full mt-1 bg-white border border-gray-300  shadow-lg text-start z-10 "
        >
          {options.map((item) => (
            <motion.button
              key={item.value}
              className="w-full py-2 pl-3 pr-4 text-gray-900 hover:bg-gray-100 text-start z-10"
              onClick={() => handleSelect(item.value)}
              whileTap={{ scale: 0.95 }}
            >
              {item.label}
            </motion.button>
          ))}
        </motion.div>
      )}
    </div>
  );
};

export default CustomSelect;
