
import { useState } from "react";
import { ChevronDown, Check } from "lucide-react";

export default function SortDropdown({ value, onChange }) {
    const [isOpen, setIsOpen] = useState(false);

    const options = [
        { label: "Default", value: "default" },
        { label: "Price: Low → High", value: "low" },
        { label: "Price: High → Low", value: "high" },
        { label: "Rating", value: "rating" },
    ];

    const selectedOption = options.find(
        (option) => option.value === value
    );

    const handleSelect = (option) => {
        onChange(option.value);
        setIsOpen(false);
    };

    return (
        <div className="relative w-full min-w-0">

            {/* Dropdown Button */}
            <button
                type="button"
                onClick={() => setIsOpen((prev) => !prev)}
                className="
                    w-full
                    flex items-center justify-between gap-2
                    rounded-xl
                    bg-[#0B1120]
                    border border-cyan-500/30
                    px-3 sm:px-4
                    py-3
                    text-white
                    text-sm
                    outline-none
                    hover:border-cyan-400/60
                    transition
                "
            >
                <span className="truncate">
                    {selectedOption?.label || "Default"}
                </span>

                <ChevronDown
                    size={18}
                    className={`shrink-0 text-cyan-400 transition-transform ${
                        isOpen ? "rotate-180" : ""
                    }`}
                />
            </button>

            {/* Dropdown Menu */}
            {isOpen && (
                <div
                    className="
                        absolute
                        top-full
                        right-0
                        mt-2
                        w-full
                        min-w-0
                        z-50
                        rounded-xl
                        bg-[#0B1120]
                        border border-cyan-500/30
                        shadow-xl shadow-black/40
                        overflow-hidden
                    "
                >
                    {options.map((option) => (
                        <button
                            key={option.value}
                            type="button"
                            onClick={() => handleSelect(option)}
                            className={`
                                w-full
                                flex items-center justify-between gap-2
                                px-3 sm:px-4
                                py-3
                                text-left
                                text-xs sm:text-sm
                                transition
                                ${
                                    value === option.value
                                        ? "bg-cyan-500/15 text-cyan-400"
                                        : "text-white hover:bg-slate-800"
                                }
                            `}
                        >
                            <span className="min-w-0 break-words">
                                {option.label}
                            </span>

                            {value === option.value && (
                                <Check
                                    size={16}
                                    className="shrink-0 text-cyan-400"
                                />
                            )}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
