import { useState } from 'react'
import { CircleImage } from '@/shared/ui/CircleImage'
import styles from './CardDev.module.css'

interface CardDevProps {
  avatar: string
  name: string
  role: string
  about: string
  githubUrl?: string
}

export const CardDev = ({ avatar, name, role, about, githubUrl }: CardDevProps) => {
  const [isExpanded, setIsExpanded] = useState(false)

  const toggleAbout = () => {
    setIsExpanded((prev) => !prev)
  }

  return (
    <article className={styles.card}>
      <div className={styles.header}>
        <CircleImage src={avatar} alt={name} size={80} />
        <div className={styles.info}>
          <h3 className={styles.name}>{name}</h3>
          <p className={styles.role}>Project role: {role}</p>
        </div>
      </div>

      <div className={styles.section}>
        <span className={styles.label}>About me:</span>
        <p
          className={`${styles.about} ${!isExpanded ? styles.aboutClamped : ''}`}
          onClick={toggleAbout}
          title={isExpanded ? 'Collapse' : 'Read more'}
        >
          {about}
        </p>
      </div>

      {githubUrl && (
        <div className={styles.section}>
          <span className={styles.label}>Contact me:</span>
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.githubLink}
          >
            <img src="/images/svg/git.svg" alt="" aria-hidden="true" className={styles.githubIcon} />
            <span>{githubUrl}</span>
          </a>
        </div>
      )}
    </article>
  )
}
