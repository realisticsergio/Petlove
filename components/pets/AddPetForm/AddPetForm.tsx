'use client';

import axios from 'axios';
import { Form, Formik } from 'formik';
import { Mars, PawPrint, Upload, Venus, VenusAndMars } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import Select from 'react-select';
import FormField from '@/components/auth/FormField/FormField';
import { updateUser } from '@/redux/auth/authSlice';
import { useAppDispatch } from '@/redux/hooks';
import { addPet, fetchPetSpecies } from '@/services/pets';
import type { AddPetFormValues, AddPetSex, PetSpecies } from '@/types/pets';
import {
  addPetInitialValues,
  addPetValidationSchema,
} from '@/utils/petValidation';
import styles from './AddPetForm.module.css';

type ApiErrorResponse = {
  message?: string;
};

const sexOptions: Array<{
  value: AddPetSex;
  label: string;
  icon: typeof Mars;
}> = [
  {
    value: 'female',
    label: 'Female',
    icon: Venus,
  },
  {
    value: 'male',
    label: 'Male',
    icon: Mars,
  },
  {
    value: 'multiple',
    label: 'Multiple',
    icon: VenusAndMars,
  },
];

export default function AddPetForm() {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const [species, setSpecies] = useState<PetSpecies[]>([]);
  const [isSpeciesLoading, setIsSpeciesLoading] = useState(true);

  const speciesOptions = species.map((item) => ({
    value: item,
    label: item.charAt(0).toUpperCase() + item.slice(1),
  }));

  useEffect(() => {
    let isCancelled = false;

    async function loadSpecies() {
      try {
        const data = await fetchPetSpecies();

        if (!isCancelled) {
          setSpecies(data);
        }
      } catch {
        if (!isCancelled) {
          toast.error('Не вдалося завантажити види улюбленців.');
        }
      } finally {
        if (!isCancelled) {
          setIsSpeciesLoading(false);
        }
      }
    }

    void loadSpecies();

    return () => {
      isCancelled = true;
    };
  }, []);

  return (
    <Formik<AddPetFormValues>
      initialValues={addPetInitialValues}
      validationSchema={addPetValidationSchema}
      onSubmit={async (values, actions) => {
        try {
          const user = await addPet(values);

          dispatch(updateUser(user));
          toast.success('Улюбленця успішно додано.');
          router.replace('/profile');
        } catch (error) {
          const message = axios.isAxiosError<ApiErrorResponse>(error)
            ? error.response?.data?.message
            : undefined;

          toast.error(message || 'Не вдалося додати улюбленця.');
        } finally {
          actions.setSubmitting(false);
        }
      }}
    >
      {({
        errors,
        handleBlur,
        handleChange,
        isSubmitting,
        setFieldTouched,
        setFieldValue,
        touched,
        values,
      }) => (
        <Form className={styles.form} noValidate>
          <div className={styles.heading}>
            <h1 className={styles.title}>Add my pet</h1>
            <span className={styles.subtitle}>/ Personal details</span>
          </div>

          <fieldset className={styles.sexFieldset}>
            <legend className="visually-hidden">Pet sex</legend>

            <div className={styles.sexOptions}>
              {sexOptions.map(({ value, label, icon: Icon }) => (
                <label
                  className={`${styles.sexOption} ${
                    values.sex === value ? styles.selectedSex : ''
                  }`}
                  key={value}
                  title={label}
                >
                  <input
                    className="visually-hidden"
                    type="radio"
                    name="sex"
                    value={value}
                    checked={values.sex === value}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />

                  <Icon size={20} strokeWidth={2} aria-hidden="true" />
                  <span className="visually-hidden">{label}</span>
                </label>
              ))}
            </div>

            {touched.sex && errors.sex && (
              <p className={styles.error}>{errors.sex}</p>
            )}
          </fieldset>

          <div className={styles.photoPreview}>
            <PawPrint
              className={styles.previewIcon}
              size={44}
              strokeWidth={1.8}
              aria-hidden="true"
            />

            {values.imgUrl && (
              <img
                key={values.imgUrl}
                className={styles.previewImage}
                src={values.imgUrl}
                alt="Pet preview"
                onError={(event) => {
                  event.currentTarget.hidden = true;
                }}
              />
            )}
          </div>

          <div className={styles.fields}>
            <div className={styles.photoControls}>
              <FormField
                name="imgUrl"
                label="Photo URL"
                type="url"
                placeholder="Enter URL"
                autoComplete="url"
              />

              <button
                type="button"
                className={styles.uploadButton}
                aria-controls="imgUrl"
                onClick={() => document.getElementById('imgUrl')?.focus()}
              >
                Upload photo
                <Upload size={18} strokeWidth={1.7} aria-hidden="true" />
              </button>
            </div>

            <FormField
              name="title"
              label="Title"
              placeholder="Title"
              autoComplete="off"
            />

            <FormField
              name="name"
              label="Pet's name"
              placeholder="Pet's name"
              autoComplete="off"
            />

            <div className={styles.row}>
              <div
                className={`${styles.dateField} ${
                  values.birthday ? '' : styles.emptyDate
                }`}
              >
                <FormField
                  name="birthday"
                  label="Birthday"
                  type="date"
                  max={new Date().toISOString().split('T')[0]}
                />

                {!values.birthday && (
                  <span className={styles.datePlaceholder} aria-hidden="true">
                    00.00.0000
                  </span>
                )}
              </div>

              <div className={styles.selectField}>
                <label className="visually-hidden" htmlFor="species">
                  Type of pet
                </label>

                <Select
                  instanceId="pet-species"
                  inputId="species"
                  className={`${styles.speciesSelect} ${
                    touched.species && errors.species
                      ? styles.invalidSelect
                      : ''
                  }`}
                  classNamePrefix="species"
                  options={speciesOptions}
                  value={
                    speciesOptions.find(
                      (option) => option.value === values.species,
                    ) ?? null
                  }
                  isLoading={isSpeciesLoading}
                  isDisabled={isSpeciesLoading}
                  isSearchable={false}
                  placeholder="Type of pet"
                  noOptionsMessage={() => 'No types found'}
                  aria-invalid={touched.species && Boolean(errors.species)}
                  aria-describedby={
                    touched.species && errors.species
                      ? 'species-error'
                      : undefined
                  }
                  onChange={(option) => {
                    void setFieldValue('species', option?.value ?? '');
                  }}
                  onBlur={() => {
                    void setFieldTouched('species', true);
                  }}
                />

                {touched.species && errors.species && (
                  <p id="species-error" className={styles.error}>
                    {errors.species}
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className={styles.actions}>
            <button
              type="button"
              className={styles.backButton}
              onClick={() => router.replace('/profile')}
            >
              Back
            </button>

            <button
              type="submit"
              className={styles.submitButton}
              disabled={isSubmitting || isSpeciesLoading}
            >
              {isSubmitting ? 'Adding...' : 'Submit'}
            </button>
          </div>
        </Form>
      )}
    </Formik>
  );
}
