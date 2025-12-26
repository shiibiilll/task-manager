import './header.css';

export function Header({toggleModal}) {
  return (
    <div className="header">
      <p className="header-para">All</p>
      <p className="header-para">To do</p>
      <p className="header-para">documents</p>

      <button className="header-button" onClick={toggleModal}>
        Create task
      </button>
    </div>
  );
}