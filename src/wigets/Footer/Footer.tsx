import { Logo } from '@/shared/ui/Logo'
import { NavMenu } from '@/shared/ui/NavMenu/NavMenu'
import styles from './Footer.module.css'

interface FooterProps {
  project?: string;
  allSkills?: string;
}

export const Footer = ({
  project = "/",
  allSkills = "/"
}: FooterProps) => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.leftColumn}>
          <Logo />
          <p className={styles.copyright}>SkillSwap — 2026</p>
        </div>

        <nav className={styles.navColumns} aria-label="Footer navigation">
          <ul className={styles.column}>
            <li>
              <NavMenu text="About" to={project} />
            </li>
            <li>
              <NavMenu text="All skills" to={allSkills} />
            </li>
          </ul>

          <ul className={styles.column}>
            <li>
              <NavMenu text="Contact" to="#" />
            </li>
            <li>
              <NavMenu text="Blog" to="#" />
            </li>
          </ul>

          <ul className={styles.column}>
            <li>
              <NavMenu text="Privacy policy" to="#" />
            </li>
            <li>
              <NavMenu text="Terms of use" to="#" />
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  )
}
