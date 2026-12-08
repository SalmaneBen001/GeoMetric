import { AppSettingsContext } from "@/contexts/AppSettingsContext";
import { useContext } from "react";

export function useAppSettings() {
  const context = useContext(AppSettingsContext);
  if (!context) {
    throw new Error("useAppSettings must be used within AppSettingsProvider.");
  }
  return context;
}
