'use client';

import { useCallback, useEffect, useState } from 'react';
import Select, { components, type DropdownIndicatorProps } from 'react-select';
import AsyncSelect from 'react-select/async';
import toast from 'react-hot-toast';
import Icon from '@/components/common/Icon/Icon';
import SearchField from '@/components/common/SearchField/SearchField';
import { fetchCities } from '@/services/cities';
import {
  fetchNoticeCategories,
  fetchNoticeSex,
  fetchNoticeSpecies,
} from '@/services/notices';
import type { CityOption } from '@/types/cities';
import type { NoticeCategory, NoticeSort } from '@/types/notices';
import type { PetSex, PetSpecies } from '@/types/pets';
import styles from './NoticesFilters.module.css';

export type NoticesFilterValues = {
  keyword: string;
  category: NoticeCategory | '';
  sex: PetSex | '';
  species: PetSpecies | '';
  location: CityOption | null;
  sort: NoticeSort;
};

export const initialNoticesFilters: NoticesFilterValues = {
  keyword: '',
  category: '',
  sex: '',
  species: '',
  location: null,
  sort: '',
};

type NoticesFiltersProps = {
  values: NoticesFilterValues;
  onChange: (values: NoticesFilterValues) => void;
};

const sortOptions: Array<{
  value: Exclude<NoticeSort, ''>;
  label: string;
}> = [
  { value: 'popular', label: 'Popular' },
  { value: 'unpopular', label: 'Unpopular' },
  { value: 'cheap', label: 'Cheap' },
  { value: 'expensive', label: 'Expensive' },
];

function SearchIndicator(props: DropdownIndicatorProps<CityOption, false>) {
  return (
    <components.DropdownIndicator {...props}>
      <Icon name="search" size={18} strokeWidth={1.5} />
    </components.DropdownIndicator>
  );
}

const locationComponents = { DropdownIndicator: SearchIndicator };

function formatCityLabel(
  { label }: CityOption,
  { context, inputValue }: { context: string; inputValue: string },
) {
  const query = inputValue.trim();
  const start = label.toLowerCase().indexOf(query.toLowerCase());

  if (context !== 'menu' || !query || start === -1) {
    return label;
  }

  const end = start + query.length;

  return (
    <>
      {label.slice(0, start)}
      <span className={styles.match}>{label.slice(start, end)}</span>
      {label.slice(end)}
    </>
  );
}

type FilterSelectProps<Value extends string> = {
  id: string;
  label: string;
  placeholder: string;
  value: Value | '';
  options: Value[];
  onChange: (value: Value | '') => void;
};

function FilterSelect<Value extends string>({
  id,
  label,
  placeholder,
  value,
  options,
  onChange,
}: FilterSelectProps<Value>) {
  const selectOptions: Array<{ value: Value | ''; label: string }> = [
    { value: '', label: 'Show all' },
    ...options.map((option) => ({ value: option, label: option })),
  ];

  return (
    <Select
      instanceId={id}
      inputId={id}
      className={`${styles.select} ${styles.dropdown}`}
      classNamePrefix="filter"
      aria-label={label}
      isSearchable={false}
      placeholder={placeholder}
      options={selectOptions}
      value={
        value ? selectOptions.find((option) => option.value === value) : null
      }
      isOptionSelected={(option) => option.value === value}
      onChange={(option) => onChange(option?.value ?? '')}
    />
  );
}

