import { useState, useMemo } from 'react';

import NewDay from './NewDay';
import TripDayCard from './TripDayCard';
import CreateSectionModal from './CreateSectionModal';

import { useAppDispatch, useAppSelector } from '../store/hooks';
import { tripRenamed } from '../store/tripSlice';

import pencilIcon from '../assets/icons/pencil.svg';

import '../styles/TripEditor.css';

import useMessages from '../locales/useMessages';

function TripEditor() {
  const { trip: messages } = useMessages();

  const days = useAppSelector((state) => state.trip.days);
  const groups = useAppSelector((state) => state.trip.groups);
  const sections = useAppSelector((state) => state.trip.sections);

  const title = useAppSelector((state) => state.trip.title);

  const [draftTitle, setDraftTitle] = useState(title);
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [isModalSectionOpen, setIsModalSectionOpen] = useState(false);

  const dispatch = useAppDispatch();

  const handleStartEditing = () => {
    setDraftTitle(title);
    setIsEditingTitle(true);
  };

  const handleRenameEditing = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setDraftTitle(value);
  };

  const handleEditingBlur = (e: React.FocusEvent<HTMLDivElement>) => {
    if (e.currentTarget.contains(e.relatedTarget)) return;
    handleRenameDone();
  };

  const handleRenameDone = () => {
    dispatch(tripRenamed(draftTitle));
    setIsEditingTitle(false);
  };

  const handleRenameCancel = () => {
    setIsEditingTitle(false);
  };

  const [isCreatingDay, setCreatingDay] = useState(false);

  const handleCancelCreateNewDay = () => {
    setCreatingDay(false);
  };

  const handleCreateNewDay = () => {
    setCreatingDay(true);
  };

  const handleDaySaved = () => {
    setCreatingDay(false);
  };

  const handleCancelCreateSection = () => {
    setIsModalSectionOpen(false);
  };

  const unassignedDays = useMemo(() => {
    const dayNumbers = new Map<string, number>();

    let number = 0;

    groups.forEach((group) => {
      group.dayIds.forEach((dayId) => {
        number += 1;
        dayNumbers.set(dayId, number);
      });
    });

    const group = groups.find((group) => group.type === 'unassigned');

    return (group?.dayIds ?? []).flatMap((dayId) => {
      const day = days.find((day) => day.id === dayId);

      return day
        ? [{ ...day, dayNumber: dayNumbers.get(dayId)! }]
        : [];
    });
  }, [groups, days]);

  const dayNumbers = new Map<string, number>();

  groups.forEach((group) => {
    group.dayIds.forEach((dayId) => {
      dayNumbers.set(dayId, dayNumbers.size + 1);
    });
  });

  return (
    <main className="main" id="route">
      {/* Title */}
      <div className="trip-editor__heading">
        <div className="trip-editor__title-row">
          {isEditingTitle ? (
            <div
              className="trip-editor__editing-group"
              onBlur={handleEditingBlur}
            >
              <input
                value={draftTitle}
                className="trip-editor__title trip-editor__input"
                onChange={handleRenameEditing}
                autoFocus
              />

              {/* Button Done */}
              <button
                type='button'
                className='trip-editor__editing-btn trip-editor__editing-btn-done'
                aria-label={messages.editDone}
                onClick={handleRenameDone}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path 
                    d="M4.16675 10L7.50008 13.3333L15.8334 5"
                    strokeWidth="1.33333"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    stroke="currentColor"
                  />
                </svg>
              </button>

              {/* Button Cancel */}
              <button
                type='button'
                className='trip-editor__editing-btn trip-editor__editing-btn-cancel'
                aria-label={messages.editCancel}
                onClick={handleRenameCancel}  
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M5 5L10 10M10 10L15 15M10 10L15 5M10 10L5 15"
                    strokeWidth="1.33333"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    stroke="currentColor"
                  />
                </svg>
              </button>
            </div>
          ) : (
            <>
              <h1 className='trip-h1'>
                <button
                  className="trip-editor__title"
                  onClick={handleStartEditing}
                >
                  {title}
                </button>
              </h1>

              <button
                type="button"
                className="trip-editor__edit"
                aria-label={messages.editTitle}
                onClick={handleStartEditing}
              >
                <img
                  src={pencilIcon}
                  alt="" width="20" height="20"
                  className='trip-editor__edit-icon'
                />
              </button>
            </>
          )
        }
        </div>

        <p className="trip-editor__description text-body">
          {messages.emptyDescription}
        </p>
      </div>

      <button
        type='button'
        className='add-section'
        onClick={() => setIsModalSectionOpen(true)}
      >
        ДОБАВИТЬ РАЗДЕЛ
      </button>

      {isModalSectionOpen && (
        <CreateSectionModal
          unassignedDays={unassignedDays}
          onCancel={handleCancelCreateSection}
        />
      )}

      <section className={(days.length === 0 && !isCreatingDay) 
        ? 'form form__not-sections' 
        : 'form'
      }>
        {/* No one days */}
        {days.length === 0 && !isCreatingDay && (
          <div className='trip-editor__day__title-group'>
            <h2 className='trip-editor__day__title text-heading-sm'>
              {messages.firstDayTitle}
            </h2>

            <p className='text-secondary '>
              {messages.firstDayText}
            </p>
          </div>
        )}

        {/* Days */}
        <div className='trip-content'>
          {groups.map(group => {
            const section = sections.find(
              (section) => section.id === group.sectionId
            );

            if (group.type === 'section' && !section) return null;

            const color = section?.color ?? 'gray';

            const sectionStyle = {
              '--section-accent': `var(--color-section-${color}-accent)`,
              '--section-tint': `var(--color-section-${color}-tint)`,
              '--section-marker': `var(--color-section-${color}-marker)`,
            } as React.CSSProperties;

             return (
              <div
                key={group.id}
                className={
                  group.type === 'section'
                    ? 'trip-group trip-group__section'
                    : 'trip-group trip-group__unassigned'
                }
                style={sectionStyle}
              >
                {group.type === 'section' ? (
                  <div className="trip-group__heading">
                    <div className="trip-group__icon">
                      <svg
                        width="29"
                        height="29"
                        viewBox="0 0 29 29"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                      >
                        <path
                          d="M6.04167 25.375V6.04167L16.9167 3.625V25.375M16.9167 9.66667H22.9583V25.375M3.625 25.375H25.375M9.66667 8.45833H12.0833M9.66667 13.2917H12.0833M9.66667 18.125H12.0833M9.66667 22.9583H12.0833M20.5417 13.2917V15.7083M20.5417 19.3333V21.75"
                          strokeWidth="1.93333"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          stroke="currentColor"
                        />
                      </svg>
                    </div>

                    <h2 className="trip-group__title">
                      {section?.title}
                    </h2>
                  </div>
                ) : null}

                <div className='trip-group__days'>
                  {group.dayIds.map((dayId) => {
                    const day = days.find(d => d.id === dayId)

                    if (!day) return null;

                    const dayNumber = dayNumbers.get(dayId);

                    if (!day || dayNumber === undefined) return null;

                    return (
                      <div className="trip-group__day" key={day.id}>
                        <div className="trip-group__step-marker" aria-hidden="true" />
                        
                        <TripDayCard
                          day={day}
                          dayNumber={dayNumber}
                        />
                      </div>
                    )
                  })}
                </div>
              </div>
            );
          })}

          {isCreatingDay && (
            <NewDay
              dayNumber={days.length + 1}
              onCancel={handleCancelCreateNewDay}
              onSave={handleDaySaved}
            />
          )}
        </div>

        {/* Btn create new day */}
        <button
          type='button'
          className='trip__day-number trip-editor__plus'
          onClick={handleCreateNewDay}
          disabled={isCreatingDay}
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 11 11"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className='trip-editor__plus-text'
            aria-hidden="true"
          >
            <path d="M5.38003 -4.76837e-06V4.72H10.02V5.31999H5.38003V10.02H4.66003V5.31999H2.95639e-05V4.72H4.66003V-4.76837e-06H5.38003Z"
              fill="currentColor"
            />
          </svg>

        </button>
        
      </section>
    </main>
  )
}

export default TripEditor;
