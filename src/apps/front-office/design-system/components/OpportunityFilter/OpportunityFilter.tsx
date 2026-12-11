import { useId, useState } from "react";
import { useAsyncResource } from "shared/hooks/useAsyncResource";
import { getCategories, getFrameworks } from "shared/services/taxonomy.service";
import classes from "./OpportunityFilter.module.css";

export type FilterFormValues = {
  q: string;
  country: string;
  salary_gte: string;
  category: string;
};

const INITIAL_FILTERS: FilterFormValues = {
  q: "",
  country: "",
  salary_gte: "",
  category: "",
};

type OpportunityFilterProps = {
  idPrefix?: string;
  onApplyFilter: (queryString: string) => void;
};

export default function OpportunityFilter({
  idPrefix = "filter",
  onApplyFilter,
}: OpportunityFilterProps) {
  const [formData, setFormData] = useState<FilterFormValues>(INITIAL_FILTERS);
  const frameworkListId = useId();
  const categoryListId = useId();

  const { data: frameworks } = useAsyncResource(
    signal => getFrameworks(signal),
    [],
  );
  const { data: categories } = useAsyncResource(
    signal => getCategories(signal),
    [],
  );

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    (Object.keys(formData) as Array<keyof FilterFormValues>).forEach(key => {
      const value = formData[key].trim();
      if (value !== "") {
        params.set(key, value);
      }
    });
    onApplyFilter(params.toString());
  }

  function handleReset() {
    setFormData(INITIAL_FILTERS);
    onApplyFilter("");
  }

  return (
    <form className={classes.form} onSubmit={handleSubmit}>
      <div className={classes.fieldGroup}>
        <label className={classes.label} htmlFor={`${idPrefix}-q`}>
          Skill / Keyword
        </label>
        <input
          id={`${idPrefix}-q`}
          className={classes.input}
          value={formData.q}
          onChange={handleChange}
          name="q"
          type="text"
          list={frameworkListId}
          placeholder="e.g. React, Flutter, Node.js"
        />
        <datalist id={frameworkListId}>
          {(frameworks ?? []).map(fw => (
            <option key={fw} value={fw} />
          ))}
        </datalist>
      </div>

      <div className={classes.fieldGroup}>
        <label className={classes.label} htmlFor={`${idPrefix}-country`}>
          Location
        </label>
        <input
          id={`${idPrefix}-country`}
          className={classes.input}
          value={formData.country}
          onChange={handleChange}
          name="country"
          type="text"
          placeholder="e.g. Egypt, India, Germany"
        />
      </div>

      <div className={classes.fieldGroup}>
        <label className={classes.label} htmlFor={`${idPrefix}-salary`}>
          Minimum Salary ($/month)
        </label>
        <input
          id={`${idPrefix}-salary`}
          className={classes.input}
          value={formData.salary_gte}
          onChange={handleChange}
          name="salary_gte"
          type="number"
          min={0}
          placeholder="e.g. 5000"
        />
      </div>

      <div className={classes.fieldGroup}>
        <label className={classes.label} htmlFor={`${idPrefix}-category`}>
          Category
        </label>
        <input
          id={`${idPrefix}-category`}
          className={classes.input}
          value={formData.category}
          onChange={handleChange}
          name="category"
          type="text"
          list={categoryListId}
          placeholder="e.g. Big brands, Work from home"
        />
        <datalist id={categoryListId}>
          {(categories ?? []).map(cat => (
            <option key={cat} value={cat} />
          ))}
        </datalist>
      </div>

      <div className={classes.actions}>
        <button
          type="button"
          className={classes.resetBtn}
          onClick={handleReset}>
          Clear
        </button>
        <button type="submit" className={classes.submitBtn}>
          Apply Filters
        </button>
      </div>
    </form>
  );
}
