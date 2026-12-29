import { Input } from '@/shared/ui/Input'
import type { User } from '@/shared/types'
import { CircleImage } from '@/shared/ui/CircleImage'
import LogoIcon from '@/shared/image/Logo.svg'
import styles from './ProfileInterface.module.css'
import { useState, type FormEvent, useMemo } from 'react'
import { Button } from '@/shared/ui/Button'
import GalleryEdit from './icons/gallery-edit.svg?react'
import EditIcon from './icons/edit.svg?react'
import Option from '@/shared/ui/Option'
import { format, isValid, parseISO } from 'date-fns'
import { Modal } from '@/shared/ui/Modal'
import { Calendar } from '@/shared/ui/Calendar'

export type ProfileFormData = Pick<
  User,
  'email' | 'name' | 'birthDate' | 'gender' | 'city' | 'about' | 'password'
>

export interface ProfileInterfaceProps {
  user: ProfileFormData & Pick<User, 'avatarUrl'>
  genderOptions: {
    value: User['gender']
    label: string
  }[]
  cityOptions: string[]
  onSave: (data: ProfileFormData) => void
}

export const ProfileInterface = ({
  user,
  genderOptions,
  cityOptions,
  onSave,
}: ProfileInterfaceProps) => {
  const userInfoState = {
    email: user.email,
    name: user.name,
    birthDate: user.birthDate,
    gender: user.gender,
    city: user.city,
    about: user.about,
    password: ''
  }
  type userInfoStateType = typeof userInfoState
  const [password, setPassword] = useState('')
  const [formState, setFormState] = useState<userInfoStateType>(userInfoState)
  const handleFieldChange =
    <K extends keyof userInfoStateType>(field: K) =>
    (value: userInfoStateType[K]): void => {
      setFormState((prevState) => ({ ...prevState, [field]: value }))
    }

  const [isCalendarOpen, setIsCalendarOpen] = useState(false)
  const closeCalendar = () => setIsCalendarOpen(false)

  const birthDate = useMemo(() => {
    const date = parseISO(formState.birthDate)
    return isValid(date) ? date : undefined
  }, [formState.birthDate])

  const handleDateChange = (date?: Date) => {
    if (date) {
      handleFieldChange('birthDate')(format(date, 'yyyy-MM-dd'))
    }
    closeCalendar()
  }

  const [isPasswordEditing, setIsPasswordEditing] = useState(false)
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!password) {
      onSave(formState)
    } else {
      onSave({...formState, password: password})
    }
  }

  return (
    <form className={styles.userInfo} onSubmit={handleSubmit}>
      <div className={styles.fields}>
        <div className={styles.authData}>
          <Input
            value={formState.email}
            onChange={handleFieldChange('email')}
            label="Email"
            type="email"
          />
          <button
            className={styles.changePasswordButton}
            type="button"
            onClick={() => setIsPasswordEditing(() => true)}
          >
            Change password
          </button>
          {isPasswordEditing && (
            <>
              <Input value={password} onChange={setPassword} type="password" label="New password" />
              <div className={styles.fieldsInRow}>
                <Button
                  variant="secondary"
                  onClick={() => { setPassword(''); setIsPasswordEditing(false) }}
                  fullWidth
                >
                  Cancel
                </Button>
                <Button fullWidth>Confirm</Button>
              </div>
            </>
          )}
        </div>
        <Input value={formState.name} onChange={handleFieldChange('name')} label="Name" />
        <div className={styles.fieldsInRow}>
          <div className={styles.fieldWrapper}>
            <Input
              type="date"
              value={formState.birthDate}
              onChange={handleFieldChange('birthDate')}
              label="Date of birth"
              readOnly
              onClick={(event) => {
                event.preventDefault()
                setIsCalendarOpen(true)
              }}
            />
          </div>
          <div className={styles.fieldWrapper}>
            <label>
              Gender
              <Option
                placeholder="Gender"
                options={genderOptions.map((option) => option.label)}
                value={
                  genderOptions.find((option) => option.value === formState.gender)?.label ?? null
                }
                onChange={(label) => {
                  const selected = genderOptions.find((option) => option.label === label)

                  if (selected) {
                    handleFieldChange('gender')(selected.value)
                  }
                }}
              />
            </label>
          </div>
        </div>
        <div className={styles.fieldWrapper}>
          <label>
            City
            <Option
              placeholder="City"
              options={cityOptions}
              value={formState.city || null}
              onChange={handleFieldChange('city')}
            />
          </label>
        </div>
        <label className={styles.fieldWrapper}>
          About me
          <div className={styles.aboutField}>
            <textarea
              className={styles.aboutTextarea}
              value={formState.about ?? ''}
              onChange={(event) => handleFieldChange('about')(event.currentTarget.value)}
            />
            <EditIcon className={styles.editIcon} width={24} height={24} aria-hidden />
          </div>
        </label>
        <Button type="submit">Save</Button>
      </div>
      <div className={styles.avatar}>
        <CircleImage src={user.avatarUrl || LogoIcon} alt="User avatar" size={244} />
        <button type="button" className={styles.galleryEditWrapper}>
          <GalleryEdit width={24} height={24} aria-label="Change avatar" />
        </button>
      </div>
      <Modal
        variant="popover"
        isOpen={isCalendarOpen}
        onClose={closeCalendar}
        className={styles.calendarModal}
      >
        <Calendar value={birthDate} onChange={handleDateChange} onCancel={closeCalendar} />
      </Modal>
    </form>
  )
}
