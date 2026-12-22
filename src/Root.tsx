import {StickerPack, stickerProps} from './kit/StickerPack';
import React from 'react';
import {Composition, Still} from 'remotion';
import {episodes} from './episodes';
import {EpisodeComp, episodeFrames} from './Episode';
import {Cover} from './Cover';
import {WariBeat, wariBeatFrames} from './shorts/WariBeat';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="husky-stickers" component={StickerPack} defaultProps={stickerProps} durationInFrames={stickerProps.names.length * stickerProps.framesPerSticker} fps={20} width={512} height={512} />
    {episodes.map((ep) => (
      <React.Fragment key={ep.slug}>
        <Composition
          id={`ep-${ep.slug}`}
          component={EpisodeComp}
          durationInFrames={episodeFrames(ep)}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ep}}
        />
        {ep.slug === '01-mudpig' ? (
          <Composition
            id="preview-01-mudpig"
            component={EpisodeComp}
            durationInFrames={episodeFrames(ep)}
            fps={30}
            width={1920}
            height={1080}
            defaultProps={{ep: {...ep, tts: false}}}
          />
        ) : null}
        <Still id={`cover-${ep.slug}`} component={Cover} width={1920} height={1080} defaultProps={{ep}} />
      </React.Fragment>
    ))}
    <Composition
      id="short-02-wariwari-beat"
      component={WariBeat}
      durationInFrames={wariBeatFrames()}
      fps={30}
      width={1920}
      height={1080}
    />
  </>
);