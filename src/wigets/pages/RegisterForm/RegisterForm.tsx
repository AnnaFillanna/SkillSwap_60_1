import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ROUTES } from '@/shared/lib/constants'
import { PlaceForm } from '@/shared/ui/PlaceForm'
import { AuthForm, type AuthFormProps } from '@/wigets/AuthForm'
import styles from './RegisterForm.module.css'
import { HeaderAuth } from '@/wigets/HeaderAuth'
import { Step } from '@/shared/ui/Step'
import { ImageForm } from '@/shared/ui/ImageForm'
import bulb from '@/shared/image/LightBulbBig.svg'

export interface RegisterFormProps extends AuthFormProps {
  className?: string
  passwordPlaceholder?: string
  passwordHelperText?: string
  submitText?: string
  bottomContent?: ReactNode

}

export const RegisterForm = ({
  className,
  passwordPlaceholder,
  passwordHelperText,
  submitText,
  bottomContent = (
    <p className={styles.loginPrompt}>
      Already have an account? <Link to={ROUTES.LOGIN}>Log in</Link>
    </p>
  ),
  ...authFormProps
}: RegisterFormProps) => {
  const panelClassName = [styles.panel, className].filter(Boolean).join(' ')

  return (
    <div>
      <HeaderAuth />
      <div className={styles.main}>
        <Step step={1} />
        <div className={styles.container}>
          <PlaceForm className={panelClassName}>
            <AuthForm
              {...authFormProps}
              passwordPlaceholder={passwordPlaceholder}
              passwordHelperText={passwordHelperText}
              submitText={submitText}
              bottomContent={bottomContent}
            />
          </PlaceForm>
          <ImageForm
            image={bulb}
            title='Welcome to SkillSwap!'
            text='Join SkillSwap to exchange knowledge and skills with others'
          />
        </div>
      </div>
    </div>
  )
}
