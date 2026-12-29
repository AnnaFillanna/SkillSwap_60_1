import { PlaceForm } from '@/shared/ui/PlaceForm'
import { FormUser, type FormUserProps } from '@/wigets/FormUser'
import illustration from '@/shared/image/UserInfo.svg'
import styles from './UserRegisterUI.module.css'
import { HeaderAuth } from '@/wigets/HeaderAuth'
import { Step } from '@/shared/ui/Step'
import { ImageForm } from '@/shared/ui/ImageForm'

export interface UserRegisterUIProps extends Omit<FormUserProps, 'className'> {
  onClose?: () => void
}

export const UserRegisterUI = ({ onClose: _onClose, ...formProps }: UserRegisterUIProps) => {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <HeaderAuth />

        <main className={styles.main}>
          <Step step={2}/>

          <div className={styles.cards}>
            <FormUser {...formProps} />

            <PlaceForm className={styles.rightCard}>
              <ImageForm 
                image={illustration}
                title='Tell us a little about yourself'
                text='Help other members get to know you and find a good exchange match'
                />
            </PlaceForm>
          </div>
        </main>
      </div>
    </div>
  )
}
