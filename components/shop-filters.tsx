"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { categories } from "@/lib/mock-data";

const allColors = [
  "Negro",
  "Blanco",
  "Gris",
  "Caqui",
  "Camo",
  "Bone",
  "Cemento",
  "Negro Lavado",
  "Gris Vintage",
  "Verde Menta",
  "Amarillo",
  "Azul",
  "Azul Oscuro",
];
const allSizes = ["XS", "S", "M", "L", "XL", "XXL", "Talla Única"];

type ShopFiltersProps = {
  selectedCategories: string[];
  setSelectedCategories: (v: string[]) => void;
  selectedColors: string[];
  setSelectedColors: (v: string[]) => void;
  selectedSizes: string[];
  setSelectedSizes: (v: string[]) => void;
  priceRange: [number, number];
  setPriceRange: (v: [number, number]) => void;
};

function FilterSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(true);

  return (
    <div className="border-b border-border pb-5 mb-5 last:border-0 last:mb-0 last:pb-0">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full text-left mb-4"
      >
        <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-foreground">
          {title}
        </span>
        <ChevronDown
          size={14}
          className={`text-muted-foreground transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && <div>{children}</div>}
    </div>
  );
}

function CheckboxItem({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="flex items-center gap-2.5 cursor-pointer group py-1">
      <div
        className={`w-4 h-4 border flex-shrink-0 transition-all duration-150 flex items-center justify-center ${
          checked
            ? "bg-accent border-accent"
            : "border-border group-hover:border-accent"
        }`}
        aria-hidden="true"
      >
        {checked && (
          <svg width="8" height="6" viewBox="0 0 8 6" fill="none">
            <path
              d="M1 3L3 5L7 1"
              stroke="#0f0f0f"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </div>
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="sr-only"
      />
      <span
        className={`text-sm transition-colors duration-150 ${checked ? "font-semibold text-foreground" : "text-muted-foreground group-hover:text-foreground"}`}
      >
        {label}
      </span>
    </label>
  );
}

function toggle(arr: string[], val: string): string[] {
  return arr.includes(val) ? arr.filter((v) => v !== val) : [...arr, val];
}

export function ShopFilters({
  selectedCategories,
  setSelectedCategories,
  selectedColors,
  setSelectedColors,
  selectedSizes,
  setSelectedSizes,
  priceRange,
  setPriceRange,
}: ShopFiltersProps) {
  return (
    <div>
      {/* Category */}
      <FilterSection title="Categoría">
        <div className="flex flex-col">
          {categories.map((cat) => (
            <CheckboxItem
              key={cat.id}
              label={cat.name}
              checked={selectedCategories.includes(cat.name)}
              onChange={() =>
                setSelectedCategories(toggle(selectedCategories, cat.name))
              }
            />
          ))}
        </div>
      </FilterSection>

      {/* Color */}
      <FilterSection title="Color">
        <div className="flex flex-wrap gap-2">
          {allColors.map((color) => (
            <button
              key={color}
              onClick={() => setSelectedColors(toggle(selectedColors, color))}
              className={`text-xs font-medium px-3 py-1.5 border transition-all duration-150 ${
                selectedColors.includes(color)
                  ? "border-accent bg-accent text-accent-foreground font-bold"
                  : "border-border text-muted-foreground hover:border-accent hover:text-foreground"
              }`}
            >
              {color}
            </button>
          ))}
        </div>
      </FilterSection>

      {/* Size */}
      <FilterSection title="Talla">
        <div className="flex flex-wrap gap-2">
          {allSizes.map((size) => (
            <button
              key={size}
              onClick={() => setSelectedSizes(toggle(selectedSizes, size))}
              className={`text-xs font-medium w-10 h-10 border transition-all duration-150 flex items-center justify-center ${
                selectedSizes.includes(size)
                  ? "border-accent bg-accent text-accent-foreground font-bold"
                  : "border-border text-muted-foreground hover:border-accent hover:text-foreground"
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </FilterSection>

      {/* Price Range */}
      <FilterSection title="Precio">
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground font-medium">
              ${priceRange[0]}
            </span>
            <span className="text-xs text-muted-foreground font-medium">
              ${priceRange[1]}
            </span>
          </div>
          <div className="flex flex-col gap-2">
            <input
              type="range"
              min={0}
              max={250000}
              step={5000}
              value={priceRange[0]}
              onChange={(e) => {
                const val = Number(e.target.value);
                if (val < priceRange[1]) setPriceRange([val, priceRange[1]]);
              }}
              className="w-full accent-[#FACC15] cursor-pointer"
              aria-label="Precio mínimo"
            />
            <input
              type="range"
              min={0}
              max={250000}
              step={5000}
              value={priceRange[1]}
              onChange={(e) => {
                const val = Number(e.target.value);
                if (val > priceRange[0]) setPriceRange([priceRange[0], val]);
              }}
              className="w-full accent-[#FACC15] cursor-pointer"
              aria-label="Precio máximo"
            />
          </div>
          <p className="text-xs text-foreground font-bold text-center">
            ${priceRange[0]} — ${priceRange[1]}
          </p>
        </div>
      </FilterSection>
    </div>
  );
}
