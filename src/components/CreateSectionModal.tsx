import { useState } from 'react';

import { useDispatch } from 'react-redux';
import type { AppDispatch } from '../store/store';
import { sectionAdded } from '../store/tripSlice';

import type {
  TripDay,
  SectionDraft,
  SectionColor
} from '../types/trip';

import '../styles/CreateSectionModal.css';

import useMessages from '../locales/useMessages';

const initialForm: SectionDraft = {
  name: '',
  color: 'purple',
  days: [],
};

type NewSection = {
  unassignedDays: (TripDay & { dayNumber: number })[];
  onCancel: () => void;
};

const colors: SectionColor[] = [
  'purple',
  'orange',
  'blue',
  'green',
  'pink',
  'yellow',
  'teal',
  'indigo',
  'olive',
];

function CreateSectionModal({ unassignedDays, onCancel }: NewSection) {
  const { createSectionModal: messages } = useMessages();

  const [state, setState] = useState(initialForm);

  const dispatch = useDispatch<AppDispatch>();

  const isCreateDisabled =
    !state.name.trim() || state.days.length === 0;

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setState((prev) => ({ ...prev, name: value }));
  };

  const handleColorChange = (color: SectionColor) => {
    setState((prev) => ({ ...prev, color }));
  };

  const handleDayChange = (dayId: string, checked: boolean) => {
    setState((prev) => ({
      ...prev,
      days: checked
        ? [...prev.days, dayId]
        : prev.days.filter((id) => id !== dayId),
    }));
  };

  const handleCreateSection = () => {
    if (!state.name.trim() || state.days.length === 0) return;

    dispatch(sectionAdded(
      state.name.trim(),
      state.color,
      state.days
    ));

    onCancel();
  };

  return (
    <div className="modal-overlay">
      <section
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title text-heading-sm"
      >
        <h2
          className="modal-title text-heading-sm"
          id="modal-title"
        >
          {messages.title}
        </h2>

        {/* Name */}
        <div className='form__field'>
          <label htmlFor="" className='form__label text-label'>{messages.name.label} *</label>
          <input
            className="create-section__name-input"
            type="text"
            placeholder={messages.name.placeholder}
            value={state.name}            
            onChange={handleNameChange}
            required
          />
        </div>

        {/* Color */}
        <fieldset className='form__field modal-section'>
          <legend className='form__label text-label modal-section__label'>
            {messages.color.label}
          </legend>

          <div className="color-picker__options">
            {colors.map((color) => (
              <label className="color-picker__option" key={color}>
                <input
                  type="radio"
                  name="section-color"
                  value={color}
                  checked={state.color === color}
                  onChange={() => handleColorChange(color)}
                />
                <span
                  className="color-picker__circle"
                  style={{
                    backgroundColor: `var(--color-section-${color}-accent)`,
                  }}
                >
                  <svg
                    width="11"
                    height="11"
                    viewBox="0 0 11 11"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M2.21201 10.78C2.21201 10.6587 2.18868 10.598 2.14201 10.598L1.82001 10.752C1.82001 10.6867 1.78268 10.64 1.70801 10.612L1.59601 10.598C1.52134 10.598 1.42801 10.6307 1.31601 10.696C1.29734 10.6493 1.27401 10.6027 1.24601 10.556C1.21801 10.5093 1.19468 10.4673 1.17601 10.43C1.05468 10.1967 0.933344 9.94 0.812011 9.66C0.700011 9.37067 0.592678 9.09534 0.490011 8.834C0.396677 8.57267 0.322011 8.36733 0.266011 8.218C0.228677 8.09667 0.186677 7.91467 0.140011 7.672C0.0933442 7.42933 0.0466776 7.12134 1.09673e-05 6.748C0.102677 6.81333 0.182011 6.846 0.238011 6.846C0.303344 6.846 0.364011 6.748 0.420011 6.552C0.448011 6.58933 0.499344 6.608 0.574011 6.608C0.630011 6.608 0.672011 6.58933 0.700011 6.552L0.924011 6.216L1.17601 6.3H1.19001C1.20868 6.3 1.22734 6.29067 1.24601 6.272C1.26468 6.25333 1.29268 6.23467 1.33001 6.216C1.40468 6.16933 1.46068 6.146 1.49801 6.146L1.54001 6.16C1.77334 6.272 1.92268 6.47733 1.98801 6.776C2.15601 7.48533 2.32401 7.84 2.49201 7.84C2.66001 7.84 2.85601 7.66267 3.08001 7.308C3.19201 7.13067 3.30401 6.92533 3.41601 6.692C3.53734 6.45867 3.65868 6.19733 3.78001 5.908C3.79868 6.02 3.81734 6.076 3.83601 6.076C3.88268 6.076 3.96201 5.95933 4.07401 5.726C4.19534 5.49267 4.38668 5.17067 4.64801 4.76C4.79734 4.508 4.98401 4.22333 5.20801 3.906C5.44134 3.58867 5.68868 3.262 5.95001 2.926C6.21134 2.59 6.46334 2.27267 6.70601 1.974C6.95801 1.67533 7.18201 1.41867 7.37801 1.204C7.57401 0.989334 7.71868 0.849334 7.81201 0.784001C8.16668 0.541334 8.44668 0.308001 8.65201 0.0840011C8.64268 0.149334 8.62868 0.210001 8.61001 0.266001C8.60068 0.312668 8.59601 0.345335 8.59601 0.364001C8.59601 0.401334 8.61468 0.420001 8.65201 0.420001L9.04401 0.224001V0.280001C9.04401 0.354668 9.06268 0.392001 9.10001 0.392001C9.12801 0.392001 9.18401 0.350001 9.26801 0.266001C9.35201 0.182001 9.39868 0.121335 9.40801 0.0840011L9.38001 0.280001L9.85601 1.43051e-06L9.74401 0.252001C9.89334 0.149334 10.0007 0.098001 10.066 0.098001C10.1033 0.098001 10.1313 0.121334 10.15 0.168001C10.1687 0.205334 10.178 0.242668 10.178 0.280001C10.178 0.336001 10.1547 0.401334 10.108 0.476001C10.0613 0.550668 10.0007 0.639335 9.92601 0.742001C9.87001 0.816668 9.77668 0.928668 9.64601 1.078C9.52468 1.218 9.33801 1.428 9.08601 1.708C8.83401 1.97867 8.49801 2.35667 8.07801 2.842C7.96601 2.96333 7.79334 3.178 7.56001 3.486C7.32668 3.78467 7.06068 4.13467 6.76201 4.536C6.47268 4.928 6.18334 5.32467 5.89401 5.726C5.60468 6.12733 5.34801 6.49133 5.12401 6.818C4.90001 7.13533 4.74134 7.37333 4.64801 7.532L3.78001 9.002C3.59334 9.31933 3.43934 9.58067 3.31801 9.786C3.19668 9.982 3.10334 10.1173 3.03801 10.192C2.89801 10.36 2.74401 10.5093 2.57601 10.64L2.45001 10.57L2.33801 10.64L2.21201 10.78Z"
                      fill="white"
                    />
                  </svg>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        {/* Select Days*/}
        <fieldset className="form__field modal-section">
          <legend className="form__label text-label modal-section__label">
            {messages.availableDays}
          </legend>
          
          {unassignedDays &&
            <div className="available-days">
              {unassignedDays.map((day) => (
                <label
                  className="available-days__item text-body-sm"
                  key={day.id}
                >
                  <input
                    type="checkbox"
                    checked={state.days.includes(day.id)}
                    onChange={(e) => handleDayChange(day.id, e.target.checked)}
                  />

                  <span className="available-days__checkbox">
                    <svg
                      width="11"
                      height="11"
                      viewBox="0 0 11 11"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <path
                        d="M2.21201 10.78C2.21201 10.6587 2.18868 10.598 2.14201 10.598L1.82001 10.752C1.82001 10.6867 1.78268 10.64 1.70801 10.612L1.59601 10.598C1.52134 10.598 1.42801 10.6307 1.31601 10.696C1.29734 10.6493 1.27401 10.6027 1.24601 10.556C1.21801 10.5093 1.19468 10.4673 1.17601 10.43C1.05468 10.1967 0.933344 9.94 0.812011 9.66C0.700011 9.37067 0.592678 9.09534 0.490011 8.834C0.396677 8.57267 0.322011 8.36733 0.266011 8.218C0.228677 8.09667 0.186677 7.91467 0.140011 7.672C0.0933442 7.42933 0.0466776 7.12134 1.09673e-05 6.748C0.102677 6.81333 0.182011 6.846 0.238011 6.846C0.303344 6.846 0.364011 6.748 0.420011 6.552C0.448011 6.58933 0.499344 6.608 0.574011 6.608C0.630011 6.608 0.672011 6.58933 0.700011 6.552L0.924011 6.216L1.17601 6.3H1.19001C1.20868 6.3 1.22734 6.29067 1.24601 6.272C1.26468 6.25333 1.29268 6.23467 1.33001 6.216C1.40468 6.16933 1.46068 6.146 1.49801 6.146L1.54001 6.16C1.77334 6.272 1.92268 6.47733 1.98801 6.776C2.15601 7.48533 2.32401 7.84 2.49201 7.84C2.66001 7.84 2.85601 7.66267 3.08001 7.308C3.19201 7.13067 3.30401 6.92533 3.41601 6.692C3.53734 6.45867 3.65868 6.19733 3.78001 5.908C3.79868 6.02 3.81734 6.076 3.83601 6.076C3.88268 6.076 3.96201 5.95933 4.07401 5.726C4.19534 5.49267 4.38668 5.17067 4.64801 4.76C4.79734 4.508 4.98401 4.22333 5.20801 3.906C5.44134 3.58867 5.68868 3.262 5.95001 2.926C6.21134 2.59 6.46334 2.27267 6.70601 1.974C6.95801 1.67533 7.18201 1.41867 7.37801 1.204C7.57401 0.989334 7.71868 0.849334 7.81201 0.784001C8.16668 0.541334 8.44668 0.308001 8.65201 0.0840011C8.64268 0.149334 8.62868 0.210001 8.61001 0.266001C8.60068 0.312668 8.59601 0.345335 8.59601 0.364001C8.59601 0.401334 8.61468 0.420001 8.65201 0.420001L9.04401 0.224001V0.280001C9.04401 0.354668 9.06268 0.392001 9.10001 0.392001C9.12801 0.392001 9.18401 0.350001 9.26801 0.266001C9.35201 0.182001 9.39868 0.121335 9.40801 0.0840011L9.38001 0.280001L9.85601 1.43051e-06L9.74401 0.252001C9.89334 0.149334 10.0007 0.098001 10.066 0.098001C10.1033 0.098001 10.1313 0.121334 10.15 0.168001C10.1687 0.205334 10.178 0.242668 10.178 0.280001C10.178 0.336001 10.1547 0.401334 10.108 0.476001C10.0613 0.550668 10.0007 0.639335 9.92601 0.742001C9.87001 0.816668 9.77668 0.928668 9.64601 1.078C9.52468 1.218 9.33801 1.428 9.08601 1.708C8.83401 1.97867 8.49801 2.35667 8.07801 2.842C7.96601 2.96333 7.79334 3.178 7.56001 3.486C7.32668 3.78467 7.06068 4.13467 6.76201 4.536C6.47268 4.928 6.18334 5.32467 5.89401 5.726C5.60468 6.12733 5.34801 6.49133 5.12401 6.818C4.90001 7.13533 4.74134 7.37333 4.64801 7.532L3.78001 9.002C3.59334 9.31933 3.43934 9.58067 3.31801 9.786C3.19668 9.982 3.10334 10.1173 3.03801 10.192C2.89801 10.36 2.74401 10.5093 2.57601 10.64L2.45001 10.57L2.33801 10.64L2.21201 10.78Z"
                        fill="currentColor"
                      />
                    </svg>
                  </span>

                  <span className="available-days__text">
                    День {day.dayNumber} {day.date && `· ${day.date}`} · {day.name}
                  </span>
                </label>
              ))}
            </div>
          }

          {unassignedDays.length > 0  ? (
            <p className="text-caption form__hint available-days__hint">
              {messages.availableDaysDescription}
            </p>
          ) : (
            <p className="form__hint available-days__hint available-days__notice">
              {messages.noUnassignedDays}
            </p>
          )}
        </fieldset>

        <div className='modal__control-btns'>
           <button
            type='button'
            className=''
            onClick={onCancel}
          >
            {messages.cancel}
          </button>
          
          <button
            type='button'
            className='btn-primary'
            onClick={handleCreateSection}
            disabled={isCreateDisabled}
          >
            {messages.create}
          </button>
        </div>
      </section>
    </div>
  )
}

export default CreateSectionModal;