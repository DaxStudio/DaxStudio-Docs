import React from 'react';
import Layout from '@theme/Layout';
import {usePluginData} from '@docusaurus/useGlobalData';
import renderReleaseNotes from '@site/src/utils/renderReleaseNotes';
import clsx from 'clsx';
import styles from './changelog.module.css';

function Release({tag_name, body}) {
    return (
      <div className='row' >
        <div className="">
          <h2 className={styles.version}>{tag_name}</h2>
          <div dangerouslySetInnerHTML={{__html: renderReleaseNotes(body)}}></div>
        </div>
      </div>
    );
  }

export default function Home(): React.JSX.Element {
    const data: any = usePluginData('docusaurus-plugin-github-releases');
    const releases = data.all_releases.filter(function (r) {
      return r && r.prerelease === false && r.draft !== true;
    });
    return(
        <Layout>
            <main>
                <section >
                
                <div className="container">
                    <div className='row'> 
                    <h1>Full Change Log</h1> 
                    </div>
                        
                            
                            {releases.map((props, idx) => (
                                <Release key={idx} {...props} />
                            ))}
                </div>
                    
                </section>
            </main>
        </Layout>
    );
    }