export default function NoticesFilters({
  values,
  onChange,
}: NoticesFiltersProps) {
  const [searchValue, setSearchValue] = useState(values.keyword);
  const [categories, setCategories] = useState<NoticeCategory[]>([]);
  const [sexOptions, setSexOptions] = useState<PetSex[]>([]);
  const [speciesOptions, setSpeciesOptions] = useState<PetSpecies[]>([]);

  useEffect(() => {
    let isCancelled = false;

    async function loadFilters() {
      try {
        const [categoriesData, sexData, speciesData] = await Promise.all([
          fetchNoticeCategories(),
          fetchNoticeSex(),
          fetchNoticeSpecies(),
        ]);

        if (!isCancelled) {
          setCategories(categoriesData);
          setSexOptions(sexData);
          setSpeciesOptions(speciesData);
        }
      } catch {
        if (!isCancelled) {
          toast.error('Не вдалося завантажити фільтри.');
        }
      }
    }

    void loadFilters();

    return () => {
      isCancelled = true;
    };
  }, []);

  const loadCityOptions = useCallback(
    async (inputValue: string): Promise<CityOption[]> => {
      try {
        const cities = await fetchCities(inputValue);

        return cities.map((city) => ({
          value: city._id,
          label: `${city.cityEn}, ${city.stateEn}`,
          city,
        }));
      } catch {
        toast.error('Не вдалося знайти міста.');
        return [];
      }
    },
    [],
  );

  const updateFilters = <Key extends keyof NoticesFilterValues>(
    key: Key,
    value: NoticesFilterValues[Key],
  ) => {
    onChange({
      ...values,
      [key]: value,
    });
  };

  const handleReset = () => {
    setSearchValue('');
    onChange(initialNoticesFilters);
  };

  return (
    <section className={styles.filters} aria-label="Notice filters">
      <div className={styles.mainFilters}>
        <SearchField
          value={searchValue}
          onChange={setSearchValue}
          onSubmit={(keyword) => updateFilters('keyword', keyword)}
          onClear={() => updateFilters('keyword', '')}
          placeholder="Search"
          ariaLabel="Search notices"
        />

        <FilterSelect
          id="notice-category"
          label="Notice category"
          placeholder="Category"
          value={values.category}
          options={categories}
          onChange={(category) => updateFilters('category', category)}
        />

        <FilterSelect
          id="notice-sex"
          label="Pet sex"
          placeholder="By gender"
          value={values.sex}
          options={sexOptions}
          onChange={(sex) => updateFilters('sex', sex)}
        />

        <FilterSelect
          id="notice-species"
          label="Pet species"
          placeholder="By type"
          value={values.species}
          options={speciesOptions}
          onChange={(species) => updateFilters('species', species)}
        />

        <AsyncSelect<CityOption, false>
          instanceId="notice-location"
          className={styles.select}
          classNamePrefix="filter"
          aria-label="Location"
          value={values.location}
          components={locationComponents}
          formatOptionLabel={formatCityLabel}
          loadOptions={loadCityOptions}
          cacheOptions
          defaultOptions={false}
          isClearable
          placeholder="Location"
          loadingMessage={() => 'Searching...'}
          noOptionsMessage={({ inputValue }) =>
            inputValue.trim().length < 3
              ? 'Enter at least 3 characters'
              : 'No locations found'
          }
          onChange={(option) => updateFilters('location', option)}
        />
      </div>

      <div className={styles.divider} />

      <div className={styles.sorting}>
        <div className={styles.sortOptions}>
          {sortOptions.map((option) => (
            <label
              className={`${styles.sortOption} ${
                values.sort === option.value ? styles.active : ''
              }`}
              key={option.value}
            >
              <input
                className="visually-hidden"
                type="radio"
                name="notice-sort"
                value={option.value}
                checked={values.sort === option.value}
                onChange={() => updateFilters('sort', option.value)}
                onClick={() => {
                  // A second click on the active option clears the sorting.
                  if (values.sort === option.value) {
                    updateFilters('sort', '');
                  }
                }}
              />

              {option.label}
              {values.sort === option.value ? (
                <Icon name="x" size={18} strokeWidth={1.5} />
              ) : null}
            </label>
          ))}
        </div>

        <button type="button" className={styles.reset} onClick={handleReset}>
          <Icon name="rotate-ccw" size={16} strokeWidth={1.8} />
          <span>Reset</span>
        </button>
      </div>
    </section>
  );
}
