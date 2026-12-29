import { useState } from 'react'
import { Input } from '../../shared/ui/Input'
import { Button } from '../../shared/ui/Button'
import Option from '../../shared/ui/Option'
import { useFormSkill } from '../../features/FormSkill'
import type { FormSkillProps } from './FormSkill.types'
import styles from './FormSkill.module.css'

export const FormSkill = ({ initialValues, onBack, onSubmit }: FormSkillProps) => {
  const {
    values,
    categories,
    subcategories,
    isFormValid,
    handleTitleChange,
    handleCategoryChange,
    handleSubcategoryChange,
    handleDescriptionChange,
    addImages,
    removeImage,
  } = useFormSkill(initialValues)

  const [isDragging, setIsDragging] = useState(false)

  // Option работает со строками — передаём названия
  const categoryOptions = categories.map((category) => category.name)
  const subcategoryOptions = subcategories.map((subcategory) => subcategory.name)

  // В values хранятся id — находим название для отображения в Option
  const selectedCategoryName =
    categories.find((category) => category.id === values.category)?.name ?? null
  const selectedSubcategoryName =
    subcategories.find((subcategory) => subcategory.id === values.subcategory)?.name ?? null

  const handleCategorySelect = (name: string) => {
    const category = categories.find((item) => item.name === name)
    if (category) {
      handleCategoryChange(category.id)
    }
  }

  const handleSubcategorySelect = (name: string) => {
    const subcategory = subcategories.find((item) => item.name === name)
    if (subcategory) {
      handleSubcategoryChange(subcategory.id)
    }
  }

  return (
    <form
      className={styles.form}
      onSubmit={(event) => {
        event.preventDefault()

        if (isFormValid) {
          onSubmit(values)
        }
      }}
    >
      <Input
        label="Skill title"
        placeholder="Enter your skill title"
        value={values.title}
        onChange={handleTitleChange}
      />

      <div className={styles.field}>
        Skill category
        <Option
          placeholder="Choose a skill category"
          options={categoryOptions}
          value={selectedCategoryName}
          onChange={handleCategorySelect}
        />
      </div>

      <div className={styles.field}>
        Skill subcategory
        <Option
          placeholder="Choose a skill subcategory"
          options={subcategoryOptions}
          value={selectedSubcategoryName}
          onChange={handleSubcategorySelect}
        />
      </div>

      <label className={styles.field}>
        Description
        <textarea
          className={styles.textarea}
          placeholder="Briefly describe what you can teach"
          value={values.description}
          onChange={(event) => handleDescriptionChange(event.target.value)}
          required
        />
      </label>

      <div
        className={`${styles.dropzone} ${isDragging ? styles.dragging : ''}`}
        onDragOver={(event) => {
          event.preventDefault()
          setIsDragging(true)
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(event) => {
          event.preventDefault()
          setIsDragging(false)
          addImages(event.dataTransfer.files)
        }}
      >
        <p>Drag and drop or choose images of your skill</p>

        <label className={styles.uploadLabel}>
          <img src="/images/svg/GalleryAdd.svg" alt="" aria-hidden="true" />
          Choose images
          <input
            className={styles.fileInput}
            type="file"
            accept="image/*"
            multiple
            onChange={(event) => {
              if (event.target.files) {
                addImages(event.target.files)
              }
              event.target.value = ''
            }}
          />
        </label>
      </div>

      {values.images.length > 0 && (
        <ul className={styles.fileList}>
          {values.images.map((image, index) => (
            <li className={styles.fileItem} key={`${image.name}-${index}`}>
              <span>{image.name}</span>
              <button
                type="button"
                className={styles.removeButton}
                onClick={() => removeImage(index)}
                aria-label={`Remove ${image.name}`}
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className={styles.actions}>
        <Button variant="secondary" type="button" onClick={onBack} fullWidth>
          Back
        </Button>

        <Button variant="primary" type="submit" disabled={!isFormValid} fullWidth>
          Continue
        </Button>
      </div>
    </form>
  )
}