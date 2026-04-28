import { useEffect, useRef, type FormEvent } from 'react'
import { destinationSelected, searchQueryChanged, searchSubmitted } from '../model/searchSlice'
import { useAppDispatch, useAppSelector } from '../../../shared/lib/storeHooks'
import type { GeoEntity } from '../../../shared/types/api'
import styles from './SearchFoundation.module.css'
import { useDestinationOptions } from '../model/useDestinationOptions'

const markerByType: Record<GeoEntity['type'], string> = {
  country: 'CTR',
  city: 'CTY',
  hotel: 'HTL',
}

export function SearchFoundation() {
  const dispatch = useAppDispatch()
  const { destination, query, status, errorMessage, prices } = useAppSelector((state) => state.search)
  const rootRef = useRef<HTMLDivElement | null>(null)

  const {
    isOpen,
    options,
    caption,
    hasOptions,
    openForCurrentInput,
    loadForInput,
    close,
  } = useDestinationOptions({
    query,
    destination,
  })

  useEffect(() => {
    const handleDocumentClick = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        close()
      }
    }

    document.addEventListener('mousedown', handleDocumentClick)

    return () => {
      document.removeEventListener('mousedown', handleDocumentClick)
    }
  }, [close])

  const handleDestinationInputClick = async (): Promise<void> => {
    await openForCurrentInput()
  }

  const handleDestinationInputChange = async (value: string): Promise<void> => {
    dispatch(searchQueryChanged(value))
    dispatch(destinationSelected(null))

    await loadForInput(value)
  }

  const handleSelectOption = (option: GeoEntity): void => {
    dispatch(destinationSelected(option))
    dispatch(searchQueryChanged(option.name))
    close()
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault()
    dispatch(searchSubmitted())
  }

  const offersCount = Object.keys(prices).length

  return (
    <main className={styles.foundation} ref={rootRef}>
      <section className={styles['foundation__panel']}>
        <span className={styles['foundation__eyebrow']}>Task 1</span>
        <h1 className={styles['foundation__title']}>Пошук турів</h1>
        <p className={styles['foundation__description']}>
          Оберіть напрямок подорожі. При кліку на поле завантажується список країн, а під час
          введення виконується гео-пошук по країнах, містах і готелях.
        </p>

        <form className={styles['search-form']} onSubmit={handleSubmit}>
          <label className={styles['search-form__label']} htmlFor="destination-input">
            Куди хочете поїхати?
          </label>

          <div className={styles['search-form__control-wrap']}>
            <input
              id="destination-input"
              className={styles['search-form__input']}
              autoComplete="off"
              placeholder="Країна, місто або готель"
              value={query}
              onClick={() => {
                void handleDestinationInputClick()
              }}
              onChange={(event) => {
                void handleDestinationInputChange(event.target.value)
              }}
            />

            {isOpen ? (
              <div className={styles['search-dropdown']} role="listbox" aria-label="Варіанти напрямку">
                {hasOptions
                  ? options.map((option) => (
                      <button
                        key={`${option.type}-${option.id}`}
                        className={styles['search-dropdown__option']}
                        type="button"
                        onClick={() => handleSelectOption(option)}
                      >
                        <span className={styles['search-dropdown__marker']} aria-hidden>
                          {markerByType[option.type]}
                        </span>
                        <span>{option.name}</span>
                      </button>
                    ))
                  : null}

                {caption ? <p className={styles['search-dropdown__state']}>{caption}</p> : null}
              </div>
            ) : null}
          </div>

          <div className={styles['search-form__meta']}>
            <span className={styles['foundation__label']}>Обраний тип</span>
            <span className={styles['foundation__value']}>{destination ? destination.type : '(не обрано)'}</span>
          </div>

          <button className={styles['search-form__submit']} type="submit" disabled={status === 'loading'}>
            Знайти
          </button>
        </form>

        {status === 'loading' ? (
          <p className={`${styles['search-feedback']} ${styles['search-feedback--loading']}`}>
            Пошук турів виконується. Очікуємо готовність результатів...
          </p>
        ) : null}

        {status === 'error' && errorMessage ? (
          <p className={`${styles['search-feedback']} ${styles['search-feedback--error']}`}>
            {errorMessage}
          </p>
        ) : null}

        {status === 'empty' ? (
          <p className={`${styles['search-feedback']} ${styles['search-feedback--empty']}`}>
            За вашим запитом турів не знайдено.
          </p>
        ) : null}

        {status === 'success' ? (
          <p className={`${styles['search-feedback']} ${styles['search-feedback--success']}`}>
            Знайдено пропозицій: {offersCount}. Рендер карток додамо в наступній ітерації.
          </p>
        ) : null}

        <ul className={styles['foundation__list']}>
          <li>Enter також сабмітить форму.</li>
          <li>При виборі опції дропдаун закривається, а назва зберігається в полі.</li>
          <li>Тип елемента у списку має власну іконку: країна, місто, готель.</li>
        </ul>
      </section>
    </main>
  )
}