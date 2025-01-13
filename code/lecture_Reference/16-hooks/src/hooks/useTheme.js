import React, { useContext } from 'react';
import ThemeContext from '../context/ThemeContext';

// 커스텀 훅 예시)
export default useTheme = () => {
    useContext(ThemeContext);
};
