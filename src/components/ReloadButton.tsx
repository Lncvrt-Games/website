import { faArrowsRotate } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export function ReloadButton({ action }: { action: () => void }) {
  return (
    <>
      <div className="relative">
        <button
          draggable={false}
          className="top-button absolute -top-4 -right-4"
          onClick={action}
        >
          <FontAwesomeIcon icon={faArrowsRotate} />
        </button>
      </div>
    </>
  );
}
