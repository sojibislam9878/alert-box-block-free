import { __ } from "@wordpress/i18n";

// The block's themes — all of them fully usable.
export const themes = [
  { label: __("General", "alert-box-block"), value: "general" },
  { label: __("Success", "alert-box-block"), value: "success" },
  { label: __("Info", "alert-box-block"), value: "info" },
  { label: __("Warning", "alert-box-block"), value: "warning" },
  { label: __("Error", "alert-box-block"), value: "error" },
  { label: __("Minimal", "alert-box-block"), value: "minimal" },
];

export const themeValuesList = themes.map((theme) => theme.value);
