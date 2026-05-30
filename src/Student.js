import React, { useState } from 'react';
function Student(props) {
    const [count, setCount] = useState(0);
    return (
        <div>
            <h1>Welcome {props.name}</h1>
            <h2>MERN Stack Internship</h2>
            <p>Button clicked: {count} times</p>
            <button onClick={() => setCount(count + 1)}> Click Me</button>
        </div>
    );
}
export default Student;