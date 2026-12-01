import type {
  TripDay,
  TripStep,
  TripSectionData,
  TripDayGroup,
  SectionColor,
} from '../types/trip';

import { trip as messages } from '../locales/ru.json';

import { createSlice, nanoid, type PayloadAction } from '@reduxjs/toolkit';

export type TripState = {
  title: string,
  days: TripDay[],
  sections: TripSectionData[],
  groups: TripDayGroup[],
};

const initialState: TripState = {
  title: messages.title,
  days: [],
  sections: [],
  groups: [],
};

const tripSlice = createSlice({
  name: 'trip',
  initialState,
  reducers: {
    tripRenamed(state, action: PayloadAction<string>) {
      state.title = action.payload;
    },

    dayAdded: {
      reducer(
        state,
        action: PayloadAction<{ day: TripDay; groupId: string }>
      ) {
        const { day, groupId } = action.payload;

        state.days.push(day);

        const lastGroup = state.groups.at(-1);

        if (lastGroup?.type === 'unassigned') {
          lastGroup.dayIds.push(day.id);
        } else {
          state.groups.push({
            id: groupId,
            type: 'unassigned',
            sectionId: null,
            dayIds: [day.id],
          })
        }
      },

      prepare(day: TripDay) {
        return {
          payload: {
            day,
            groupId: nanoid(),
          },
        };
      },
    },

    // dayMoved: {
    //   reducer(
    //     state,
    //     action: PayloadAction<{
    //       dayId: string;
    //       targetGroupId: string;
    //       targetIndex: number;
    //     }>
    //   ) {
    //     const { dayId, targetGroupId, targetIndex } = action.payload;

    //     if (!state.days.includes(dayId)) return;

    //     if (!state.groups.includes(targetGroupId)) return;


    //   }
    // },

    sectionAdded: {
      reducer(
        state,
        action: PayloadAction<{
          section: TripSectionData,
          dayIds: string[],
          groupId: string,
        }>
      ) {
        const { section, dayIds, groupId } = action.payload;

        if (dayIds.length === 0) return;

        const uniqueDayIds = new Set(dayIds);
        if (uniqueDayIds.size !== dayIds.length) return;

        if (!dayIds.every(dayId =>
          state.days.some(day => day.id === dayId)
        )) return;

        const orderedDayIds = state.groups.flatMap(group =>
          group.dayIds.filter(dayId => dayIds.includes(dayId))
        );

        if (
          orderedDayIds.length !== dayIds.length ||
          !dayIds.every(dayId => orderedDayIds.includes(dayId))
        ) return;

        const emptySectionIds = new Set(
          state.groups
            .filter(group => group.type === 'section')
            .filter(group => group.sectionId !== null)
            .filter(group => group.dayIds.every(dayId => dayIds.includes(dayId)))
            .map(group => group.sectionId)
          );

        state.sections = state.sections.filter(
          section => !emptySectionIds.has(section.id)
        );

        state.sections.push(section);

        state.groups = state.groups
          .map(group => ({
            ...group,
            dayIds: group.dayIds.filter(dayId => !dayIds.includes(dayId))
          }))
          .filter(group => group.dayIds.length !== 0);

        state.groups.push({
          id: groupId,
          type: 'section',
          sectionId: section.id,
          dayIds: orderedDayIds
        });

        const mergedGroups = state.groups.reduce<TripDayGroup[]>((acc, group) => {
          const lastGroup = acc.at(-1);

          if (
            lastGroup?.type === 'unassigned' &&
            group.type === 'unassigned'
          ) {
            lastGroup.dayIds.push(...group.dayIds);
          } else {
            acc.push(group);
          }

          return acc;
        }, []);

        state.groups = mergedGroups;
      },

      prepare(title: string, color: SectionColor, dayIds: string[]) {
        return {
          payload: {
            section: {
              id: nanoid(),
              title,
              color
            },
            dayIds,
            groupId: nanoid(),
          }
        };
      },
    },

    tripRestored(_state, action: PayloadAction<TripState>) {
      return {
        ...initialState,
        ...action.payload,
        sections: action.payload.sections ?? [],
        groups: action.payload.groups ?? [],
      };
    },

    stepAdded(
      state,
      action: PayloadAction<{ dayId: string; step: TripStep }>
    ) {
      const { dayId, step } = action.payload;

      const day = state.days.find((day) => day.id === dayId);

      if (!day) return;

      day.steps.push(step);
    }
  },
});

export const {
  tripRenamed,
  dayAdded,
  sectionAdded,
  tripRestored,
  stepAdded,
} = tripSlice.actions;

export default tripSlice.reducer;
