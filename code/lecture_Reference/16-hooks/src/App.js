import React, { createContext, useContext, useState } from 'react';

// 1. UserContext 생성
const UserContext = createContext();

const UserProvider = ({ children }) => {
    const [name, setName] = useState('');

    return (
        <UserContext.Provider value={{ name, setName }}>
            {children}
        </UserContext.Provider>
    );
};

const DisplayName = () => {
    const { name } = useContext(UserContext);

    return <h1>Hello, {name || 'Guest'}!</h1>;
};

const NameInput = () => {
    const { setName } = useContext(UserContext);

    return (
        <input
            type="text"
            placeholder="Enter your name"
            onChange={(e) => setName(e.target.value)}
        />
    );
};

const App = () => {
    return (
        <UserProvider>
            <div style={{ textAlign: 'center', marginTop: '50px' }}>
                <DisplayName />
                <NameInput />
            </div>
        </UserProvider>
    );
};

export default App;
