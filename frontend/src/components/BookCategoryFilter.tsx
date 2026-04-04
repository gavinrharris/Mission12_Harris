import { useEffect, useState } from 'react';

function BookCategoryFilter({
  selectedCategories,
  setSelectedCategories,
}: {
  selectedCategories: string[];
  setSelectedCategories: (categories: string[]) => void;
}) {
  const [categories, setCategories] = useState<string[]>([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch(
          'https://mission13harris-fbhgcqarcrc9brhp.canadacentral-01.azurewebsites.net/api/books/categories'
        );
        const data = await response.json();
        setCategories(data);
      } catch (error) {
        console.error('Error retrieving categories', error);
      }
    };
    fetchCategories();
  }, []);

  function handleCheckboxChange({ target }: { target: HTMLInputElement }) {
    const updatedCategories = selectedCategories.includes(target.value)
      ? selectedCategories.filter((c) => c !== target.value)
      : [...selectedCategories, target.value];
    setSelectedCategories(updatedCategories);
  }

  return (
    <div className="card mb-3">
      <div className="card-header">
        <h5 className="mb-0">Book Categories</h5>
      </div>
      <div className="card-body">
        {categories.map((c) => (
          <div key={c} className="form-check">
            <input
              type="checkbox"
              id={c}
              value={c}
              className="form-check-input"
              checked={selectedCategories.includes(c)}
              onChange={handleCheckboxChange}
            />
            <label htmlFor={c} className="form-check-label">
              {c}
            </label>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BookCategoryFilter;
