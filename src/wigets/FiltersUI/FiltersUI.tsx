import { useState } from 'react'
import { Checkbox } from '@/shared/ui/Checkbox'
import { NavMenu } from '@/shared/ui/NavMenu'
import type { Category } from '@/shared/ui/Checkbox'
import styles from './FiltersUI.module.css'
import CrossIcon from '../../shared/image/Cross.svg'
export type FilterMode = 'all' | 'wantToLearn' | 'canTeach'
export type Gender = 'Male' | 'Female'

export interface FiltersState {
  mode: FilterMode
  gender: Gender | null
  cityIds: string[]
  skillIds: string[]
}

export const initialFilters: FiltersState = {
  mode: 'all',
  gender: null,
  cityIds: [],
  skillIds: [],
}

export interface FiltersProps {
  skillItems: Category[]
  allSkillItems?: Category[]
  skillIds: string[]
  onSkillIdsChange: (ids: string[]) => void
  mode: FilterMode
  onModeChange: (mode: FilterMode) => void
  gender: Gender | null
  onGenderChange: (gender: Gender | null) => void
  cityItems: Category[]
  allCityItems?: Category[]
  cityIds: string[]
  onCityIdsChange: (ids: string[]) => void
  onReset: () => void
}
const MODE_ITEMS = [
  { id: 'all', name: 'All' },
  { id: 'wantToLearn', name: 'I want to learn' },
  { id: 'canTeach', name: 'I can teach' },
]

const GENDER_ITEMS = [
  { id: 'any', name: 'Any' },
  { id: 'Male', name: 'Male' },
  { id: 'Female', name: 'Female' },
]

export const FiltersUI = ({
  skillItems,
  allSkillItems,
  skillIds,
  onSkillIdsChange,
  mode,
  onModeChange,
  gender,
  onGenderChange,
  cityItems,
  allCityItems,
  cityIds,
  onCityIdsChange,
  onReset,
}: FiltersProps) => {
  const [isAllCategoriesOpen, setIsAllCategoriesOpen] = useState(false)
  const [isAllCitiesOpen, setIsAllCitiesOpen] = useState(false)
  const activeCount =
    (mode !== 'all' ? 1 : 0) +
    (gender !== null ? 1 : 0) +
    (cityIds.length > 0 ? 1 : 0) +
    (skillIds.length > 0 ? 1 : 0)

  return (
    <aside className={styles.filtersPanel}>
      <div className={styles.header}>
        <h2 className={styles.title}>Filters{activeCount > 0 ? ` (${activeCount})` : ''}</h2>
        {activeCount > 0 && (
          <button type="button" className={styles.reset} onClick={onReset}>
            Reset
            <span
              className={styles.resetIcon}
              style={{
                maskImage: `url("${CrossIcon}")`,
                WebkitMaskImage: `url("${CrossIcon}")`,
              }}
              aria-hidden="true"
            />
          </button>
        )}
      </div>
      <div className={styles.content}>
        <Checkbox
          mode="radio"
          items={MODE_ITEMS}
          selected={[mode]}
          onSelectionChange={(ids) => onModeChange(ids[0] as FilterMode)}
        />
        <div className={styles.categoryContainer}>
          <h3 className={styles.sectionTitle}>Skills</h3>
          <div className={styles.checkboxContainer}>
            {isAllCategoriesOpen ? (
              <Checkbox
                mode="checkbox"
                items={allSkillItems ?? skillItems}
                selected={skillIds}
                onSelectionChange={onSkillIdsChange}
              />
            ) : (
              <Checkbox
                mode="checkbox"
                items={skillItems}
                selected={skillIds}
                onSelectionChange={onSkillIdsChange}
              />
            )}
            <NavMenu
              text="All categories"
              onClick={() => setIsAllCategoriesOpen((prev) => !prev)}
              hasArrow
              isOpen={isAllCategoriesOpen}
              color="#508826"
            />
          </div>
        </div>
        <div className={styles.categoryContainer}>
          <h3 className={styles.sectionTitle}>Member gender</h3>
          <Checkbox
            mode="radio"
            items={GENDER_ITEMS}
            selected={[gender ?? 'any']}
            onSelectionChange={(ids) =>
              onGenderChange(ids[0] === 'any' ? null : (ids[0] as Gender))
            }
          />
        </div>
        <div className={styles.categoryContainer}>
          <h3 className={styles.sectionTitle}>City</h3>
          <div className={styles.checkboxContainer}>
            {isAllCitiesOpen ? (
              <Checkbox
                mode="checkbox"
                items={allCityItems ?? cityItems}
                selected={cityIds}
                onSelectionChange={onCityIdsChange}
              />
            ) : (
              <Checkbox
                mode="checkbox"
                items={cityItems}
                selected={cityIds}
                onSelectionChange={onCityIdsChange}
              />
            )}
            <NavMenu
              text="All cities"
              onClick={() => setIsAllCitiesOpen((prev) => !prev)}
              hasArrow
              isOpen={isAllCitiesOpen}
              color="#508826"
            />
          </div>
        </div>
      </div>
    </aside>
  )
}
