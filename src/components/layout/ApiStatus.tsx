import useCountries from "@/hooks/useCountries";

export default function ApiStatus() {
  const { data, isFetching, isError } = useCountries();
  const status = isError
    ? {
        label: "Error",
        textClass: "text-red-400",
        dotClass: "bg-red-400",
      }
    : isFetching || !data
      ? {
          label: "Checking...",
          textClass: "text-amber-400",
          dotClass: "bg-amber-400",
        }
      : {
          label: "Online",
          textClass: "text-emerald-400",
          dotClass: "bg-emerald-400",
        };

  return (
    <div className="text-xs">
      <h6 className="font-medium max-sm:hidden">
        <span
          className={`mr-1.5 inline-block h-2 w-2 rounded-full ${status.dotClass}`}
          aria-hidden="true"
        />
        API Status
      </h6>
      <p
        className={`pl-3.5 max-sm:hidden ${status.textClass}`}
        aria-live="polite"
      >
        {status.label}
      </p>
      <span
        role="status"
        aria-label={`API Status: ${status.label}`}
        className={`hidden h-2.5 w-2.5 rounded-full max-sm:block ${status.dotClass}`}
      />
    </div>
  );
}
