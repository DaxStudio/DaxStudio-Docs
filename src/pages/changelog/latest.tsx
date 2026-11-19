import React from 'react';
import Layout from '@theme/Layout';
import {usePluginData} from '@docusaurus/useGlobalData';
import renderReleaseNotes from '@site/src/utils/renderReleaseNotes';
import clsx from 'clsx';
import styles from './changelog.module.css';

function Release({tag_name, body}) {
    return (
      <div >
        <div className="">
          <h2 className={styles.version}>{tag_name}</h2>
          <div dangerouslySetInnerHTML={{__html: renderReleaseNotes(body)}}></div>
        </div>
      </div>
    );
  }

export default function Home(): React.JSX.Element {
    const data: any = usePluginData('docusaurus-plugin-github-releases');
    const stableReleases = data.all_releases.filter(function (r) {
      return r && r.prerelease === false && r.draft !== true;
    });
    const releases = [stableReleases[0]];
    return(
        <Layout>
            <main>
                <section >
                    <div className="container">
                        <div className="row">
                            <h1>Latest Change Log</h1>
                        </div>
                        <div className='row'>
                            {releases.map((props, idx) => (
                                <Release key={idx} {...props} />
                            ))}
                        </div>
                        <br/>
                        <div>See <a href='/changelog/full'> here</a> for the full changelog.</div>
                    </div>
                    
                </section>
                
            </main>
        </Layout>
    );
    }