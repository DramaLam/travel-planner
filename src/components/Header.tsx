import { useAppSelector } from '../store/hooks';

import '../styles/Header.css';

import useMessages from '../locales/useMessages';

type HeaderProps = {
  onOpenMenu: () => void;
};

function Header({ onOpenMenu }: HeaderProps) {
  const { app: messages } = useMessages();
  
  const { writeStatus, isTitleDirty, isDayDirty } = useAppSelector(
    (state) => state.saveStatus
  );

  return (
    <header className='header'>
      <div className='header__group-1'>
        <button
          type="button"
          className='no-button header__menu-button'
          aria-label={messages.openMenu}
          onClick={onOpenMenu}
        >
          <svg
            width="20"
            height="12"
            viewBox="0 0 20 12"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M0 0.75H20M0 5.75H20M0 10.75H20"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>


        <div className='header__title'>
          <svg
            className="header__icon"
            width="32"
            height="32"
            viewBox="0 0 32 32"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M4 16C4 14.4241 4.31039 12.8637 4.91345 11.4078C5.5165 9.95189 6.40042 8.62902 7.51472 7.51472C8.62902 6.40042 9.95189 5.5165 11.4078 4.91345C12.8637 4.31039 14.4241 4 16 4C17.5759 4 19.1363 4.31039 20.5922 4.91345C22.0481 5.5165 23.371 6.40042 24.4853 7.51472C25.5996 8.62902 26.4835 9.95189 27.0866 11.4078C27.6896 12.8637 28 14.4241 28 16C28 17.5759 27.6896 19.1363 27.0866 20.5922C26.4835 22.0481 25.5996 23.371 24.4853 24.4853C23.371 25.5996 22.0481 26.4835 20.5922 27.0866C19.1363 27.6896 17.5759 28 16 28C14.4241 28 12.8637 27.6896 11.4078 27.0866C9.95189 26.4835 8.62902 25.5996 7.51472 24.4853C6.40042 23.371 5.5165 22.0481 4.91345 20.5922C4.31039 19.1363 4 17.5759 4 16ZM10.6667 21.3333L13.3333 13.3333L21.3333 10.6667L18.6667 18.6667L10.6667 21.3333Z"
              stroke="currentColor"
              strokeWidth="2.13333"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <p>{messages.name}</p>
        </div>
      </div>

      { writeStatus === 'saved' && !isTitleDirty && !isDayDirty && (
        <div className='text-ui-medium header__save'>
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
          <p>
            {messages.save}
          </p>
        </div>
      )}
      
    </header>
  )
}

export default Header;
