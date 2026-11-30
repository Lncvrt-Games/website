import { faHome } from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { RefObject } from "react";

export function HomeButton({
  refLink,
}: {
  refLink?: RefObject<HTMLAnchorElement | null>;
}) {
  return (
    <>
      <div className="relative">
        <Link
          draggable={false}
          href="/"
          className="top-button absolute -top-4 -left-4"
          ref={refLink}
        >
          <FontAwesomeIcon icon={faHome} />
        </Link>
      </div>
    </>
  );
}
