import React from "react";

interface SearchBarProps {
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  classes?: string;
}

export const SearchBar = ({
  onChange,
  placeholder = "Search...",
  classes = "",
}: SearchBarProps) => {
  return (
    <div className={classes}>
      <input
        type="text"
        placeholder={placeholder}
        className="input input-bordered w-full input-md bg-base-200"
        onChange={onChange}
      />
    </div>
  );
};
