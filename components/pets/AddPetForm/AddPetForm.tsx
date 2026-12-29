'use client';

import { yupResolver } from '@hookform/resolvers/yup';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import {
  Controller,
  FormProvider,
  useForm,
  useWatch,
  type Resolver,
} from 'react-hook-form';
import toast from 'react-hot-toast';
import Select from 'react-select';
import FormField from '@/components/auth/FormField/FormField';
import Icon, { type IconName } from '@/components/common/Icon/Icon';
import { updateUser } from '@/redux/auth/authSlice';
import { useAppDispatch } from '@/redux/hooks';
import { addPet, fetchPetSpecies } from '@/services/pets';
import type { AddPetFormValues, AddPetSex, PetSpecies } from '@/types/pets';
import { getErrorMessage } from '@/utils/getErrorMessage';
import {
  addPetInitialValues,
  addPetValidationSchema,
} from '@/utils/petValidation';
import styles from './AddPetForm.module.css';

const sexOptions: Array<{
  value: AddPetSex;
  label: string;
  icon: IconName;
}> = [
  {
    value: 'female',
    label: 'Female',
    icon: 'venus',
  },
  {
    value: 'male',
    label: 'Male',
    icon: 'mars',
  },
  {
    value: 'multiple',
    label: 'Multiple',
    icon: 'venus-and-mars',
  },
];

export default function AddPetForm() {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const [species, setSpecies] = useState<PetSpecies[]>([]);
  const [isSpeciesLoading, setIsSpeciesLoading] = useState(true);

  const form = useForm<AddPetFormValues>({
    mode: 'onTouched',
    defaultValues: addPetInitialValues,
    resolver: yupResolver(addPetValidationSchema) as Resolver<AddPetFormValues>,
  });
  const { errors, isSubmitting } = form.formState;
  const [sex, imgUrl, birthday] = useWatch({
    control: form.control,
    name: ['sex', 'imgUrl', 'birthday'],
  });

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

  const handleAddPet = async (values: AddPetFormValues) => {
    try {
      const user = await addPet(values);

      dispatch(updateUser(user));
      toast.success('Улюбленця успішно додано.');
      router.replace('/profile');
    } catch (error) {
      toast.error(getErrorMessage(error, 'Не вдалося додати улюбленця.'));
    }
  };

  return (
    <FormProvider {...form}>
      <form
        className={styles.form}
        noValidate
        onSubmit={form.handleSubmit(handleAddPet)}
      >
        <div className={styles.heading}>
          <h1 className={styles.title}>Add my pet</h1>
          <span className={styles.subtitle}>/ Personal details</span>
        </div>

        <fieldset className={styles.sexFieldset}>
          <legend className="visually-hidden">Pet sex</legend>

          <div className={styles.sexOptions}>
            {sexOptions.map(({ value, label, icon }) => (
              <label
                className={`${styles.sexOption} ${
                  sex === value ? styles.selectedSex : ''
                }`}
                key={value}
                title={label}
              >
                <input
                  className="visually-hidden"
                  type="radio"
                  value={value}
                  {...form.register('sex')}
                />

                <Icon name={icon} size={20} strokeWidth={2} />
                <span className="visually-hidden">{label}</span>
              </label>
            ))}
          </div>

          {errors.sex && <p className={styles.error}>{errors.sex.message}</p>}
        </fieldset>

        <div className={styles.photoPreview}>
          <Icon
            name="paw-print"
            className={styles.previewIcon}
            size={44}
            strokeWidth={1.8}
          />

          {imgUrl && (
            <img
              key={imgUrl}
              className={styles.previewImage}
              src={imgUrl}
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
              <Icon name="upload" size={18} strokeWidth={1.7} />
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
                birthday ? '' : styles.emptyDate
              }`}
            >
              <FormField
                name="birthday"
                label="Birthday"
                type="date"
                max={new Date().toISOString().split('T')[0]}
              />

              {!birthday && (
                <span className={styles.datePlaceholder} aria-hidden="true">
                  00.00.0000
                </span>
              )}
            </div>

            <div className={styles.selectField}>
              <label className="visually-hidden" htmlFor="species">
                Type of pet
              </label>

              <Controller
                name="species"
                control={form.control}
                render={({ field }) => (
                  <Select
                    ref={field.ref}
                    instanceId="pet-species"
                    inputId="species"
                    className={`${styles.speciesSelect} ${
                      errors.species ? styles.invalidSelect : ''
                    }`}
                    classNamePrefix="species"
                    options={speciesOptions}
                    value={
                      speciesOptions.find(
                        (option) => option.value === field.value,
                      ) ?? null
                    }
                    isLoading={isSpeciesLoading}
                    isDisabled={isSpeciesLoading}
                    isSearchable={false}
                    placeholder="Type of pet"
                    noOptionsMessage={() => 'No types found'}
                    aria-invalid={Boolean(errors.species)}
                    aria-describedby={
                      errors.species ? 'species-error' : undefined
                    }
                    onChange={(option) => field.onChange(option?.value ?? '')}
                    onBlur={field.onBlur}
                  />
                )}
              />

              {errors.species && (
                <p id="species-error" className={styles.error}>
                  {errors.species.message}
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
      </form>
    </FormProvider>
  );
}
