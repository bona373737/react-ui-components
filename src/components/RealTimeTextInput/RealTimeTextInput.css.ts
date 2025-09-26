import { style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";

export const wrapperStyle = style({
  display: "flex",
  flexDirection: "column",
  gap: "4px",
});

export const labelStyle = style({
  fontWeight: 500,
  marginBottom: "2px",
});

export const inputStyle = recipe({
  base: {
    padding: "8px",
    border: "1px solid gray",
    borderRadius: "4px",
    outline: "none",
    fontSize: "16px",
    transition: "border-color 0.2s",
  },
  variants: {
    error: {
      true: { borderColor: "red" },
      false: { borderColor: "gray" },
    },
  },
  defaultVariants: {
    error: false,
  },
});

export const errorStyle = style({
  color: "red",
  fontSize: "12px",
  marginTop: "2px",
});