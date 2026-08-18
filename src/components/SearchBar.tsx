import React from "react";
import { FiSearch } from "react-icons/fi";

interface SearchBarProps {
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  icon?: React.ReactNode;
  classes?: string;
}

export const SearchBar = ({
  onChange,
  placeholder = "Search...",
  icon,
  classes = "",
}: SearchBarProps) => {
  return (
    <div className={`relative flex items-center ${classes}`}>
      <span className="absolute left-3 text-base-content/40 pointer-events-none">
        {icon ?? <FiSearch size={16} />}
      </span>
      <input
        type="text"
        placeholder={placeholder}
        className="input input-bordered w-full pl-9 input-md bg-base-200"
        onChange={onChange}
      />
    </div>
  );
};
