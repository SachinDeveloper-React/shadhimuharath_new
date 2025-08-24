import { useCallback, useState } from 'react';

const useToggleState = (initialValue = false) => {
  const [toggle, setToggle] = useState(initialValue);

  const onTrue = useCallback(() => setToggle(true), []);
  const onFalse = useCallback(() => setToggle(false), []);
  const toggleValue = useCallback(() => setToggle(prev => !prev), []);

  return { toggle, onTrue, onFalse, toggleValue };
};

export default useToggleState;
