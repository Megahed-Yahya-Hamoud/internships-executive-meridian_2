import { useEffect, useId, useState } from "react";
import { useAsyncResource } from "@/hooks/useAsyncResource";
import { getCategories, getFrameworks } from "@/services/taxonomyService";
import { OpportunityFilters } from "@/types/models";

type OpportunityFilterBarProps = {
  initialFilters?: OpportunityFilters;
  onApply: (filters: OpportunityFilters) => void;
};

export default function OpportunityFilterBar({
  initialFilters,
  onApply,
}: OpportunityFilterBarProps) {
  const [values, setValues] = useState<OpportunityFilters>({
    q: initialFilters?.q || "",
    country: initialFilters?.country || "",
    salary_gte: initialFilters?.salary_gte || "",
    category: initialFilters?.category || "",
  });

  useEffect(() => {
    setValues({
      q: initialFilters?.q || "",
      country: initialFilters?.country || "",
      salary_gte: initialFilters?.salary_gte || "",
      category: initialFilters?.category || "",
    });
  }, [initialFilters]);

  const fwId = useId();
  const catId = useId();
  const { data: frameworks } = useAsyncResource(getFrameworks, []);
  const { data: categories } = useAsyncResource(getCategories, []);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setValues(prev => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onApply(values);
  }

  function handleReset() {
    const empty: OpportunityFilters = { q: "", country: "", salary_gte: "", category: "" };
    setValues(empty);
    onApply(empty);
  }

  return (
    <form className="em-filter-bar" onSubmit={handleSubmit} aria-label="Filter opportunities">
      <div>
        <label className="em-label" htmlFor={`${fwId}-q`}>Role / Skill</label>
        <input
          id={`${fwId}-q`}
          className="em-input"
          name="q"
          value={values.q || ""}
          onChange={handleChange}
          list={fwId}
          placeholder="Front-end, Flutter..."
        />
        <datalist id={fwId}>
          {(frameworks ?? []).map(fw => <option key={fw} value={fw} />)}
        </datalist>
      </div>

      <div>
        <label className="em-label" htmlFor={`${fwId}-country`}>Location</label>
        <input
          id={`${fwId}-country`}
          className="em-input"
          name="country"
          value={values.country || ""}
          onChange={handleChange}
          placeholder="Egypt, India, Germany"
        />
      </div>

      <div>
        <label className="em-label" htmlFor={`${fwId}-salary`}>Min Salary ($)</label>
        <input
          id={`${fwId}-salary`}
          className="em-input"
          name="salary_gte"
          type="number"
          min={0}
          value={values.salary_gte || ""}
          onChange={handleChange}
          placeholder="5000"
        />
      </div>

      <div>
        <label className="em-label" htmlFor={`${fwId}-category`}>Category</label>
        <input
          id={`${fwId}-category`}
          className="em-input"
          name="category"
          value={values.category || ""}
          onChange={handleChange}
          list={catId}
          placeholder="Big brands, Design..."
        />
        <datalist id={catId}>
          {(categories ?? []).map(c => <option key={c} value={c} />)}
        </datalist>
      </div>

      <div style={{ display: "flex", gap: 8 }}>
        <button type="submit" className="em-btn em-btn-accent">Filter</button>
        <button type="button" className="em-btn em-btn-outline" onClick={handleReset}>Clear</button>
      </div>
    </form>
  );
}
