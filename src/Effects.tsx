import { subscribe, unsubscribe } from './resources/API';
import { useEffect, useState } from 'react';

export function Effects({ sourceId }: { sourceId: string }) {
    const [message, setMessage] = useState<number | null>(null);

    useEffect(() => {
        setMessage(null);

        if (!sourceId) return;

        const callback = (msg: number) => setMessage(msg);
        subscribe(sourceId, callback);

        return () => unsubscribe(sourceId, callback);
    }, [sourceId]);

    const text = sourceId
        ? `${sourceId}: ${message === null ? '-1' : message}`
        : ' - 1';

    return <div>{text}</div>;
}
