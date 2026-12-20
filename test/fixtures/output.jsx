import { useState } from 'react';

export function Counter({ label, start }) {
    const [
        count,
        setCount
    ] = useState(start);

    return (
        <div className="counter" title="Counter">
            <span>{ label }</span>
            <button type="button" onClick={() => setCount(count + 1)} disabled={count > 9}>{count}</button>
        </div>
    );
}
