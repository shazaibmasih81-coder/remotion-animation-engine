import { Composition } from "remotion";
import { Scene1 } from "./Scene1";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="MainVideo"
        component={Scene1}
        durationInFrames={150} // 5 seconds @ 30fps
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
