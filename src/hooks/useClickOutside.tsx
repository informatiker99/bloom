import { ReactNode, useEffect } from "react";

type UseClickOutside = {
  ref: any;
  callback: () => void;
};
const UseClickOutside = (ref: any, callback: any) => {
  useEffect(() => {
    function handleClickOutside(event: Event) {
      if (ref.current && !ref.current.contains(event.target)) {
        callback();
      }
    }
    document.addEventListener("click", handleClickOutside);
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, [callback, ref]);
};

export default UseClickOutside;
