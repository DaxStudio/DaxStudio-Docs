import { Redirect } from '@docusaurus/router';
import React from 'react';

export default function Page(): React.JSX.Element {

    return(
        <Redirect to={'/docs/tutorials/writing-dax-queries'} />    
    );
}