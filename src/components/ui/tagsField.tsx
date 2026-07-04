"use client";
import { FC } from "react";
import { useFormContext, Controller } from "react-hook-form";
import TagsInput from "./tagsInput";

interface TagsFieldProps {
  name: string;
  defaultValue?: string[];
}

export const TagsField: FC<TagsFieldProps> = ({ name, defaultValue }) => {
  const { control, getValues, setValue } = useFormContext(); 

  return (
    <Controller
      control={control}
      name={name}
      defaultValue={defaultValue || []}
      render={({ field: { onChange, onBlur, value } }) => (
        <TagsInput
          tags={value} 
          setTags={onChange} 
          onBlur={onBlur} 
        />
      )}
    />
  );
};

export default TagsField;
