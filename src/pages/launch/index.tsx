import React, {useEffect} from 'react';

export default function Home(): React.JSX.Element {
    useEffect(() => {
        window.location.assign('daxstudio://' + window.location.search);
        window.location.assign('/');
    }, []);

    return <div />;
}